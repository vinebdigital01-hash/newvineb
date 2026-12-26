import { NextResponse, type NextRequest } from 'next/server';
import { FieldValue } from 'firebase-admin/firestore';
import { z } from 'zod';
import { verifySessionUser } from '@/lib/auth';
import { getAdminDb, hasFirebaseAdminConfig } from '@/lib/firebase-admin';
import { sendTelegramAlert } from '@/lib/notifications';
import { checkRateLimit } from '@/lib/rate-limit';
import { verifySameOrigin } from '@/lib/validate';

const taskActionSchema = z
  .object({
    action: z.enum(['approve', 'request_changes']),
    note: z.string().trim().max(1500).optional(),
  })
  .strict();

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: 'INVALID_ORIGIN' }, { status: 403 });
  }

  const user = await verifySessionUser();
  if (!user || !user.companyId) {
    return NextResponse.json({ error: 'UNAUTHORIZED' }, { status: 401 });
  }
  if (!hasFirebaseAdminConfig()) {
    return NextResponse.json({ error: 'SERVICE_UNAVAILABLE' }, { status: 503 });
  }

  const rl = await checkRateLimit(`portal:task:${user.uid}`, 20, 300);
  if (!rl.allowed) {
    return NextResponse.json({ error: 'RATE_LIMITED' }, { status: 429 });
  }

  const { id } = await context.params;
  let parsed;
  try {
    parsed = taskActionSchema.safeParse(await request.json());
  } catch {
    return NextResponse.json({ error: 'INVALID_JSON' }, { status: 400 });
  }
  if (!parsed.success) {
    return NextResponse.json({ error: 'VALIDATION_ERROR' }, { status: 400 });
  }

  if (parsed.data.action === 'request_changes' && (!parsed.data.note || parsed.data.note.length < 4)) {
    return NextResponse.json(
      { error: 'NOTE_REQUIRED', message: 'Please describe the requested changes briefly.' },
      { status: 400 }
    );
  }

  const db = getAdminDb();
  const taskRef = db.collection('tasks').doc(id);
  const snap = await taskRef.get();
  if (!snap.exists) {
    return NextResponse.json({ error: 'NOT_FOUND' }, { status: 404 });
  }
  const task = snap.data() as Record<string, unknown>;
  if (String(task.companyId || '') !== user.companyId) {
    return NextResponse.json({ error: 'FORBIDDEN' }, { status: 403 });
  }

  const nextStatus = parsed.data.action === 'approve' ? 'approved' : 'changes-requested';
  const now = FieldValue.serverTimestamp();
  const actorLabel = user.name || user.email;

  await taskRef.update({
    status: nextStatus,
    ...(parsed.data.action === 'approve'
      ? { approvedBy: actorLabel, approvedAt: now }
      : { revisionNote: parsed.data.note }),
    updatedAt: now,
  });

  // Also post into the linked project chat so context stays in one timeline
  const projectId = String(task.projectId || '');
  if (projectId && parsed.data.action === 'request_changes' && parsed.data.note) {
    await db.collection('project_messages').add({
      projectId,
      companyId: user.companyId,
      authorUid: user.uid,
      authorRole: user.role,
      authorName: actorLabel,
      body: `Changes requested on task "${String(task.title || id)}": ${parsed.data.note}`,
      attachments: [],
      createdAt: now,
    });
  }

  await db.collection('activities').add({
    companyId: user.companyId,
    actorId: user.uid,
    action: parsed.data.action === 'approve' ? 'task_approved' : 'task_changes_requested',
    entity: 'task',
    meta: { taskId: id, title: String(task.title || ''), note: parsed.data.note || null },
    createdAt: now,
  });

  void sendTelegramAlert(
    `Client Task ${parsed.data.action === 'approve' ? 'Approved' : 'Revision Requested'}\nTask: ${String(task.title || id)}\nBy: ${actorLabel}${parsed.data.note ? `\nNote: ${parsed.data.note}` : ''}`
  ).catch(() => {});

  return NextResponse.json({ ok: true, status: nextStatus, approvedBy: actorLabel });
}

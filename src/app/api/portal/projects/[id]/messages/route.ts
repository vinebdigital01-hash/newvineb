import { NextResponse, type NextRequest } from 'next/server';
import { FieldValue } from 'firebase-admin/firestore';
import { z } from 'zod';
import { verifySessionUser } from '@/lib/auth';
import { getAdminDb, hasFirebaseAdminConfig } from '@/lib/firebase-admin';
import { sendTelegramAlert } from '@/lib/notifications';
import { checkRateLimit } from '@/lib/rate-limit';
import { verifySameOrigin } from '@/lib/validate';

const attachmentSchema = z
  .object({
    documentId: z.string().trim().min(1).max(120),
    title: z.string().trim().min(1).max(140),
    mimeType: z.string().trim().max(120).optional(),
  })
  .strict();

const projectMsgSchema = z
  .object({
    body: z.string().trim().min(1).max(4000),
    attachments: z.array(attachmentSchema).max(5).optional(),
  })
  .strict();

function toIso(val: unknown): string | undefined {
  if (!val) return undefined;
  if (typeof val === 'string') return val;
  if (
    typeof val === 'object' &&
    val !== null &&
    'toDate' in val &&
    typeof (val as { toDate: () => Date }).toDate === 'function'
  ) {
    return (val as { toDate: () => Date }).toDate().toISOString();
  }
  return undefined;
}

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const user = await verifySessionUser();
  if (!user || (!user.companyId && !['owner', 'manager', 'developer'].includes(user.role))) {
    return NextResponse.json({ error: 'UNAUTHORIZED' }, { status: 401 });
  }
  if (!hasFirebaseAdminConfig()) {
    return NextResponse.json({ error: 'SERVICE_UNAVAILABLE' }, { status: 503 });
  }

  const { id } = await context.params;
  const db = getAdminDb();
  const projectSnap = await db.collection('projects').doc(id).get();
  if (!projectSnap.exists) {
    return NextResponse.json({ error: 'NOT_FOUND' }, { status: 404 });
  }
  const projectCompanyId = String(projectSnap.data()?.companyId || '');
  const isStaff = ['owner', 'manager', 'developer'].includes(user.role);
  if (!isStaff && projectCompanyId !== user.companyId) {
    return NextResponse.json({ error: 'FORBIDDEN' }, { status: 403 });
  }

  const snap = await db
    .collection('project_messages')
    .where('projectId', '==', id)
    .limit(100)
    .get();

  const messages = snap.docs
    .map((doc) => ({ id: doc.id, d: doc.data() as Record<string, unknown> }))
    .filter(({ d }) => isStaff || String(d.companyId || '') === projectCompanyId)
    .map(({ id: docId, d }) => ({
      id: docId,
      authorUid: String(d.authorUid || ''),
      authorRole: String(d.authorRole || 'client'),
      authorName: String(d.authorName || 'User'),
      body: String(d.body || ''),
      attachments: Array.isArray(d.attachments) ? d.attachments : [],
      createdAt: toIso(d.createdAt),
    }))
    .sort((a, b) => (a.createdAt || '').localeCompare(b.createdAt || ''));

  return NextResponse.json({ ok: true, messages });
}

export async function POST(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: 'INVALID_ORIGIN' }, { status: 403 });
  }

  const user = await verifySessionUser();
  if (!user || (!user.companyId && !['owner', 'manager', 'developer'].includes(user.role))) {
    return NextResponse.json({ error: 'UNAUTHORIZED' }, { status: 401 });
  }
  if (!hasFirebaseAdminConfig()) {
    return NextResponse.json({ error: 'SERVICE_UNAVAILABLE' }, { status: 503 });
  }

  const rl = await checkRateLimit(`portal:project-msg:${user.uid}`, 40, 300);
  if (!rl.allowed) {
    return NextResponse.json({ error: 'RATE_LIMITED' }, { status: 429 });
  }

  const { id } = await context.params;
  let parsed;
  try {
    parsed = projectMsgSchema.safeParse(await request.json());
  } catch {
    return NextResponse.json({ error: 'INVALID_JSON' }, { status: 400 });
  }
  if (!parsed.success) {
    return NextResponse.json({ error: 'VALIDATION_ERROR' }, { status: 400 });
  }

  const db = getAdminDb();
  const projectSnap = await db.collection('projects').doc(id).get();
  if (!projectSnap.exists) {
    return NextResponse.json({ error: 'NOT_FOUND' }, { status: 404 });
  }
  const projectData = projectSnap.data() as Record<string, unknown>;
  const projectCompanyId = String(projectData.companyId || '');
  const isStaff = ['owner', 'manager', 'developer'].includes(user.role);
  if (!isStaff && projectCompanyId !== user.companyId) {
    return NextResponse.json({ error: 'FORBIDDEN' }, { status: 403 });
  }

  const validAttachments: { documentId: string; title: string; mimeType?: string }[] = [];
  if (parsed.data.attachments && parsed.data.attachments.length > 0) {
    for (const att of parsed.data.attachments) {
      const docSnap = await db.collection('documents').doc(att.documentId).get();
      if (docSnap.exists && String(docSnap.data()?.companyId || '') === projectCompanyId) {
        validAttachments.push({
          documentId: docSnap.id,
          title: String(docSnap.data()?.title || att.title),
          mimeType:
            typeof docSnap.data()?.mimeType === 'string'
              ? String(docSnap.data()?.mimeType)
              : undefined,
        });
      }
    }
  }

  const msgRef = await db.collection('project_messages').add({
    projectId: id,
    companyId: projectCompanyId,
    authorUid: user.uid,
    authorRole: user.role,
    authorName: user.name || (isStaff ? 'Vine B Digital Team' : user.email),
    body: parsed.data.body,
    attachments: validAttachments,
    createdAt: FieldValue.serverTimestamp(),
  });

  if (isStaff && projectCompanyId) {
    await db.collection('notifications').add({
      companyId: projectCompanyId,
      title: `Project update: ${String(projectData.name || 'Ongoing Project')}`,
      body: parsed.data.body.slice(0, 140),
      href: '/portal/projects',
      read: false,
      createdAt: FieldValue.serverTimestamp(),
    });
  } else {
    void sendTelegramAlert(
      `Project Chat Message\nProject: ${String(projectData.name || id)}\nBy: ${user.name || user.email}\nMessage: ${parsed.data.body.slice(0, 180)}`
    ).catch(() => {});
  }

  return NextResponse.json({
    ok: true,
    message: {
      id: msgRef.id,
      authorUid: user.uid,
      authorRole: user.role,
      authorName: user.name || (isStaff ? 'Vine B Digital Team' : user.email),
      body: parsed.data.body,
      attachments: validAttachments,
      createdAt: new Date().toISOString(),
    },
  });
}

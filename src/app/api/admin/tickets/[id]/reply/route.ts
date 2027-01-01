import { NextResponse, type NextRequest } from 'next/server';
import { FieldValue } from 'firebase-admin/firestore';
import { z } from 'zod';
import { requireRole } from '@/lib/auth';
import { getAdminDb, hasFirebaseAdminConfig } from '@/lib/firebase-admin';
import { verifySameOrigin } from '@/lib/validate';

const replySchema = z
  .object({
    message: z.string().trim().min(2).max(4000),
    status: z.enum(['open', 'in-progress', 'closed']).default('in-progress'),
  })
  .strict();

export async function POST(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: 'INVALID_ORIGIN' }, { status: 403 });
  }
  if (!hasFirebaseAdminConfig()) {
    return NextResponse.json({ error: 'SERVICE_UNAVAILABLE' }, { status: 503 });
  }

  let user;
  try {
    user = await requireRole(['owner', 'manager', 'developer']);
  } catch {
    return NextResponse.json({ error: 'FORBIDDEN' }, { status: 403 });
  }

  const { id } = await context.params;
  let parsed;
  try {
    parsed = replySchema.safeParse(await request.json());
  } catch {
    return NextResponse.json({ error: 'INVALID_JSON' }, { status: 400 });
  }

  if (!parsed.success) {
    return NextResponse.json({ error: 'VALIDATION_ERROR' }, { status: 400 });
  }

  const db = getAdminDb();
  const ticketRef = db.collection('support_tickets').doc(id);
  const ticketSnap = await ticketRef.get();
  if (!ticketSnap.exists) {
    return NextResponse.json({ error: 'NOT_FOUND' }, { status: 404 });
  }

  const companyId = String(ticketSnap.data()?.companyId || '');

  await db.collection('ticket_messages').add({
    ticketId: id,
    companyId,
    authorUid: user.uid,
    authorRole: user.role,
    authorName: user.name || user.email,
    body: parsed.data.message,
    createdAt: FieldValue.serverTimestamp(),
  });

  await ticketRef.update({
    status: parsed.data.status,
    updatedAt: FieldValue.serverTimestamp(),
  });

  await db.collection('activities').add({
    companyId,
    actorId: user.uid,
    action: 'ticket_replied',
    entity: 'support_ticket',
    meta: { ticketId: id, status: parsed.data.status },
    createdAt: FieldValue.serverTimestamp(),
  });

  return NextResponse.json({ ok: true });
}

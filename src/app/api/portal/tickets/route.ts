import { NextResponse, type NextRequest } from 'next/server';
import { FieldValue } from 'firebase-admin/firestore';
import { z } from 'zod';
import { verifySessionUser } from '@/lib/auth';
import { getAdminDb, hasFirebaseAdminConfig } from '@/lib/firebase-admin';
import { checkRateLimit } from '@/lib/rate-limit';
import { verifySameOrigin } from '@/lib/validate';

const ticketCreateSchema = z
  .object({
    subject: z.string().trim().min(4, 'Subject is too short').max(140),
    priority: z.enum(['low', 'normal', 'urgent']).default('normal'),
    message: z.string().trim().min(10, 'Describe your request in at least 10 characters').max(4000),
  })
  .strict();

export async function POST(request: NextRequest) {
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

  const rl = await checkRateLimit(`portal:ticket:${user.uid}`, 10, 300);
  if (!rl.allowed) {
    return NextResponse.json({ error: 'RATE_LIMITED' }, { status: 429 });
  }

  let parsed;
  try {
    parsed = ticketCreateSchema.safeParse(await request.json());
  } catch {
    return NextResponse.json({ error: 'INVALID_JSON' }, { status: 400 });
  }

  if (!parsed.success) {
    return NextResponse.json({ error: 'VALIDATION_ERROR' }, { status: 400 });
  }

  const db = getAdminDb();
  const ticketRef = await db.collection('support_tickets').add({
    companyId: user.companyId,
    createdByUid: user.uid,
    subject: parsed.data.subject,
    priority: parsed.data.priority,
    status: 'open',
    createdAt: FieldValue.serverTimestamp(),
    updatedAt: FieldValue.serverTimestamp(),
  });

  await db.collection('ticket_messages').add({
    ticketId: ticketRef.id,
    companyId: user.companyId,
    authorUid: user.uid,
    authorRole: user.role,
    authorName: user.name || user.email,
    body: parsed.data.message,
    createdAt: FieldValue.serverTimestamp(),
  });

  await db.collection('activities').add({
    companyId: user.companyId,
    actorId: user.uid,
    action: 'ticket_created',
    entity: 'support_ticket',
    meta: { ticketId: ticketRef.id, subject: parsed.data.subject },
    createdAt: FieldValue.serverTimestamp(),
  });

  return NextResponse.json({ ok: true, id: ticketRef.id });
}

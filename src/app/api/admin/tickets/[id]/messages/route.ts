import { NextResponse, type NextRequest } from 'next/server';
import { FieldValue } from 'firebase-admin/firestore';
import { z } from 'zod';
import { requireRole } from '@/lib/auth';
import { getAdminDb, hasFirebaseAdminConfig } from '@/lib/firebase-admin';
import { getPortalTicketMessages } from '@/lib/portal-data';
import { verifySameOrigin } from '@/lib/validate';

const adminReplySchema = z
  .object({
    body: z.string().trim().min(1).max(4000),
    status: z.enum(['open', 'in-progress', 'closed']).optional(),
  })
  .strict();

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    await requireRole(['owner', 'manager', 'developer']);
  } catch {
    return NextResponse.json({ error: 'FORBIDDEN' }, { status: 403 });
  }
  if (!hasFirebaseAdminConfig()) {
    return NextResponse.json({ error: 'SERVICE_UNAVAILABLE' }, { status: 503 });
  }

  const { id } = await context.params;
  const messages = await getPortalTicketMessages(id, undefined, true);
  return NextResponse.json({ ok: true, messages });
}

export async function POST(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: 'INVALID_ORIGIN' }, { status: 403 });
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
    parsed = adminReplySchema.safeParse(await request.json());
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

  const ticketData = ticketSnap.data() as Record<string, unknown>;
  const companyId = String(ticketData.companyId || '');
  const nextStatus = parsed.data.status || 'in-progress';

  const msgRef = await db.collection('ticket_messages').add({
    ticketId: id,
    companyId,
    authorUid: user.uid,
    authorRole: user.role,
    authorName: user.name || 'Vine B Digital Team',
    body: parsed.data.body,
    attachments: [],
    createdAt: FieldValue.serverTimestamp(),
  });

  await ticketRef.update({
    status: nextStatus,
    updatedAt: FieldValue.serverTimestamp(),
  });

  // Push pull-back notification inside the client portal
  if (companyId) {
    await db.collection('notifications').add({
      companyId,
      title: `New reply on "${String(ticketData.subject || 'Support Ticket')}"`,
      body: parsed.data.body.slice(0, 140),
      href: `/portal/support/${id}`,
      read: false,
      createdAt: FieldValue.serverTimestamp(),
    });
  }

  return NextResponse.json({
    ok: true,
    message: {
      id: msgRef.id,
      authorUid: user.uid,
      authorRole: user.role,
      authorName: user.name || 'Vine B Digital Team',
      body: parsed.data.body,
      attachments: [],
      createdAt: new Date().toISOString(),
    },
  });
}

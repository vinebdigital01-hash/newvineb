import { NextResponse, type NextRequest } from 'next/server';
import { FieldValue } from 'firebase-admin/firestore';
import { z } from 'zod';
import { verifySessionUser } from '@/lib/auth';
import { getAdminDb, hasFirebaseAdminConfig } from '@/lib/firebase-admin';
import { sendTelegramAlert } from '@/lib/notifications';
import { getPortalTicketMessages } from '@/lib/portal-data';
import { checkRateLimit } from '@/lib/rate-limit';
import { verifySameOrigin } from '@/lib/validate';

const attachmentSchema = z
  .object({
    documentId: z.string().trim().min(1).max(120),
    title: z.string().trim().min(1).max(140),
    mimeType: z.string().trim().max(120).optional(),
  })
  .strict();

const postMessageSchema = z
  .object({
    body: z.string().trim().min(1, 'Message cannot be empty').max(4000),
    attachments: z.array(attachmentSchema).max(5).optional(),
  })
  .strict();

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const user = await verifySessionUser();
  if (!user || (!user.companyId && user.role !== 'owner')) {
    return NextResponse.json({ error: 'UNAUTHORIZED' }, { status: 401 });
  }
  if (!hasFirebaseAdminConfig()) {
    return NextResponse.json({ error: 'SERVICE_UNAVAILABLE' }, { status: 503 });
  }

  const { id } = await context.params;
  const db = getAdminDb();
  const ticketSnap = await db.collection('support_tickets').doc(id).get();
  if (!ticketSnap.exists) {
    return NextResponse.json({ error: 'NOT_FOUND' }, { status: 404 });
  }
  const ticketCompanyId = String(ticketSnap.data()?.companyId || '');
  const isStaff = ['owner', 'manager', 'developer'].includes(user.role);
  if (!isStaff && ticketCompanyId !== user.companyId) {
    return NextResponse.json({ error: 'FORBIDDEN' }, { status: 403 });
  }

  const messages = await getPortalTicketMessages(id, ticketCompanyId, isStaff);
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
  if (!user || !user.companyId) {
    return NextResponse.json({ error: 'UNAUTHORIZED' }, { status: 401 });
  }
  if (!hasFirebaseAdminConfig()) {
    return NextResponse.json({ error: 'SERVICE_UNAVAILABLE' }, { status: 503 });
  }

  const rl = await checkRateLimit(`portal:ticket-msg:${user.uid}`, 30, 300);
  if (!rl.allowed) {
    return NextResponse.json({ error: 'RATE_LIMITED' }, { status: 429 });
  }

  const { id } = await context.params;
  let parsed;
  try {
    parsed = postMessageSchema.safeParse(await request.json());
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
  if (String(ticketData.companyId || '') !== user.companyId) {
    return NextResponse.json({ error: 'FORBIDDEN' }, { status: 403 });
  }

  // Verify any referenced attachments belong to this company
  const validAttachments: { documentId: string; title: string; mimeType?: string }[] = [];
  if (parsed.data.attachments && parsed.data.attachments.length > 0) {
    for (const att of parsed.data.attachments) {
      const docSnap = await db.collection('documents').doc(att.documentId).get();
      if (docSnap.exists && String(docSnap.data()?.companyId || '') === user.companyId) {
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

  const msgRef = await db.collection('ticket_messages').add({
    ticketId: id,
    companyId: user.companyId,
    authorUid: user.uid,
    authorRole: user.role,
    authorName: user.name || user.email,
    body: parsed.data.body,
    attachments: validAttachments,
    createdAt: FieldValue.serverTimestamp(),
  });

  const currentStatus = String(ticketData.status || 'open');
  await ticketRef.update({
    status: currentStatus === 'closed' ? 'open' : currentStatus,
    updatedAt: FieldValue.serverTimestamp(),
  });

  await db.collection('activities').add({
    companyId: user.companyId,
    actorId: user.uid,
    action: 'ticket_client_replied',
    entity: 'support_ticket',
    meta: { ticketId: id, messageId: msgRef.id },
    createdAt: FieldValue.serverTimestamp(),
  });

  void sendTelegramAlert(
    `Client Ticket Reply\nTicket: ${String(ticketData.subject || id)}\nBy: ${user.name || user.email}\nMessage: ${parsed.data.body.slice(0, 180)}`
  ).catch(() => {});

  return NextResponse.json({
    ok: true,
    message: {
      id: msgRef.id,
      authorUid: user.uid,
      authorRole: user.role,
      authorName: user.name || user.email,
      body: parsed.data.body,
      attachments: validAttachments,
      createdAt: new Date().toISOString(),
    },
  });
}

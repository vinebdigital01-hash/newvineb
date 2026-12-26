import { NextResponse, type NextRequest } from 'next/server';
import { FieldValue } from 'firebase-admin/firestore';
import { z } from 'zod';
import { verifySessionUser } from '@/lib/auth';
import { getAdminDb, hasFirebaseAdminConfig } from '@/lib/firebase-admin';
import { sendTelegramAlert } from '@/lib/notifications';
import { checkRateLimit } from '@/lib/rate-limit';
import { verifySameOrigin } from '@/lib/validate';

const dataRequestSchema = z
  .object({
    requestType: z.enum(['export', 'deletion']),
    reason: z.string().trim().max(500).optional(),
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

  const rl = await checkRateLimit(`portal:dpdp:${user.uid}`, 3, 3600);
  if (!rl.allowed) {
    return NextResponse.json({ error: 'RATE_LIMITED' }, { status: 429 });
  }

  let parsed;
  try {
    parsed = dataRequestSchema.safeParse(await request.json());
  } catch {
    return NextResponse.json({ error: 'INVALID_JSON' }, { status: 400 });
  }
  if (!parsed.success) {
    return NextResponse.json({ error: 'VALIDATION_ERROR' }, { status: 400 });
  }

  const db = getAdminDb();
  const label = parsed.data.requestType === 'export' ? 'DPDP Data Export' : 'DPDP Account Deletion';

  const ticketRef = await db.collection('support_tickets').add({
    companyId: user.companyId,
    createdByUid: user.uid,
    subject: `${label} Request`,
    category: 'compliance',
    priority: 'normal',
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
    body: parsed.data.reason
      ? `Submitted ${label} request from Portal Settings. Notes: ${parsed.data.reason}`
      : `Submitted ${label} request from Portal Settings.`,
    attachments: [],
    createdAt: FieldValue.serverTimestamp(),
  });

  void sendTelegramAlert(`${label} Request\nBy: ${user.name || user.email}\nTicket: ${ticketRef.id}`).catch(() => {});

  return NextResponse.json({ ok: true, ticketId: ticketRef.id });
}

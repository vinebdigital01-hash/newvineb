import { NextResponse } from 'next/server';
import crypto from 'crypto';
import { FieldValue } from 'firebase-admin/firestore';
import { getAdminDb, hasFirebaseAdminConfig } from '@/lib/firebase-admin';
import { createPortalNotification } from '@/lib/notifications';

interface CalWebhookBody {
  triggerEvent?: string;
  createdAt?: string;
  payload?: {
    uid?: string;
    bookingId?: number | string;
    title?: string;
    type?: string;
    startTime?: string;
    endTime?: string;
    status?: string;
    additionalNotes?: string;
    attendees?: Array<{
      name?: string;
      email?: string;
      timeZone?: string;
    }>;
  };
}

/**
 * Verifies the HMAC-SHA256 webhook signature (fails closed when secret is missing).
 */
function verifyCalSignature(
  rawBody: string,
  signatureHeader: string | null
): 'ok' | 'unconfigured' | 'invalid' {
  const secret = process.env.CAL_WEBHOOK_SECRET;
  if (!secret) return 'unconfigured';
  if (!signatureHeader) return 'invalid';

  const expected = crypto.createHmac('sha256', secret).update(rawBody).digest('hex');
  const provided = signatureHeader.replace(/^sha256=/i, '');
  if (provided.length !== expected.length) return 'invalid';

  return crypto.timingSafeEqual(Buffer.from(provided), Buffer.from(expected))
    ? 'ok'
    : 'invalid';
}

/**
 * Stores Cal.id booking events in Firestore via Admin SDK only.
 */
async function storeBookingInFirestore(event: CalWebhookBody): Promise<void> {
  if (!hasFirebaseAdminConfig()) return;

  const p = event.payload || {};
  const attendee = p.attendees?.[0];
  const safeUid = (p.uid || '').replace(/[^A-Za-z0-9_-]/g, '').slice(0, 120);
  const docId = safeUid || `cal_${Date.now()}`;

  try {
    const db = getAdminDb();

    await db
      .collection('bookings')
      .doc(docId)
      .set(
        {
          triggerEvent: String(event.triggerEvent || 'BOOKING_CREATED').slice(0, 60),
          uid: safeUid,
          title: String(p.title || 'Strategy Call (45m)').slice(0, 160),
          status: String(p.status || 'ACCEPTED').slice(0, 40),
          startTime: String(p.startTime || '').slice(0, 60),
          endTime: String(p.endTime || '').slice(0, 60),
          attendeeName: String(attendee?.name || '').slice(0, 120),
          attendeeEmail: String(attendee?.email || '').slice(0, 160),
          attendeeTimeZone: String(attendee?.timeZone || '').slice(0, 60),
          notes: String(p.additionalNotes || '').slice(0, 1000),
          updatedAt: FieldValue.serverTimestamp(),
        },
        { merge: true }
      );

    let companyId = '';
    if (attendee?.email) {
      const compSnap = await db
        .collection('companies')
        .where('email', '==', attendee.email)
        .limit(1)
        .get();
      if (!compSnap.empty) {
        companyId = compSnap.docs[0].id;
      }
    }

    const meetingDocId = safeUid ? `cal_${safeUid}` : `cal_${Date.now()}`;
    await db
      .collection('meetings')
      .doc(meetingDocId)
      .set(
        {
          companyId,
          title: String(p.title || 'Strategy Call (45m)').slice(0, 160),
          scheduledAt: p.startTime || new Date().toISOString(),
          endTime: p.endTime || null,
          status: event.triggerEvent === 'BOOKING_CANCELLED' ? 'cancelled' : 'scheduled',
          attendeeName: String(attendee?.name || '').slice(0, 120),
          attendeeEmail: String(attendee?.email || '').slice(0, 160),
          notes: String(p.additionalNotes || '').slice(0, 1000),
          source: 'cal.id',
          updatedAt: FieldValue.serverTimestamp(),
        },
        { merge: true }
      );

    if (companyId) {
      await createPortalNotification({
        companyId,
        type: 'meeting_synced',
        title: `Meeting ${event.triggerEvent === 'BOOKING_CANCELLED' ? 'Cancelled' : 'Scheduled'}: ${p.title || 'Strategy Call'}`,
        body: p.startTime ? `Scheduled for ${p.startTime}` : 'Cal.id booking updated.',
        href: '/portal/meetings',
      });
    }
  } catch {
    // Non-blocking meetings sync
  }
}

/**
 * Receives real-time booking lifecycle webhooks from Cal.id (BOOKING_CREATED, RESCHEDULED, CANCELLED).
 */
export async function POST(request: Request) {
  try {
    const rawBody = await request.text();
    const signature =
      request.headers.get('x-cal-signature-256') || request.headers.get('x-hub-signature-256');

    const check = verifyCalSignature(rawBody, signature);
    if (check === 'unconfigured') {
      return NextResponse.json({ error: 'Webhook secret not configured' }, { status: 503 });
    }
    if (check === 'invalid') {
      return NextResponse.json({ error: 'Invalid Cal webhook signature' }, { status: 401 });
    }

    const event = JSON.parse(rawBody) as CalWebhookBody;
    await storeBookingInFirestore(event);

    const token = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;
    if (token && chatId) {
      const attendee = event.payload?.attendees?.[0];
      const msg = [
        `Cal.id Event: ${event.triggerEvent || 'UNKNOWN'}`,
        `Meeting: ${event.payload?.title || '45-Min Strategy Call'}`,
        `Client: ${attendee?.name || 'N/A'} (${attendee?.email || 'N/A'})`,
        `Start: ${event.payload?.startTime || 'N/A'}`,
      ].join('\n');

      await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chat_id: chatId, text: msg }),
      }).catch(() => {});
    }

    return NextResponse.json({ received: true, event: event.triggerEvent || null });
  } catch {
    return NextResponse.json({ error: 'Webhook processing failed' }, { status: 400 });
  }
}

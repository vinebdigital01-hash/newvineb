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
 * Verifies the HMAC-SHA256 webhook signature when CAL_WEBHOOK_SECRET is configured.
 */
function verifyCalSignature(rawBody: string, signatureHeader: string | null): boolean {
  const secret = process.env.CAL_WEBHOOK_SECRET;
  if (!secret) return true;
  if (!signatureHeader) return false;

  const expected = crypto.createHmac('sha256', secret).update(rawBody).digest('hex');
  const provided = signatureHeader.replace(/^sha256=/i, '');
  if (provided.length !== expected.length) return false;

  return crypto.timingSafeEqual(Buffer.from(provided), Buffer.from(expected));
}

/**
 * Stores Cal.id booking events in Firestore via REST API so bookings sync alongside website leads.
 */
async function storeBookingInFirestore(event: CalWebhookBody): Promise<void> {
  const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
  const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;
  if (!projectId || !apiKey) return;

  const p = event.payload || {};
  const attendee = p.attendees?.[0];
  const docId = p.uid ? encodeURIComponent(p.uid) : `cal_${Date.now()}`;
  const url = `https://firestore.googleapis.com/v1/projects/${projectId}/databases/(default)/documents/bookings/${docId}?key=${apiKey}`;

  await fetch(url, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      fields: {
        triggerEvent: { stringValue: event.triggerEvent || 'BOOKING_CREATED' },
        uid: { stringValue: p.uid || '' },
        title: { stringValue: p.title || 'Strategy Call (45m)' },
        status: { stringValue: p.status || 'ACCEPTED' },
        startTime: { stringValue: p.startTime || '' },
        endTime: { stringValue: p.endTime || '' },
        attendeeName: { stringValue: attendee?.name || '' },
        attendeeEmail: { stringValue: attendee?.email || '' },
        attendeeTimeZone: { stringValue: attendee?.timeZone || '' },
        notes: { stringValue: p.additionalNotes || '' },
        updatedAt: { stringValue: new Date().toISOString() },
      },
    }),
  });

  if (hasFirebaseAdminConfig()) {
    try {
      const db = getAdminDb();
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

      const meetingDocId = p.uid ? `cal_${p.uid}` : `cal_${Date.now()}`;
      await db
        .collection('meetings')
        .doc(meetingDocId)
        .set(
          {
            companyId,
            title: p.title || 'Strategy Call (45m)',
            scheduledAt: p.startTime || new Date().toISOString(),
            endTime: p.endTime || null,
            status: event.triggerEvent === 'BOOKING_CANCELLED' ? 'cancelled' : 'scheduled',
            attendeeName: attendee?.name || '',
            attendeeEmail: attendee?.email || '',
            notes: p.additionalNotes || '',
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
}

/**
 * Receives real-time booking lifecycle webhooks from Cal.id (BOOKING_CREATED, RESCHEDULED, CANCELLED).
 */
export async function POST(request: Request) {
  try {
    const rawBody = await request.text();
    const signature =
      request.headers.get('x-cal-signature-256') || request.headers.get('x-hub-signature-256');

    if (!verifyCalSignature(rawBody, signature)) {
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

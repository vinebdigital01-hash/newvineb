import crypto from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';
import { FieldValue } from 'firebase-admin/firestore';
import { getAdminDb, hasFirebaseAdminConfig } from '@/lib/firebase-admin';

/**
 * Razorpay UPI AutoPay / eNACH subscription & invoice webhook handler.
 * Verifies X-Razorpay-Signature with HMAC-SHA256 in constant time.
 * Returns 503 honestly until RAZORPAY_WEBHOOK_SECRET is configured.
 */
export async function POST(request: NextRequest) {
  const secret = process.env.RAZORPAY_WEBHOOK_SECRET;
  if (!secret) {
    return NextResponse.json(
      { ok: false, error: 'RAZORPAY_WEBHOOK_NOT_CONFIGURED' },
      { status: 503 }
    );
  }
  if (!hasFirebaseAdminConfig()) {
    return NextResponse.json({ ok: false, error: 'SERVICE_UNAVAILABLE' }, { status: 503 });
  }

  const signature = request.headers.get('x-razorpay-signature') || '';
  const rawBody = await request.text();
  if (!signature || !rawBody) {
    return NextResponse.json({ error: 'MISSING_SIGNATURE' }, { status: 400 });
  }

  const expected = crypto.createHmac('sha256', secret).update(rawBody).digest('hex');
  const sigBuf = Buffer.from(signature, 'utf8');
  const expBuf = Buffer.from(expected, 'utf8');
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return NextResponse.json({ error: 'INVALID_SIGNATURE' }, { status: 401 });
  }

  try {
    const payload = JSON.parse(rawBody) as {
      event?: string;
      payload?: {
        payment?: {
          entity?: {
            id?: string;
            amount?: number;
            notes?: { invoiceId?: string; companyId?: string };
          };
        };
      };
    };

    const eventType = String(payload.event || 'unknown');
    const entity = payload.payload?.payment?.entity;
    const db = getAdminDb();

    if (
      (eventType === 'subscription.charged' || eventType === 'payment.captured') &&
      entity?.id &&
      entity.notes?.invoiceId
    ) {
      const paymentRef = db.collection('payments').doc(`rzp_${entity.id}`);
      const existing = await paymentRef.get();
      if (!existing.exists) {
        const amountInr = Math.round(Number(entity.amount || 0) / 100);
        const invRef = db.collection('invoices').doc(entity.notes.invoiceId);
        await db.runTransaction(async (tx) => {
          const invSnap = await tx.get(invRef);
          if (!invSnap.exists) return;
          const inv = invSnap.data() as Record<string, unknown>;
          const total = Number(inv.total || 0);
          const nextPaid = Number(inv.paidAmount || 0) + amountInr;
          tx.set(paymentRef, {
            companyId: String(inv.companyId || entity.notes?.companyId || ''),
            invoiceId: invRef.id,
            amountInr,
            method: 'razorpay_autopay',
            utr: entity.id,
            status: 'verified',
            verifiedAt: FieldValue.serverTimestamp(),
            createdAt: FieldValue.serverTimestamp(),
          });
          tx.update(invRef, {
            paidAmount: nextPaid,
            status: nextPaid >= total ? 'paid' : 'partial',
            updatedAt: FieldValue.serverTimestamp(),
          });
        });
      }
    }

    await db.collection('automationLogs').add({
      triggeredBy: `razorpay:${eventType}`,
      overdueMarked: 0,
      remindersSent: 0,
      dripsSent: 0,
      pendingUtrsNotified: 0,
      errors: [],
      runAt: FieldValue.serverTimestamp(),
    });

    return NextResponse.json({ ok: true, event: eventType });
  } catch (err) {
    console.error('[api/webhooks/razorpay]', err);
    return NextResponse.json({ error: 'WEBHOOK_FAILED' }, { status: 500 });
  }
}

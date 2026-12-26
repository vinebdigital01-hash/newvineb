import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { FieldValue } from 'firebase-admin/firestore';
import { requireRole } from '@/lib/auth';
import { getAdminDb, hasFirebaseAdminConfig } from '@/lib/firebase-admin';
import { verifySameOrigin } from '@/lib/validate';

async function syncProjectBalanceAfterPayment(
  adminDb: FirebaseFirestore.Firestore,
  companyId: string,
  deltaPaidInr: number
) {
  if (!companyId || deltaPaidInr <= 0) return;
  try {
    const projSnap = await adminDb
      .collection('projects')
      .where('companyId', '==', companyId)
      .limit(2)
      .get();
    // Auto-sync safely only when company has a single unambiguous project
    if (projSnap.size !== 1) return;
    const doc = projSnap.docs[0];
    const p = doc.data() as Record<string, unknown>;
    const scope = Number(p.totalScopeInr || 0);
    const prevPaid = Number(p.paidAmountInr || 0);
    const prevRem =
      typeof p.remainingAmountInr === 'number'
        ? p.remainingAmountInr
        : Math.max(0, scope - prevPaid);
    if (scope <= 0 && prevRem <= 0) return;
    const nextPaid = prevPaid + deltaPaidInr;
    const nextRem = Math.max(0, prevRem - deltaPaidInr);
    await doc.ref.update({
      paidAmountInr: nextPaid,
      remainingAmountInr: nextRem,
      ...(nextRem === 0 ? { paymentDripEnabled: false } : {}),
      updatedAt: FieldValue.serverTimestamp(),
    });
  } catch {
    // Non-blocking sync
  }
}

const VerifyActionSchema = z.discriminatedUnion('action', [
  z.object({
    action: z.literal('approve'),
    paymentId: z.string().min(1),
  }),
  z.object({
    action: z.literal('reject'),
    paymentId: z.string().min(1),
    reason: z.string().trim().max(240).optional(),
  }),
  z.object({
    action: z.literal('record_manual'),
    invoiceId: z.string().min(1),
    method: z.enum(['upi', 'bank_transfer', 'cash']),
    utrNumber: z.string().trim().min(3).max(60),
    amount: z.number().positive().max(10000000),
    notes: z.string().trim().max(240).optional(),
  }),
]);

export async function POST(req: NextRequest) {
  if (!verifySameOrigin(req)) {
    return NextResponse.json({ error: 'INVALID_ORIGIN' }, { status: 403 });
  }
  let authResult;
  try {
    authResult = await requireRole(['owner']);
  } catch {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }
  if (!hasFirebaseAdminConfig()) {
    return NextResponse.json({ error: 'SERVICE_UNAVAILABLE' }, { status: 503 });
  }
  const adminDb = getAdminDb();

  try {
    const body = await req.json();
    const parsed = VerifyActionSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Invalid payment verification payload.', issues: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const now = FieldValue.serverTimestamp();
    const data = parsed.data;

    if (data.action === 'record_manual') {
      const invRef = adminDb.collection('invoices').doc(data.invoiceId);
      const invSnap = await invRef.get();
      if (!invSnap.exists) {
        return NextResponse.json({ error: 'Invoice not found.' }, { status: 404 });
      }
      const inv = invSnap.data() as Record<string, unknown>;
      const companyId = String(inv.companyId || '');
      const invoiceNumber = String(inv.number || data.invoiceId);
      const prevPaid = Number(inv.paidAmount || 0);
      const total = Number(inv.total || 0);
      const newPaid = prevPaid + Math.round(data.amount);
      const nextStatus = newPaid >= total ? 'paid' : 'partial';

      const paymentRef = await adminDb.collection('payments').add({
        companyId,
        invoiceId: data.invoiceId,
        invoiceNumber,
        method: data.method,
        provider: data.method === 'upi' ? 'upi_direct' : 'manual_bank',
        utrNumber: data.utrNumber,
        amount: Math.round(data.amount),
        currency: 'INR',
        status: 'verified',
        notes: data.notes || null,
        verifiedBy: authResult.email || authResult.uid,
        verifiedAt: now,
        createdAt: now,
      });

      await invRef.update({
        paidAmount: newPaid,
        status: nextStatus,
        paymentVerificationStatus: 'none',
        lastPaymentUtr: data.utrNumber,
        paidAt: nextStatus === 'paid' ? now : inv.paidAt || null,
        updatedAt: now,
      });

      await syncProjectBalanceAfterPayment(adminDb, companyId, Math.round(data.amount));

      await adminDb.collection('notifications').add({
        companyId,
        type: 'payment_verified',
        title: `Payment Confirmed for ${invoiceNumber}`,
        body: `INR ${Math.round(data.amount).toLocaleString('en-IN')} (${data.utrNumber}) recorded.`,
        href: `/portal/invoices/${data.invoiceId}`,
        read: false,
        createdAt: now,
      });

      return NextResponse.json({ ok: true, paymentId: paymentRef.id, status: nextStatus });
    }

    const payRef = adminDb.collection('payments').doc(data.paymentId);
    const paySnap = await payRef.get();
    if (!paySnap.exists) {
      return NextResponse.json({ error: 'Payment record not found.' }, { status: 404 });
    }

    const pay = paySnap.data() as Record<string, unknown>;
    const invoiceId = String(pay.invoiceId || '');
    const companyId = String(pay.companyId || '');
    const invoiceNumber = String(pay.invoiceNumber || invoiceId);
    const amount = Number(pay.amount || 0);
    const utrNumber = String(pay.utrNumber || '');

    const invRef = adminDb.collection('invoices').doc(invoiceId);
    const invSnap = await invRef.get();

    if (data.action === 'approve') {
      await payRef.update({
        status: 'verified',
        verifiedBy: authResult.email || authResult.uid,
        verifiedAt: now,
      });

      if (invSnap.exists) {
        const inv = invSnap.data() as Record<string, unknown>;
        const prevPaid = Number(inv.paidAmount || 0);
        const total = Number(inv.total || 0);
        const newPaid = prevPaid + amount;
        const nextStatus = newPaid >= total ? 'paid' : 'partial';

        await invRef.update({
          paidAmount: newPaid,
          status: nextStatus,
          paymentVerificationStatus: 'none',
          lastPaymentUtr: utrNumber,
          paidAt: nextStatus === 'paid' ? now : inv.paidAt || null,
          updatedAt: now,
        });

        await syncProjectBalanceAfterPayment(adminDb, companyId, Math.round(amount));
      }

      await adminDb.collection('notifications').add({
        companyId,
        type: 'payment_verified',
        title: `Payment Verified: ${invoiceNumber}`,
        body: `Your UTR ${utrNumber} for INR ${amount.toLocaleString('en-IN')} has been verified.`,
        href: `/portal/invoices/${invoiceId}`,
        read: false,
        createdAt: now,
      });

      await adminDb.collection('activities').add({
        companyId,
        type: 'payment_verified',
        message: `Verified payment ${utrNumber} (INR ${amount.toLocaleString('en-IN')}) for ${invoiceNumber}`,
        actorUid: authResult.uid,
        createdAt: now,
      });

      return NextResponse.json({ ok: true, status: 'verified' });
    }

    // reject
    await payRef.update({
      status: 'rejected',
      rejectReason: data.reason || 'UTR could not be matched with bank statement.',
      verifiedBy: authResult.email || authResult.uid,
      verifiedAt: now,
    });

    if (invSnap.exists) {
      await invRef.update({
        paymentVerificationStatus: 'rejected',
        lastPaymentRejectReason:
          data.reason || 'UTR could not be matched with bank statement.',
        updatedAt: now,
      });
    }

    await adminDb.collection('notifications').add({
      companyId,
      type: 'payment_rejected',
      title: `UTR Needs Re-check: ${invoiceNumber}`,
      body:
        data.reason ||
        `We could not match UTR ${utrNumber}. Please re-check and resubmit.`,
      href: `/portal/invoices/${invoiceId}`,
      read: false,
      createdAt: now,
    });

    return NextResponse.json({ ok: true, status: 'rejected' });
  } catch (err) {
    console.error('[api/admin/payments/verify] Error:', err);
    return NextResponse.json({ error: 'Payment verification failed.' }, { status: 500 });
  }
}

import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { FieldValue } from 'firebase-admin/firestore';
import { verifySessionUser } from '@/lib/auth';
import { getAdminDb, hasFirebaseAdminConfig } from '@/lib/firebase-admin';
import { checkRateLimit } from '@/lib/rate-limit';
import { verifySameOrigin } from '@/lib/validate';

const SubmitUtrSchema = z.object({
  invoiceId: z.string().min(1).max(120),
  method: z.enum(['upi', 'bank_transfer']),
  utrNumber: z.string().trim().min(6, 'Enter valid UTR / transaction ID').max(50),
  paidAmount: z.number().positive().max(10000000),
  notes: z.string().trim().max(300).optional(),
});

async function notifyTelegramPayment(text: string) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) return;
  try {
    await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: chatId, text }),
    });
  } catch {
    // Non-blocking alert
  }
}

export async function POST(req: NextRequest) {
  if (!verifySameOrigin(req)) {
    return NextResponse.json({ error: 'INVALID_ORIGIN' }, { status: 403 });
  }
  if (!hasFirebaseAdminConfig()) {
    return NextResponse.json({ error: 'SERVICE_UNAVAILABLE' }, { status: 503 });
  }
  const authResult = await verifySessionUser();
  if (!authResult) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const rl = await checkRateLimit(`portal:submit-utr:${authResult.uid}`, 10, 300);
  if (!rl.allowed) {
    return NextResponse.json({ error: 'Too many requests. Please wait a few minutes.' }, { status: 429 });
  }
  const db = getAdminDb();

  try {
    const body = await req.json();
    const parsed = SubmitUtrSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Invalid payment submission.', issues: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const { invoiceId, method, utrNumber, paidAmount, notes } = parsed.data;
    const invRef = db.collection('invoices').doc(invoiceId);
    const invSnap = await invRef.get();

    if (!invSnap.exists) {
      return NextResponse.json({ error: 'Invoice not found.' }, { status: 404 });
    }

    const inv = invSnap.data() as Record<string, unknown>;
    const invCompanyId = String(inv.companyId || '');
    if (authResult.role !== 'owner' && invCompanyId !== authResult.companyId) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const status = String(inv.status || '');
    if (status === 'paid' || status === 'cancelled') {
      return NextResponse.json(
        { error: 'This invoice is already settled or cancelled.' },
        { status: 400 }
      );
    }

    const now = FieldValue.serverTimestamp();
    const invoiceNumber = String(inv.number || invoiceId);

    const paymentRef = await db.collection('payments').add({
      companyId: invCompanyId,
      invoiceId,
      invoiceNumber,
      method,
      provider: method === 'upi' ? 'upi_direct' : 'bank_neft_imps',
      utrNumber,
      amount: Math.round(paidAmount),
      currency: 'INR',
      status: 'submitted',
      notes: notes || null,
      submittedBy: authResult.email || authResult.uid,
      submittedAt: now,
      createdAt: now,
    });

    await invRef.update({
      paymentVerificationStatus: 'pending_verification',
      lastPaymentUtr: utrNumber,
      lastPaymentRejectReason: FieldValue.delete(),
      updatedAt: now,
    });

    await db.collection('activities').add({
      companyId: invCompanyId,
      type: 'payment_submitted',
      message: `Client submitted ${method.toUpperCase()} payment proof (${utrNumber}) of INR ${Math.round(
        paidAmount
      ).toLocaleString('en-IN')} for ${invoiceNumber}`,
      actorUid: authResult.uid,
      createdAt: now,
    });

    await notifyTelegramPayment(
      `New Payment UTR Submitted\nInvoice: ${invoiceNumber}\nAmount: INR ${Math.round(
        paidAmount
      ).toLocaleString('en-IN')}\nMethod: ${method.toUpperCase()}\nUTR: ${utrNumber}\nBy: ${
        authResult.email
      }`
    );

    return NextResponse.json({ ok: true, paymentId: paymentRef.id });
  } catch (err) {
    console.error('[api/portal/payments/submit-utr] Error:', err);
    return NextResponse.json({ error: 'Failed to submit payment details.' }, { status: 500 });
  }
}

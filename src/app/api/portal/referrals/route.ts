import { NextRequest, NextResponse } from 'next/server';
import { FieldValue } from 'firebase-admin/firestore';
import { z } from 'zod';
import { verifySessionUser } from '@/lib/auth';
import { getAdminDb, hasFirebaseAdminConfig } from '@/lib/firebase-admin';
import { sendTelegramAlert } from '@/lib/notifications';
import { DEFAULT_REFERRAL_CREDIT_INR, getReferralCodeForCompany } from '@/lib/referral-code';
import { verifySameOrigin } from '@/lib/validate';

const referralSchema = z
  .object({
    referredName: z.string().trim().min(2).max(120),
    referredCompany: z.string().trim().max(120).optional(),
    referredPhone: z.string().trim().min(8).max(32),
    serviceInterest: z.string().trim().max(120).optional(),
  })
  .strict();

export async function POST(request: NextRequest) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: 'INVALID_ORIGIN' }, { status: 403 });
  }
  if (!hasFirebaseAdminConfig()) {
    return NextResponse.json({ error: 'SERVICE_UNAVAILABLE' }, { status: 503 });
  }

  const user = await verifySessionUser();
  if (!user || !user.companyId) {
    return NextResponse.json({ error: 'UNAUTHORIZED' }, { status: 401 });
  }

  let parsed;
  try {
    parsed = referralSchema.safeParse(await request.json());
  } catch {
    return NextResponse.json({ error: 'INVALID_JSON' }, { status: 400 });
  }
  if (!parsed.success) {
    return NextResponse.json({ error: 'VALIDATION_ERROR' }, { status: 400 });
  }

  const db = getAdminDb();
  const compSnap = await db.collection('companies').doc(user.companyId).get();
  const referrerCompanyName = compSnap.exists
    ? String(compSnap.data()?.name || 'Client')
    : 'Client';
  const referralCode = getReferralCodeForCompany(user.companyId, referrerCompanyName);

  const docRef = await db.collection('referrals').add({
    referrerCompanyId: user.companyId,
    referrerCompanyName,
    referralCode,
    referredName: parsed.data.referredName,
    referredCompany: parsed.data.referredCompany || null,
    referredPhone: parsed.data.referredPhone,
    serviceInterest: parsed.data.serviceInterest || null,
    status: 'pending',
    creditAmountInr: DEFAULT_REFERRAL_CREDIT_INR,
    submittedByUid: user.uid,
    createdAt: FieldValue.serverTimestamp(),
    updatedAt: FieldValue.serverTimestamp(),
  });

  void sendTelegramAlert(
    `New Client Referral from ${referrerCompanyName}: ${parsed.data.referredName} (${parsed.data.referredPhone}) - ${parsed.data.serviceInterest || 'General'}`
  );

  return NextResponse.json({ ok: true, id: docRef.id, referralCode });
}

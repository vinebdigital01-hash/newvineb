import { NextRequest, NextResponse } from 'next/server';
import { FieldValue } from 'firebase-admin/firestore';
import { z } from 'zod';
import { requireRole } from '@/lib/auth';
import { getAdminDb, hasFirebaseAdminConfig } from '@/lib/firebase-admin';
import { createPortalNotification } from '@/lib/notifications';
import { verifySameOrigin } from '@/lib/validate';

const patchSchema = z
  .object({
    status: z.enum(['pending', 'onboarded', 'credited', 'declined']),
    creditAmountInr: z.number().min(0).max(100000).optional(),
  })
  .strict();

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: 'INVALID_ORIGIN' }, { status: 403 });
  }
  if (!hasFirebaseAdminConfig()) {
    return NextResponse.json({ error: 'SERVICE_UNAVAILABLE' }, { status: 503 });
  }

  try {
    await requireRole(['owner', 'sales']);
  } catch {
    return NextResponse.json({ error: 'FORBIDDEN' }, { status: 403 });
  }

  let parsed;
  try {
    parsed = patchSchema.safeParse(await request.json());
  } catch {
    return NextResponse.json({ error: 'INVALID_JSON' }, { status: 400 });
  }
  if (!parsed.success) {
    return NextResponse.json({ error: 'VALIDATION_ERROR' }, { status: 400 });
  }

  const { id } = await context.params;
  const ref = getAdminDb().collection('referrals').doc(id);
  const snap = await ref.get();
  if (!snap.exists) {
    return NextResponse.json({ error: 'NOT_FOUND' }, { status: 404 });
  }

  const prev = snap.data() as Record<string, unknown>;
  const updates: Record<string, unknown> = {
    status: parsed.data.status,
    updatedAt: FieldValue.serverTimestamp(),
  };
  const finalCredit =
    typeof parsed.data.creditAmountInr === 'number'
      ? Math.round(parsed.data.creditAmountInr)
      : Number(prev.creditAmountInr || 0);
  if (typeof parsed.data.creditAmountInr === 'number') {
    updates.creditAmountInr = finalCredit;
  }

  await ref.update(updates);

  const referrerCompanyId = String(prev.referrerCompanyId || '');
  if (referrerCompanyId && parsed.data.status === 'credited') {
    await createPortalNotification({
      companyId: referrerCompanyId,
      type: 'referral_credited',
      title: `Referral Credit Unlocked: INR ${finalCredit.toLocaleString('en-IN')}`,
      body: `Your referral (${String(prev.referredName || 'contact')}) has been credited to your wallet.`,
      href: '/portal/referrals',
    });
  }

  return NextResponse.json({ ok: true });
}

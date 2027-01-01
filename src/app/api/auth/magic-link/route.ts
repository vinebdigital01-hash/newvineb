import crypto from 'node:crypto';
import { NextResponse, type NextRequest } from 'next/server';
import { FieldValue, Timestamp } from 'firebase-admin/firestore';
import { z } from 'zod';
import { buildMagicLinkEmail } from '@/lib/email-templates';
import { getAdminAuth, getAdminDb, hasFirebaseAdminConfig } from '@/lib/firebase-admin';
import { sendResendEmail } from '@/lib/notifications';
import { checkRateLimit } from '@/lib/rate-limit';
import { getClientIp, verifySameOrigin } from '@/lib/validate';

const magicRequestSchema = z
  .object({
    email: z.string().trim().email().max(160),
  })
  .strict();

const GENERIC_OK = {
  ok: true,
  message: 'If an active client portal account matches that email, a one-tap sign-in link has been sent (valid for 15 minutes).',
};

export async function POST(request: NextRequest) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: 'INVALID_ORIGIN' }, { status: 403 });
  }
  if (!hasFirebaseAdminConfig()) {
    return NextResponse.json({ error: 'SERVICE_UNAVAILABLE' }, { status: 503 });
  }

  const ip = getClientIp(request);
  let parsed;
  try {
    parsed = magicRequestSchema.safeParse(await request.json());
  } catch {
    return NextResponse.json({ error: 'INVALID_JSON' }, { status: 400 });
  }
  if (!parsed.success) {
    return NextResponse.json({ error: 'VALIDATION_ERROR' }, { status: 400 });
  }

  const email = parsed.data.email.toLowerCase();
  const rl = await checkRateLimit(`auth:magic:${ip}:${email}`, 5, 600);
  if (!rl.allowed) {
    return NextResponse.json(
      { error: 'RATE_LIMITED', message: 'Please wait a few minutes before requesting another link.' },
      { status: 429 }
    );
  }

  try {
    const auth = getAdminAuth();
    const userRecord = await auth.getUserByEmail(email).catch(() => null);

    // Restrict passwordless magic links strictly to non-privileged client accounts
    // to keep owner/staff CRM accounts protected by password login.
    const role =
      userRecord?.customClaims && typeof userRecord.customClaims.role === 'string'
        ? userRecord.customClaims.role
        : 'client';
    if (!userRecord || userRecord.disabled || role !== 'client') {
      return NextResponse.json(GENERIC_OK);
    }

    const rawToken = crypto.randomBytes(32).toString('hex');
    const tokenHash = crypto.createHash('sha256').update(rawToken).digest('hex');

    await getAdminDb()
      .collection('magic_links')
      .doc(tokenHash)
      .set({
        uid: userRecord.uid,
        email,
        used: false,
        expiresAt: Timestamp.fromMillis(Date.now() + 15 * 60 * 1000),
        createdAt: FieldValue.serverTimestamp(),
      });

    const origin =
      process.env.NODE_ENV === 'production'
        ? 'https://vinebdigital.com'
        : request.headers.get('origin') || 'https://vinebdigital.com';
    const magicUrl = `${origin}/portal/magic?token=${rawToken}`;
    const emailPayload = buildMagicLinkEmail({
      recipientName: userRecord.displayName || undefined,
      magicUrl,
    });

    await sendResendEmail({
      to: email,
      subject: emailPayload.subject,
      html: emailPayload.html,
      text: emailPayload.text,
      logMeta: { template: 'portal_magic_link' },
    });

    return NextResponse.json(GENERIC_OK);
  } catch (err) {
    console.error('[api/auth/magic-link]', err);
    return NextResponse.json(GENERIC_OK);
  }
}

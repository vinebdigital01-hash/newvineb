import crypto from 'node:crypto';
import { NextResponse, type NextRequest } from 'next/server';
import { FieldValue, Timestamp } from 'firebase-admin/firestore';
import { z } from 'zod';
import { verifySessionUser } from '@/lib/auth';
import { getAdminDb, hasFirebaseAdminConfig } from '@/lib/firebase-admin';
import { checkRateLimit } from '@/lib/rate-limit';
import { SITE_CONFIG } from '@/lib/site-config';
import { verifySameOrigin } from '@/lib/validate';

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

const inviteSchema = z
  .object({
    email: z.string().trim().email().max(160),
    name: z.string().trim().min(2).max(120).optional(),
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

  const rl = await checkRateLimit(`portal:team-invite:${user.companyId}:${user.uid}`, 5, 3600);
  if (!rl.allowed) {
    return NextResponse.json(
      { error: 'Too many invites sent recently. Please try again later.' },
      { status: 429 }
    );
  }

  let parsed;
  try {
    parsed = inviteSchema.safeParse(await request.json());
  } catch {
    return NextResponse.json({ error: 'INVALID_JSON' }, { status: 400 });
  }
  if (!parsed.success) {
    return NextResponse.json({ error: 'Please enter a valid colleague email.' }, { status: 400 });
  }

  const email = parsed.data.email.toLowerCase();
  const token = crypto.randomBytes(32).toString('hex');
  const expiresAt = Timestamp.fromMillis(Date.now() + 7 * 24 * 60 * 60 * 1000);
  const inviteUrl = `${SITE_CONFIG.domain}/portal/invite?token=${token}`;

  try {
    const db = getAdminDb();
    await db.collection('invites').add({
      email,
      name: parsed.data.name || email.split('@')[0],
      companyId: user.companyId,
      role: 'client',
      token,
      used: false,
      invitedByUid: user.uid,
      invitedByEmail: user.email,
      expiresAt,
      createdAt: FieldValue.serverTimestamp(),
    });

    await db.collection('activities').add({
      companyId: user.companyId,
      actorId: user.uid,
      action: 'client_team_invited',
      entity: 'invite',
      meta: { email },
      createdAt: FieldValue.serverTimestamp(),
    });

    const apiKey = process.env.RESEND_API_KEY;
    const isDomainVerified = process.env.RESEND_DOMAIN_VERIFIED !== 'false';
    let emailed = false;
    if (apiKey && isDomainVerified) {
      const fromAddress =
        process.env.RESEND_FROM_EMAIL || `${SITE_CONFIG.brandName} <hello@vinebdigital.com>`;
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromAddress,
          to: [email],
          subject: `You're invited to the ${SITE_CONFIG.brandName} Client Portal`,
          html: `<div style="font-family:Arial,sans-serif;max-width:520px;margin:0 auto;padding:24px;background:#ffffff;color:#0F172A;border:1px solid #E2E8F0;border-radius:12px;">
            <h2 style="margin:0 0 12px;font-size:20px;">Client Portal Invitation</h2>
            <p style="font-size:14px;line-height:1.6;color:#334155;">${escapeHtml(user.name || user.email)} invited you to access your company workspace on ${escapeHtml(SITE_CONFIG.brandName)} (projects, invoices, reports &amp; approvals).</p>
            <p style="margin:20px 0;"><a href="${inviteUrl}" style="display:inline-block;background:#0891B2;color:#ffffff;font-weight:600;text-decoration:none;padding:10px 18px;border-radius:8px;font-size:14px;">Accept Invite &amp; Set Password</a></p>
            <p style="font-size:12px;color:#64748B;">This link expires in 7 days. Regards, Vine B Digital Team.</p>
          </div>`,
        }),
      });
      emailed = res.ok;
    }

    return NextResponse.json({ ok: true, emailed, inviteUrl });
  } catch {
    return NextResponse.json({ error: 'INVITE_CREATE_FAILED' }, { status: 500 });
  }
}

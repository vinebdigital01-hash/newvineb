import crypto from 'node:crypto';
import { NextResponse, type NextRequest } from 'next/server';
import { FieldValue } from 'firebase-admin/firestore';
import { z } from 'zod';
import { getAdminAuth, getAdminDb, hasFirebaseAdminConfig } from '@/lib/firebase-admin';
import {
  MAGIC_PROOF_COOKIE_NAME,
  MAGIC_PROOF_TTL_SECONDS,
  signMagicProof,
} from '@/lib/magic-proof';
import { checkRateLimit } from '@/lib/rate-limit';
import { getClientIp, verifySameOrigin } from '@/lib/validate';

const acceptSchema = z
  .object({
    token: z.string().trim().regex(/^[a-f0-9]{64}$/),
  })
  .strict();

export async function POST(request: NextRequest) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: 'INVALID_ORIGIN' }, { status: 403 });
  }
  if (!hasFirebaseAdminConfig()) {
    return NextResponse.json({ error: 'SERVICE_UNAVAILABLE' }, { status: 503 });
  }

  const ip = getClientIp(request);
  const rl = await checkRateLimit(`auth:magic-accept:${ip}`, 15, 300);
  if (!rl.allowed) {
    return NextResponse.json({ error: 'RATE_LIMITED' }, { status: 429 });
  }

  let parsed;
  try {
    parsed = acceptSchema.safeParse(await request.json());
  } catch {
    return NextResponse.json({ error: 'INVALID_JSON' }, { status: 400 });
  }
  if (!parsed.success) {
    return NextResponse.json({ error: 'INVALID_TOKEN' }, { status: 400 });
  }

  const tokenHash = crypto.createHash('sha256').update(parsed.data.token).digest('hex');
  const db = getAdminDb();
  const docRef = db.collection('magic_links').doc(tokenHash);

  try {
    let rejectReason: 'not_found' | 'already_used' | 'expired' | 'missing_uid' | null = null;
    const uid = await db.runTransaction(async (tx) => {
      const snap = await tx.get(docRef);
      if (!snap.exists) {
        rejectReason = 'not_found';
        return null;
      }
      const d = snap.data() as Record<string, unknown>;
      if (d.used === true) {
        rejectReason = 'already_used';
        return null;
      }
      const expiresAt = d.expiresAt as { toMillis?: () => number } | undefined;
      if (!expiresAt?.toMillis || expiresAt.toMillis() < Date.now()) {
        rejectReason = 'expired';
        return null;
      }
      const targetUid = String(d.uid || '');
      if (!targetUid) {
        rejectReason = 'missing_uid';
        return null;
      }
      return targetUid;
    });

    if (!uid) {
      console.warn('[api/auth/magic-accept] rejected', { reason: rejectReason });
      return NextResponse.json(
        { error: 'EXPIRED_OR_USED', message: 'This sign-in link has expired or was already used. Request a fresh link.' },
        { status: 401 }
      );
    }

    const auth = getAdminAuth();
    const userRecord = await auth.getUser(uid).catch(() => null);
    const role =
      userRecord?.customClaims && typeof userRecord.customClaims.role === 'string'
        ? userRecord.customClaims.role
        : 'client';
    if (!userRecord || userRecord.disabled || role !== 'client') {
      console.warn('[api/auth/magic-accept] rejected', { reason: 'ineligible_account' });
      return NextResponse.json(
        { error: 'EXPIRED_OR_USED', message: 'This sign-in link is unavailable. Please sign in with your password.' },
        { status: 401 }
      );
    }

    const consumed = await db.runTransaction(async (tx) => {
      const snap = await tx.get(docRef);
      if (!snap.exists) return false;
      const d = snap.data() as Record<string, unknown>;
      if (d.used === true) return false;
      const expiresAt = d.expiresAt as { toMillis?: () => number } | undefined;
      if (!expiresAt?.toMillis || expiresAt.toMillis() < Date.now()) return false;
      tx.update(docRef, {
        used: true,
        usedAt: FieldValue.serverTimestamp(),
      });
      return true;
    });

    if (!consumed) {
      console.warn('[api/auth/magic-accept] rejected', { reason: 'race_already_used' });
      return NextResponse.json(
        { error: 'EXPIRED_OR_USED', message: 'This sign-in link has expired or was already used. Request a fresh link.' },
        { status: 401 }
      );
    }

    const customToken = await auth.createCustomToken(uid);
    const magicProof = signMagicProof(uid);
    const response = NextResponse.json({ ok: true, customToken });

    if (magicProof) {
      response.cookies.set({
        name: MAGIC_PROOF_COOKIE_NAME,
        value: magicProof,
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        path: '/',
        maxAge: MAGIC_PROOF_TTL_SECONDS,
      });
    }

    return response;
  } catch (err) {
    console.error('[api/auth/magic-accept]', err);
    return NextResponse.json({ error: 'AUTH_FAILED' }, { status: 500 });
  }
}

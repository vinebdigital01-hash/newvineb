import crypto from 'node:crypto';
import { NextResponse, type NextRequest } from 'next/server';
import { FieldValue } from 'firebase-admin/firestore';
import { z } from 'zod';
import { getAdminAuth, getAdminDb, hasFirebaseAdminConfig } from '@/lib/firebase-admin';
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
    const uid = await db.runTransaction(async (tx) => {
      const snap = await tx.get(docRef);
      if (!snap.exists) return null;
      const d = snap.data() as Record<string, unknown>;
      if (d.used === true) return null;
      const expiresAt = d.expiresAt as { toMillis?: () => number } | undefined;
      if (!expiresAt?.toMillis || expiresAt.toMillis() < Date.now()) return null;
      tx.update(docRef, {
        used: true,
        usedAt: FieldValue.serverTimestamp(),
      });
      return String(d.uid || '');
    });

    if (!uid) {
      return NextResponse.json(
        { error: 'EXPIRED_OR_USED', message: 'This sign-in link has expired or was already used. Request a fresh link.' },
        { status: 401 }
      );
    }

    const customToken = await getAdminAuth().createCustomToken(uid);
    return NextResponse.json({ ok: true, customToken });
  } catch (err) {
    console.error('[api/auth/magic-accept]', err);
    return NextResponse.json({ error: 'AUTH_FAILED' }, { status: 500 });
  }
}

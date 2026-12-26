import { NextResponse, type NextRequest } from 'next/server';
import {
  ADMIN_ROLES,
  SESSION_COOKIE_NAME,
  SESSION_DURATION_MS,
  createSessionCookieFromIdToken,
  verifySessionUser,
} from '@/lib/auth';
import { getAdminAuth, hasFirebaseAdminConfig } from '@/lib/firebase-admin';
import { MAGIC_PROOF_COOKIE_NAME, verifyMagicProof } from '@/lib/magic-proof';
import { checkRateLimit } from '@/lib/rate-limit';
import { getClientIp, sessionCreateSchema, verifySameOrigin } from '@/lib/validate';

async function verifyTurnstileIfConfigured(token: string | undefined, ip: string): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
  if (!secret || !siteKey) return true;
  if (!token) return false;
  try {
    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ secret, response: token, remoteip: ip }),
    });
    const data = (await res.json()) as { success?: boolean };
    return Boolean(data.success);
  } catch {
    return false;
  }
}

export async function GET() {
  try {
    const user = await verifySessionUser();
    if (!user) {
      return NextResponse.json({ authenticated: false }, { status: 401 });
    }
    return NextResponse.json({ authenticated: true, user });
  } catch (err) {
    console.error('[auth/session GET]', err);
    return NextResponse.json({ authenticated: false, error: 'SERVER_ERROR' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: 'INVALID_ORIGIN' }, { status: 403 });
  }

  if (!hasFirebaseAdminConfig()) {
    return NextResponse.json({ error: 'AUTH_NOT_CONFIGURED' }, { status: 503 });
  }

  const ip = getClientIp(request);
  const rl = await checkRateLimit(`auth:session:${ip}`, 15, 300);
  if (!rl.allowed) {
    return NextResponse.json({ error: 'RATE_LIMITED' }, { status: 429 });
  }

  let parsed;
  try {
    const raw = await request.json();
    parsed = sessionCreateSchema.safeParse(raw);
  } catch {
    return NextResponse.json({ error: 'INVALID_JSON' }, { status: 400 });
  }

  if (!parsed.success) {
    return NextResponse.json({ error: 'VALIDATION_ERROR' }, { status: 400 });
  }

  const { idToken, turnstileToken, scope } = parsed.data;
  const magicProofCookie = request.cookies.get(MAGIC_PROOF_COOKIE_NAME)?.value;
  try {
    const auth = getAdminAuth();
    const decoded = await auth.verifyIdToken(idToken, true);
    const role = (typeof decoded.role === 'string' ? decoded.role : 'client') as string;

    const hasValidMagicProof =
      scope === 'portal' &&
      role === 'client' &&
      verifyMagicProof(magicProofCookie, decoded.uid);

    if (!hasValidMagicProof) {
      const turnstileOk = await verifyTurnstileIfConfigured(turnstileToken, ip);
      if (!turnstileOk) {
        return NextResponse.json({ error: 'CAPTCHA_FAILED' }, { status: 400 });
      }
    }

    if (scope === 'admin' && !ADMIN_ROLES.includes(role as (typeof ADMIN_ROLES)[number])) {
      return NextResponse.json({ error: 'INVALID_CREDENTIALS' }, { status: 401 });
    }

    const sessionCookie = await createSessionCookieFromIdToken(idToken);
    const response = NextResponse.json({
      ok: true,
      role,
      redirectTo: scope === 'admin' ? '/admin/dashboard' : '/portal/dashboard',
    });

    response.cookies.set({
      name: SESSION_COOKIE_NAME,
      value: sessionCookie,
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: Math.floor(SESSION_DURATION_MS / 1000),
    });

    if (magicProofCookie) {
      response.cookies.set({
        name: MAGIC_PROOF_COOKIE_NAME,
        value: '',
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        path: '/',
        maxAge: 0,
      });
    }

    return response;
  } catch (err) {
    console.error('[auth/session POST]', err);
    return NextResponse.json({ error: 'INVALID_CREDENTIALS' }, { status: 401 });
  }
}

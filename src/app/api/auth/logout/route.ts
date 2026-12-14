import { NextResponse, type NextRequest } from 'next/server';
import { SESSION_COOKIE_NAME, revokeUserSessions, verifySessionUser } from '@/lib/auth';
import { verifySameOrigin } from '@/lib/validate';

export async function POST(request: NextRequest) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: 'INVALID_ORIGIN' }, { status: 403 });
  }

  const user = await verifySessionUser();
  if (user) {
    try {
      await revokeUserSessions(user.uid);
    } catch {
      // Proceed to clear cookie even if revocation call fails
    }
  }

  const response = NextResponse.json({ ok: true });
  response.cookies.set({
    name: SESSION_COOKIE_NAME,
    value: '',
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 0,
  });

  return response;
}

import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const SESSION_COOKIE_NAME = '__session';

const PUBLIC_PORTAL_ROUTES = new Set(['/portal/login', '/portal/invite']);
const PUBLIC_ADMIN_ROUTES = new Set(['/admin/login']);

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const sessionCookie = request.cookies.get(SESSION_COOKIE_NAME)?.value;

  if (pathname.startsWith('/portal')) {
    if (PUBLIC_PORTAL_ROUTES.has(pathname)) {
      return NextResponse.next();
    }
    if (!sessionCookie) {
      const loginUrl = new URL('/portal/login', request.url);
      loginUrl.searchParams.set('next', pathname);
      return NextResponse.redirect(loginUrl);
    }
  }

  if (pathname.startsWith('/admin')) {
    if (PUBLIC_ADMIN_ROUTES.has(pathname)) {
      return NextResponse.next();
    }
    if (!sessionCookie) {
      const loginUrl = new URL('/admin/login', request.url);
      loginUrl.searchParams.set('next', pathname);
      return NextResponse.redirect(loginUrl);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/portal/:path*', '/admin/:path*'],
};

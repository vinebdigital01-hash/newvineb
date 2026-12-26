import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const SESSION_COOKIE_NAME = '__session';

const PUBLIC_PORTAL_ROUTES = new Set(['/portal/login', '/portal/invite', '/portal/magic']);
const PUBLIC_ADMIN_ROUTES = new Set(['/admin/login']);

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const host = (request.headers.get('host') || '').toLowerCase();
  const isPortalSubdomain = host.startsWith('portal.');
  const sessionCookie = request.cookies.get(SESSION_COOKIE_NAME)?.value;

  // Support dedicated portal.vinebdigital.com subdomain without breaking /portal/* paths
  if (
    isPortalSubdomain &&
    !pathname.startsWith('/portal') &&
    !pathname.startsWith('/api') &&
    !pathname.startsWith('/_next') &&
    !pathname.startsWith('/icon') &&
    !pathname.startsWith('/apple-icon') &&
    pathname !== '/favicon.ico'
  ) {
    const mappedPath = pathname === '/' ? '/portal/dashboard' : `/portal${pathname}`;
    if (!PUBLIC_PORTAL_ROUTES.has(mappedPath) && !sessionCookie) {
      const loginUrl = new URL('/portal/login', request.url);
      loginUrl.searchParams.set('next', mappedPath);
      return NextResponse.redirect(loginUrl);
    }
    const rewriteUrl = request.nextUrl.clone();
    rewriteUrl.pathname = mappedPath;
    const res = NextResponse.rewrite(rewriteUrl);
    res.headers.set('X-Robots-Tag', 'noindex, nofollow');
    return res;
  }

  if (pathname.startsWith('/portal')) {
    if (pathname === '/portal/manifest.webmanifest' || PUBLIC_PORTAL_ROUTES.has(pathname)) {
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
  matcher: [
    '/',
    '/dashboard',
    '/services',
    '/projects',
    '/invoices/:path*',
    '/proposals',
    '/tasks',
    '/documents',
    '/meetings',
    '/support/:path*',
    '/vault',
    '/reports',
    '/leads',
    '/marketplace-tracker',
    '/referrals',
    '/settings',
    '/notifications',
    '/login',
    '/invite',
    '/portal/:path*',
    '/admin/:path*',
  ],
};

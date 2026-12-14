import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { getAdminAuth, hasFirebaseAdminConfig } from './firebase-admin';

export type UserRole = 'owner' | 'sales' | 'developer' | 'manager' | 'client';
export type AdminRole = Exclude<UserRole, 'client'>;

export const ADMIN_ROLES: AdminRole[] = ['owner', 'sales', 'developer', 'manager'];
export const SESSION_COOKIE_NAME = '__session';
export const SESSION_DURATION_MS = 14 * 24 * 60 * 60 * 1000; // 14 days

export interface SessionUser {
  uid: string;
  email: string;
  name?: string;
  role: UserRole;
  companyId?: string;
  assignedCompanyIds?: string[];
  emailVerified: boolean;
}

const VALID_ROLES = new Set<UserRole>(['owner', 'sales', 'developer', 'manager', 'client']);

function parseRole(raw: unknown): UserRole {
  if (typeof raw === 'string' && VALID_ROLES.has(raw as UserRole)) {
    return raw as UserRole;
  }
  return 'client';
}

export async function createSessionCookieFromIdToken(idToken: string): Promise<string> {
  const auth = getAdminAuth();
  return auth.createSessionCookie(idToken, { expiresIn: SESSION_DURATION_MS });
}

export async function verifySessionUser(): Promise<SessionUser | null> {
  if (!hasFirebaseAdminConfig()) return null;

  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (!sessionCookie) return null;

  try {
    const auth = getAdminAuth();
    // checkRevoked = true ensures password/role changes log out all devices immediately
    const decoded = await auth.verifySessionCookie(sessionCookie, true);
    const role = parseRole(decoded.role);
    const assigned = Array.isArray(decoded.assignedCompanyIds)
      ? decoded.assignedCompanyIds.filter((v): v is string => typeof v === 'string')
      : undefined;

    return {
      uid: decoded.uid,
      email: decoded.email || '',
      name: typeof decoded.name === 'string' ? decoded.name : undefined,
      role,
      companyId: typeof decoded.companyId === 'string' ? decoded.companyId : undefined,
      assignedCompanyIds: assigned,
      emailVerified: Boolean(decoded.email_verified),
    };
  } catch {
    return null;
  }
}

export async function requirePortalSession(): Promise<SessionUser> {
  const user = await verifySessionUser();
  if (!user) {
    redirect('/portal/login');
  }
  return user;
}

export async function requireAdminSession(): Promise<SessionUser> {
  const user = await verifySessionUser();
  if (!user || user.role === 'client') {
    redirect('/admin/login');
  }
  return user;
}

export async function requireRole(allowedRoles: UserRole[]): Promise<SessionUser> {
  const user = await verifySessionUser();
  if (!user || !allowedRoles.includes(user.role)) {
    throw new Error('FORBIDDEN');
  }
  return user;
}

export async function revokeUserSessions(uid: string): Promise<void> {
  const auth = getAdminAuth();
  await auth.revokeRefreshTokens(uid);
}

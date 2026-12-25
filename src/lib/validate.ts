import { z } from 'zod';
import type { NextRequest } from 'next/server';

export const sessionCreateSchema = z
  .object({
    idToken: z.string().min(20).max(4096),
    turnstileToken: z.string().optional(),
    scope: z.enum(['portal', 'admin']).default('portal'),
  })
  .strict();

export const inviteAcceptSchema = z
  .object({
    token: z.string().min(16).max(256),
    password: z
      .string()
      .min(8, 'Password must be at least 8 characters')
      .max(128, 'Password too long'),
    name: z.string().trim().min(2).max(100).optional(),
  })
  .strict();

export function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    return forwarded.split(',')[0].trim();
  }
  return request.headers.get('x-real-ip') || 'unknown';
}

export function verifySameOrigin(request: NextRequest): boolean {
  const fetchSite = request.headers.get('sec-fetch-site');
  if (fetchSite === 'cross-site') return false;

  const origin = request.headers.get('origin');
  const host = request.headers.get('host');
  if (!origin || !host) return true;
  try {
    const originHost = new URL(origin).host;
    return originHost === host;
  } catch {
    return false;
  }
}

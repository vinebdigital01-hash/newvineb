import { NextResponse, type NextRequest } from 'next/server';
import { FieldValue } from 'firebase-admin/firestore';
import { z } from 'zod';
import { verifySessionUser } from '@/lib/auth';
import { getAdminDb, hasFirebaseAdminConfig } from '@/lib/firebase-admin';
import { checkRateLimit } from '@/lib/rate-limit';
import { verifySameOrigin } from '@/lib/validate';

const settingsSchema = z
  .object({
    contactPerson: z.string().trim().min(2).max(100).optional(),
    phone: z.string().trim().max(25).optional(),
    whatsapp: z.string().trim().max(25).optional(),
    city: z.string().trim().max(80).optional(),
    gstin: z
      .string()
      .trim()
      .max(20)
      .regex(/^[A-Za-z0-9]*$/, 'GSTIN must be alphanumeric')
      .optional(),
  })
  .strict();

export async function PATCH(request: NextRequest) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: 'INVALID_ORIGIN' }, { status: 403 });
  }

  const user = await verifySessionUser();
  if (!user || !user.companyId) {
    return NextResponse.json({ error: 'UNAUTHORIZED' }, { status: 401 });
  }
  if (!hasFirebaseAdminConfig()) {
    return NextResponse.json({ error: 'SERVICE_UNAVAILABLE' }, { status: 503 });
  }

  const rl = await checkRateLimit(`portal:settings:${user.uid}`, 10, 300);
  if (!rl.allowed) {
    return NextResponse.json({ error: 'RATE_LIMITED' }, { status: 429 });
  }

  let parsed;
  try {
    parsed = settingsSchema.safeParse(await request.json());
  } catch {
    return NextResponse.json({ error: 'INVALID_JSON' }, { status: 400 });
  }
  if (!parsed.success) {
    return NextResponse.json({ error: 'VALIDATION_ERROR' }, { status: 400 });
  }

  const db = getAdminDb();
  const updates: Record<string, unknown> = { updatedAt: FieldValue.serverTimestamp() };
  if (parsed.data.contactPerson !== undefined) updates.contactPerson = parsed.data.contactPerson;
  if (parsed.data.phone !== undefined) updates.phone = parsed.data.phone;
  if (parsed.data.whatsapp !== undefined) updates.whatsapp = parsed.data.whatsapp;
  if (parsed.data.city !== undefined) updates.city = parsed.data.city;
  if (parsed.data.gstin !== undefined) updates.gstin = parsed.data.gstin.toUpperCase();

  await db.collection('companies').doc(user.companyId).update(updates);

  await db.collection('activities').add({
    companyId: user.companyId,
    actorId: user.uid,
    action: 'company_settings_updated',
    entity: 'company',
    meta: { fields: Object.keys(parsed.data) },
    createdAt: FieldValue.serverTimestamp(),
  });

  return NextResponse.json({ ok: true });
}

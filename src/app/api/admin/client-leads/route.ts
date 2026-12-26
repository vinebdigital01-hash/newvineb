import { NextRequest, NextResponse } from 'next/server';
import { FieldValue } from 'firebase-admin/firestore';
import { z } from 'zod';
import { requireRole } from '@/lib/auth';
import { getAdminDb, hasFirebaseAdminConfig } from '@/lib/firebase-admin';
import { createPortalNotification } from '@/lib/notifications';
import { verifySameOrigin } from '@/lib/validate';

const createLeadSchema = z
  .object({
    companyId: z.string().trim().min(1).max(120),
    name: z.string().trim().min(1).max(120),
    phone: z.string().trim().min(6).max(32),
    email: z.string().trim().email().max(160).optional().or(z.literal('')),
    source: z.string().trim().min(1).max(80).default('Meta Ads'),
    costInr: z.number().min(0).max(1000000).optional(),
    notes: z.string().trim().max(1000).optional(),
  })
  .strict();

export async function POST(request: NextRequest) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: 'INVALID_ORIGIN' }, { status: 403 });
  }
  if (!hasFirebaseAdminConfig()) {
    return NextResponse.json({ error: 'SERVICE_UNAVAILABLE' }, { status: 503 });
  }

  let actor;
  try {
    actor = await requireRole(['owner', 'sales', 'manager']);
  } catch {
    return NextResponse.json({ error: 'FORBIDDEN' }, { status: 403 });
  }

  let parsed;
  try {
    parsed = createLeadSchema.safeParse(await request.json());
  } catch {
    return NextResponse.json({ error: 'INVALID_JSON' }, { status: 400 });
  }
  if (!parsed.success) {
    return NextResponse.json({ error: 'VALIDATION_ERROR' }, { status: 400 });
  }

  const db = getAdminDb();
  const compSnap = await db.collection('companies').doc(parsed.data.companyId).get();
  if (!compSnap.exists) {
    return NextResponse.json({ error: 'COMPANY_NOT_FOUND' }, { status: 404 });
  }

  const docRef = await db.collection('client_leads').add({
    companyId: parsed.data.companyId,
    name: parsed.data.name,
    phone: parsed.data.phone,
    email: parsed.data.email || null,
    source: parsed.data.source,
    costInr: typeof parsed.data.costInr === 'number' ? Math.round(parsed.data.costInr) : null,
    status: 'new',
    notes: parsed.data.notes || '',
    addedByUid: actor.uid,
    createdAt: FieldValue.serverTimestamp(),
    updatedAt: FieldValue.serverTimestamp(),
  });

  await createPortalNotification({
    companyId: parsed.data.companyId,
    type: 'new_client_lead',
    title: `New Lead: ${parsed.data.name}`,
    body: `${parsed.data.source} lead added to your Lead Inbox.`,
    href: '/portal/leads',
  });

  return NextResponse.json({ ok: true, id: docRef.id });
}

export async function DELETE(request: NextRequest) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: 'INVALID_ORIGIN' }, { status: 403 });
  }
  if (!hasFirebaseAdminConfig()) {
    return NextResponse.json({ error: 'SERVICE_UNAVAILABLE' }, { status: 503 });
  }

  try {
    await requireRole(['owner', 'sales', 'manager']);
  } catch {
    return NextResponse.json({ error: 'FORBIDDEN' }, { status: 403 });
  }

  const id = request.nextUrl.searchParams.get('id')?.trim();
  if (!id) {
    return NextResponse.json({ error: 'MISSING_ID' }, { status: 400 });
  }

  await getAdminDb().collection('client_leads').doc(id).delete();
  return NextResponse.json({ ok: true });
}

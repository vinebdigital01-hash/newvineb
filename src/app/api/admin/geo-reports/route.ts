import { NextRequest, NextResponse } from 'next/server';
import { FieldValue } from 'firebase-admin/firestore';
import { z } from 'zod';
import { requireRole } from '@/lib/auth';
import { getAdminDb, hasFirebaseAdminConfig } from '@/lib/firebase-admin';
import { verifySameOrigin } from '@/lib/validate';

const geoSchema = z
  .object({
    companyId: z.string().trim().min(1).max(120),
    month: z.string().trim().min(2).max(40),
    promptQuery: z.string().trim().min(3).max(240),
    chatgptCited: z.boolean().default(false),
    perplexityCited: z.boolean().default(false),
    googleAiCited: z.boolean().default(false),
    geminiCited: z.boolean().default(false),
    competitorsCited: z.string().trim().max(300).optional(),
    notes: z.string().trim().max(600).optional(),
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
    actor = await requireRole(['owner', 'manager', 'developer']);
  } catch {
    return NextResponse.json({ error: 'FORBIDDEN' }, { status: 403 });
  }

  let parsed;
  try {
    parsed = geoSchema.safeParse(await request.json());
  } catch {
    return NextResponse.json({ error: 'INVALID_JSON' }, { status: 400 });
  }
  if (!parsed.success) {
    return NextResponse.json({ error: 'VALIDATION_ERROR' }, { status: 400 });
  }

  const ref = await getAdminDb().collection('geo_reports').add({
    ...parsed.data,
    competitorsCited: parsed.data.competitorsCited || null,
    notes: parsed.data.notes || null,
    checkedByUid: actor.uid,
    checkedAt: FieldValue.serverTimestamp(),
    createdAt: FieldValue.serverTimestamp(),
  });

  return NextResponse.json({ ok: true, id: ref.id });
}

export async function DELETE(request: NextRequest) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: 'INVALID_ORIGIN' }, { status: 403 });
  }
  if (!hasFirebaseAdminConfig()) {
    return NextResponse.json({ error: 'SERVICE_UNAVAILABLE' }, { status: 503 });
  }

  try {
    await requireRole(['owner', 'manager', 'developer']);
  } catch {
    return NextResponse.json({ error: 'FORBIDDEN' }, { status: 403 });
  }

  const id = request.nextUrl.searchParams.get('id')?.trim();
  if (!id) {
    return NextResponse.json({ error: 'MISSING_ID' }, { status: 400 });
  }

  await getAdminDb().collection('geo_reports').doc(id).delete();
  return NextResponse.json({ ok: true });
}

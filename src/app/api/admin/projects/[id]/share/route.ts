import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { requireRole } from '@/lib/auth';
import { getAdminDb, hasFirebaseAdminConfig } from '@/lib/firebase-admin';
import { createProjectShareLink, revokeProjectShareLinks } from '@/lib/share-links';
import { verifySameOrigin } from '@/lib/validate';

const createSchema = z
  .object({
    ttlDays: z.number().int().min(1).max(30).optional(),
  })
  .strict();

export async function POST(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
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

  const { id } = await context.params;
  let parsed = { success: true as const, data: { ttlDays: 7 as number | undefined } };
  try {
    const rawText = await request.text();
    if (rawText.trim()) {
      const check = createSchema.safeParse(JSON.parse(rawText));
      if (!check.success) {
        return NextResponse.json({ error: 'VALIDATION_ERROR' }, { status: 400 });
      }
      parsed = { success: true, data: { ttlDays: check.data.ttlDays ?? 7 } };
    }
  } catch {
    return NextResponse.json({ error: 'INVALID_JSON' }, { status: 400 });
  }

  const projSnap = await getAdminDb().collection('projects').doc(id).get();
  if (!projSnap.exists) {
    return NextResponse.json({ error: 'NOT_FOUND' }, { status: 404 });
  }

  const companyId = String(projSnap.data()?.companyId || '');
  const origin = request.headers.get('origin') || 'https://vinebdigital.com';
  const result = await createProjectShareLink({
    projectId: id,
    companyId,
    createdByUid: actor.uid,
    origin,
    ttlDays: parsed.data.ttlDays,
  });

  return NextResponse.json({ ok: true, ...result });
}

export async function DELETE(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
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

  const { id } = await context.params;
  const revokedCount = await revokeProjectShareLinks(id);
  return NextResponse.json({ ok: true, revokedCount });
}

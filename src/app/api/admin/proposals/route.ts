import { NextResponse, type NextRequest } from 'next/server';
import { FieldValue } from 'firebase-admin/firestore';
import { z } from 'zod';
import { requireRole } from '@/lib/auth';
import { getAdminDb, hasFirebaseAdminConfig } from '@/lib/firebase-admin';
import { verifySameOrigin } from '@/lib/validate';

const createProposalSchema = z
  .object({
    companyId: z.string().min(1).max(128),
    title: z.string().trim().min(3).max(160),
    totalInr: z.number().int().min(1000).max(50000000),
    scopeBody: z.string().trim().min(10).max(5000),
  })
  .strict();

export async function POST(request: NextRequest) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: 'INVALID_ORIGIN' }, { status: 403 });
  }
  if (!hasFirebaseAdminConfig()) {
    return NextResponse.json({ error: 'SERVICE_UNAVAILABLE' }, { status: 503 });
  }

  let user;
  try {
    user = await requireRole(['owner', 'sales', 'manager']);
  } catch {
    return NextResponse.json({ error: 'FORBIDDEN' }, { status: 403 });
  }

  let parsed;
  try {
    parsed = createProposalSchema.safeParse(await request.json());
  } catch {
    return NextResponse.json({ error: 'INVALID_JSON' }, { status: 400 });
  }

  if (!parsed.success) {
    return NextResponse.json({ error: 'VALIDATION_ERROR' }, { status: 400 });
  }

  const d = parsed.data;
  const db = getAdminDb();
  const ref = await db.collection('proposals').add({
    companyId: d.companyId,
    title: d.title,
    totalInr: d.totalInr,
    status: 'sent',
    sections: [{ heading: 'Scope & Deliverables', body: d.scopeBody }],
    createdBy: user.uid,
    createdAt: FieldValue.serverTimestamp(),
  });

  await db.collection('activities').add({
    companyId: d.companyId,
    actorId: user.uid,
    action: 'proposal_sent',
    entity: 'proposal',
    meta: { proposalId: ref.id, title: d.title },
    createdAt: FieldValue.serverTimestamp(),
  });

  return NextResponse.json({ ok: true, id: ref.id });
}

import { NextResponse, type NextRequest } from 'next/server';
import { FieldValue } from 'firebase-admin/firestore';
import { z } from 'zod';
import { verifySessionUser } from '@/lib/auth';
import { getAdminDb, hasFirebaseAdminConfig } from '@/lib/firebase-admin';
import { getClientIp, verifySameOrigin } from '@/lib/validate';

const signSchema = z
  .object({
    proposalId: z.string().min(1).max(128),
    signedName: z.string().trim().min(2, 'Enter your full legal name').max(120),
    accepted: z.literal(true),
  })
  .strict();

export async function POST(request: NextRequest) {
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

  let parsed;
  try {
    parsed = signSchema.safeParse(await request.json());
  } catch {
    return NextResponse.json({ error: 'INVALID_JSON' }, { status: 400 });
  }

  if (!parsed.success) {
    return NextResponse.json({ error: 'VALIDATION_ERROR' }, { status: 400 });
  }

  const db = getAdminDb();
  const docRef = db.collection('proposals').doc(parsed.data.proposalId);
  const snap = await docRef.get();

  if (!snap.exists || snap.data()?.companyId !== user.companyId) {
    return NextResponse.json({ error: 'NOT_FOUND' }, { status: 404 });
  }

  const ip = getClientIp(request);
  await docRef.update({
    status: 'signed',
    signature: {
      name: parsed.data.signedName,
      uid: user.uid,
      ip,
      signedAt: FieldValue.serverTimestamp(),
    },
    updatedAt: FieldValue.serverTimestamp(),
  });

  await db.collection('activities').add({
    companyId: user.companyId,
    actorId: user.uid,
    action: 'proposal_signed',
    entity: 'proposal',
    meta: { proposalId: parsed.data.proposalId, signedName: parsed.data.signedName, ip },
    createdAt: FieldValue.serverTimestamp(),
  });

  return NextResponse.json({ ok: true });
}

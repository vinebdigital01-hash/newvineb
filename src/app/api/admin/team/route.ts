import { NextResponse, type NextRequest } from 'next/server';
import { FieldValue } from 'firebase-admin/firestore';
import { z } from 'zod';
import { requireRole } from '@/lib/auth';
import { getAdminAuth, getAdminDb, hasFirebaseAdminConfig } from '@/lib/firebase-admin';
import { verifySameOrigin } from '@/lib/validate';

const teamInviteSchema = z
  .object({
    name: z.string().trim().min(2).max(100),
    email: z.string().trim().email(),
    password: z.string().min(8).max(128),
    role: z.enum(['sales', 'developer', 'manager']),
  })
  .strict();

export async function POST(request: NextRequest) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: 'INVALID_ORIGIN' }, { status: 403 });
  }
  if (!hasFirebaseAdminConfig()) {
    return NextResponse.json({ error: 'SERVICE_UNAVAILABLE' }, { status: 503 });
  }

  let owner;
  try {
    owner = await requireRole(['owner']);
  } catch {
    return NextResponse.json({ error: 'FORBIDDEN' }, { status: 403 });
  }

  let parsed;
  try {
    parsed = teamInviteSchema.safeParse(await request.json());
  } catch {
    return NextResponse.json({ error: 'INVALID_JSON' }, { status: 400 });
  }

  if (!parsed.success) {
    return NextResponse.json({ error: 'VALIDATION_ERROR' }, { status: 400 });
  }

  const d = parsed.data;
  const auth = getAdminAuth();
  const db = getAdminDb();

  let userRecord;
  try {
    userRecord = await auth.getUserByEmail(d.email);
    await auth.updateUser(userRecord.uid, {
      displayName: d.name,
      password: d.password,
      emailVerified: true,
    });
  } catch {
    userRecord = await auth.createUser({
      email: d.email,
      password: d.password,
      displayName: d.name,
      emailVerified: true,
    });
  }

  await auth.setCustomUserClaims(userRecord.uid, { role: d.role });
  await db.collection('users').doc(userRecord.uid).set(
    {
      uid: userRecord.uid,
      name: d.name,
      email: d.email,
      role: d.role,
      updatedAt: FieldValue.serverTimestamp(),
    },
    { merge: true }
  );

  await db.collection('activities').add({
    actorId: owner.uid,
    action: `team_member_${d.role}`,
    entity: 'user',
    meta: { targetUid: userRecord.uid, email: d.email, role: d.role },
    createdAt: FieldValue.serverTimestamp(),
  });

  return NextResponse.json({ ok: true, uid: userRecord.uid });
}

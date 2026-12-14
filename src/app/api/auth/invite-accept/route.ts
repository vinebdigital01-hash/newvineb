import { NextResponse, type NextRequest } from 'next/server';
import { FieldValue } from 'firebase-admin/firestore';
import { getAdminAuth, getAdminDb, hasFirebaseAdminConfig } from '@/lib/firebase-admin';
import { checkRateLimit } from '@/lib/rate-limit';
import { getClientIp, inviteAcceptSchema, verifySameOrigin } from '@/lib/validate';

export async function POST(request: NextRequest) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: 'INVALID_ORIGIN' }, { status: 403 });
  }

  if (!hasFirebaseAdminConfig()) {
    return NextResponse.json({ error: 'AUTH_NOT_CONFIGURED' }, { status: 503 });
  }

  const ip = getClientIp(request);
  const rl = await checkRateLimit(`auth:invite:${ip}`, 10, 300);
  if (!rl.allowed) {
    return NextResponse.json({ error: 'RATE_LIMITED' }, { status: 429 });
  }

  let parsed;
  try {
    const raw = await request.json();
    parsed = inviteAcceptSchema.safeParse(raw);
  } catch {
    return NextResponse.json({ error: 'INVALID_JSON' }, { status: 400 });
  }

  if (!parsed.success) {
    return NextResponse.json({ error: 'VALIDATION_ERROR' }, { status: 400 });
  }

  const { token, password, name } = parsed.data;

  try {
    const db = getAdminDb();
    const inviteSnap = await db
      .collection('invites')
      .where('token', '==', token)
      .where('used', '==', false)
      .limit(1)
      .get();

    if (inviteSnap.empty) {
      return NextResponse.json({ error: 'INVALID_OR_EXPIRED_INVITE' }, { status: 400 });
    }

    const inviteDoc = inviteSnap.docs[0];
    const invite = inviteDoc.data() as {
      email: string;
      companyId: string;
      role?: string;
      expiresAt?: { toMillis?: () => number };
    };

    if (invite.expiresAt?.toMillis && invite.expiresAt.toMillis() < Date.now()) {
      return NextResponse.json({ error: 'INVALID_OR_EXPIRED_INVITE' }, { status: 400 });
    }

    const auth = getAdminAuth();
    let userRecord;
    try {
      userRecord = await auth.getUserByEmail(invite.email);
      await auth.updateUser(userRecord.uid, {
        password,
        displayName: name || userRecord.displayName,
        emailVerified: true,
      });
    } catch {
      userRecord = await auth.createUser({
        email: invite.email,
        password,
        displayName: name,
        emailVerified: true,
      });
    }

    const assignedRole = invite.role || 'client';
    await auth.setCustomUserClaims(userRecord.uid, {
      role: assignedRole,
      companyId: invite.companyId,
    });

    await db.collection('users').doc(userRecord.uid).set(
      {
        uid: userRecord.uid,
        email: invite.email,
        name: name || userRecord.displayName || invite.email.split('@')[0],
        role: assignedRole,
        companyId: invite.companyId,
        updatedAt: FieldValue.serverTimestamp(),
      },
      { merge: true }
    );

    await inviteDoc.ref.update({
      used: true,
      acceptedAt: FieldValue.serverTimestamp(),
      acceptedByUid: userRecord.uid,
    });

    await db.collection('activities').add({
      companyId: invite.companyId,
      actorId: userRecord.uid,
      action: 'invite_accepted',
      entity: 'user',
      meta: { email: invite.email, ip },
      createdAt: FieldValue.serverTimestamp(),
    });

    return NextResponse.json({ ok: true, email: invite.email });
  } catch {
    return NextResponse.json({ error: 'INVITE_FAILED' }, { status: 500 });
  }
}

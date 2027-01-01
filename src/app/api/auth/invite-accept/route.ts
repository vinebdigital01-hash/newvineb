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
    const claimed = await db.runTransaction(async (tx) => {
      const freshSnap = await tx.get(inviteDoc.ref);
      if (!freshSnap.exists) return null;
      const data = freshSnap.data() as {
        email: string;
        companyId: string;
        role?: string;
        used?: boolean;
        expiresAt?: { toMillis?: () => number };
      };
      if (data.used === true) return null;
      if (data.expiresAt?.toMillis && data.expiresAt.toMillis() < Date.now()) {
        return null;
      }
      tx.update(inviteDoc.ref, {
        used: true,
        claimingAt: FieldValue.serverTimestamp(),
      });
      return data;
    });

    if (!claimed) {
      return NextResponse.json({ error: 'INVALID_OR_EXPIRED_INVITE' }, { status: 400 });
    }

    const invite = claimed;

    const auth = getAdminAuth();
    let userRecord;
    try {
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
    } catch (authErr) {
      await inviteDoc.ref.update({ used: false }).catch(() => {});
      throw authErr;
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

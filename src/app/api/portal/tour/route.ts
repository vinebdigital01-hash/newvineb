import { NextResponse, type NextRequest } from 'next/server';
import { FieldValue } from 'firebase-admin/firestore';
import { verifySessionUser } from '@/lib/auth';
import { getAdminDb, hasFirebaseAdminConfig } from '@/lib/firebase-admin';
import { verifySameOrigin } from '@/lib/validate';

export async function GET() {
  const user = await verifySessionUser();
  if (!user) {
    return NextResponse.json({ error: 'UNAUTHORIZED' }, { status: 401 });
  }
  if (!hasFirebaseAdminConfig()) {
    return NextResponse.json({ ok: true, completed: false });
  }
  try {
    const doc = await getAdminDb().collection('users').doc(user.uid).get();
    const completed = Boolean(doc.exists && doc.data()?.portalTourCompletedAt);
    return NextResponse.json({ ok: true, completed });
  } catch {
    return NextResponse.json({ ok: true, completed: false });
  }
}

export async function POST(request: NextRequest) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: 'INVALID_ORIGIN' }, { status: 403 });
  }
  const user = await verifySessionUser();
  if (!user) {
    return NextResponse.json({ error: 'UNAUTHORIZED' }, { status: 401 });
  }
  if (!hasFirebaseAdminConfig()) {
    return NextResponse.json({ ok: true });
  }
  try {
    await getAdminDb()
      .collection('users')
      .doc(user.uid)
      .set(
        {
          portalTourCompletedAt: FieldValue.serverTimestamp(),
          updatedAt: FieldValue.serverTimestamp(),
        },
        { merge: true }
      );
    return NextResponse.json({ ok: true, completed: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}

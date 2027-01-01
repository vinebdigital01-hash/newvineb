import { NextRequest, NextResponse } from 'next/server';
import { verifySessionUser } from '@/lib/auth';
import { getAdminDb, hasFirebaseAdminConfig } from '@/lib/firebase-admin';
import { verifySameOrigin } from '@/lib/validate';

export async function POST(req: NextRequest) {
  if (!verifySameOrigin(req)) {
    return NextResponse.json({ error: 'INVALID_ORIGIN' }, { status: 403 });
  }
  if (!hasFirebaseAdminConfig()) {
    return NextResponse.json({ error: 'SERVICE_UNAVAILABLE' }, { status: 503 });
  }
  const user = await verifySessionUser();
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const db = getAdminDb();
    const batch = db.batch();
    let count = 0;

    if (user.uid) {
      const userSnap = await db
        .collection('notifications')
        .where('userId', '==', user.uid)
        .where('read', '==', false)
        .limit(50)
        .get();
      userSnap.docs.forEach((doc) => {
        batch.update(doc.ref, { read: true });
        count += 1;
      });
    }

    if (user.companyId) {
      const compSnap = await db
        .collection('notifications')
        .where('companyId', '==', user.companyId)
        .where('read', '==', false)
        .limit(50)
        .get();
      compSnap.docs.forEach((doc) => {
        batch.update(doc.ref, { read: true });
        count += 1;
      });
    }

    if (count > 0) {
      await batch.commit();
    }

    return NextResponse.json({ ok: true, marked: count });
  } catch (err) {
    console.error('[api/portal/notifications/read] Error:', err);
    return NextResponse.json({ error: 'Failed to update notifications.' }, { status: 500 });
  }
}

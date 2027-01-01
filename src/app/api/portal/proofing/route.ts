import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { FieldValue } from 'firebase-admin/firestore';
import { verifySessionUser } from '@/lib/auth';
import { getAdminDb, hasFirebaseAdminConfig } from '@/lib/firebase-admin';
import { verifySameOrigin } from '@/lib/validate';

const CreatePinSchema = z.object({
  projectId: z.string().min(1),
  xPercent: z.number().min(0).max(100),
  yPercent: z.number().min(0).max(100),
  comment: z.string().trim().min(2).max(500),
});

const ResolvePinSchema = z.object({
  pinId: z.string().min(1),
  resolved: z.boolean(),
});

export async function GET(req: NextRequest) {
  if (!hasFirebaseAdminConfig()) {
    return NextResponse.json({ error: 'SERVICE_UNAVAILABLE' }, { status: 503 });
  }
  const user = await verifySessionUser();
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const projectId = req.nextUrl.searchParams.get('projectId');
  if (!projectId) {
    return NextResponse.json({ error: 'projectId required' }, { status: 400 });
  }

  const db = getAdminDb();
  const projSnap = await db.collection('projects').doc(projectId).get();
  if (!projSnap.exists) {
    return NextResponse.json({ pins: [] });
  }
  const proj = projSnap.data() as Record<string, unknown>;
  if (user.role !== 'owner' && user.role !== 'developer' && user.role !== 'manager' && String(proj.companyId || '') !== user.companyId) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  const snap = await db
    .collection('proofing_pins')
    .where('projectId', '==', projectId)
    .limit(100)
    .get();

  const pins = snap.docs.map((doc) => {
    const d = doc.data() as Record<string, unknown>;
    return {
      id: doc.id,
      xPercent: Number(d.xPercent || 0),
      yPercent: Number(d.yPercent || 0),
      comment: String(d.comment || ''),
      authorName: String(d.authorName || 'User'),
      authorRole: String(d.authorRole || 'client'),
      resolved: Boolean(d.resolved),
    };
  });

  return NextResponse.json({ pins });
}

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
    const body = await req.json();
    const parsed = CreatePinSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid pin payload.' }, { status: 400 });
    }

    const db = getAdminDb();
    const projSnap = await db.collection('projects').doc(parsed.data.projectId).get();
    if (!projSnap.exists) {
      return NextResponse.json({ error: 'Project not found.' }, { status: 404 });
    }
    const proj = projSnap.data() as Record<string, unknown>;
    const companyId = String(proj.companyId || '');
    if (
      user.role === 'client' &&
      companyId !== user.companyId
    ) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const ref = await db.collection('proofing_pins').add({
      projectId: parsed.data.projectId,
      companyId,
      xPercent: parsed.data.xPercent,
      yPercent: parsed.data.yPercent,
      comment: parsed.data.comment,
      authorName: user.name || user.email,
      authorRole: user.role,
      resolved: false,
      createdAt: FieldValue.serverTimestamp(),
    });

    return NextResponse.json({
      ok: true,
      pin: {
        id: ref.id,
        xPercent: parsed.data.xPercent,
        yPercent: parsed.data.yPercent,
        comment: parsed.data.comment,
        authorName: user.name || user.email,
        authorRole: user.role,
        resolved: false,
      },
    });
  } catch (err) {
    console.error('[api/portal/proofing] Error:', err);
    return NextResponse.json({ error: 'Failed to save pin.' }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest) {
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
    const body = await req.json();
    const parsed = ResolvePinSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid payload.' }, { status: 400 });
    }

    const db = getAdminDb();
    const pinRef = db.collection('proofing_pins').doc(parsed.data.pinId);
    const pinSnap = await pinRef.get();
    if (!pinSnap.exists) {
      return NextResponse.json({ error: 'Pin not found.' }, { status: 404 });
    }
    const pin = pinSnap.data() as Record<string, unknown>;
    if (user.role === 'client' && String(pin.companyId || '') !== user.companyId) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    await pinRef.update({
      resolved: parsed.data.resolved,
      updatedAt: FieldValue.serverTimestamp(),
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('[api/portal/proofing] PATCH Error:', err);
    return NextResponse.json({ error: 'Failed to update pin.' }, { status: 500 });
  }
}

import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { FieldValue } from 'firebase-admin/firestore';
import { requireRole } from '@/lib/auth';
import { getAdminDb, hasFirebaseAdminConfig } from '@/lib/firebase-admin';
import { verifySameOrigin } from '@/lib/validate';
import { createPortalNotification } from '@/lib/notifications';

const CreateMeetingSchema = z.object({
  companyId: z.string().min(1),
  title: z.string().trim().min(3).max(160),
  scheduledAt: z.string().min(4),
  joinUrl: z.string().trim().max(300).optional(),
  notes: z.string().trim().max(1000).optional(),
});

export async function POST(req: NextRequest) {
  if (!verifySameOrigin(req)) {
    return NextResponse.json({ error: 'INVALID_ORIGIN' }, { status: 403 });
  }
  if (!hasFirebaseAdminConfig()) {
    return NextResponse.json({ error: 'SERVICE_UNAVAILABLE' }, { status: 503 });
  }
  let user;
  try {
    user = await requireRole(['owner', 'sales', 'manager']);
  } catch {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  try {
    const body = await req.json();
    const parsed = CreateMeetingSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid meeting details.' }, { status: 400 });
    }

    const db = getAdminDb();
    const compSnap = await db.collection('companies').doc(parsed.data.companyId).get();
    const comp = compSnap.exists ? (compSnap.data() as Record<string, unknown>) : {};

    const ref = await db.collection('meetings').add({
      companyId: parsed.data.companyId,
      title: parsed.data.title,
      scheduledAt: parsed.data.scheduledAt,
      joinUrl: parsed.data.joinUrl || null,
      notes: parsed.data.notes || null,
      attendeeEmail: typeof comp.email === 'string' ? comp.email : null,
      status: 'scheduled',
      source: 'admin',
      createdBy: user.email,
      createdAt: FieldValue.serverTimestamp(),
    });

    await createPortalNotification({
      companyId: parsed.data.companyId,
      type: 'meeting_scheduled',
      title: `New Meeting: ${parsed.data.title}`,
      body: `Scheduled for ${parsed.data.scheduledAt}`,
      href: '/portal/meetings',
    });

    return NextResponse.json({ ok: true, id: ref.id });
  } catch (err) {
    console.error('[api/admin/meetings] Error:', err);
    return NextResponse.json({ error: 'Failed to schedule meeting.' }, { status: 500 });
  }
}

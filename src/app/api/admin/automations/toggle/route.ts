import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { FieldValue } from 'firebase-admin/firestore';
import { requireRole } from '@/lib/auth';
import { getAdminDb, hasFirebaseAdminConfig } from '@/lib/firebase-admin';
import { verifySameOrigin } from '@/lib/validate';

const ToggleSchema = z.object({
  companyId: z.string().min(1),
  automationsPaused: z.boolean(),
});

export async function POST(req: NextRequest) {
  if (!verifySameOrigin(req)) {
    return NextResponse.json({ error: 'INVALID_ORIGIN' }, { status: 403 });
  }
  if (!hasFirebaseAdminConfig()) {
    return NextResponse.json({ error: 'SERVICE_UNAVAILABLE' }, { status: 503 });
  }
  let owner;
  try {
    owner = await requireRole(['owner']);
  } catch {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  try {
    const body = await req.json();
    const parsed = ToggleSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid input.' }, { status: 400 });
    }

    const { companyId, automationsPaused } = parsed.data;
    await getAdminDb().collection('companies').doc(companyId).update({
      automationsPaused,
      updatedAt: FieldValue.serverTimestamp(),
    });

    return NextResponse.json({ ok: true, companyId, automationsPaused });
  } catch (err) {
    console.error('[api/admin/automations/toggle] Error:', err);
    return NextResponse.json({ error: 'Failed to update toggle.' }, { status: 500 });
  }
}

import { NextRequest, NextResponse } from 'next/server';
import { FieldValue } from 'firebase-admin/firestore';
import { z } from 'zod';
import { requireRole } from '@/lib/auth';
import { getAdminDb, hasFirebaseAdminConfig } from '@/lib/firebase-admin';
import { sendWhatsAppCloudTemplate } from '@/lib/notifications';
import { verifySameOrigin } from '@/lib/validate';

const sendWaSchema = z
  .object({
    toPhone: z.string().trim().min(10).max(20),
    templateName: z.string().trim().min(2).max(80).regex(/^[a-z0-9_]+$/),
    bodyParams: z.array(z.string().trim().max(200)).max(8).optional(),
  })
  .strict();

export async function POST(request: NextRequest) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: 'INVALID_ORIGIN' }, { status: 403 });
  }
  if (!hasFirebaseAdminConfig()) {
    return NextResponse.json({ error: 'SERVICE_UNAVAILABLE' }, { status: 503 });
  }

  let actor;
  try {
    actor = await requireRole(['owner', 'sales', 'manager']);
  } catch {
    return NextResponse.json({ error: 'FORBIDDEN' }, { status: 403 });
  }

  let parsed;
  try {
    parsed = sendWaSchema.safeParse(await request.json());
  } catch {
    return NextResponse.json({ error: 'INVALID_JSON' }, { status: 400 });
  }
  if (!parsed.success) {
    return NextResponse.json({ error: 'VALIDATION_ERROR' }, { status: 400 });
  }

  const res = await sendWhatsAppCloudTemplate(parsed.data);
  await getAdminDb().collection('whatsapp_log').add({
    toPhone: parsed.data.toPhone,
    templateName: parsed.data.templateName,
    bodyParams: parsed.data.bodyParams || [],
    status: res.ok ? 'sent' : res.skipped ? 'skipped' : 'failed',
    error: res.reason || null,
    sentByUid: actor.uid,
    createdAt: FieldValue.serverTimestamp(),
  });

  if (res.skipped) {
    return NextResponse.json(
      { ok: false, skipped: true, error: res.reason || 'WhatsApp credentials not configured.' },
      { status: 503 }
    );
  }
  if (!res.ok) {
    return NextResponse.json({ ok: false, error: res.reason || 'WhatsApp send failed.' }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}

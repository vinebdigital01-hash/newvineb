import { NextResponse, type NextRequest } from 'next/server';
import { FieldValue } from 'firebase-admin/firestore';
import { z } from 'zod';
import { requireRole } from '@/lib/auth';
import { buildGhostLeadFollowUpEmail } from '@/lib/email-templates';
import { getAdminDb, hasFirebaseAdminConfig } from '@/lib/firebase-admin';
import { sendResendEmail } from '@/lib/notifications';
import { verifySameOrigin } from '@/lib/validate';

const patchFollowUpSchema = z
  .object({
    service: z.string().trim().min(2).max(140).optional(),
    phone: z.string().trim().max(30).optional(),
    notes: z.string().trim().max(2000).optional(),
    markWhatsappSent: z.boolean().optional(),
    followUpApproved: z.boolean().optional(),
  })
  .strict();

const sendFollowUpSchema = z
  .object({
    approved: z.literal(true),
    service: z.string().trim().min(2).max(140),
    subject: z.string().trim().min(3).max(180),
    body: z.string().trim().min(10).max(4000),
  })
  .strict();

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: 'INVALID_ORIGIN' }, { status: 403 });
  }

  let user;
  try {
    user = await requireRole(['owner', 'sales', 'manager']);
  } catch {
    return NextResponse.json({ error: 'FORBIDDEN' }, { status: 403 });
  }
  if (!hasFirebaseAdminConfig()) {
    return NextResponse.json({ error: 'SERVICE_UNAVAILABLE' }, { status: 503 });
  }

  const { id } = await context.params;
  let parsed;
  try {
    parsed = patchFollowUpSchema.safeParse(await request.json());
  } catch {
    return NextResponse.json({ error: 'INVALID_JSON' }, { status: 400 });
  }
  if (!parsed.success) {
    return NextResponse.json({ error: 'VALIDATION_ERROR' }, { status: 400 });
  }

  const db = getAdminDb();
  const ref = db.collection('leads').doc(id);
  const snap = await ref.get();
  if (!snap.exists) {
    return NextResponse.json({ error: 'NOT_FOUND' }, { status: 404 });
  }

  const updates: Record<string, unknown> = { updatedAt: FieldValue.serverTimestamp() };
  if (parsed.data.service !== undefined) updates.service = parsed.data.service;
  if (parsed.data.phone !== undefined) updates.phone = parsed.data.phone;
  if (parsed.data.notes !== undefined) updates.notes = parsed.data.notes;
  if (parsed.data.followUpApproved !== undefined) {
    updates.followUpApproved = parsed.data.followUpApproved;
  }
  if (parsed.data.markWhatsappSent) {
    updates.lastFollowUpAt = FieldValue.serverTimestamp();
    updates.lastFollowUpChannel = 'whatsapp';
    updates.followUpCount = FieldValue.increment(1);
    await db.collection('whatsapp_log').add({
      leadId: id,
      actorId: user.uid,
      phone: parsed.data.phone || String(snap.data()?.phone || ''),
      service: parsed.data.service || String(snap.data()?.service || ''),
      channel: 'manual_wa_me',
      createdAt: FieldValue.serverTimestamp(),
    });
  }

  await ref.update(updates);
  return NextResponse.json({ ok: true });
}

export async function POST(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: 'INVALID_ORIGIN' }, { status: 403 });
  }

  let user;
  try {
    user = await requireRole(['owner', 'sales', 'manager']);
  } catch {
    return NextResponse.json({ error: 'FORBIDDEN' }, { status: 403 });
  }
  if (!hasFirebaseAdminConfig()) {
    return NextResponse.json({ error: 'SERVICE_UNAVAILABLE' }, { status: 503 });
  }

  const { id } = await context.params;
  let parsed;
  try {
    parsed = sendFollowUpSchema.safeParse(await request.json());
  } catch {
    return NextResponse.json({ error: 'INVALID_JSON' }, { status: 400 });
  }
  if (!parsed.success) {
    return NextResponse.json(
      { error: 'APPROVAL_REQUIRED', message: 'Admin must explicitly approve before sending follow-up email.' },
      { status: 400 }
    );
  }

  const db = getAdminDb();
  const ref = db.collection('leads').doc(id);
  const snap = await ref.get();
  if (!snap.exists) {
    return NextResponse.json({ error: 'NOT_FOUND' }, { status: 404 });
  }

  const lead = snap.data() as Record<string, unknown>;
  const email = String(lead.email || '').trim();
  if (!email || !email.includes('@')) {
    return NextResponse.json({ error: 'NO_EMAIL', message: 'Lead does not have a valid email address.' }, { status: 400 });
  }

  const payload = buildGhostLeadFollowUpEmail({
    leadName: String(lead.name || 'there'),
    companyName: typeof lead.company === 'string' ? lead.company : undefined,
    serviceWanted: parsed.data.service,
    customSubject: parsed.data.subject,
    customBody: parsed.data.body,
  });

  const sendRes = await sendResendEmail({
    to: email,
    subject: payload.subject,
    html: payload.html,
    text: payload.text,
    logMeta: { template: 'ghost_lead_approved_followup', leadId: id },
  });

  if (!sendRes.ok) {
    return NextResponse.json(
      {
        error: sendRes.skipped ? 'RESEND_NOT_CONFIGURED' : 'EMAIL_FAILED',
        message: sendRes.reason || 'Could not send email.',
      },
      { status: 502 }
    );
  }

  await ref.update({
    service: parsed.data.service,
    lastApprovedEmailBy: user.email,
    lastFollowUpAt: FieldValue.serverTimestamp(),
    lastFollowUpChannel: 'email',
    followUpCount: FieldValue.increment(1),
    updatedAt: FieldValue.serverTimestamp(),
  });

  await db.collection('activities').add({
    actorId: user.uid,
    action: 'ghost_lead_followup_email_sent',
    entity: 'lead',
    meta: { leadId: id, email, service: parsed.data.service },
    createdAt: FieldValue.serverTimestamp(),
  });

  return NextResponse.json({ ok: true });
}

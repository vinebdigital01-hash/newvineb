import crypto from 'node:crypto';
import { NextResponse, type NextRequest } from 'next/server';
import { FieldValue, Timestamp } from 'firebase-admin/firestore';
import { z } from 'zod';
import { requireRole } from '@/lib/auth';
import { getAdminDb } from '@/lib/firebase-admin';
import { verifySameOrigin } from '@/lib/validate';
import { SITE_CONFIG } from '@/lib/site-config';

const onboardSchema = z
  .object({
    companyName: z.string().trim().min(2).max(140),
    contactPerson: z.string().trim().min(2).max(120),
    email: z.string().trim().email(),
    phone: z.string().trim().min(7).max(24),
    whatsapp: z.string().trim().max(24).optional(),
    city: z.string().trim().max(80).optional(),
    gstin: z.string().trim().max(20).optional(),
    source: z.enum(['online-lead', 'offline', 'walk-in', 'referral', 'call']).default('offline'),
    leadId: z.string().optional(),
    serviceSlug: z.string().trim().min(2).max(80),
    serviceName: z.string().trim().min(2).max(120),
    billingModel: z.enum(['one-time', 'milestone', 'retainer']).default('one-time'),
    totalInr: z.number().int().min(1000).max(50000000),
    advancePct: z.number().int().min(10).max(100).default(50),
    notes: z.string().trim().max(2000).optional(),
    sendInviteEmail: z.boolean().default(true),
  })
  .strict();

async function dispatchInviteEmail(
  email: string,
  contactPerson: string,
  companyName: string,
  inviteUrl: string
) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return;
  const fromEmail =
    process.env.RESEND_DOMAIN_VERIFIED !== 'false'
      ? process.env.RESEND_FROM_EMAIL || `${SITE_CONFIG.brandName} <hello@vinebdigital.com>`
      : `${SITE_CONFIG.brandName} <onboarding@resend.dev>`;

  await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: fromEmail,
      to: [email],
      subject: `Welcome to ${SITE_CONFIG.brandName} - Activate Your Client Portal (${companyName})`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; color: #0F172A;">
          <h2>Welcome to Vine B Digital, ${contactPerson}</h2>
          <p>Your Client Portal workspace for <strong>${companyName}</strong> is ready.</p>
          <p>Click below to set your password and view your project timeline, documents, and invoices:</p>
          <p style="margin: 24px 0;">
            <a href="${inviteUrl}" style="background: #0891B2; color: #ffffff; padding: 12px 20px; border-radius: 8px; text-decoration: none; font-weight: bold;">
              Activate Client Portal
            </a>
          </p>
          <p style="font-size: 12px; color: #64748B;">This invite link expires in 7 days.</p>
        </div>
      `,
    }),
  }).catch(() => {});
}

export async function POST(request: NextRequest) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: 'INVALID_ORIGIN' }, { status: 403 });
  }

  let user;
  try {
    user = await requireRole(['owner', 'sales', 'manager']);
  } catch {
    return NextResponse.json({ error: 'FORBIDDEN' }, { status: 403 });
  }

  let parsed;
  try {
    parsed = onboardSchema.safeParse(await request.json());
  } catch {
    return NextResponse.json({ error: 'INVALID_JSON' }, { status: 400 });
  }

  if (!parsed.success) {
    return NextResponse.json({ error: 'VALIDATION_ERROR' }, { status: 400 });
  }

  const d = parsed.data;
  const db = getAdminDb();

  const companyRef = await db.collection('companies').add({
    name: d.companyName,
    contactPerson: d.contactPerson,
    email: d.email,
    phone: d.phone,
    whatsapp: d.whatsapp || d.phone,
    city: d.city || '',
    gstin: d.gstin || '',
    source: d.source,
    status: 'active',
    notes: d.notes || '',
    createdBy: user.uid,
    createdAt: FieldValue.serverTimestamp(),
    updatedAt: FieldValue.serverTimestamp(),
  });

  const companyId = companyRef.id;

  await db.collection('services').add({
    companyId,
    serviceRef: d.serviceSlug,
    name: d.serviceName,
    billingModel: d.billingModel,
    valueInr: d.totalInr,
    status: 'active',
    createdAt: FieldValue.serverTimestamp(),
  });

  await db.collection('projects').add({
    companyId,
    companyName: d.companyName,
    name: `${d.companyName} - ${d.serviceName}`,
    serviceRef: d.serviceSlug,
    stage: 'Discovery',
    deliverables: ['Kickoff & Requirements Sign-off', 'Initial Architecture / Design'],
    createdAt: FieldValue.serverTimestamp(),
    updatedAt: FieldValue.serverTimestamp(),
  });

  const advanceAmount = Math.round((d.totalInr * d.advancePct) / 100);
  const year = new Date().getFullYear();
  const invNumber = `VB-${year}-${String(Math.floor(100 + Math.random() * 900))}`;

  await db.collection('invoices').add({
    companyId,
    number: invNumber,
    title: `${d.serviceName} (${d.advancePct}% Advance)`,
    subtotal: advanceAmount,
    gstRate: 0,
    total: advanceAmount,
    status: 'sent',
    dueDate: new Date(Date.now() + 7 * 86400000).toISOString(),
    createdAt: FieldValue.serverTimestamp(),
  });

  const token = crypto.randomBytes(24).toString('hex');
  await db.collection('invites').add({
    token,
    email: d.email,
    companyId,
    role: 'client',
    used: false,
    expiresAt: Timestamp.fromMillis(Date.now() + 7 * 86400000),
    createdAt: FieldValue.serverTimestamp(),
  });

  if (d.leadId) {
    await db
      .collection('leads')
      .doc(d.leadId)
      .set({ stage: 'won', convertedCompanyId: companyId, updatedAt: FieldValue.serverTimestamp() }, { merge: true });
  }

  await db.collection('activities').add({
    companyId,
    actorId: user.uid,
    action: 'client_onboarded',
    entity: 'company',
    meta: { companyName: d.companyName, source: d.source, invNumber },
    createdAt: FieldValue.serverTimestamp(),
  });

  const inviteUrl = `${SITE_CONFIG.domain}/portal/invite?token=${token}`;
  if (d.sendInviteEmail) {
    await dispatchInviteEmail(d.email, d.contactPerson, d.companyName, inviteUrl);
  }

  return NextResponse.json({ ok: true, companyId, invNumber, inviteUrl });
}

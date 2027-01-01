import crypto from 'node:crypto';
import { NextResponse, type NextRequest } from 'next/server';
import { FieldValue, Timestamp } from 'firebase-admin/firestore';
import { z } from 'zod';
import { requireRole } from '@/lib/auth';
import { getAdminDb, hasFirebaseAdminConfig } from '@/lib/firebase-admin';
import { createPortalNotification, sendResendEmail } from '@/lib/notifications';
import { buildWelcomeOnboardingEmail } from '@/lib/email-templates';
import { SITE_CONFIG } from '@/lib/site-config';
import { verifySameOrigin } from '@/lib/validate';

const uploadedDocSchema = z
  .object({
    title: z.string().trim().min(1).max(160),
    docType: z.enum(['welcome_kit', 'proposal', 'agreement', 'onboarding', 'other']).default('onboarding'),
    storageKey: z.string().trim().max(260).optional(),
    storageUrl: z
      .string()
      .trim()
      .max(500)
      .refine((v) => v === '' || /^https?:\/\//i.test(v), 'URL must start with http:// or https://')
      .optional(),
    mimeType: z.string().trim().max(120).optional(),
    sizeBytes: z.number().int().nonnegative().max(25 * 1024 * 1024).optional(),
  })
  .strict();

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
    gstRate: z.number().min(0).max(28).default(0),
    paymentMode: z
      .enum(['pending_advance', 'full_pending', 'partial', 'paid'])
      .default('pending_advance'),
    advancePct: z.number().int().min(0).max(100).default(50),
    paidNowInr: z.number().int().min(0).max(50000000).default(0),
    dueDays: z.number().int().min(0).max(90).default(7),
    initialStage: z
      .enum(['Discovery', 'Design', 'Development', 'Review', 'Live'])
      .default('Discovery'),
    initialProgressPct: z.number().int().min(0).max(100).default(5),
    initialProgressNote: z.string().trim().max(500).optional(),
    deliverablesText: z.string().trim().max(2000).optional(),
    maxRevisions: z.number().int().min(0).max(50).default(3),
    paymentDripEnabled: z.boolean().default(true),
    autoWelcomeLetter: z.boolean().default(true),
    autoProposal: z.boolean().default(true),
    proposalNotes: z.string().trim().max(3000).optional(),
    uploadedDocs: z.array(uploadedDocSchema).max(10).default([]),
    notes: z.string().trim().max(2000).optional(),
    sendInviteEmail: z.boolean().default(true),
  })
  .strict();

function fmtInr(n: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Number.isFinite(n) ? n : 0);
}

export async function POST(request: NextRequest) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: 'INVALID_ORIGIN' }, { status: 403 });
  }
  if (!hasFirebaseAdminConfig()) {
    return NextResponse.json({ error: 'SERVICE_UNAVAILABLE' }, { status: 503 });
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
    gstin: (d.gstin || '').toUpperCase(),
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

  const parsedDeliverables = (d.deliverablesText || '')
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);
  const remainingDeliverables =
    parsedDeliverables.length > 0
      ? parsedDeliverables
      : [
          'Kickoff & requirements sign-off',
          'Design / architecture approval',
          'Development & internal QA',
          'Client review & final launch handover',
        ];
  const progressNote =
    d.initialProgressNote ||
    'Client workspace created. Welcome pack, proposal, and kickoff invoice are ready inside your portal.';

  const scopeGrandTotal = Math.round(d.totalInr * (1 + d.gstRate / 100));
  const preliminaryPaid =
    d.paymentMode === 'paid'
      ? scopeGrandTotal
      : d.paymentMode === 'partial'
        ? Math.min(scopeGrandTotal, Math.max(0, d.paidNowInr))
        : 0;
  const preliminaryRemaining = Math.max(0, scopeGrandTotal - preliminaryPaid);

  const projectRef = await db.collection('projects').add({
    companyId,
    companyName: d.companyName,
    name: `${d.companyName} - ${d.serviceName}`,
    serviceRef: d.serviceSlug,
    stage: d.initialStage,
    progressPct: d.initialProgressPct,
    progressNote,
    completedDeliverables: ['Portal workspace activated & onboarding pack delivered'],
    remainingDeliverables,
    deliverables: remainingDeliverables,
    totalScopeInr: scopeGrandTotal,
    paidAmountInr: preliminaryPaid,
    remainingAmountInr: preliminaryRemaining,
    paymentDripEnabled: d.paymentDripEnabled && preliminaryRemaining > 0,
    paymentDripStage: 0,
    paymentDripStartedAt: FieldValue.serverTimestamp(),
    maxRevisions: d.maxRevisions,
    revisionsUsed: 0,
    createdAt: FieldValue.serverTimestamp(),
    updatedAt: FieldValue.serverTimestamp(),
  });

  // Auto-generate Invoice with exact pending/advance/paid breakdown
  let subtotal = d.totalInr;
  let total = scopeGrandTotal;
  let paidAmount = 0;
  let status: 'sent' | 'partial' | 'paid' = 'sent';
  let invoiceTitle = d.serviceName;
  let paymentTermNote = '';
  let lineItems: { label: string; amount: number }[] = [];

  if (d.paymentMode === 'pending_advance') {
    const pct = Math.max(1, Math.min(100, d.advancePct || 50));
    subtotal = Math.round((d.totalInr * pct) / 100);
    total = Math.round(subtotal * (1 + d.gstRate / 100));
    paidAmount = 0;
    status = 'sent';
    invoiceTitle = `${d.serviceName} (${pct}% Advance)`;
    const balanceScope = Math.max(0, scopeGrandTotal - total);
    paymentTermNote = `Advance payment (${pct}%) due now to kick off work. Remaining balance on project milestones: ${fmtInr(balanceScope)} (full scope ${fmtInr(scopeGrandTotal)}).`;
    lineItems = [{ label: `${d.serviceName} - ${pct}% Advance (${d.billingModel})`, amount: subtotal }];
  } else if (d.paymentMode === 'full_pending') {
    subtotal = d.totalInr;
    total = scopeGrandTotal;
    paidAmount = 0;
    status = 'sent';
    invoiceTitle = `${d.serviceName} (Full Scope)`;
    paymentTermNote = `Full payment pending. Due within ${d.dueDays} day(s) of invoice date.`;
    lineItems = [{ label: `${d.serviceName} (${d.billingModel})`, amount: subtotal }];
  } else if (d.paymentMode === 'partial') {
    subtotal = d.totalInr;
    total = scopeGrandTotal;
    paidAmount = Math.min(total, Math.max(0, d.paidNowInr));
    status = paidAmount >= total ? 'paid' : paidAmount > 0 ? 'partial' : 'sent';
    invoiceTitle = `${d.serviceName} (Partial Received)`;
    const remaining = Math.max(0, total - paidAmount);
    paymentTermNote = `Advance/partial received: ${fmtInr(paidAmount)}. Balance remaining: ${fmtInr(remaining)}.`;
    lineItems = [{ label: `${d.serviceName} (${d.billingModel})`, amount: subtotal }];
  } else {
    subtotal = d.totalInr;
    total = scopeGrandTotal;
    paidAmount = total;
    status = 'paid';
    invoiceTitle = `${d.serviceName} (Paid in Full)`;
    paymentTermNote = `Full payment of ${fmtInr(total)} received. Receipt logged inside portal.`;
    lineItems = [{ label: `${d.serviceName} (${d.billingModel})`, amount: subtotal }];
  }

  const year = new Date().getFullYear();
  const invNumber = `VB-${year}-${String(Math.floor(1000 + Math.random() * 9000))}`;
  const balanceDue = Math.max(0, total - paidAmount);

  await db.collection('invoices').add({
    companyId,
    number: invNumber,
    title: invoiceTitle,
    subtotal,
    gstRate: d.gstRate,
    total,
    paidAmount,
    projectScopeTotal: scopeGrandTotal,
    paymentTermNote,
    lineItems,
    status,
    ...(status === 'paid' ? { paidAt: FieldValue.serverTimestamp() } : {}),
    dueDate: new Date(Date.now() + d.dueDays * 86400000).toISOString(),
    createdBy: user.uid,
    createdAt: FieldValue.serverTimestamp(),
  });

  // Auto-generate Welcome Letter document directly inside client portal
  let docsCount = 0;
  if (d.autoWelcomeLetter) {
    const welcomeText = [
      `Welcome to Vine B Digital, ${d.contactPerson}!`,
      ``,
      `We are excited to partner with ${d.companyName} for ${d.serviceName} (${d.billingModel}).`,
      ``,
      `Your dedicated workspace inside the Vine B Digital Client Portal keeps everything in one place:`,
      `- Live project progress, completed tasks, and remaining milestones`,
      `- Direct project chat & support threads with file attachments`,
      `- Proposals for e-signature, invoices, GST receipts, and uploaded brand assets`,
      `- Review call scheduling & walkthrough videos`,
      ``,
      `Commercial Summary:`,
      `- Total Scope: ${fmtInr(scopeGrandTotal)}${d.gstRate > 0 ? ` (incl. ${d.gstRate}% GST)` : ''}`,
      `- Current Invoice (${invNumber}): ${fmtInr(total)} (${status.toUpperCase()})`,
      `- Paid Received: ${fmtInr(paidAmount)}`,
      `- Balance / Payable Now: ${fmtInr(balanceDue)}`,
      ``,
      `Next Steps:`,
      `1. Review & e-sign your proposal in the Proposals tab.`,
      `2. Upload your brand assets, logo, or content brief in Documents & Assets.`,
      `3. Track every milestone live in Projects.`,
      ``,
      `Warm regards,`,
      `Neeraj Kumar & Team, Vine B Digital`,
      `Patel Nagar 2nd, Ghaziabad | +91 97174 66626 | hello@vinebdigital.com`,
    ].join('\n');

    await db.collection('documents').add({
      companyId,
      projectId: projectRef.id,
      type: 'welcome_kit',
      category: 'deliverable',
      title: `Welcome Letter - ${d.companyName}`,
      bodyText: welcomeText,
      mimeType: 'text/plain',
      uploadedByUid: user.uid,
      uploadedByName: user.name || 'Vine B Digital',
      uploadedByRole: user.role,
      sentAt: FieldValue.serverTimestamp(),
      createdAt: FieldValue.serverTimestamp(),
    });
    docsCount += 1;
  }

  // Save all admin-uploaded files & attached URLs directly into client's Documents vault
  for (const docItem of d.uploadedDocs) {
    if (!docItem.storageKey && !docItem.storageUrl) continue;
    await db.collection('documents').add({
      companyId,
      projectId: projectRef.id,
      type: docItem.docType,
      category: docItem.docType === 'welcome_kit' || docItem.docType === 'proposal' ? 'deliverable' : 'compliance-gst',
      title: docItem.title,
      storageKey: docItem.storageKey || null,
      storageUrl: docItem.storageUrl || null,
      mimeType: docItem.mimeType || null,
      sizeBytes: docItem.sizeBytes || null,
      uploadedByUid: user.uid,
      uploadedByName: user.name || 'Vine B Digital',
      uploadedByRole: user.role,
      sentAt: FieldValue.serverTimestamp(),
      createdAt: FieldValue.serverTimestamp(),
    });
    docsCount += 1;
  }

  // Auto-generate Scope Proposal ready for e-signature inside /portal/proposals
  if (d.autoProposal) {
    await db.collection('proposals').add({
      companyId,
      projectId: projectRef.id,
      title: `${d.serviceName} Proposal - ${d.companyName}`,
      totalInr: scopeGrandTotal,
      status: 'sent',
      sections: [
        {
          heading: '1. Project Scope & Deliverables',
          body: d.proposalNotes?.trim()
            ? d.proposalNotes.trim()
            : remainingDeliverables.map((item, idx) => `${idx + 1}. ${item}`).join('\n'),
        },
        {
          heading: '2. Commercials & Payment Terms',
          body: `Total agreed value: ${fmtInr(scopeGrandTotal)}${d.gstRate > 0 ? ` (including ${d.gstRate}% GST)` : ''}. ${paymentTermNote}`,
        },
        {
          heading: '3. Ownership & Delivery',
          body: 'Domain, source code, ad accounts, and final deliverables remain owned by the client upon settlement of applicable milestones. Progress and approvals are tracked inside the Vine B Digital Client Portal.',
        },
      ],
      createdBy: user.uid,
      createdAt: FieldValue.serverTimestamp(),
    });
  }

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
    meta: {
      companyName: d.companyName,
      source: d.source,
      invNumber,
      docsCount,
      autoProposal: d.autoProposal,
      paymentMode: d.paymentMode,
    },
    createdAt: FieldValue.serverTimestamp(),
  });

  // In-portal welcome notification
  await createPortalNotification({
    companyId,
    type: 'onboarding_pack',
    title: `Welcome Pack Ready: ${d.companyName}`,
    body: `${docsCount} document(s)${d.autoProposal ? ', proposal for e-signature' : ''}, and invoice ${invNumber} are ready in your portal.`,
    href: '/portal/dashboard',
  });

  const inviteUrl = `${SITE_CONFIG.domain}/portal/invite?token=${token}`;
  let emailSent = false;
  if (d.sendInviteEmail) {
    const emailPayload = buildWelcomeOnboardingEmail({
      contactPerson: d.contactPerson,
      companyName: d.companyName,
      serviceName: d.serviceName,
      invNumber,
      scopeTotal: scopeGrandTotal,
      invoiceTotal: total,
      paidAmount,
      remainingAmount: preliminaryRemaining,
      paymentSummary: status.toUpperCase(),
      inviteUrl,
      docsCount,
      hasProposal: d.autoProposal,
      maxRevisions: d.maxRevisions,
    });
    const sendRes = await sendResendEmail({
      to: d.email,
      subject: emailPayload.subject,
      html: emailPayload.html,
      text: emailPayload.text,
      logMeta: { template: 'client_onboarding_welcome', companyId },
    });
    emailSent = sendRes.ok;
  }

  return NextResponse.json({
    ok: true,
    companyId,
    projectId: projectRef.id,
    invNumber,
    invoiceTotal: total,
    paidAmount,
    balanceDue,
    docsCount,
    hasProposal: d.autoProposal,
    inviteUrl,
    emailSent,
  });
}

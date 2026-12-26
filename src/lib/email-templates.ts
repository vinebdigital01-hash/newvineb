import { REVIEW_PLATFORMS, SITE_CONFIG } from './site-config';

const LOGO_URL = `${SITE_CONFIG.domain}/images/vineb-mark.png`;

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function fmtInr(n: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Number.isFinite(n) ? n : 0);
}

interface EmailShellOptions {
  preheader: string;
  eyebrow: string;
  headline: string;
  bodyHtml: string;
  ctaLabel?: string;
  ctaHref?: string;
  secondaryNote?: string;
  footerReason: string;
  showReviewLinks?: boolean;
}

/**
 * Bulletproof, WCAG-accessible table-based HTML email shell with Vine B Digital
 * VB mark, obsidian header, crisp white reading surface (>= 12:1 contrast),
 * and Azure-to-Cyan brand accent strip. Zero generic AI filler.
 */
function renderEmailShell(opts: EmailShellOptions): string {
  const safePreheader = escapeHtml(opts.preheader);
  const safeEyebrow = escapeHtml(opts.eyebrow);
  const safeHeadline = escapeHtml(opts.headline);
  const safeFooterReason = escapeHtml(opts.footerReason);

  const ctaBlock =
    opts.ctaLabel && opts.ctaHref
      ? `
      <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:26px 0 18px 0;">
        <tr>
          <td align="center" bgcolor="#0F172A" style="border-radius:10px;background-color:#0F172A;">
            <a href="${escapeHtml(opts.ctaHref)}" target="_blank" rel="noopener noreferrer"
               style="display:inline-block;padding:14px 26px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif;font-size:14px;font-weight:700;line-height:1.2;color:#FFFFFF;text-decoration:none;border-radius:10px;border:1px solid #0891B2;">
              ${escapeHtml(opts.ctaLabel)}
            </a>
          </td>
        </tr>
      </table>`
      : '';

  const secondaryBlock = opts.secondaryNote
    ? `<p style="margin:0 0 16px 0;font-size:13px;line-height:1.55;color:#475569;">${escapeHtml(opts.secondaryNote)}</p>`
    : '';

  const reviewLinksHtml = opts.showReviewLinks
    ? `<p style="margin:10px 0 0 0;font-size:11px;line-height:1.6;color:#475569;">
         Share an honest review: ${REVIEW_PLATFORMS.map(
           (p) =>
             `<a href="${escapeHtml(p.href)}" target="_blank" rel="noopener noreferrer" style="color:#0369A1;text-decoration:underline;">${escapeHtml(p.shortLabel)}</a>`
         ).join(' &middot; ')}
       </p>`
    : '';

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <meta name="color-scheme" content="light" />
  <title>${safeHeadline}</title>
</head>
<body style="margin:0;padding:0;background-color:#EEF2F6;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#0F172A;-webkit-font-smoothing:antialiased;">
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent;font-size:1px;line-height:1px;">
    ${safePreheader}
  </div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#EEF2F6;padding:28px 14px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;background-color:#FFFFFF;border-radius:16px;overflow:hidden;border:1px solid #CBD5E1;">
          <!-- Brand Header -->
          <tr>
            <td style="height:4px;background:linear-gradient(90deg,#2563EB 0%,#0891B2 55%,#22D3EE 100%);background-color:#0891B2;font-size:0;line-height:0;">&nbsp;</td>
          </tr>
          <tr>
            <td bgcolor="#06080F" style="background-color:#06080F;padding:24px 32px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td valign="middle" width="44">
                    <img src="${LOGO_URL}" width="38" height="38" alt="Vine B Digital" style="display:block;width:38px;height:38px;border:0;outline:none;text-decoration:none;border-radius:8px;background-color:#FFFFFF;padding:2px;" />
                  </td>
                  <td valign="middle" style="padding-left:12px;">
                    <p style="margin:0;font-size:16px;font-weight:700;letter-spacing:-0.01em;color:#FFFFFF;">Vine B Digital</p>
                    <p style="margin:2px 0 0 0;font-size:11px;letter-spacing:0.1em;text-transform:uppercase;color:#7DD3FC;font-family:'SFMono-Regular',Consolas,Monaco,monospace;">
                      ${safeEyebrow}
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <!-- Main Body -->
          <tr>
            <td style="padding:32px 32px 26px 32px;">
              <h1 style="margin:0 0 18px 0;font-size:22px;line-height:1.3;font-weight:700;letter-spacing:-0.02em;color:#0F172A;">
                ${safeHeadline}
              </h1>
              ${opts.bodyHtml}
              ${ctaBlock}
              ${secondaryBlock}
              <!-- Signature -->
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:24px;border-top:1px solid #E2E8F0;padding-top:18px;">
                <tr>
                  <td>
                    <p style="margin:0;font-size:14px;font-weight:700;color:#0F172A;">Vine B Digital Team</p>
                    <p style="margin:3px 0 0 0;font-size:12px;line-height:1.5;color:#475569;">
                      Patel Nagar 2nd, Ghaziabad (Delhi NCR)<br />
                      <a href="tel:+919717466626" style="color:#0369A1;text-decoration:none;font-weight:600;">+91 97174 66626</a>
                      &nbsp;&middot;&nbsp;
                      <a href="mailto:hello@vinebdigital.com" style="color:#0369A1;text-decoration:none;">hello@vinebdigital.com</a>
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <!-- Footer -->
          <tr>
            <td bgcolor="#F8FAFC" style="background-color:#F8FAFC;border-top:1px solid #E2E8F0;padding:18px 32px;">
              <p style="margin:0;font-size:11px;line-height:1.6;color:#475569;">
                ${safeFooterReason}<br />
                Vine B Digital &middot; MSME ${escapeHtml(SITE_CONFIG.udyamNumber)} &middot;
                <a href="${SITE_CONFIG.domain}" style="color:#0369A1;text-decoration:underline;">vinebdigital.com</a>
              </p>
              ${reviewLinksHtml}
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

function renderLedgerRows(rows: { label: string; value: string; highlight?: boolean }[]): string {
  const trs = rows
    .map(
      (r, idx) => `
      <tr>
        <td style="padding:10px 14px;font-size:13px;color:${r.highlight ? '#0F172A' : '#475569'};font-weight:${r.highlight ? '700' : '500'};border-top:${idx === 0 ? '0' : '1px solid #E2E8F0'};">
          ${escapeHtml(r.label)}
        </td>
        <td align="right" style="padding:10px 14px;font-size:13px;color:${r.highlight ? '#0369A1' : '#0F172A'};font-weight:700;font-family:'SFMono-Regular',Consolas,Monaco,monospace;border-top:${idx === 0 ? '0' : '1px solid #E2E8F0'};">
          ${escapeHtml(r.value)}
        </td>
      </tr>`
    )
    .join('');

  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:18px 0;background-color:#F8FAFC;border:1px solid #CBD5E1;border-radius:10px;overflow:hidden;">${trs}</table>`;
}

export function buildWelcomeOnboardingEmail(params: {
  contactPerson: string;
  companyName: string;
  serviceName: string;
  invNumber: string;
  scopeTotal: number;
  invoiceTotal: number;
  paidAmount: number;
  remainingAmount: number;
  paymentSummary: string;
  inviteUrl: string;
  docsCount: number;
  hasProposal: boolean;
  maxRevisions: number;
}): { subject: string; html: string; text: string } {
  const subject = `Your Vine B Digital workspace is ready: ${params.companyName}`;
  const checklist = [
    `Welcome Letter & ${params.docsCount} document(s) inside Documents & Assets`,
    ...(params.hasProposal ? ['Scope Proposal ready for one-click e-signature in Proposals'] : []),
    `Live Project Progress tracker (completed work, remaining work & ${params.maxRevisions} included revision round${params.maxRevisions === 1 ? '' : 's'})`,
    `Direct project chat, file uploads & review call booking inside the same portal`,
  ];

  const listHtml = checklist
    .map(
      (item) =>
        `<li style="margin:0 0 8px 0;font-size:14px;line-height:1.5;color:#1E293B;">${escapeHtml(item)}</li>`
    )
    .join('');

  const ledger = renderLedgerRows([
    { label: 'Invoice Number', value: params.invNumber },
    { label: 'Total Project Scope', value: fmtInr(params.scopeTotal) },
    { label: 'Current Invoice', value: `${fmtInr(params.invoiceTotal)} (${params.paymentSummary})` },
    { label: 'Paid Received', value: fmtInr(params.paidAmount) },
    { label: 'Remaining Balance', value: fmtInr(params.remainingAmount), highlight: true },
  ]);

  const bodyHtml = `
    <p style="margin:0 0 14px 0;font-size:15px;line-height:1.6;color:#1E293B;">
      Hi ${escapeHtml(params.contactPerson)},
    </p>
    <p style="margin:0 0 16px 0;font-size:15px;line-height:1.6;color:#1E293B;">
      We have set up your private Client Portal for <strong>${escapeHtml(params.companyName)}</strong> (${escapeHtml(params.serviceName)}). You will not need to chase screenshots on WhatsApp or hunt through email attachments, everything stays inside this workspace.
    </p>
    <p style="margin:18px 0 8px 0;font-size:12px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#0369A1;">
      Inside Your Workspace Today
    </p>
    <ul style="margin:0 0 18px 0;padding-left:20px;">${listHtml}</ul>
    ${ledger}
  `;

  const html = renderEmailShell({
    preheader: `Activate your Vine B Digital portal for ${params.companyName}. Invoice ${params.invNumber}, documents & proposal ready.`,
    eyebrow: 'Client Onboarding',
    headline: `Welcome aboard, ${params.companyName}`,
    bodyHtml,
    ctaLabel: 'Activate Your Client Portal',
    ctaHref: params.inviteUrl,
    secondaryNote: 'This activation link expires in 7 days. Reply to this email if you need any help signing in.',
    footerReason: `You received this because a Vine B Digital workspace was created for ${params.companyName}.`,
  });

  const text = [
    `Hi ${params.contactPerson},`,
    ``,
    `Your private Vine B Digital Client Portal for ${params.companyName} (${params.serviceName}) is ready.`,
    ``,
    `Invoice: ${params.invNumber}`,
    `Total Scope: ${fmtInr(params.scopeTotal)}`,
    `Current Invoice: ${fmtInr(params.invoiceTotal)} (${params.paymentSummary})`,
    `Paid Received: ${fmtInr(params.paidAmount)}`,
    `Remaining Balance: ${fmtInr(params.remainingAmount)}`,
    ``,
    `Activate your portal (expires in 7 days):`,
    params.inviteUrl,
    ``,
    `Vine B Digital Team | +91 97174 66626 | hello@vinebdigital.com`,
  ].join('\n');

  return { subject, html, text };
}

export function buildPaymentDripEmail(params: {
  companyName: string;
  contactPerson?: string;
  invNumber: string;
  totalAmount: number;
  paidAmount: number;
  remainingAmount: number;
  stageLabel: 'Upcoming Due' | 'Friendly Reminder' | 'Overdue Balance' | 'Final Reminder';
  portalInvoiceUrl: string;
}): { subject: string; html: string; text: string } {
  const greeting = params.contactPerson || params.companyName;
  const subject = `${params.stageLabel}: ${fmtInr(params.remainingAmount)} remaining (${params.invNumber})`;
  const ledger = renderLedgerRows([
    { label: 'Invoice / Reference', value: params.invNumber },
    { label: 'Invoice Total', value: fmtInr(params.totalAmount) },
    { label: 'Paid So Far', value: fmtInr(params.paidAmount) },
    { label: 'Remaining Due', value: fmtInr(params.remainingAmount), highlight: true },
  ]);

  const toneLine =
    params.stageLabel === 'Overdue Balance' || params.stageLabel === 'Final Reminder'
      ? `This balance is past its scheduled due date. Please clear it inside your portal so upcoming delivery milestones stay on track without pause.`
      : `This is a quick automated reminder from your project billing schedule so you never have to dig through old chats for invoice details.`;

  const bodyHtml = `
    <p style="margin:0 0 14px 0;font-size:15px;line-height:1.6;color:#1E293B;">
      Hi ${escapeHtml(greeting)},
    </p>
    <p style="margin:0 0 14px 0;font-size:15px;line-height:1.6;color:#1E293B;">
      ${escapeHtml(toneLine)}
    </p>
    ${ledger}
    <p style="margin:0;font-size:13px;line-height:1.6;color:#475569;">
      Pay directly via UPI QR or NEFT/IMPS inside the portal and submit your 12-digit UTR for instant receipt confirmation. Already paid? Just reply with your UTR or upload it on the invoice screen and reminders stop immediately.
    </p>
  `;

  const html = renderEmailShell({
    preheader: `${params.stageLabel}: ${fmtInr(params.remainingAmount)} remaining on ${params.invNumber}.`,
    eyebrow: params.stageLabel,
    headline: `Balance due: ${fmtInr(params.remainingAmount)}`,
    bodyHtml,
    ctaLabel: 'View & Pay Invoice in Portal',
    ctaHref: params.portalInvoiceUrl,
    footerReason: `Automated billing reminder for your active project with Vine B Digital (${params.companyName}).`,
  });

  const text = [
    `Hi ${greeting},`,
    ``,
    `${params.stageLabel} for ${params.invNumber}:`,
    `Total: ${fmtInr(params.totalAmount)}`,
    `Paid So Far: ${fmtInr(params.paidAmount)}`,
    `Remaining Due: ${fmtInr(params.remainingAmount)}`,
    ``,
    `View & Pay in Portal: ${params.portalInvoiceUrl}`,
    `Already paid? Submit your 12-digit UTR inside the portal and reminders stop immediately.`,
  ].join('\n');

  return { subject, html, text };
}

export function buildRevisionNotificationEmail(params: {
  recipientName: string;
  projectName: string;
  revisionNumber: number;
  maxRevisions: number;
  status: string;
  whereProblem: string;
  adminNote?: string;
  portalProjectUrl: string;
  projectProgressPct?: number;
}): { subject: string; html: string; text: string } {
  const subject = `Revision #${params.revisionNumber} ${params.status}: ${params.projectName}`;
  const bodyHtml = `
    <p style="margin:0 0 14px 0;font-size:15px;line-height:1.6;color:#1E293B;">
      Hi ${escapeHtml(params.recipientName)},
    </p>
    <p style="margin:0 0 14px 0;font-size:15px;line-height:1.6;color:#1E293B;">
      Revision round <strong>#${params.revisionNumber} of ${params.maxRevisions}</strong> for <strong>${escapeHtml(params.projectName)}</strong> is now marked <strong>${escapeHtml(params.status.toUpperCase())}</strong>.
    </p>
    ${renderLedgerRows([
      { label: 'Area / Section', value: params.whereProblem.slice(0, 64) },
      { label: 'Revision Count', value: `${params.revisionNumber} / ${params.maxRevisions}` },
      { label: 'Current Status', value: params.status.toUpperCase(), highlight: true },
    ])}
    ${
      params.adminNote
        ? `<div style="margin:16px 0;padding:14px 16px;background-color:#F0F9FF;border-left:3px solid #0891B2;border-radius:6px;font-size:14px;line-height:1.55;color:#0F172A;">
             <strong style="display:block;font-size:11px;letter-spacing:0.08em;text-transform:uppercase;color:#0369A1;margin-bottom:4px;">Team Note</strong>
             ${escapeHtml(params.adminNote)}
           </div>`
        : ''
    }
  `;

  const isCompletedStatus = ['completed', 'resolved', 'approved', 'done', 'closed'].includes(
    params.status.trim().toLowerCase()
  );
  const showReviewLinks =
    isCompletedStatus &&
    typeof params.projectProgressPct === 'number' &&
    params.projectProgressPct > 70;

  const html = renderEmailShell({
    preheader: `Revision #${params.revisionNumber} for ${params.projectName} is ${params.status}.`,
    eyebrow: 'Revision Update',
    headline: `Revision #${params.revisionNumber} ${params.status}`,
    bodyHtml,
    ctaLabel: 'Open Project Workspace',
    ctaHref: params.portalProjectUrl,
    footerReason: 'Sent because you have an active revision tracked inside your Vine B Digital Client Portal.',
    showReviewLinks,
  });

  const text = [
    `Hi ${params.recipientName},`,
    `Revision #${params.revisionNumber} of ${params.maxRevisions} for ${params.projectName} is now ${params.status}.`,
    `Area: ${params.whereProblem}`,
    params.adminNote ? `Team Note: ${params.adminNote}` : '',
    `Open Project: ${params.portalProjectUrl}`,
    ...(showReviewLinks
      ? [
          '',
          `Share an honest review: Google (${SITE_CONFIG.googleMapsUrl}) | Clutch (${SITE_CONFIG.clutchUrl}) | GoodFirms (${SITE_CONFIG.goodfirmsUrl})`,
        ]
      : []),
  ]
    .filter(Boolean)
    .join('\n');

  return { subject, html, text };
}

export function buildGhostLeadFollowUpEmail(params: {
  leadName: string;
  companyName?: string;
  serviceWanted: string;
  customBody?: string;
  customSubject?: string;
}): { subject: string; html: string; text: string } {
  const safeService = params.serviceWanted.trim() || 'your digital project';
  const subject =
    params.customSubject?.trim() ||
    `Still planning ${safeService}${params.companyName ? ` for ${params.companyName}` : ''}?`;

  const defaultParagraphs = [
    `You reached out to us earlier about ${safeService}. We never got to close the loop, so our team wanted to check in briefly.`,
    `If timing shifted or you had questions on budget, ownership, or deliverables, just reply with one line and we will send a clear scope and exact timeline.`,
    `No hard pitch, you can also test our live builds first at vinebdigital.com/projects before deciding.`,
  ];

  const paragraphs = params.customBody?.trim()
    ? params.customBody
        .trim()
        .split(/\n{2,}/)
        .map((p) => p.trim())
        .filter(Boolean)
    : defaultParagraphs;

  const bodyHtml = `
    <p style="margin:0 0 14px 0;font-size:15px;line-height:1.6;color:#1E293B;">
      Hi ${escapeHtml(params.leadName)},
    </p>
    ${paragraphs
      .map(
        (p) =>
          `<p style="margin:0 0 14px 0;font-size:15px;line-height:1.6;color:#1E293B;">${escapeHtml(p).replace(/\n/g, '<br />')}</p>`
      )
      .join('')}
  `;

  const html = renderEmailShell({
    preheader: `Quick follow-up regarding ${safeService} from Vine B Digital Team.`,
    eyebrow: 'Personal Follow-Up',
    headline: `Checking in on ${safeService}`,
    bodyHtml,
    ctaLabel: 'Book a 15-Min Call or View Live Demos',
    ctaHref: `${SITE_CONFIG.domain}/contact-us/call`,
    secondaryNote: 'Prefer WhatsApp? Message us directly on +91 97174 66626 with your goal and our team will reply promptly.',
    footerReason: `You received this personal follow-up because you previously contacted Vine B Digital regarding ${safeService}. Reply "stop" if you would prefer no further follow-ups.`,
  });

  const text = [
    `Hi ${params.leadName},`,
    ``,
    ...paragraphs,
    ``,
    `Book a quick call: ${SITE_CONFIG.domain}/contact-us/call`,
    `Or WhatsApp: +91 97174 66626`,
    ``,
    `Vine B Digital Team | Ghaziabad`,
  ].join('\n');

  return { subject, html, text };
}

export function buildGhostLeadWhatsAppText(params: {
  leadName: string;
  companyName?: string;
  serviceWanted: string;
}): string {
  const target = params.companyName ? `${params.serviceWanted} (${params.companyName})` : params.serviceWanted;
  return `Hi ${params.leadName}, Neeraj here from Vine B Digital (Ghaziabad). You had reached out earlier regarding ${target}. Are you still planning this, or did the timeline shift? Happy to share a quick demo or exact quote if useful. Live work: https://vinebdigital.com/projects`;
}

export function buildMagicLinkEmail(params: {
  recipientName?: string;
  magicUrl: string;
}): { subject: string; html: string; text: string } {
  const greeting = params.recipientName?.trim() || 'there';
  const subject = 'Your one-tap sign-in link for Vine B Digital Client Portal';
  const bodyHtml = `
    <p style="margin:0 0 14px 0;font-size:15px;line-height:1.6;color:#1E293B;">
      Hi ${escapeHtml(greeting)},
    </p>
    <p style="margin:0 0 16px 0;font-size:15px;line-height:1.6;color:#1E293B;">
      Click the button below to sign directly into your Vine B Digital Client Portal without entering a password.
    </p>
    <p style="margin:0 0 12px 0;font-size:13px;line-height:1.55;color:#475569;">
      This single-use link expires in <strong>15 minutes</strong>. If you did not request this email, you can safely ignore it.
    </p>
  `;

  const html = renderEmailShell({
    preheader: 'One-tap passwordless sign-in to your Vine B Digital Client Portal (expires in 15 min).',
    eyebrow: 'Secure Sign-In',
    headline: 'Open your Client Portal',
    bodyHtml,
    ctaLabel: 'Sign In to Client Portal',
    ctaHref: params.magicUrl,
    secondaryNote: 'For your security, this link works once and cannot be reused after signing in.',
    footerReason: 'You received this because a passwordless sign-in link was requested for your portal email.',
  });

  const text = [
    `Hi ${greeting},`,
    ``,
    `Sign in directly to your Vine B Digital Client Portal (single-use link, expires in 15 minutes):`,
    params.magicUrl,
    ``,
    `If you did not request this, ignore this email.`,
  ].join('\n');

  return { subject, html, text };
}

export interface WeeklyPulseEmailParams {
  recipientName: string;
  companyName: string;
  projectName: string;
  stage: string;
  progressPct: number;
  progressNote?: string;
  completedDeliverables: string[];
  remainingDeliverables: string[];
  pendingInvoicesCount: number;
  pendingProposalsCount: number;
  pendingTasksCount: number;
  openRevisionsCount: number;
  portalProjectUrl: string;
  weekLabel: string;
}

export function buildWeeklyPulseEmail(params: WeeklyPulseEmailParams): {
  subject: string;
  html: string;
  text: string;
} {
  const pct = Math.max(0, Math.min(100, Math.round(params.progressPct)));
  const remainingPct = Math.max(0, 100 - pct);
  const doneList = params.completedDeliverables.slice(0, 6);
  const nextList = params.remainingDeliverables.slice(0, 6);
  const pendingItems: string[] = [];
  if (params.pendingInvoicesCount > 0) {
    pendingItems.push(`${params.pendingInvoicesCount} invoice(s) awaiting payment`);
  }
  if (params.pendingProposalsCount > 0) {
    pendingItems.push(`${params.pendingProposalsCount} proposal(s) awaiting e-signature`);
  }
  if (params.pendingTasksCount > 0) {
    pendingItems.push(`${params.pendingTasksCount} task approval(s) pending`);
  }
  if (params.openRevisionsCount > 0) {
    pendingItems.push(`${params.openRevisionsCount} revision(s) in progress`);
  }

  const subject = `Weekly Pulse (${params.weekLabel}): ${params.projectName} is ${pct}% complete`;

  const doneHtml =
    doneList.length > 0
      ? `<ul style="margin:6px 0 0 0;padding-left:18px;">${doneList
          .map(
            (item) =>
              `<li style="margin:0 0 4px 0;font-size:13px;line-height:1.5;color:#1E293B;">${escapeHtml(item)}</li>`
          )
          .join('')}</ul>`
      : `<p style="margin:6px 0 0 0;font-size:13px;color:#64748B;">Progress is logged live inside your portal.</p>`;

  const nextHtml =
    nextList.length > 0
      ? `<ul style="margin:6px 0 0 0;padding-left:18px;">${nextList
          .map(
            (item) =>
              `<li style="margin:0 0 4px 0;font-size:13px;line-height:1.5;color:#1E293B;">${escapeHtml(item)}</li>`
          )
          .join('')}</ul>`
      : `<p style="margin:6px 0 0 0;font-size:13px;color:#059669;">No remaining deliverables listed.</p>`;

  const pendingHtml =
    pendingItems.length > 0
      ? `<div style="margin:16px 0;padding:12px 14px;background-color:#FFFBEB;border-left:3px solid #D97706;border-radius:6px;font-size:13px;line-height:1.55;color:#78350F;">
           <strong style="display:block;font-size:11px;letter-spacing:0.08em;text-transform:uppercase;color:#B45309;margin-bottom:4px;">Pending Actions on Your Side</strong>
           ${pendingItems.map((p) => escapeHtml(p)).join(' &middot; ')}
         </div>`
      : '';

  const noteHtml = params.progressNote?.trim()
    ? `<div style="margin:14px 0;padding:12px 14px;background-color:#F0F9FF;border-left:3px solid #0891B2;border-radius:6px;font-size:13px;line-height:1.55;color:#0F172A;">
         <strong style="display:block;font-size:11px;letter-spacing:0.08em;text-transform:uppercase;color:#0369A1;margin-bottom:4px;">This Week's Note</strong>
         ${escapeHtml(params.progressNote.trim())}
       </div>`
    : '';

  const bodyHtml = `
    <p style="margin:0 0 14px 0;font-size:15px;line-height:1.6;color:#1E293B;">
      Hi ${escapeHtml(params.recipientName)},
    </p>
    <p style="margin:0 0 14px 0;font-size:15px;line-height:1.6;color:#1E293B;">
      Here is your quick Friday pulse for <strong>${escapeHtml(params.projectName)}</strong> (${escapeHtml(params.companyName)}), so you always know exactly where delivery stands without chasing updates.
    </p>
    ${renderLedgerRows([
      { label: 'Current Stage', value: params.stage },
      { label: 'Completed Work', value: `${pct}%`, highlight: true },
      { label: 'Remaining Work', value: `${remainingPct}%` },
    ])}
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:10px 0 18px 0;">
      <tr>
        <td style="background-color:#E2E8F0;border-radius:999px;height:8px;overflow:hidden;">
          <div style="width:${pct}%;height:8px;background-color:#0891B2;border-radius:999px;"></div>
        </td>
      </tr>
    </table>
    ${noteHtml}
    <p style="margin:16px 0 4px 0;font-size:11px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#059669;">
      Completed So Far (${params.completedDeliverables.length})
    </p>
    ${doneHtml}
    <p style="margin:16px 0 4px 0;font-size:11px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#0369A1;">
      Next Focus / Remaining (${params.remainingDeliverables.length})
    </p>
    ${nextHtml}
    ${pendingHtml}
  `;

  const html = renderEmailShell({
    preheader: `${params.projectName} weekly pulse: ${pct}% done (${params.stage}), ${remainingPct}% remaining.`,
    eyebrow: `Weekly Pulse · ${params.weekLabel}`,
    headline: `${params.projectName}: ${pct}% Complete`,
    bodyHtml,
    ctaLabel: 'Open Live Project Workspace',
    ctaHref: params.portalProjectUrl,
    secondaryNote: 'Reply to this email or open your Project Chat inside the portal if you have any feedback or priority shifts for next week.',
    footerReason: `Weekly project pulse sent by Vine B Digital for ${params.companyName}.`,
    showReviewLinks: pct > 70,
  });

  const text = [
    `Hi ${params.recipientName},`,
    ``,
    `Weekly Pulse (${params.weekLabel}) for ${params.projectName} (${params.companyName}):`,
    `Stage: ${params.stage} | Completed: ${pct}% | Remaining: ${remainingPct}%`,
    params.progressNote?.trim() ? `Note: ${params.progressNote.trim()}` : '',
    doneList.length > 0 ? `Completed: ${doneList.join(', ')}` : '',
    nextList.length > 0 ? `Next Focus: ${nextList.join(', ')}` : '',
    pendingItems.length > 0 ? `Pending Actions: ${pendingItems.join(', ')}` : '',
    ``,
    `Open Live Workspace: ${params.portalProjectUrl}`,
    ``,
    `Vine B Digital Team | +91 97174 66626 | hello@vinebdigital.com`,
  ]
    .filter(Boolean)
    .join('\n');

  return { subject, html, text };
}

export function buildWeeklyPulseWhatsAppText(params: WeeklyPulseEmailParams): string {
  const pct = Math.max(0, Math.min(100, Math.round(params.progressPct)));
  const remainingPct = Math.max(0, 100 - pct);
  const doneLine =
    params.completedDeliverables.length > 0
      ? `Done: ${params.completedDeliverables.slice(0, 3).join(', ')}`
      : '';
  const nextLine =
    params.remainingDeliverables.length > 0
      ? `Next: ${params.remainingDeliverables.slice(0, 3).join(', ')}`
      : '';
  const pendingParts: string[] = [];
  if (params.pendingInvoicesCount > 0) pendingParts.push(`${params.pendingInvoicesCount} invoice(s) due`);
  if (params.pendingProposalsCount > 0) pendingParts.push(`${params.pendingProposalsCount} proposal(s) to sign`);
  if (params.pendingTasksCount > 0) pendingParts.push(`${params.pendingTasksCount} approval(s)`);
  if (params.openRevisionsCount > 0) pendingParts.push(`${params.openRevisionsCount} revision(s) open`);

  return [
    `Hi ${params.recipientName}, here is your Friday Weekly Pulse for *${params.projectName}* (${params.weekLabel}):`,
    `Stage: ${params.stage} | Progress: ${pct}% done (${remainingPct}% remaining)`,
    params.progressNote?.trim() ? `Update: ${params.progressNote.trim()}` : '',
    doneLine,
    nextLine,
    pendingParts.length > 0 ? `Pending on your side: ${pendingParts.join(', ')}` : '',
    `Live workspace: ${params.portalProjectUrl}`,
    `- Vine B Digital Team`,
  ]
    .filter(Boolean)
    .join('\n');
}

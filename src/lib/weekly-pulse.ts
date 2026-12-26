import { FieldValue } from 'firebase-admin/firestore';
import {
  buildWeeklyPulseEmail,
  buildWeeklyPulseWhatsAppText,
  type WeeklyPulseEmailParams,
} from '@/lib/email-templates';
import { getAdminDb, hasFirebaseAdminConfig } from '@/lib/firebase-admin';
import { createPortalNotification, sendResendEmail } from '@/lib/notifications';
import { SITE_CONFIG } from '@/lib/site-config';

export const STAGE_DEFAULT_PROGRESS_PCT: Record<string, number> = {
  Discovery: 15,
  Design: 35,
  Development: 65,
  Review: 85,
  Live: 100,
};

function toMillis(val: unknown): number | null {
  if (!val) return null;
  if (typeof val === 'string') {
    const ms = Date.parse(val);
    return Number.isNaN(ms) ? null : ms;
  }
  if (typeof val === 'object' && val !== null && 'toDate' in val) {
    return (val as { toDate: () => Date }).toDate().getTime();
  }
  return null;
}

export function getEffectiveProjectPct(stage: string, progressPct: unknown): number {
  if (typeof progressPct === 'number' && Number.isFinite(progressPct)) {
    return Math.max(0, Math.min(100, Math.round(progressPct)));
  }
  return STAGE_DEFAULT_PROGRESS_PCT[stage] ?? 15;
}

export function formatIstWeekLabel(nowMs = Date.now()): string {
  return new Intl.DateTimeFormat('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    timeZone: 'Asia/Kolkata',
  }).format(new Date(nowMs));
}

export function toWhatsAppDigits(rawPhone: string | undefined): string | null {
  if (!rawPhone) return null;
  const digits = rawPhone.replace(/[^\d]/g, '');
  if (!digits || digits.length < 10) return null;
  if (digits.length === 10) return `91${digits}`;
  return digits;
}

export function isFridayIst(nowMs = Date.now()): boolean {
  const weekday = new Intl.DateTimeFormat('en-US', {
    weekday: 'short',
    timeZone: 'Asia/Kolkata',
  }).format(new Date(nowMs));
  return weekday === 'Fri';
}

export interface WeeklyPulseResult {
  projectId: string;
  projectName: string;
  companyName: string;
  email?: string;
  sent: boolean;
  skippedReason?: string;
  whatsappText: string;
  waHref?: string;
}

interface PendingCounts {
  invoices: number;
  proposals: number;
  tasks: number;
  revisions: number;
}

async function getPendingCountsByCompany(companyIds: Set<string>): Promise<{
  companyCounts: Map<string, PendingCounts>;
  projectRevisions: Map<string, number>;
}> {
  const db = getAdminDb();
  const [invSnap, propSnap, taskSnap, revSnap] = await Promise.all([
    db.collection('invoices').limit(300).get(),
    db.collection('proposals').limit(300).get(),
    db.collection('tasks').limit(300).get(),
    db.collection('project_revisions').limit(300).get(),
  ]);

  const companyCounts = new Map<string, PendingCounts>();
  const ensure = (cid: string): PendingCounts => {
    let row = companyCounts.get(cid);
    if (!row) {
      row = { invoices: 0, proposals: 0, tasks: 0, revisions: 0 };
      companyCounts.set(cid, row);
    }
    return row;
  };

  for (const doc of invSnap.docs) {
    const d = doc.data();
    const cid = String(d.companyId || '');
    const status = String(d.status || '').toLowerCase();
    if (companyIds.has(cid) && status !== 'paid' && status !== 'cancelled' && status !== 'draft') {
      ensure(cid).invoices += 1;
    }
  }

  for (const doc of propSnap.docs) {
    const d = doc.data();
    const cid = String(d.companyId || '');
    const status = String(d.status || '').toLowerCase();
    if (companyIds.has(cid) && (status === 'sent' || status === 'viewed')) {
      ensure(cid).proposals += 1;
    }
  }

  for (const doc of taskSnap.docs) {
    const d = doc.data();
    const cid = String(d.companyId || '');
    const status = String(d.status || '').toLowerCase();
    if (
      companyIds.has(cid) &&
      status !== 'approved' &&
      status !== 'done' &&
      status !== 'completed'
    ) {
      ensure(cid).tasks += 1;
    }
  }

  const projectRevisions = new Map<string, number>();
  for (const doc of revSnap.docs) {
    const d = doc.data();
    const status = String(d.status || '').toLowerCase();
    const pid = String(d.projectId || '');
    if (pid && (status === 'pending' || status === 'in-progress')) {
      projectRevisions.set(pid, (projectRevisions.get(pid) || 0) + 1);
    }
  }

  return { companyCounts, projectRevisions };
}

export async function runWeeklyPulseDigest(opts: {
  projectId?: string;
  onlyScheduledEligible?: boolean;
  dryRun?: boolean;
}): Promise<{ ok: boolean; sentCount: number; results: WeeklyPulseResult[]; errors: string[] }> {
  if (!hasFirebaseAdminConfig()) {
    return { ok: false, sentCount: 0, results: [], errors: ['Firebase Admin not configured'] };
  }

  const db = getAdminDb();
  const nowMs = Date.now();
  const fiveDaysMs = 5 * 24 * 60 * 60 * 1000;
  const weekLabel = formatIstWeekLabel(nowMs);

  const projectDocs = opts.projectId
    ? await db
        .collection('projects')
        .doc(opts.projectId)
        .get()
        .then((s) => (s.exists ? [s] : []))
    : (await db.collection('projects').limit(150).get()).docs;

  if (projectDocs.length === 0) {
    return { ok: true, sentCount: 0, results: [], errors: [] };
  }

  const companyIds = new Set<string>();
  for (const doc of projectDocs) {
    const cid = String(doc.data()?.companyId || '');
    if (cid) companyIds.add(cid);
  }

  const [companiesSnap, pendingData] = await Promise.all([
    db.collection('companies').limit(200).get(),
    getPendingCountsByCompany(companyIds),
  ]);

  const companyMap = new Map<
    string,
    {
      name: string;
      contactPerson: string;
      email: string;
      phone: string;
      automationsPaused: boolean;
    }
  >();
  for (const doc of companiesSnap.docs) {
    const d = doc.data() as Record<string, unknown>;
    companyMap.set(doc.id, {
      name: String(d.name || 'Client'),
      contactPerson:
        typeof d.contactPerson === 'string' && d.contactPerson.trim()
          ? d.contactPerson.trim()
          : String(d.name || 'Client'),
      email: typeof d.email === 'string' ? d.email.trim() : '',
      phone:
        typeof d.whatsapp === 'string' && d.whatsapp.trim()
          ? d.whatsapp.trim()
          : typeof d.phone === 'string'
            ? d.phone.trim()
            : '',
      automationsPaused: Boolean(d.automationsPaused),
    });
  }

  let sentCount = 0;
  const results: WeeklyPulseResult[] = [];
  const errors: string[] = [];

  for (const projDoc of projectDocs) {
    const p = projDoc.data() as Record<string, unknown>;
    const companyId = String(p.companyId || '');
    const company = companyMap.get(companyId);
    if (!company) continue;

    const projectName = String(p.name || 'Ongoing Project');
    const stage = String(p.stage || 'Discovery');
    const progressPct = getEffectiveProjectPct(stage, p.progressPct);
    const lastPulseMs = toMillis(p.lastWeeklyPulseAt);

    const counts = pendingData.companyCounts.get(companyId) || {
      invoices: 0,
      proposals: 0,
      tasks: 0,
      revisions: 0,
    };
    const openRevisionsCount = pendingData.projectRevisions.get(projDoc.id) || 0;

    const completedDeliverables = Array.isArray(p.completedDeliverables)
      ? p.completedDeliverables.map(String).filter(Boolean)
      : [];
    const remainingDeliverables = Array.isArray(p.remainingDeliverables)
      ? p.remainingDeliverables.map(String).filter(Boolean)
      : [];

    const pulseParams: WeeklyPulseEmailParams = {
      recipientName: company.contactPerson,
      companyName: company.name,
      projectName,
      stage,
      progressPct,
      progressNote: typeof p.progressNote === 'string' ? p.progressNote : undefined,
      completedDeliverables,
      remainingDeliverables,
      pendingInvoicesCount: counts.invoices,
      pendingProposalsCount: counts.proposals,
      pendingTasksCount: counts.tasks,
      openRevisionsCount,
      portalProjectUrl: `${SITE_CONFIG.domain}/portal/projects`,
      weekLabel,
    };

    const whatsappText = buildWeeklyPulseWhatsAppText(pulseParams);
    const waDigits = toWhatsAppDigits(company.phone);
    const waHref = waDigits
      ? `https://wa.me/${waDigits}?text=${encodeURIComponent(whatsappText)}`
      : undefined;

    if (opts.onlyScheduledEligible) {
      if (company.automationsPaused) {
        results.push({
          projectId: projDoc.id,
          projectName,
          companyName: company.name,
          email: company.email || undefined,
          sent: false,
          skippedReason: 'automations_paused',
          whatsappText,
          waHref,
        });
        continue;
      }
      if (stage === 'Live' && progressPct >= 100) {
        results.push({
          projectId: projDoc.id,
          projectName,
          companyName: company.name,
          email: company.email || undefined,
          sent: false,
          skippedReason: 'project_live_complete',
          whatsappText,
          waHref,
        });
        continue;
      }
      if (lastPulseMs !== null && nowMs - lastPulseMs < fiveDaysMs) {
        results.push({
          projectId: projDoc.id,
          projectName,
          companyName: company.name,
          email: company.email || undefined,
          sent: false,
          skippedReason: 'sent_recently',
          whatsappText,
          waHref,
        });
        continue;
      }
    }

    if (opts.dryRun) {
      results.push({
        projectId: projDoc.id,
        projectName,
        companyName: company.name,
        email: company.email || undefined,
        sent: false,
        skippedReason: 'dry_run',
        whatsappText,
        waHref,
      });
      continue;
    }

    if (!company.email || !company.email.includes('@')) {
      results.push({
        projectId: projDoc.id,
        projectName,
        companyName: company.name,
        sent: false,
        skippedReason: 'missing_email',
        whatsappText,
        waHref,
      });
      continue;
    }

    const emailPayload = buildWeeklyPulseEmail(pulseParams);
    const sendRes = await sendResendEmail({
      to: company.email,
      subject: emailPayload.subject,
      html: emailPayload.html,
      text: emailPayload.text,
      logMeta: { template: 'weekly_pulse', companyId },
    });

    if (sendRes.ok || sendRes.skipped) {
      await createPortalNotification({
        companyId,
        type: 'weekly_pulse',
        title: `Weekly Pulse: ${projectName} (${progressPct}%)`,
        body: pulseParams.progressNote?.trim() || `Stage: ${stage}. ${progressPct}% complete, ${Math.max(0, 100 - progressPct)}% remaining.`,
        href: '/portal/projects',
      });
    }

    if (sendRes.ok) {
      await projDoc.ref.update({ lastWeeklyPulseAt: FieldValue.serverTimestamp() });
      sentCount += 1;
      results.push({
        projectId: projDoc.id,
        projectName,
        companyName: company.name,
        email: company.email,
        sent: true,
        whatsappText,
        waHref,
      });
    } else {
      if (!sendRes.skipped && sendRes.reason) {
        errors.push(`WeeklyPulse (${projectName}): ${sendRes.reason}`);
      }
      results.push({
        projectId: projDoc.id,
        projectName,
        companyName: company.name,
        email: company.email,
        sent: false,
        skippedReason: sendRes.skipped ? 'email_not_configured' : sendRes.reason || 'send_failed',
        whatsappText,
        waHref,
      });
    }
  }

  return { ok: true, sentCount, results, errors };
}

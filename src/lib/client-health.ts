import type {
  AdminCompany,
  AdminInvoice,
  AdminProject,
  AdminProjectRevision,
  AdminTicket,
} from './admin-data';

export type HealthTier = 'healthy' | 'watch' | 'at_risk';

export interface ClientHealthResult {
  companyId: string;
  companyName: string;
  score: number;
  tier: HealthTier;
  reasons: string[];
  actionLabel: string;
  actionHref: string;
}

const DAY_MS = 24 * 60 * 60 * 1000;

function parseMs(iso?: string): number | null {
  if (!iso) return null;
  const ms = Date.parse(iso);
  return Number.isNaN(ms) ? null : ms;
}

/**
 * Pure, deterministic 0-100 churn & delivery health score computed from real
 * Firestore records. Safe for both Server Components and Client Components.
 */
export function computeClientHealthScores(params: {
  companies: AdminCompany[];
  projects: AdminProject[];
  invoices: AdminInvoice[];
  tickets: AdminTicket[];
  revisions: AdminProjectRevision[];
  includeFinancials: boolean;
  nowMs?: number;
}): ClientHealthResult[] {
  const nowMs = params.nowMs ?? Date.now();

  const results: ClientHealthResult[] = params.companies.map((company) => {
    let score = 100;
    const reasons: string[] = [];
    let actionLabel = 'View Client';
    let actionHref = '/admin/clients';

    const compProjects = params.projects.filter((p) => p.companyId === company.id);
    const compInvoices = params.invoices.filter((i) => i.companyId === company.id);
    const compTickets = params.tickets.filter(
      (t) => t.companyId === company.id && t.status !== 'closed'
    );
    const compRevisions = params.revisions.filter(
      (r) => r.companyId === company.id && (r.status === 'pending' || r.status === 'in-progress')
    );

    // 1. Overdue / unpaid invoice risk
    if (params.includeFinancials) {
      const overdueInvoices = compInvoices.filter((inv) => {
        if (inv.status === 'paid' || inv.status === 'cancelled' || inv.status === 'draft') {
          return false;
        }
        const due = Math.max(0, inv.total - (inv.paidAmount || 0));
        if (due <= 0) return false;
        if (inv.status === 'overdue') return true;
        const dueMs = parseMs(inv.dueDate);
        return dueMs !== null && dueMs < nowMs;
      });
      if (overdueInvoices.length > 0) {
        const penalty = Math.min(35, 20 + (overdueInvoices.length - 1) * 5);
        score -= penalty;
        reasons.push(`${overdueInvoices.length} overdue invoice${overdueInvoices.length > 1 ? 's' : ''}`);
        actionLabel = 'Follow Up Payment';
        actionHref = '/admin/invoices';
      }
    }

    // 2. Stale / open support tickets
    if (compTickets.length > 0) {
      const staleTickets = compTickets.filter((t) => {
        const ms = parseMs(t.updatedAt);
        return ms !== null && nowMs - ms >= 2 * DAY_MS;
      });
      if (staleTickets.length > 0) {
        score -= Math.min(20, staleTickets.length * 10);
        reasons.push(`${staleTickets.length} ticket${staleTickets.length > 1 ? 's' : ''} open > 2d`);
        if (actionHref === '/admin/clients') {
          actionLabel = 'Reply Ticket';
          actionHref = '/admin/support';
        }
      } else {
        score -= Math.min(8, compTickets.length * 4);
        reasons.push(`${compTickets.length} open ticket${compTickets.length > 1 ? 's' : ''}`);
      }
    }

    // 3. Pending revisions waiting on team
    if (compRevisions.length > 0) {
      const staleRevs = compRevisions.filter((r) => {
        const ms = parseMs(r.createdAt);
        return ms !== null && nowMs - ms >= 3 * DAY_MS;
      });
      if (staleRevs.length > 0) {
        score -= Math.min(20, staleRevs.length * 10);
        reasons.push(`${staleRevs.length} revision${staleRevs.length > 1 ? 's' : ''} open > 3d`);
        if (actionHref === '/admin/clients') {
          actionLabel = 'Handle Revision';
          actionHref = '/admin/projects#revisions-section';
        }
      } else {
        score -= Math.min(8, compRevisions.length * 4);
        reasons.push(`${compRevisions.length} active revision${compRevisions.length > 1 ? 's' : ''}`);
      }
    }

    // 4. Silence / stale project updates (active non-Live projects)
    const activeProjects = compProjects.filter((p) => p.stage !== 'Live');
    if (activeProjects.length > 0) {
      let maxIdleDays = 0;
      for (const proj of activeProjects) {
        const ms = parseMs(proj.updatedAt);
        if (ms !== null) {
          const days = Math.floor((nowMs - ms) / DAY_MS);
          if (days > maxIdleDays) maxIdleDays = days;
        }
      }
      if (maxIdleDays >= 14) {
        score -= 20;
        reasons.push(`No project update (${maxIdleDays}d)`);
        if (actionHref === '/admin/clients') {
          actionLabel = 'Send Weekly Pulse';
          actionHref = '/admin/projects#weekly-pulse-section';
        }
      } else if (maxIdleDays >= 7) {
        score -= 10;
        reasons.push(`Quiet for ${maxIdleDays}d`);
        if (actionHref === '/admin/clients') {
          actionLabel = 'Send Weekly Pulse';
          actionHref = '/admin/projects#weekly-pulse-section';
        }
      }
    }

    // 5. Paused automations note (minor watch signal)
    if (company.automationsPaused) {
      score -= 5;
      reasons.push('Automations paused');
    }

    const clamped = Math.max(0, Math.min(100, score));
    const tier: HealthTier =
      clamped >= 80 ? 'healthy' : clamped >= 55 ? 'watch' : 'at_risk';

    return {
      companyId: company.id,
      companyName: company.name,
      score: clamped,
      tier,
      reasons: reasons.length > 0 ? reasons : ['All milestones & billing on track'],
      actionLabel,
      actionHref,
    };
  });

  return results.sort((a, b) => a.score - b.score || a.companyName.localeCompare(b.companyName));
}

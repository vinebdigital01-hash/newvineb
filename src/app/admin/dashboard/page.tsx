import Link from 'next/link';
import { requireAdminSession } from '@/lib/auth';
import {
  canViewFinancialAmounts,
  getAdminActivities,
  getAdminCompanies,
  getAdminInvoices,
  getAdminLeads,
  getAdminPayments,
  getAdminProjectRevisions,
  getAdminProjects,
  getAdminServiceAddons,
  getAdminTickets,
} from '@/lib/admin-data';
import { computeClientHealthScores } from '@/lib/client-health';
import { formatInr, formatRelativeTime } from '@/lib/portal-data';
import { AdminShell } from '@/components/admin/AdminShell';
import { AdminStatCard } from '@/components/admin/AdminStatCard';

export default async function AdminDashboardPage() {
  const user = await requireAdminSession();
  const [leads, companies, projects, addons, revisions, invoices, payments, tickets, activities] =
    await Promise.all([
      getAdminLeads(),
      getAdminCompanies(),
      getAdminProjects(),
      getAdminServiceAddons(),
      getAdminProjectRevisions(),
      getAdminInvoices(),
      getAdminPayments(),
      getAdminTickets(),
      getAdminActivities(),
    ]);

  const showMoney = canViewFinancialAmounts(user.role);
  const openLeads = leads.filter((l) => l.stage !== 'won' && l.stage !== 'lost').length;
  const openTickets = tickets.filter((t) => t.status !== 'closed').length;
  const pendingAddons = addons.filter((a) => a.status === 'requested').length;
  const pendingRevisions = revisions.filter((r) => r.status === 'pending').length;
  const pendingUtrs = payments.filter((p) => p.status === 'submitted').length;
  const dueInr = invoices
    .filter((i) => i.status !== 'paid' && i.status !== 'cancelled')
    .reduce((sum, i) => sum + Math.max(0, i.total - (i.paidAmount || 0)), 0);

  const healthScores = computeClientHealthScores({
    companies,
    projects,
    invoices,
    tickets,
    revisions,
    includeFinancials: showMoney,
  });
  const healthyCount = healthScores.filter((h) => h.tier === 'healthy').length;
  const watchCount = healthScores.filter((h) => h.tier === 'watch').length;
  const atRiskCount = healthScores.filter((h) => h.tier === 'at_risk').length;

  return (
    <AdminShell userName={user.name || user.email} userRole={user.role}>
      <div className="space-y-8">
        <div>
          <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#22D3EE]">
            Agency Command Center
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold text-white mt-1">
            Operations Overview
          </h1>
        </div>

        {(pendingUtrs > 0 || pendingRevisions > 0 || pendingAddons > 0 || openTickets > 0) && (
          <div className="flex flex-wrap items-center gap-2.5">
            {pendingUtrs > 0 && showMoney && (
              <Link
                href="/admin/payments"
                className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/15 border border-amber-500/35 px-3.5 py-1.5 text-xs font-medium text-amber-300 hover:bg-amber-500/25"
              >
                <span className="font-mono font-bold">{pendingUtrs}</span> UTR(s) to verify
              </Link>
            )}
            {pendingRevisions > 0 && (
              <Link
                href="/admin/projects"
                className="inline-flex items-center gap-1.5 rounded-full bg-cyan-500/15 border border-cyan-500/35 px-3.5 py-1.5 text-xs font-medium text-[#22D3EE] hover:bg-cyan-500/25"
              >
                <span className="font-mono font-bold">{pendingRevisions}</span> revision(s) pending
              </Link>
            )}
            {pendingAddons > 0 && (
              <Link
                href="/admin/projects"
                className="inline-flex items-center gap-1.5 rounded-full bg-sky-500/15 border border-sky-500/35 px-3.5 py-1.5 text-xs font-medium text-sky-300 hover:bg-sky-500/25"
              >
                <span className="font-mono font-bold">{pendingAddons}</span> add-on request(s)
              </Link>
            )}
            {openTickets > 0 && (
              <Link
                href="/admin/support"
                className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.06] border border-white/15 px-3.5 py-1.5 text-xs font-medium text-[#CBD5E1] hover:bg-white/10"
              >
                <span className="font-mono font-bold">{openTickets}</span> open ticket(s)
              </Link>
            )}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <AdminStatCard label="Open Leads" value={openLeads} hint={`${leads.length} total leads`} />
          <AdminStatCard label="Active Clients" value={companies.length} hint="Firestore companies" />
          <AdminStatCard
            label="Active Projects"
            value={projects.length}
            hint={
              pendingAddons > 0
                ? `${openTickets} open tickets · ${pendingAddons} add-on req`
                : `${openTickets} open tickets`
            }
          />
          {showMoney ? (
            <AdminStatCard label="Receivables Due" value={dueInr} isCurrency hint="Unpaid invoices" />
          ) : (
            <AdminStatCard label="Open Support" value={openTickets} hint="Assigned queue" />
          )}
        </div>

        {/* Client Health Score & Churn Early Warning */}
        <section className="rounded-2xl bg-[#0B0F1A] border border-white/8 p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#22D3EE]">
                Churn Early Warning
              </p>
              <h2 className="text-sm font-semibold text-white mt-0.5">
                Client Health Score (0 to 100)
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-2 text-[10px] font-mono uppercase">
              <span className="rounded-full bg-emerald-500/15 border border-emerald-500/30 px-2.5 py-0.5 text-emerald-300">
                {healthyCount} Healthy
              </span>
              <span className="rounded-full bg-amber-500/15 border border-amber-500/30 px-2.5 py-0.5 text-amber-300">
                {watchCount} Watch
              </span>
              <span className="rounded-full bg-red-500/15 border border-red-500/30 px-2.5 py-0.5 text-red-300">
                {atRiskCount} At Risk
              </span>
            </div>
          </div>

          {healthScores.length === 0 ? (
            <p className="text-xs text-[#64748B]">No onboarded clients yet.</p>
          ) : (
            <div className="divide-y divide-white/8">
              {healthScores.slice(0, 8).map((item) => {
                const badgeClass =
                  item.tier === 'healthy'
                    ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                    : item.tier === 'watch'
                      ? 'bg-amber-500/15 text-amber-300 border-amber-500/30'
                      : 'bg-red-500/15 text-red-300 border-red-500/30';
                const barClass =
                  item.tier === 'healthy'
                    ? 'bg-emerald-500'
                    : item.tier === 'watch'
                      ? 'bg-amber-400'
                      : 'bg-red-500';
                const label =
                  item.tier === 'healthy'
                    ? 'Healthy'
                    : item.tier === 'watch'
                      ? 'Watch'
                      : 'At Risk';
                return (
                  <div
                    key={item.companyId}
                    className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="text-xs font-semibold text-white truncate">
                          {item.companyName}
                        </p>
                        <span
                          className={`rounded-full border px-2 py-0.5 text-[10px] font-mono uppercase ${badgeClass}`}
                        >
                          {label}
                        </span>
                      </div>
                      <p className="text-[11px] text-[#94A3B8]">
                        {item.reasons.join(' · ')}
                      </p>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <div className="flex items-center gap-2">
                        <div className="w-20 h-1.5 rounded-full bg-white/10 overflow-hidden">
                          <div
                            className={`h-full rounded-full ${barClass}`}
                            style={{ width: `${item.score}%` }}
                          />
                        </div>
                        <span className="w-8 text-right text-xs font-mono font-bold tabular-nums text-white">
                          {item.score}
                        </span>
                      </div>
                      <Link
                        href={item.actionHref}
                        className="rounded-lg border border-white/10 bg-white/[0.03] hover:border-[#22D3EE] px-2.5 py-1 text-[11px] font-medium text-[#CBD5E1] whitespace-nowrap"
                      >
                        {item.actionLabel}
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <section className="rounded-2xl bg-[#0B0F1A] border border-white/8 p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-white">Recent Leads</h2>
              <Link href="/admin/leads" className="text-xs text-[#22D3EE] hover:underline">
                Open Kanban
              </Link>
            </div>
            {leads.length === 0 ? (
              <p className="text-xs text-[#64748B]">No leads recorded yet.</p>
            ) : (
              <div className="divide-y divide-white/8">
                {leads.slice(0, 6).map((l) => (
                  <Link
                    key={l.id}
                    href="/admin/leads"
                    className="py-2.5 flex items-center justify-between gap-3 text-xs hover:bg-white/[0.02] px-1 rounded-lg transition-colors"
                  >
                    <div>
                      <p className="font-semibold text-white">{l.name}</p>
                      <p className="text-[#64748B]">{l.service || l.email}</p>
                    </div>
                    <span className="font-mono uppercase text-[10px] rounded bg-white/[0.06] px-2 py-0.5 text-[#22D3EE]">
                      {l.stage}
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </section>

          <section className="rounded-2xl bg-[#0B0F1A] border border-white/8 p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-white">Audit Activity</h2>
              {showMoney && (
                <span className="text-xs font-mono text-[#64748B]">
                  {formatInr(dueInr)} due
                </span>
              )}
            </div>
            {activities.length === 0 ? (
              <p className="text-xs text-[#64748B]">No activity events logged yet.</p>
            ) : (
              <div className="divide-y divide-white/8">
                {activities.slice(0, 6).map((a) => (
                  <div key={a.id} className="py-2.5 flex items-center justify-between gap-3 text-xs">
                    <span className="font-mono text-[#E2E8F0]">{a.action}</span>
                    <span className="text-[#64748B]">{formatRelativeTime(a.createdAt)}</span>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </AdminShell>
  );
}

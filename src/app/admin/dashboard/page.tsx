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

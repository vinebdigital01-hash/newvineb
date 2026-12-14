import Link from 'next/link';
import { ArrowRight, FolderKanban, Receipt } from 'lucide-react';
import { requirePortalSession } from '@/lib/auth';
import {
  formatInr,
  formatIstDate,
  getPortalCompany,
  getPortalDocuments,
  getPortalInvoices,
  getPortalNotifications,
  getPortalProjects,
  getPortalProposals,
  getPortalServices,
  getPortalTickets,
} from '@/lib/portal-data';
import { PortalShell } from '@/components/portal/PortalShell';
import { PortalStatCard } from '@/components/portal/PortalStatCard';
import { StatusPill } from '@/components/ui/StatusPill';
import { EmptyState } from '@/components/ui/EmptyState';

export default async function PortalDashboardPage() {
  const user = await requirePortalSession();
  const [company, services, projects, invoices, documents, proposals, tickets, notifications] =
    await Promise.all([
      getPortalCompany(user.companyId),
      getPortalServices(user.companyId),
      getPortalProjects(user.companyId),
      getPortalInvoices(user.companyId),
      getPortalDocuments(user.companyId),
      getPortalProposals(user.companyId),
      getPortalTickets(user.companyId),
      getPortalNotifications(user.uid),
    ]);

  const activeServicesCount = services.filter((s) => s.status === 'active').length;
  const dueInvoices = invoices.filter((i) => i.status !== 'paid' && i.status !== 'cancelled');
  const amountDue = dueInvoices.reduce((sum, inv) => sum + inv.total, 0);
  const pendingProposals = proposals.filter((p) => p.status === 'sent' || p.status === 'viewed');
  const openTickets = tickets.filter((t) => t.status !== 'closed');
  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <PortalShell
      userName={user.name || user.email}
      companyName={company?.name}
      unreadCount={unreadCount}
    >
      <div className="space-y-8">
        {/* Welcome Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#0891B2]">
              {formatIstDate(new Date().toISOString())} · Account Overview
            </p>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A] mt-1">
              Welcome, {company?.name || user.name || user.email}
            </h1>
          </div>
          <Link
            href="/portal/meetings"
            className="inline-flex items-center gap-2 rounded-xl border border-[#E2E8F0] bg-white hover:border-[#0891B2] px-4 py-2.5 text-xs font-semibold text-[#0F172A] transition-colors self-start"
          >
            Schedule Review Call <ArrowRight className="w-3.5 h-3.5 text-[#0891B2]" />
          </Link>
        </div>

        {/* Pending Actions Strip */}
        {(dueInvoices.length > 0 || pendingProposals.length > 0 || openTickets.length > 0) && (
          <div className="flex items-center gap-3 overflow-x-auto pb-1">
            {dueInvoices.length > 0 && (
              <Link
                href="/portal/invoices"
                className="shrink-0 inline-flex items-center gap-2 rounded-full bg-amber-50 border border-amber-200 px-3.5 py-1.5 text-xs font-medium text-amber-800"
              >
                <span className="font-mono font-bold">{dueInvoices.length}</span> invoice(s) due
              </Link>
            )}
            {pendingProposals.length > 0 && (
              <Link
                href="/portal/proposals"
                className="shrink-0 inline-flex items-center gap-2 rounded-full bg-cyan-50 border border-cyan-200 px-3.5 py-1.5 text-xs font-medium text-cyan-800"
              >
                <span className="font-mono font-bold">{pendingProposals.length}</span> proposal(s)
                awaiting signature
              </Link>
            )}
            {openTickets.length > 0 && (
              <Link
                href="/portal/support"
                className="shrink-0 inline-flex items-center gap-2 rounded-full bg-slate-100 border border-slate-200 px-3.5 py-1.5 text-xs font-medium text-slate-700"
              >
                <span className="font-mono font-bold">{openTickets.length}</span> open support
                ticket(s)
              </Link>
            )}
          </div>
        )}

        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <PortalStatCard
            label="Active Services"
            value={activeServicesCount}
            hint={`${services.length} total subscribed`}
          />
          <PortalStatCard
            label="Amount Due"
            value={amountDue}
            isCurrency
            hint={`${dueInvoices.length} pending invoice(s)`}
          />
          <PortalStatCard
            label="Documents & Letters"
            value={documents.length}
            hint="Onboarding letters, agreements & receipts"
          />
        </div>

        {/* Projects & Recent Invoices */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-semibold text-[#0F172A]">Active Projects</h2>
              <Link href="/portal/projects" className="text-xs font-medium text-[#0891B2] hover:underline">
                View all
              </Link>
            </div>
            {projects.length === 0 ? (
              <EmptyState
                icon={FolderKanban}
                title="No active projects yet"
                description="Once your onboarding is finalized, live project stages and deliverables appear here."
              />
            ) : (
              <div className="space-y-3">
                {projects.slice(0, 4).map((p) => (
                  <Link
                    key={p.id}
                    href="/portal/projects"
                    className="block rounded-2xl bg-white border border-[#E2E8F0] hover:border-[#0891B2] p-5 transition-colors"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-sm font-semibold text-[#0F172A]">{p.name}</p>
                      <StatusPill status="in-progress" />
                    </div>
                    <p className="text-xs font-mono text-[#64748B] mt-1">Stage: {p.stage}</p>
                  </Link>
                ))}
              </div>
            )}
          </section>

          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-semibold text-[#0F172A]">Recent Invoices</h2>
              <Link href="/portal/invoices" className="text-xs font-medium text-[#0891B2] hover:underline">
                View all
              </Link>
            </div>
            {invoices.length === 0 ? (
              <EmptyState
                icon={Receipt}
                title="No invoices issued yet"
                description="Your GST-ready invoices and payment receipts will appear here."
              />
            ) : (
              <div className="rounded-2xl bg-white border border-[#E2E8F0] divide-y divide-[#E2E8F0]">
                {invoices.slice(0, 5).map((inv) => (
                  <div key={inv.id} className="p-4 flex items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-mono font-semibold text-[#0F172A]">{inv.number}</p>
                      <p className="text-xs text-[#64748B]">Due {formatIstDate(inv.dueDate)}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-mono font-semibold tabular-nums text-[#0F172A]">
                        {formatInr(inv.total)}
                      </span>
                      <StatusPill status={inv.status} />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </PortalShell>
  );
}

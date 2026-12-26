import Link from 'next/link';
import { ArrowRight, Calculator, ExternalLink, FolderKanban, LineChart, Receipt, Star } from 'lucide-react';
import { requirePortalSession } from '@/lib/auth';
import { REVIEW_PLATFORMS } from '@/lib/site-config';
import {
  formatInr,
  formatIstDate,
  getPortalCompany,
  getPortalDocuments,
  getPortalInvoices,
  getPortalNotifications,
  getPortalProjects,
  getPortalProposals,
  getPortalServiceAddons,
  getPortalServices,
  getPortalTasks,
  getPortalTickets,
} from '@/lib/portal-data';
import { PortalShell } from '@/components/portal/PortalShell';
import { PortalStatCard } from '@/components/portal/PortalStatCard';
import { StatusPill } from '@/components/ui/StatusPill';
import { EmptyState } from '@/components/ui/EmptyState';

export default async function PortalDashboardPage() {
  const user = await requirePortalSession();
  const [company, services, projects, addons, invoices, documents, proposals, tasks, tickets, notifications] =
    await Promise.all([
      getPortalCompany(user.companyId),
      getPortalServices(user.companyId),
      getPortalProjects(user.companyId),
      getPortalServiceAddons(user.companyId),
      getPortalInvoices(user.companyId),
      getPortalDocuments(user.companyId),
      getPortalProposals(user.companyId),
      getPortalTasks(user.companyId),
      getPortalTickets(user.companyId),
      getPortalNotifications(user.uid, user.companyId),
    ]);

  const activeServicesCount = services.filter((s) => s.status === 'active').length;
  const dueInvoices = invoices.filter((i) => i.status !== 'paid' && i.status !== 'cancelled');
  const amountDue = dueInvoices.reduce(
    (sum, inv) => sum + Math.max(0, inv.total - (inv.paidAmount || 0)),
    0
  );
  const pendingProposals = proposals.filter((p) => p.status === 'sent' || p.status === 'viewed');
  const pendingTasks = tasks.filter(
    (t) => t.status !== 'approved' && t.status !== 'done' && t.status !== 'completed'
  );
  const openTickets = tickets.filter((t) => t.status !== 'closed');
  const pendingAddonsCount = addons.filter((a) => a.status === 'requested').length;
  const unreadCount = notifications.filter((n) => !n.read).length;

  const stageDefaultPct: Record<string, number> = {
    Discovery: 15,
    Design: 35,
    Development: 65,
    Review: 85,
    Live: 100,
  };
  const hasProjectOver70 = projects.some((p) => {
    const pct =
      typeof p.progressPct === 'number'
        ? Math.max(0, Math.min(100, p.progressPct))
        : (stageDefaultPct[p.stage] ?? 0);
    return pct > 70;
  });

  // Service-based contextual tools (only shows calculators relevant to what THIS client bought!)
  const refs = new Set(
    [...services.map((s) => s.serviceRef), ...projects.map((p) => p.serviceRef)]
      .filter(Boolean)
      .map((r) => r.toLowerCase())
  );
  const matchesAny = (keywords: string[]) =>
    Array.from(refs).some((r) => keywords.some((kw) => r.includes(kw)));
  const isEcommerceClient = matchesAny(['shopify', 'ecommerce', 'marketplace', 'amazon', 'flipkart', 'meesho']);
  const isGrowthOrCrmClient = matchesAny(['crm', 'performance', 'ads', 'marketing', 'funnel', 'whatsapp']);
  const isWebOrSeoClient = matchesAny(['website', 'web-app', 'seo', 'gbp', 'local', 'brand']) || refs.size === 0;

  const matchedTools: { href: string; title: string; desc: string; icon: 'calc' | 'chart'; external?: boolean }[] = [];
  if (isEcommerceClient) {
    matchedTools.push({
      href: '/tools/flipkart-settlement-calculator',
      title: 'Flipkart Net Settlement Calculator',
      desc: 'Check bank payout, Marketplace Fee, Logistics Fee, GST ITC, TCS/TDS & RTO impact.',
      icon: 'calc',
      external: true,
    });
  }
  if (isGrowthOrCrmClient || isEcommerceClient) {
    matchedTools.push({
      href: '/tools/roi-calculator',
      title: isEcommerceClient
        ? 'Shopify COD / RTO & Lead ROI Calculator'
        : 'Lead-Leakage & CRM Payback Calculator',
      desc: isEcommerceClient
        ? 'Estimate monthly profit saved by reducing COD returns (RTO).'
        : 'Measure unanswered-lead loss and CRM / campaign payback months.',
      icon: 'calc',
      external: true,
    });
  } else if (isWebOrSeoClient) {
    matchedTools.push({
      href: '/tools/roi-calculator',
      title: 'Website Payback & Enquiry Calculator',
      desc: 'Estimate how quickly website enquiry lift covers your project scope.',
      icon: 'calc',
      external: true,
    });
  }
  matchedTools.push({
    href: '/portal/reports',
    title: 'SEO & GA4 Performance Reports',
    desc: 'View published organic clicks, impressions, sessions & export PDF report.',
    icon: 'chart',
  });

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
        {(dueInvoices.length > 0 || pendingProposals.length > 0 || pendingTasks.length > 0 || openTickets.length > 0 || pendingAddonsCount > 0) && (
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
            {pendingTasks.length > 0 && (
              <Link
                href="/portal/tasks"
                className="shrink-0 inline-flex items-center gap-2 rounded-full bg-sky-50 border border-sky-200 px-3.5 py-1.5 text-xs font-medium text-sky-800"
              >
                <span className="font-mono font-bold">{pendingTasks.length}</span> task(s) to approve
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
            {pendingAddonsCount > 0 && (
              <Link
                href="/portal/projects"
                className="shrink-0 inline-flex items-center gap-2 rounded-full bg-cyan-50 border border-cyan-200 px-3.5 py-1.5 text-xs font-medium text-cyan-800"
              >
                <span className="font-mono font-bold">{pendingAddonsCount}</span> add-on request(s)
                in review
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
                {projects.slice(0, 4).map((p) => {
                  const projectAddonsCount = addons.filter(
                    (a) => a.projectId === p.id && a.status !== 'declined'
                  ).length;
                  return (
                    <Link
                      key={p.id}
                      href="/portal/projects"
                      className="block rounded-2xl bg-white border border-[#E2E8F0] hover:border-[#0891B2] p-5 transition-colors"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <p className="text-sm font-semibold text-[#0F172A]">{p.name}</p>
                        <StatusPill status="in-progress" />
                      </div>
                      <div className="flex flex-wrap items-center justify-between gap-2 mt-1">
                        <p className="text-xs font-mono text-[#64748B]">Stage: {p.stage}</p>
                        <span className="text-[11px] font-mono text-[#0891B2]">
                          {typeof p.progressPct === 'number'
                            ? `${p.progressPct}% done · ${Math.max(0, 100 - p.progressPct)}% left`
                            : projectAddonsCount > 0
                              ? `${projectAddonsCount} add-on(s)`
                              : '+ Add-on available'}
                        </span>
                      </div>
                      {typeof p.progressPct === 'number' && (
                        <div className="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden mt-2.5">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-[#2563EB] to-[#0891B2]"
                            style={{ width: `${Math.max(0, Math.min(100, p.progressPct))}%` }}
                          />
                        </div>
                      )}
                    </Link>
                  );
                })}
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
                {invoices.slice(0, 5).map((inv) => {
                  const due = Math.max(0, inv.total - (inv.paidAmount || 0));
                  return (
                    <Link
                      key={inv.id}
                      href={`/portal/invoices/${inv.id}`}
                      className="p-4 flex items-center justify-between gap-3 hover:bg-slate-50 transition-colors"
                    >
                      <div>
                        <p className="text-sm font-mono font-semibold text-[#0F172A]">{inv.number}</p>
                        <p className="text-xs text-[#64748B]">Due {formatIstDate(inv.dueDate)}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="text-right">
                          <span className="block text-sm font-mono font-semibold tabular-nums text-[#0F172A]">
                            {formatInr(inv.status === 'paid' ? inv.total : due)}
                          </span>
                          {inv.paidAmount > 0 && due > 0 && (
                            <span className="block text-[10px] font-mono text-[#64748B]">
                              of {formatInr(inv.total)}
                            </span>
                          )}
                        </div>
                        <StatusPill status={inv.status} />
                      </div>
                    </Link>
                  );
                })}
              </div>
            )}
          </section>
        </div>

        {/* Service-Matched Tools (Contextual to this client's active services) */}
        <section className="space-y-3">
          <div>
            <p className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#0891B2]">
              Matched to Your Services
            </p>
            <h2 className="text-base font-semibold text-[#0F172A] mt-0.5">
              Helpful Tools &amp; Reports
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {matchedTools.map((tool) => (
              <Link
                key={tool.title}
                href={tool.href}
                target={tool.external ? '_blank' : undefined}
                rel={tool.external ? 'noopener noreferrer' : undefined}
                className="group rounded-2xl bg-white border border-[#E2E8F0] hover:border-[#0891B2] p-5 flex items-start gap-3.5 transition-colors"
              >
                <div className="w-9 h-9 rounded-xl bg-cyan-50 border border-cyan-100 flex items-center justify-center shrink-0">
                  {tool.icon === 'calc' ? (
                    <Calculator className="w-4 h-4 text-[#0891B2]" />
                  ) : (
                    <LineChart className="w-4 h-4 text-[#0891B2]" />
                  )}
                </div>
                <div className="min-w-0 space-y-1">
                  <p className="text-sm font-semibold text-[#0F172A] group-hover:text-[#0891B2] transition-colors">
                    {tool.title}
                  </p>
                  <p className="text-xs text-[#64748B] leading-relaxed">{tool.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Honest Client Reviews (shown only after work progress crosses 70%) */}
        {hasProjectOver70 && (
          <section className="rounded-2xl bg-white border border-[#E2E8F0] p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <p className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#0891B2] inline-flex items-center gap-1.5">
                  <Star className="w-3.5 h-3.5" /> Share Honest Feedback
                </p>
                <h2 className="text-base font-semibold text-[#0F172A] mt-0.5">
                  Enjoying working with Vine B Digital?
                </h2>
                <p className="text-xs text-[#64748B] mt-1">
                  An honest 2-line review mentioning the service we worked on and your city helps other businesses evaluate our team.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {REVIEW_PLATFORMS.map((platform) => (
                <a
                  key={platform.id}
                  href={platform.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] hover:border-[#0891B2] hover:bg-white p-3.5 flex items-start justify-between gap-2 transition-colors"
                >
                  <div className="min-w-0 space-y-0.5">
                    <p className="text-xs font-semibold text-[#0F172A] group-hover:text-[#0891B2] transition-colors">
                      {platform.label}
                    </p>
                    <p className="text-[11px] text-[#64748B] leading-snug">{platform.hint}</p>
                  </div>
                  <ExternalLink className="w-3.5 h-3.5 text-[#64748B] group-hover:text-[#0891B2] shrink-0 mt-0.5" />
                </a>
              ))}
            </div>
            <div className="rounded-xl bg-emerald-50/70 border border-emerald-200 px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="text-xs text-emerald-900 leading-relaxed">
                <strong>Returning Client Perk:</strong> Eligible for an extra discount on your next project or service add-on with Vine B Digital. No review required.
              </p>
              <Link
                href="/portal/projects"
                className="shrink-0 inline-flex items-center justify-center rounded-lg bg-emerald-700 hover:bg-emerald-800 px-3 py-1.5 text-[11px] font-semibold text-white transition-colors"
              >
                Explore Add-Ons
              </Link>
            </div>
          </section>
        )}
      </div>
    </PortalShell>
  );
}

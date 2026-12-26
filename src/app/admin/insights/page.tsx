import { redirect } from 'next/navigation';
import { requireAdminSession } from '@/lib/auth';
import {
  canAccessAdminSection,
  getAdminCompanies,
  getAdminInvoices,
  getAdminLeads,
  LEAD_STAGES,
} from '@/lib/admin-data';
import { formatInr } from '@/lib/portal-data';
import { AdminShell } from '@/components/admin/AdminShell';
import { AdminStatCard } from '@/components/admin/AdminStatCard';
import { AdminInsightsCharts } from '@/components/admin/AdminInsightsCharts';
import { AdminInsightsAiPanel } from '@/components/admin/AdminInsightsAiPanel';
import { AdminGeoReportsPanel } from '@/components/admin/AdminGeoReportsPanel';
import { getAdminGeoReports } from '@/lib/tier-data';

export default async function AdminInsightsPage() {
  const user = await requireAdminSession();
  if (!canAccessAdminSection(user.role, 'insights')) {
    redirect('/admin/dashboard');
  }

  const [leads, companies, invoices, geoReports] = await Promise.all([
    getAdminLeads(),
    getAdminCompanies(),
    getAdminInvoices(),
    getAdminGeoReports(),
  ]);

  const paidInr = invoices
    .filter((i) => i.status === 'paid')
    .reduce((sum, i) => sum + i.total, 0);
  const dueInr = invoices
    .filter((i) => i.status !== 'paid' && i.status !== 'cancelled')
    .reduce((sum, i) => sum + i.total, 0);

  const stageData = LEAD_STAGES.map((stage) => ({
    stage,
    count: leads.filter((l) => l.stage === stage).length,
  }));

  const sourceCounts = new Map<string, number>();
  for (const lead of leads) {
    const src = (lead.source || 'website').trim() || 'website';
    sourceCounts.set(src, (sourceCounts.get(src) || 0) + 1);
  }
  const sourceData = Array.from(sourceCounts.entries())
    .map(([source, count]) => ({ source, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 6);

  const revenueData = [
    { name: 'Collected', value: paidInr, color: '#059669' },
    { name: 'Pending', value: dueInr, color: '#D97706' },
  ];

  return (
    <AdminShell userName={user.name || user.email} userRole={user.role}>
      <div className="space-y-8">
        <div>
          <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#22D3EE]">
            Real Computed Metrics
          </p>
          <h1 className="text-2xl font-bold text-white mt-1">Agency Insights</h1>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <AdminStatCard label="Collected Revenue" value={paidInr} isCurrency />
          <AdminStatCard label="Pending Receivables" value={dueInr} isCurrency />
          <AdminStatCard label="Active Companies" value={companies.length} />
        </div>

        <AdminInsightsCharts
          stageData={stageData}
          sourceData={sourceData}
          revenueData={revenueData}
        />

        <AdminInsightsAiPanel
          metrics={{
            totalLeads: leads.length,
            newLeads: leads.filter((l) => l.stage === 'new').length,
            activeCompanies: companies.length,
            paidInr,
            dueInr,
            overdueCount: invoices.filter((i) => i.status === 'overdue').length,
          }}
          companies={companies.map((c) => ({ id: c.id, name: c.name }))}
        />

        <AdminGeoReportsPanel
          companies={companies.map((c) => ({ id: c.id, name: c.name }))}
          initialReports={geoReports}
        />

        <div className="rounded-2xl bg-[#0B0F1A] border border-white/8 p-6 space-y-4">
          <h2 className="text-sm font-semibold text-white">Lead Funnel Breakdown</h2>
          <div className="grid grid-cols-2 sm:grid-cols-6 gap-3">
            {stageData.map(({ stage, count }) => (
              <div
                key={stage}
                className="rounded-xl bg-[#06080F] border border-white/8 p-3 text-center"
              >
                <p className="font-mono text-[10px] uppercase text-[#64748B]">{stage}</p>
                <p className="text-xl font-bold font-mono text-white mt-1">{count}</p>
              </div>
            ))}
          </div>
          <p className="text-xs text-[#64748B]">
            Total collected across paid invoices: {formatInr(paidInr)}.
          </p>
        </div>
      </div>
    </AdminShell>
  );
}

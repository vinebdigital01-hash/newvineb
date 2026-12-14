import { LineChart } from 'lucide-react';
import { requirePortalSession } from '@/lib/auth';
import { getPortalCompany, getPortalReports } from '@/lib/portal-data';
import { PortalShell } from '@/components/portal/PortalShell';
import { EmptyState } from '@/components/ui/EmptyState';

export default async function PortalReportsPage() {
  const user = await requirePortalSession();
  const [company, reports] = await Promise.all([
    getPortalCompany(user.companyId),
    getPortalReports(user.companyId),
  ]);

  return (
    <PortalShell userName={user.name || user.email} companyName={company?.name}>
      <div className="space-y-6">
        <div>
          <p className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#0891B2]">
            Monthly Performance
          </p>
          <h1 className="text-2xl font-bold tracking-tight text-[#0F172A] mt-1">
            SEO &amp; GA4 Reports
          </h1>
        </div>

        {reports.length === 0 ? (
          <EmptyState
            icon={LineChart}
            title="No monthly reports published yet"
            description="Once your Google Search Console and GA4 properties are linked, monthly traffic and click reports appear here."
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {reports.map((r) => (
              <div key={r.id} className="rounded-2xl bg-white border border-[#E2E8F0] p-5 space-y-2">
                <p className="text-[11px] font-mono uppercase tracking-[0.08em] text-[#0891B2]">
                  {r.source}
                </p>
                <h2 className="text-base font-semibold text-[#0F172A]">{r.month}</h2>
                <div className="flex items-center gap-6 text-xs font-mono text-[#475569] pt-1">
                  <span>Clicks: {r.clicks ?? 0}</span>
                  <span>Impressions: {r.impressions ?? 0}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </PortalShell>
  );
}

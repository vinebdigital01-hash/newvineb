import { LineChart, Sparkles } from 'lucide-react';
import { requirePortalSession } from '@/lib/auth';
import { formatIstDate, getPortalCompany, getPortalReports } from '@/lib/portal-data';
import { getPortalGeoReports } from '@/lib/tier-data';
import { PortalShell } from '@/components/portal/PortalShell';
import { PortalReportsCharts } from '@/components/portal/PortalReportsCharts';
import { ExportReportPdfButton } from '@/components/portal/ExportReportPdfButton';
import { EmptyState } from '@/components/ui/EmptyState';

export default async function PortalReportsPage() {
  const user = await requirePortalSession();
  const [company, reports, geoReports] = await Promise.all([
    getPortalCompany(user.companyId),
    getPortalReports(user.companyId),
    getPortalGeoReports(user.companyId),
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
          <div className="space-y-5">
            <PortalReportsCharts
              data={reports.map((r) => ({
                month: r.month,
                clicks: r.clicks ?? 0,
                impressions: r.impressions ?? 0,
                sessions: typeof r.sessions === 'number' ? r.sessions : 0,
              }))}
            />
            {reports.map((r) => (
              <div key={r.id} className="rounded-2xl bg-white border border-[#E2E8F0] p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-[11px] font-mono uppercase tracking-[0.08em] text-[#0891B2]">
                      {r.source}
                    </p>
                    <h2 className="text-lg font-bold text-[#0F172A] mt-0.5">{r.month}</h2>
                  </div>
                  <div className="flex items-center gap-3">
                    {r.createdAt && (
                      <span className="text-xs font-mono text-[#64748B]">
                        Published {formatIstDate(r.createdAt)}
                      </span>
                    )}
                    <ExportReportPdfButton
                      report={{
                        clientName: company?.name || 'Client Account',
                        month: r.month,
                        source: r.source,
                        clicks: r.clicks,
                        impressions: r.impressions,
                        sessions: r.sessions,
                        summary: r.summary,
                        topQueries: r.topQueries,
                        createdAt: r.createdAt,
                      }}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-3.5">
                    <p className="text-[10px] font-mono uppercase text-[#64748B]">Organic Clicks</p>
                    <p className="text-xl font-bold font-mono text-[#0F172A] mt-1 tabular-nums">
                      {(r.clicks ?? 0).toLocaleString('en-IN')}
                    </p>
                  </div>
                  <div className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-3.5">
                    <p className="text-[10px] font-mono uppercase text-[#64748B]">Impressions</p>
                    <p className="text-xl font-bold font-mono text-[#0F172A] mt-1 tabular-nums">
                      {(r.impressions ?? 0).toLocaleString('en-IN')}
                    </p>
                  </div>
                  <div className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-3.5">
                    <p className="text-[10px] font-mono uppercase text-[#64748B]">GA4 Sessions</p>
                    <p className="text-xl font-bold font-mono text-[#0F172A] mt-1 tabular-nums">
                      {typeof r.sessions === 'number'
                        ? r.sessions.toLocaleString('en-IN')
                        : 'Pending GA4'}
                    </p>
                  </div>
                </div>

                {r.summary && (
                  <div className="rounded-xl border border-cyan-100 bg-cyan-50/50 p-4 text-xs leading-relaxed text-[#334155]">
                    <p className="font-mono uppercase text-[10px] text-[#0891B2] font-semibold mb-1">
                      Executive Summary
                    </p>
                    {r.summary}
                  </div>
                )}

                {r.topQueries && r.topQueries.length > 0 && (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="border-b border-[#E2E8F0] font-mono uppercase text-[10px] text-[#64748B]">
                          <th className="py-2">Top Search Query</th>
                          <th className="py-2 text-right">Clicks</th>
                          <th className="py-2 text-right">Avg Position</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#E2E8F0]">
                        {r.topQueries.map((q, idx) => (
                          <tr key={idx}>
                            <td className="py-2 font-medium text-[#0F172A]">{q.query}</td>
                            <td className="py-2 text-right font-mono tabular-nums">{q.clicks}</td>
                            <td className="py-2 text-right font-mono tabular-nums">
                              {q.position.toFixed(1)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
        {/* AI Search Citation Scorecard (GEO) */}
        <section className="space-y-4 pt-4 border-t border-[#E2E8F0]">
          <div>
            <p className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#0891B2] inline-flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" /> GEO &amp; AI Search Visibility
            </p>
            <h2 className="text-lg font-bold text-[#0F172A] mt-0.5">
              AI Search Citation Tracker
            </h2>
            <p className="text-xs text-[#64748B] mt-0.5">
              Verified manual checks of whether your brand appears in ChatGPT, Perplexity, Google AI Overviews, and Gemini answers.
            </p>
          </div>
          {geoReports.length === 0 ? (
            <div className="rounded-2xl bg-white border border-[#E2E8F0] p-6 text-xs text-[#64748B]">
              No AI search citation checks logged yet for this account.
            </div>
          ) : (
            <div className="rounded-2xl bg-white border border-[#E2E8F0] overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-[#E2E8F0] font-mono uppercase text-[10px] text-[#64748B]">
                    <th className="py-3 px-4">Month</th>
                    <th className="py-3 px-4">Search Prompt Checked</th>
                    <th className="py-3 px-3 text-center">ChatGPT</th>
                    <th className="py-3 px-3 text-center">Perplexity</th>
                    <th className="py-3 px-3 text-center">Google AI</th>
                    <th className="py-3 px-3 text-center">Gemini</th>
                    <th className="py-3 px-4">Competitors Cited</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0]">
                  {geoReports.map((g) => (
                    <tr key={g.id}>
                      <td className="py-2.5 px-4 font-mono text-[#64748B]">{g.month}</td>
                      <td className="py-2.5 px-4 font-medium text-[#0F172A]">{g.promptQuery}</td>
                      {[g.chatgptCited, g.perplexityCited, g.googleAiCited, g.geminiCited].map(
                        (cited, idx) => (
                          <td key={idx} className="py-2.5 px-3 text-center">
                            <span
                              className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-mono font-semibold ${
                                cited
                                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                                  : 'bg-slate-100 text-slate-500 border border-slate-200'
                              }`}
                            >
                              {cited ? 'Cited' : 'No'}
                            </span>
                          </td>
                        )
                      )}
                      <td className="py-2.5 px-4 text-[#475569]">{g.competitorsCited || '-'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </PortalShell>
  );
}

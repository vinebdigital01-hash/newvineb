import { ExternalLink, FolderKanban, IndianRupee, Star } from 'lucide-react';
import Link from 'next/link';
import { PUBLIC_SERVICES } from '@/lib/agency-knowledge';
import { REVIEW_PLATFORMS } from '@/lib/site-config';
import { requirePortalSession } from '@/lib/auth';
import {
  formatInr,
  formatIstDate,
  getPortalCompany,
  getPortalProjectRevisions,
  getPortalProjects,
  getPortalServiceAddons,
} from '@/lib/portal-data';
import { PortalShell } from '@/components/portal/PortalShell';
import { ProjectAddonsSection } from '@/components/portal/ProjectAddonsSection';
import { ProjectChatPanel } from '@/components/portal/ProjectChatPanel';
import { ProjectRevisionsPanel } from '@/components/portal/ProjectRevisionsPanel';
import { ProofingCanvas } from '@/components/portal/ProofingCanvas';
import { StatusTimeline } from '@/components/portal/StatusTimeline';
import { EmptyState } from '@/components/ui/EmptyState';

export default async function PortalProjectsPage() {
  const user = await requirePortalSession();
  const [company, projects, addons, revisions] = await Promise.all([
    getPortalCompany(user.companyId),
    getPortalProjects(user.companyId),
    getPortalServiceAddons(user.companyId),
    getPortalProjectRevisions(user.companyId),
  ]);

  const addonCatalog = PUBLIC_SERVICES.map((s) => ({
    slug: s.slug,
    name: s.name,
    startingPriceInr: s.startingPriceInr,
    billingModel: s.billingModel,
    deliveryTimeline: s.deliveryTimeline,
    summary: s.summary,
  }));

  return (
    <PortalShell userName={user.name || user.email} companyName={company?.name}>
      <div className="space-y-6">
        <div>
          <p className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#0891B2]">
            Delivery Milestones
          </p>
          <h1 className="text-2xl font-bold tracking-tight text-[#0F172A] mt-1">Projects</h1>
        </div>

        {projects.length === 0 ? (
          <EmptyState
            icon={FolderKanban}
            title="No projects started yet"
            description="Your website, CRM, or campaign execution timelines will display here."
          />
        ) : (
          <div className="space-y-5">
            {projects.map((proj) => (
              <div
                key={proj.id}
                className="rounded-2xl bg-white border border-[#E2E8F0] p-6 space-y-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="text-lg font-bold text-[#0F172A]">{proj.name}</h2>
                    <p className="text-xs font-mono text-[#64748B] mt-0.5">
                      Updated {formatIstDate(proj.updatedAt)}
                    </p>
                  </div>
                  <span className="rounded-full bg-cyan-50 border border-cyan-200 px-3 py-1 text-xs font-mono font-medium text-[#0891B2]">
                    {proj.stage}
                  </span>
                </div>

                <StatusTimeline currentStage={proj.stage} />

                {/* Live Progress & Completed vs Remaining Breakdown */}
                {(() => {
                  const stageDefaultPct: Record<string, number> = {
                    Discovery: 15,
                    Design: 35,
                    Development: 65,
                    Review: 85,
                    Live: 100,
                  };
                  const pct =
                    typeof proj.progressPct === 'number'
                      ? Math.max(0, Math.min(100, proj.progressPct))
                      : stageDefaultPct[proj.stage] ?? 15;
                  const remainingPct = Math.max(0, 100 - pct);
                  const doneList = proj.completedDeliverables || [];
                  const leftList = proj.remainingDeliverables || [];

                  return (
                    <div className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-4 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                        <span className="font-semibold text-[#0891B2]">{pct}% Complete</span>
                        <span className="text-[#64748B]">{remainingPct}% Remaining</span>
                      </div>
                      <div className="h-2.5 w-full rounded-full bg-slate-200 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#2563EB] to-[#0891B2] transition-all"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      {proj.progressNote && (
                        <p className="text-xs text-[#334155] leading-relaxed">
                          <strong className="text-[#0F172A]">Latest Update:</strong> {proj.progressNote}
                        </p>
                      )}
                      {(doneList.length > 0 || leftList.length > 0) && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-[#E2E8F0]">
                          <div>
                            <p className="text-[10px] font-mono uppercase tracking-[0.08em] text-[#059669] mb-1.5 font-semibold">
                              Completed ({doneList.length})
                            </p>
                            <ul className="space-y-1 text-xs text-[#334155]">
                              {doneList.length === 0 ? (
                                <li className="text-[#64748B]">Nothing completed yet.</li>
                              ) : (
                                doneList.map((item) => (
                                  <li key={item} className="flex items-start gap-1.5">
                                    <span className="text-[#059669] font-bold">✓</span>
                                    <span>{item}</span>
                                  </li>
                                ))
                              )}
                            </ul>
                          </div>
                          <div>
                            <p className="text-[10px] font-mono uppercase tracking-[0.08em] text-amber-700 mb-1.5 font-semibold">
                              Remaining ({leftList.length})
                            </p>
                            <ul className="space-y-1 text-xs text-[#334155]">
                              {leftList.length === 0 ? (
                                <li className="text-[#059669]">All deliverables completed!</li>
                              ) : (
                                leftList.map((item) => (
                                  <li key={item} className="flex items-start gap-1.5">
                                    <span className="text-amber-600 font-bold">○</span>
                                    <span>{item}</span>
                                  </li>
                                ))
                              )}
                            </ul>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })()}

                {(!proj.completedDeliverables?.length && !proj.remainingDeliverables?.length) &&
                  proj.deliverables &&
                  proj.deliverables.length > 0 && (
                    <div className="pt-4 border-t border-[#E2E8F0]">
                      <p className="text-[11px] font-mono uppercase tracking-[0.08em] text-[#64748B] mb-2">
                        Deliverables
                      </p>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#334155]">
                        {proj.deliverables.map((d) => (
                          <li key={d} className="rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] px-3 py-2">
                            {d}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                {/* Financial Scope / Paid / Remaining Balance Strip */}
                {(typeof proj.totalScopeInr === 'number' && proj.totalScopeInr > 0) ||
                (typeof proj.remainingAmountInr === 'number' && proj.remainingAmountInr > 0) ? (
                  <div className="rounded-xl bg-slate-50 border border-[#E2E8F0] px-4 py-3 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-5 text-xs">
                      <div className="flex items-center gap-1.5 font-mono text-[#475569]">
                        <IndianRupee className="w-3.5 h-3.5 text-[#0891B2]" />
                        <span>Scope: <strong className="text-[#0F172A]">{formatInr(proj.totalScopeInr ?? 0)}</strong></span>
                      </div>
                      <div className="font-mono text-[#059669]">
                        Paid: <strong>{formatInr(proj.paidAmountInr ?? 0)}</strong>
                      </div>
                      <div
                        className={`font-mono font-semibold ${
                          (proj.remainingAmountInr ?? 0) > 0 ? 'text-amber-700' : 'text-[#059669]'
                        }`}
                      >
                        Remaining: {formatInr(proj.remainingAmountInr ?? 0)}
                      </div>
                    </div>
                    {(proj.remainingAmountInr ?? 0) > 0 && (
                      <Link
                        href="/portal/invoices"
                        className="rounded-lg bg-[#0F172A] hover:bg-[#1E293B] px-3 py-1.5 text-[11px] font-semibold text-white whitespace-nowrap"
                      >
                        View / Pay Invoice
                      </Link>
                    )}
                  </div>
                ) : null}

                <ProjectRevisionsPanel
                  projectId={proj.id}
                  projectName={proj.name}
                  maxRevisions={proj.maxRevisions ?? 3}
                  initialRevisionsUsed={proj.revisionsUsed ?? 0}
                  initialRevisions={revisions.filter((r) => r.projectId === proj.id)}
                />

                <ProjectAddonsSection
                  projectId={proj.id}
                  projectName={proj.name}
                  primaryServiceRef={proj.serviceRef}
                  addons={addons.filter((a) => a.projectId === proj.id)}
                  catalog={addonCatalog}
                />

                <ProjectChatPanel projectId={proj.id} projectName={proj.name} />

                <ProofingCanvas
                  projectId={proj.id}
                  projectName={proj.name}
                  previewUrl={proj.previewImageUrl}
                  stagingUrl={proj.stagingUrl}
                  walkthroughVideoUrl={proj.walkthroughVideoUrl}
                />

                {(() => {
                  const stageDefaultPct: Record<string, number> = {
                    Discovery: 15,
                    Design: 35,
                    Development: 65,
                    Review: 85,
                    Live: 100,
                  };
                  const pct =
                    typeof proj.progressPct === 'number'
                      ? Math.max(0, Math.min(100, proj.progressPct))
                      : stageDefaultPct[proj.stage] ?? 15;
                  if (pct <= 70) return null;
                  const isLive = proj.stage === 'Live' || pct >= 100;
                  return (
                    <div className="rounded-xl bg-cyan-50/60 border border-cyan-200/80 px-4 py-3 space-y-2">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-2 text-xs text-[#0F172A]">
                          <Star className="w-3.5 h-3.5 text-[#0891B2] shrink-0" />
                          <span>
                            <strong>{isLive ? 'Live delivery complete.' : `${pct}% complete.`}</strong>{' '}
                            {isLive
                              ? 'Share an honest review:'
                              : 'Happy with progress so far? Share an honest review:'}
                          </span>
                        </div>
                        <div className="flex flex-wrap items-center gap-2">
                          {REVIEW_PLATFORMS.map((platform) => (
                            <a
                              key={platform.id}
                              href={platform.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 rounded-lg bg-white border border-cyan-200 hover:border-[#0891B2] px-2.5 py-1 text-[11px] font-semibold text-[#0F172A] hover:text-[#0891B2] transition-colors"
                            >
                              {platform.shortLabel}
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          ))}
                        </div>
                      </div>
                      <p className="text-[11px] text-[#475569] border-t border-cyan-200/60 pt-2">
                        <strong className="text-emerald-800">Returning Client Perk:</strong> Ask our team about your extra discount on your next project or add-on (independent of leaving a review).
                      </p>
                    </div>
                  );
                })()}
              </div>
            ))}
          </div>
        )}
      </div>
    </PortalShell>
  );
}

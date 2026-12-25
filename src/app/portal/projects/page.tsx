import { FolderKanban } from 'lucide-react';
import { PUBLIC_SERVICES } from '@/lib/agency-knowledge';
import { requirePortalSession } from '@/lib/auth';
import {
  formatIstDate,
  getPortalCompany,
  getPortalProjects,
  getPortalServiceAddons,
} from '@/lib/portal-data';
import { PortalShell } from '@/components/portal/PortalShell';
import { ProjectAddonsSection } from '@/components/portal/ProjectAddonsSection';
import { ProofingCanvas } from '@/components/portal/ProofingCanvas';
import { StatusTimeline } from '@/components/portal/StatusTimeline';
import { EmptyState } from '@/components/ui/EmptyState';

export default async function PortalProjectsPage() {
  const user = await requirePortalSession();
  const [company, projects, addons] = await Promise.all([
    getPortalCompany(user.companyId),
    getPortalProjects(user.companyId),
    getPortalServiceAddons(user.companyId),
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

                {proj.deliverables && proj.deliverables.length > 0 && (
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

                <ProjectAddonsSection
                  projectId={proj.id}
                  projectName={proj.name}
                  primaryServiceRef={proj.serviceRef}
                  addons={addons.filter((a) => a.projectId === proj.id)}
                  catalog={addonCatalog}
                />

                <ProofingCanvas projectId={proj.id} projectName={proj.name} />
              </div>
            ))}
          </div>
        )}
      </div>
    </PortalShell>
  );
}

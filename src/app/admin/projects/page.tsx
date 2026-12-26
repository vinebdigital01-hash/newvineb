import { redirect } from 'next/navigation';
import { requireAdminSession } from '@/lib/auth';
import {
  canAccessAdminSection,
  getAdminCompanies,
  getAdminProjectRevisions,
  getAdminProjects,
  getAdminServiceAddons,
} from '@/lib/admin-data';
import { AdminShell } from '@/components/admin/AdminShell';
import { AdminProjectAddonsManager } from '@/components/admin/AdminProjectAddonsManager';
import { AdminProjectProgressEditor } from '@/components/admin/AdminProjectProgressEditor';
import { AdminRevisionsManager } from '@/components/admin/AdminRevisionsManager';

export default async function AdminProjectsPage() {
  const user = await requireAdminSession();
  if (!canAccessAdminSection(user.role, 'projects')) {
    redirect('/admin/dashboard');
  }

  const [projects, addons, revisions, companies] = await Promise.all([
    getAdminProjects(),
    getAdminServiceAddons(),
    getAdminProjectRevisions(),
    getAdminCompanies(),
  ]);
  const companyMap = new Map(companies.map((c) => [c.id, c.name]));

  const canManageAddons =
    user.role === 'owner' || user.role === 'manager' || user.role === 'sales';
  const canEditAddonPrice = user.role === 'owner' || user.role === 'sales';
  const canDeleteAddons = user.role === 'owner';

  return (
    <AdminShell userName={user.name || user.email} userRole={user.role}>
      <div className="space-y-8">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#22D3EE]">
              Delivery Board
            </p>
            <h1 className="text-2xl font-bold text-white mt-1">Projects</h1>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono">
            <a href="#revisions-section" className="rounded-lg border border-white/10 bg-[#0B0F1A] px-3 py-1.5 text-[#CBD5E1] hover:border-[#22D3EE]">
              Revisions ({revisions.filter((r) => r.status === 'pending').length} pending)
            </a>
            <a href="#addons-section" className="rounded-lg border border-white/10 bg-[#0B0F1A] px-3 py-1.5 text-[#CBD5E1] hover:border-[#22D3EE]">
              Add-Ons ({addons.filter((a) => a.status === 'requested').length} pending)
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.length === 0 ? (
            <div className="col-span-full rounded-2xl bg-[#0B0F1A] border border-white/8 p-8 text-center text-xs text-[#64748B]">
              No active projects yet.
            </div>
          ) : (
            projects.map((p) => {
              const projAddons = addons.filter(
                (a) => a.projectId === p.id && a.status !== 'declined'
              );
              return (
                <div
                  key={p.id}
                  className="rounded-2xl bg-[#0B0F1A] border border-white/8 p-5 space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#22D3EE]">
                      {p.stage}
                    </span>
                    {projAddons.length > 0 && (
                      <span className="rounded-full bg-white/[0.06] border border-white/10 px-2 py-0.5 text-[10px] font-mono text-[#CBD5E1]">
                        +{projAddons.length} add-on{projAddons.length > 1 ? 's' : ''}
                      </span>
                    )}
                  </div>
                  <div>
                    <h2 className="text-sm font-semibold text-white">{p.name}</h2>
                    <p className="text-xs text-[#94A3B8] mt-0.5">
                      {companyMap.get(p.companyId) || p.companyName || 'Client'} ·{' '}
                      <span className="font-mono text-[#64748B]">{p.serviceRef}</span>
                    </p>
                    {p.progressNote && (
                      <p className="text-[11px] text-[#94A3B8] mt-1.5 line-clamp-2">{p.progressNote}</p>
                    )}
                  </div>
                  <AdminProjectProgressEditor project={p} />
                  {projAddons.length > 0 && (
                    <div className="pt-2 border-t border-white/8 flex flex-wrap gap-1.5">
                      {projAddons.map((a) => (
                        <span
                          key={a.id}
                          className="rounded-md bg-white/[0.04] border border-white/8 px-2 py-0.5 text-[10px] text-[#CBD5E1]"
                        >
                          {a.serviceName} · <span className="font-mono text-[#22D3EE]">{a.status}</span>
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        <div id="revisions-section" className="scroll-mt-20">
          <AdminRevisionsManager revisions={revisions} />
        </div>

        <div id="addons-section" className="scroll-mt-20">
          <AdminProjectAddonsManager
            addons={addons}
            canManage={canManageAddons}
            canEditPrice={canEditAddonPrice}
            canDelete={canDeleteAddons}
          />
        </div>
      </div>
    </AdminShell>
  );
}

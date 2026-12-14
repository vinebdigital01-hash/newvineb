import { redirect } from 'next/navigation';
import { requireAdminSession } from '@/lib/auth';
import { canAccessAdminSection, getAdminProjects } from '@/lib/admin-data';
import { AdminShell } from '@/components/admin/AdminShell';

export default async function AdminProjectsPage() {
  const user = await requireAdminSession();
  if (!canAccessAdminSection(user.role, 'projects')) {
    redirect('/admin/dashboard');
  }

  const projects = await getAdminProjects();

  return (
    <AdminShell userName={user.name || user.email} userRole={user.role}>
      <div className="space-y-6">
        <div>
          <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#22D3EE]">
            Delivery Board
          </p>
          <h1 className="text-2xl font-bold text-white mt-1">Projects</h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.length === 0 ? (
            <div className="col-span-full rounded-2xl bg-[#0B0F1A] border border-white/8 p-8 text-center text-xs text-[#64748B]">
              No active projects yet.
            </div>
          ) : (
            projects.map((p) => (
              <div key={p.id} className="rounded-2xl bg-[#0B0F1A] border border-white/8 p-5 space-y-2">
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#22D3EE]">
                  {p.stage}
                </span>
                <h2 className="text-sm font-semibold text-white">{p.name}</h2>
                <p className="text-xs font-mono text-[#64748B]">{p.serviceRef}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </AdminShell>
  );
}

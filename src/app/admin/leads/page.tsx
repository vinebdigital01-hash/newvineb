import { redirect } from 'next/navigation';
import { requireAdminSession } from '@/lib/auth';
import { canAccessAdminSection, getAdminLeads } from '@/lib/admin-data';
import { AdminShell } from '@/components/admin/AdminShell';
import { LeadsKanban } from '@/components/admin/LeadsKanban';

export default async function AdminLeadsPage() {
  const user = await requireAdminSession();
  if (!canAccessAdminSection(user.role, 'leads')) {
    redirect('/admin/dashboard');
  }

  const leads = await getAdminLeads();

  return (
    <AdminShell userName={user.name || user.email} userRole={user.role}>
      <div className="space-y-6">
        <div>
          <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#22D3EE]">
            Sales Pipeline
          </p>
          <h1 className="text-2xl font-bold text-white mt-1">Leads Kanban</h1>
          <p className="text-xs text-[#64748B] mt-1">
            Drag cards across stages or click Convert to launch the 4-step client onboarding wizard.
          </p>
        </div>
        <LeadsKanban initialLeads={leads} />
      </div>
    </AdminShell>
  );
}

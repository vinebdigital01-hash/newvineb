import { redirect } from 'next/navigation';
import { requireAdminSession } from '@/lib/auth';
import { canAccessAdminSection, getAdminLeads } from '@/lib/admin-data';
import { AdminShell } from '@/components/admin/AdminShell';
import { GhostedLeadsFollowUpPanel } from '@/components/admin/GhostedLeadsFollowUpPanel';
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
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#22D3EE]">
              Sales Pipeline
            </p>
            <h1 className="text-2xl font-bold text-white mt-1">Leads Kanban</h1>
            <p className="text-xs text-[#64748B] mt-1">
              Drag cards or use the stage dropdown on any card. Click Convert to launch the 4-step client onboarding wizard.
            </p>
          </div>
          <a
            href="#ghosted-followup"
            className="rounded-xl border border-[#22D3EE]/35 bg-[#22D3EE]/10 px-3.5 py-2 text-xs font-semibold text-[#22D3EE] hover:bg-[#22D3EE]/20 shrink-0"
          >
            Jump to Ghosted Follow-Ups
          </a>
        </div>
        <LeadsKanban initialLeads={leads} />
        <div id="ghosted-followup" className="scroll-mt-20">
          <GhostedLeadsFollowUpPanel leads={leads} />
        </div>
      </div>
    </AdminShell>
  );
}

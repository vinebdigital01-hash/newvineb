import { redirect } from 'next/navigation';
import { requireAdminSession } from '@/lib/auth';
import { canAccessAdminSection, getAdminCompanies, getAdminLeads } from '@/lib/admin-data';
import { getAdminClientLeads } from '@/lib/tier-data';
import { AdminShell } from '@/components/admin/AdminShell';
import { AdminClientLeadsPanel } from '@/components/admin/AdminClientLeadsPanel';
import { AdminExportButtons } from '@/components/admin/AdminExportButtons';
import { GhostedLeadsFollowUpPanel } from '@/components/admin/GhostedLeadsFollowUpPanel';
import { LeadsKanban } from '@/components/admin/LeadsKanban';
import { formatIstDate } from '@/lib/portal-data';

export default async function AdminLeadsPage() {
  const user = await requireAdminSession();
  if (!canAccessAdminSection(user.role, 'leads')) {
    redirect('/admin/dashboard');
  }

  const [leads, companies, clientLeads] = await Promise.all([
    getAdminLeads(),
    getAdminCompanies(),
    getAdminClientLeads(),
  ]);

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
          <div className="flex flex-wrap items-center gap-2.5">
            <AdminExportButtons
              filename="VineB-Leads-Pipeline"
              eyebrow="Sales Pipeline"
              title="Leads Report"
              subtitle={`${leads.length} total lead(s)`}
              kpis={[
                { label: 'Total Leads', value: String(leads.length) },
                { label: 'Open', value: String(leads.filter((l) => l.stage !== 'won' && l.stage !== 'lost').length) },
                { label: 'Won', value: String(leads.filter((l) => l.stage === 'won').length) },
              ]}
              headers={['Name', 'Company', 'Phone / WA', 'Email', 'Service', 'Stage', 'Follow-Ups', 'Created']}
              rows={leads.map((l) => [
                l.name,
                l.company || '-',
                l.phone || '-',
                l.email || '-',
                l.service || '-',
                l.stage,
                l.followUpCount ?? 0,
                formatIstDate(l.createdAt),
              ])}
              rightAlignCols={[6]}
              landscape
            />
            <a
              href="#ghosted-followup"
              className="rounded-xl border border-[#22D3EE]/35 bg-[#22D3EE]/10 px-3.5 py-2 text-xs font-semibold text-[#22D3EE] hover:bg-[#22D3EE]/20 shrink-0"
            >
              Jump to Ghosted Follow-Ups
            </a>
          </div>
        </div>
        <LeadsKanban initialLeads={leads} />
        <div id="ghosted-followup" className="scroll-mt-20">
          <GhostedLeadsFollowUpPanel leads={leads} />
        </div>
        <AdminClientLeadsPanel companies={companies} initialClientLeads={clientLeads} />
      </div>
    </AdminShell>
  );
}

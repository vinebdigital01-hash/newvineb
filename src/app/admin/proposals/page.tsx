import { redirect } from 'next/navigation';
import { requireAdminSession } from '@/lib/auth';
import {
  canAccessAdminSection,
  canViewFinancialAmounts,
  getAdminCompanies,
  getAdminProposals,
} from '@/lib/admin-data';
import { formatInr } from '@/lib/portal-data';
import { AdminShell } from '@/components/admin/AdminShell';
import { AdminProposalAiPanel } from '@/components/admin/AdminProposalAiPanel';
import { ExportProposalPdfButton } from '@/components/portal/ExportProposalPdfButton';

export default async function AdminProposalsPage() {
  const user = await requireAdminSession();
  if (!canAccessAdminSection(user.role, 'proposals')) {
    redirect('/admin/dashboard');
  }

  const [proposals, companies] = await Promise.all([
    getAdminProposals(),
    getAdminCompanies(),
  ]);
  const companyMap = new Map(companies.map((c) => [c.id, c.name]));
  const showMoney = canViewFinancialAmounts(user.role);

  return (
    <AdminShell userName={user.name || user.email} userRole={user.role}>
      <div className="space-y-6">
        <div>
          <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#22D3EE]">
            Scope &amp; E-Sign
          </p>
          <h1 className="text-2xl font-bold text-white mt-1">Proposals</h1>
        </div>

        <AdminProposalAiPanel
          companies={companies.map((c) => ({ id: c.id, name: c.name }))}
        />

        <div className="rounded-2xl bg-[#0B0F1A] border border-white/8 divide-y divide-white/8">
          {proposals.length === 0 ? (
            <p className="p-8 text-center text-xs text-[#64748B]">No proposals sent yet.</p>
          ) : (
            proposals.map((p) => (
              <div key={p.id} className="p-4 flex items-center justify-between gap-4 text-xs">
                <div>
                  <p className="font-semibold text-white text-sm">{p.title}</p>
                  <p className="text-[#94A3B8] mt-0.5">
                    Client: {companyMap.get(p.companyId) || p.companyId}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  {showMoney && (
                    <span className="font-mono font-semibold text-white">
                      {formatInr(p.totalInr)}
                    </span>
                  )}
                  <ExportProposalPdfButton
                    dark
                    proposal={{
                      title: p.title,
                      clientName: companyMap.get(p.companyId) || p.companyId,
                      totalInr: showMoney ? p.totalInr : undefined,
                      status: p.status,
                      sections: p.sections,
                      signature: p.signature,
                      createdAt: p.createdAt,
                    }}
                  />
                  <span className="font-mono uppercase text-[10px] rounded bg-[#22D3EE]/10 text-[#22D3EE] px-2 py-0.5">
                    {p.status}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </AdminShell>
  );
}

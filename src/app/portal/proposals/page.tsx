import { FileCheck } from 'lucide-react';
import { requirePortalSession } from '@/lib/auth';
import {
  formatInr,
  formatIstDate,
  getPortalCompany,
  getPortalProposals,
} from '@/lib/portal-data';
import { PortalShell } from '@/components/portal/PortalShell';
import { ExportProposalPdfButton } from '@/components/portal/ExportProposalPdfButton';
import { ProposalSignBlock } from '@/components/portal/ProposalSignBlock';
import { StatusPill } from '@/components/ui/StatusPill';
import { EmptyState } from '@/components/ui/EmptyState';

export default async function PortalProposalsPage() {
  const user = await requirePortalSession();
  const [company, proposals] = await Promise.all([
    getPortalCompany(user.companyId),
    getPortalProposals(user.companyId),
  ]);

  return (
    <PortalShell userName={user.name || user.email} companyName={company?.name}>
      <div className="space-y-6">
        <div>
          <p className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#0891B2]">
            Scope &amp; Approvals
          </p>
          <h1 className="text-2xl font-bold tracking-tight text-[#0F172A] mt-1">Proposals</h1>
        </div>

        {proposals.length === 0 ? (
          <EmptyState
            icon={FileCheck}
            title="No proposals available"
            description="When our team shares a scope proposal for review and e-signature, it appears here."
          />
        ) : (
          <div className="space-y-5">
            {proposals.map((prop) => (
              <div
                key={prop.id}
                className="rounded-2xl bg-white border border-[#E2E8F0] p-6 space-y-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="text-lg font-bold text-[#0F172A]">{prop.title}</h2>
                    {typeof prop.totalInr === 'number' && (
                      <p className="text-sm font-mono font-semibold text-[#0891B2] mt-0.5">
                        Total Scope: {formatInr(prop.totalInr)}
                      </p>
                    )}
                  </div>
                  <div className="flex items-center gap-2.5">
                    <ExportProposalPdfButton
                      proposal={{
                        title: prop.title,
                        clientName: company?.name || user.name || 'Client',
                        totalInr: prop.totalInr,
                        status: prop.status,
                        createdAt: prop.createdAt,
                        sections: prop.sections,
                        signature: prop.signature,
                      }}
                    />
                    <StatusPill status={prop.status} />
                  </div>
                </div>

                {prop.sections && prop.sections.length > 0 && (
                  <div className="space-y-3 border-t border-[#E2E8F0] pt-4">
                    {prop.sections.map((sec) => (
                      <div key={sec.heading} className="space-y-1">
                        <h3 className="text-sm font-semibold text-[#0F172A]">{sec.heading}</h3>
                        <p className="text-sm text-[#475569] leading-relaxed">{sec.body}</p>
                      </div>
                    ))}
                  </div>
                )}

                {prop.status === 'signed' && prop.signature ? (
                  <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-xs text-emerald-800">
                    Signed by <strong>{prop.signature.name}</strong> on{' '}
                    {formatIstDate(prop.signature.signedAt)}
                  </div>
                ) : (
                  <ProposalSignBlock proposalId={prop.id} />
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </PortalShell>
  );
}

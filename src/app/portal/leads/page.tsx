import { requirePortalSession } from '@/lib/auth';
import { getPortalCompany } from '@/lib/portal-data';
import { getPortalClientLeads } from '@/lib/tier-data';
import { PortalShell } from '@/components/portal/PortalShell';
import { PortalLeadInboxClient } from '@/components/portal/PortalLeadInboxClient';

export default async function PortalLeadsPage() {
  const user = await requirePortalSession();
  const [company, leads] = await Promise.all([
    getPortalCompany(user.companyId),
    getPortalClientLeads(user.companyId),
  ]);

  return (
    <PortalShell userName={user.name || user.email} companyName={company?.name}>
      <div className="space-y-6">
        <div>
          <p className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#0891B2]">
            Mini-CRM Workspace
          </p>
          <h1 className="text-2xl font-bold tracking-tight text-[#0F172A] mt-1">
            My Lead Inbox
          </h1>
          <p className="text-sm text-[#64748B] mt-1">
            Track, call, WhatsApp, and mark outcomes for every lead captured by your campaigns.
          </p>
        </div>

        <PortalLeadInboxClient initialLeads={leads} />
      </div>
    </PortalShell>
  );
}

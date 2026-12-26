import { requirePortalSession } from '@/lib/auth';
import { getPortalCompany } from '@/lib/portal-data';
import { PortalShell } from '@/components/portal/PortalShell';
import { PortalSettingsClient } from '@/components/portal/PortalSettingsClient';

export default async function PortalSettingsPage() {
  const user = await requirePortalSession();
  const company = await getPortalCompany(user.companyId);

  return (
    <PortalShell userName={user.name || user.email} companyName={company?.name}>
      <div className="space-y-6">
        <div>
          <p className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#0891B2]">
            Account &amp; Compliance
          </p>
          <h1 className="text-2xl font-bold tracking-tight text-[#0F172A] mt-1">Settings</h1>
        </div>

        <PortalSettingsClient
          userName={user.name || 'Client User'}
          userEmail={user.email}
          companyName={company?.name || 'Client Account'}
          initialContactPerson={company?.contactPerson}
          initialPhone={company?.phone}
          initialWhatsapp={company?.whatsapp}
          initialCity={company?.city}
          initialGstin={company?.gstin}
        />
      </div>
    </PortalShell>
  );
}

import { requirePortalSession } from '@/lib/auth';
import { getPortalCompany } from '@/lib/portal-data';
import { PortalShell } from '@/components/portal/PortalShell';
import { MarketplaceTrackerClient } from '@/components/portal/MarketplaceTrackerClient';

export default async function PortalMarketplaceTrackerPage() {
  const user = await requirePortalSession();
  const company = await getPortalCompany(user.companyId);

  return (
    <PortalShell userName={user.name || user.email} companyName={company?.name}>
      <div className="space-y-6">
        <div>
          <p className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#0891B2]">
            Seller Payout Reconciliation
          </p>
          <h1 className="text-2xl font-bold tracking-tight text-[#0F172A] mt-1">
            Marketplace Profit Tracker
          </h1>
          <p className="text-sm text-[#64748B] mt-1">
            Reconcile Flipkart, Meesho, or Amazon settlement CSVs locally to catch logistics leaks, high-return SKUs, and recoverable TCS/TDS.
          </p>
        </div>

        <MarketplaceTrackerClient />
      </div>
    </PortalShell>
  );
}

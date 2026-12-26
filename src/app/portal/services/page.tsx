import Link from 'next/link';
import { Briefcase } from 'lucide-react';
import { requirePortalSession } from '@/lib/auth';
import {
  formatInr,
  formatIstDate,
  getPortalCompany,
  getPortalServiceAddons,
  getPortalServices,
} from '@/lib/portal-data';
import { PortalShell } from '@/components/portal/PortalShell';
import { QuickBuyStoreClient } from '@/components/portal/QuickBuyStoreClient';
import { StatusPill } from '@/components/ui/StatusPill';
import { EmptyState } from '@/components/ui/EmptyState';

export default async function PortalServicesPage() {
  const user = await requirePortalSession();
  const [company, services, addons] = await Promise.all([
    getPortalCompany(user.companyId),
    getPortalServices(user.companyId),
    getPortalServiceAddons(user.companyId),
  ]);

  const projectAddons = addons.filter((a) => !a.linkedServiceId);

  return (
    <PortalShell userName={user.name || user.email} companyName={company?.name}>
      <div className="space-y-6">
        <div>
          <p className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#0891B2]">
            Subscriptions &amp; Scope
          </p>
          <h1 className="text-2xl font-bold tracking-tight text-[#0F172A] mt-1">My Services</h1>
        </div>

        {services.length === 0 ? (
          <EmptyState
            icon={Briefcase}
            title="No active services assigned"
            description="Your active website, SEO, or performance marketing services will appear here once provisioned."
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {services.map((srv) => (
              <div
                key={srv.id}
                className="rounded-2xl bg-white border border-[#E2E8F0] p-6 space-y-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[11px] font-mono uppercase tracking-[0.08em] text-[#64748B]">
                      {srv.billingModel}
                    </p>
                    <h2 className="text-base font-semibold text-[#0F172A] mt-0.5">{srv.name}</h2>
                  </div>
                  <StatusPill status={srv.status} />
                </div>
                <div className="pt-3 border-t border-[#E2E8F0] flex items-center justify-between text-xs">
                  <span className="font-mono font-semibold tabular-nums text-[#0F172A]">
                    {formatInr(srv.valueInr)}
                  </span>
                  <span className="text-[#64748B]">
                    {srv.renewalDate ? `Renews ${formatIstDate(srv.renewalDate)}` : 'One-time scope'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

        {projectAddons.length > 0 && (
          <section className="space-y-4 pt-2">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#0891B2]">
                  Attached to Ongoing Projects
                </p>
                <h2 className="text-lg font-bold text-[#0F172A] mt-0.5">
                  Requested &amp; Project Add-Ons
                </h2>
              </div>
              <Link
                href="/portal/projects"
                className="text-xs font-semibold text-[#0891B2] hover:underline"
              >
                Manage in Projects
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {projectAddons.map((addon) => (
                <div
                  key={addon.id}
                  className="rounded-2xl bg-white border border-[#E2E8F0] p-6 space-y-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-[11px] font-mono uppercase tracking-[0.08em] text-[#64748B]">
                        {addon.billingModel}
                      </p>
                      <h3 className="text-base font-semibold text-[#0F172A] mt-0.5">
                        {addon.serviceName}
                      </h3>
                      {addon.projectName && (
                        <p className="text-xs text-[#64748B] mt-0.5">
                          Project: {addon.projectName}
                        </p>
                      )}
                    </div>
                    <StatusPill status={addon.status} />
                  </div>
                  <div className="pt-3 border-t border-[#E2E8F0] flex items-center justify-between text-xs">
                    <span className="font-mono font-semibold tabular-nums text-[#0F172A]">
                      {formatInr(addon.quotedPriceInr)}
                    </span>
                    <span className="text-[#64748B]">
                      Requested {formatIstDate(addon.createdAt)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
        <QuickBuyStoreClient />
      </div>
    </PortalShell>
  );
}

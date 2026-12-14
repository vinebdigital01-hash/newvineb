import Link from 'next/link';
import { requirePortalSession } from '@/lib/auth';
import { getPortalCompany } from '@/lib/portal-data';
import { PortalShell } from '@/components/portal/PortalShell';

export default async function PortalSettingsPage() {
  const user = await requirePortalSession();
  const company = await getPortalCompany(user.companyId);

  return (
    <PortalShell userName={user.name || user.email} companyName={company?.name}>
      <div className="space-y-6 max-w-3xl">
        <div>
          <p className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#0891B2]">
            Account &amp; Compliance
          </p>
          <h1 className="text-2xl font-bold tracking-tight text-[#0F172A] mt-1">Settings</h1>
        </div>

        <div className="rounded-2xl bg-white border border-[#E2E8F0] p-6 space-y-4">
          <h2 className="text-base font-semibold text-[#0F172A]">Profile Details</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-[11px] font-mono uppercase text-[#64748B]">Name</p>
              <p className="font-medium text-[#0F172A] mt-0.5">{user.name || 'Client User'}</p>
            </div>
            <div>
              <p className="text-[11px] font-mono uppercase text-[#64748B]">Email</p>
              <p className="font-mono text-[#0F172A] mt-0.5">{user.email}</p>
            </div>
            <div>
              <p className="text-[11px] font-mono uppercase text-[#64748B]">Company</p>
              <p className="font-medium text-[#0F172A] mt-0.5">{company?.name || 'Unassigned'}</p>
            </div>
            <div>
              <p className="text-[11px] font-mono uppercase text-[#64748B]">GSTIN</p>
              <p className="font-mono text-[#0F172A] mt-0.5">{company?.gstin || 'Not provided'}</p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl bg-white border border-[#E2E8F0] p-6 space-y-2 text-sm text-[#475569]">
          <h2 className="text-base font-semibold text-[#0F172A]">DPDP Data &amp; Privacy</h2>
          <p>
            To request an account data export or deletion under DPDP guidelines, email{' '}
            <a href="mailto:neeraj@vinebdigital.com" className="text-[#0891B2] underline">
              neeraj@vinebdigital.com
            </a>{' '}
            or review our{' '}
            <Link href="/privacy-policy" className="text-[#0891B2] underline">
              Privacy Policy
            </Link>
            .
          </p>
        </div>
      </div>
    </PortalShell>
  );
}

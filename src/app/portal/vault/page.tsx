import { KeyRound } from 'lucide-react';
import { requirePortalSession } from '@/lib/auth';
import { getPortalCompany, getPortalCredentials } from '@/lib/portal-data';
import { PortalShell } from '@/components/portal/PortalShell';
import { AddCredentialForm } from '@/components/portal/PortalVaultClient';
import { EmptyState } from '@/components/ui/EmptyState';

export default async function PortalVaultPage() {
  const user = await requirePortalSession();
  const [company, credentials] = await Promise.all([
    getPortalCompany(user.companyId),
    getPortalCredentials(user.companyId),
  ]);

  return (
    <PortalShell userName={user.name || user.email} companyName={company?.name}>
      <div className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#0891B2]">
              AES-256-GCM Encrypted Assets
            </p>
            <h1 className="text-2xl font-bold tracking-tight text-[#0F172A] mt-1">
              Credential Vault
            </h1>
          </div>
          <AddCredentialForm companyId={user.companyId} />
        </div>

        {credentials.length === 0 ? (
          <EmptyState
            icon={KeyRound}
            title="No shared credentials stored"
            description="Share domain, hosting, Shopify, or ad-account logins safely above. Entries are encrypted with AES-256-GCM."
          />
        ) : (
          <div className="rounded-2xl bg-white border border-[#E2E8F0] divide-y divide-[#E2E8F0]">
            {credentials.map((cred) => (
              <div key={cred.id} className="p-5 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-[#0F172A]">{cred.label}</p>
                  <p className="text-xs font-mono text-[#64748B] mt-0.5">{cred.username}</p>
                </div>
                <span className="font-mono text-xs bg-slate-100 border border-slate-200 rounded-lg px-3 py-1 text-[#475569]">
                  {cred.maskedSecret}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </PortalShell>
  );
}

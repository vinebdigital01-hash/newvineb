import { requirePortalSession } from '@/lib/auth';
import { getPortalCompany, getPortalDocuments } from '@/lib/portal-data';
import { PortalShell } from '@/components/portal/PortalShell';
import { DocumentListClient } from '@/components/portal/DocumentListClient';

export default async function PortalDocumentsPage() {
  const user = await requirePortalSession();
  const [company, documents] = await Promise.all([
    getPortalCompany(user.companyId),
    getPortalDocuments(user.companyId),
  ]);

  return (
    <PortalShell userName={user.name || user.email} companyName={company?.name}>
      <div className="space-y-6">
        <div>
          <p className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#0891B2]">
            Private Vault, Letters &amp; Uploads
          </p>
          <h1 className="text-2xl font-bold tracking-tight text-[#0F172A] mt-1">
            Documents &amp; Assets
          </h1>
        </div>

        <DocumentListClient initialDocuments={documents} />
      </div>
    </PortalShell>
  );
}

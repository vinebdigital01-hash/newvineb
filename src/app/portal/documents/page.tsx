import { Download, FileText } from 'lucide-react';
import { requirePortalSession } from '@/lib/auth';
import { formatIstDate, getPortalCompany, getPortalDocuments } from '@/lib/portal-data';
import { PortalShell } from '@/components/portal/PortalShell';
import { EmptyState } from '@/components/ui/EmptyState';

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
            Letters &amp; Agreements
          </p>
          <h1 className="text-2xl font-bold tracking-tight text-[#0F172A] mt-1">Documents</h1>
        </div>

        {documents.length === 0 ? (
          <EmptyState
            icon={FileText}
            title="No documents uploaded yet"
            description="Your onboarding letter, service agreements, welcome kit, and receipts will be stored here."
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {documents.map((doc) => (
              <div
                key={doc.id}
                className="rounded-2xl bg-white border border-[#E2E8F0] p-5 flex items-center justify-between gap-4"
              >
                <div>
                  <p className="text-[11px] font-mono uppercase tracking-[0.08em] text-[#0891B2]">
                    {doc.type}
                  </p>
                  <p className="text-sm font-semibold text-[#0F172A] mt-0.5">{doc.title}</p>
                  <p className="text-xs text-[#64748B] mt-0.5">
                    Sent {formatIstDate(doc.sentAt)}
                  </p>
                </div>
                {doc.storageUrl && (
                  <a
                    href={doc.storageUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#E2E8F0] hover:border-[#0891B2] px-3.5 py-2 text-xs font-medium text-[#0F172A]"
                  >
                    <Download className="w-3.5 h-3.5 text-[#0891B2]" />
                    Open
                  </a>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </PortalShell>
  );
}

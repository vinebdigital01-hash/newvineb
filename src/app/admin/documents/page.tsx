import { redirect } from 'next/navigation';
import { requireAdminSession } from '@/lib/auth';
import {
  canAccessAdminSection,
  getAdminCompanies,
  getAdminDocuments,
} from '@/lib/admin-data';
import { formatIstDate } from '@/lib/portal-data';
import { AdminShell } from '@/components/admin/AdminShell';
import { ShareDocumentForm } from '@/components/admin/AdminDocumentsClient';

export default async function AdminDocumentsPage() {
  const user = await requireAdminSession();
  if (!canAccessAdminSection(user.role, 'documents')) {
    redirect('/admin/dashboard');
  }

  const [docs, companies] = await Promise.all([
    getAdminDocuments(),
    getAdminCompanies(),
  ]);
  const companyMap = new Map(companies.map((c) => [c.id, c.name]));

  return (
    <AdminShell userName={user.name || user.email} userRole={user.role}>
      <div className="space-y-6">
        <div>
          <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#22D3EE]">
            Onboarding &amp; Legal
          </p>
          <h1 className="text-2xl font-bold text-white mt-1">Documents</h1>
        </div>

        <ShareDocumentForm
          companies={companies.map((c) => ({ id: c.id, name: c.name }))}
        />

        <div className="rounded-2xl bg-[#0B0F1A] border border-white/8 divide-y divide-white/8">
          {docs.length === 0 ? (
            <p className="p-8 text-center text-xs text-[#64748B]">
              No client documents shared yet.
            </p>
          ) : (
            docs.map((doc) => (
              <div key={doc.id} className="p-4 flex items-center justify-between gap-4 text-xs">
                <div>
                  <p className="font-semibold text-white text-sm">{doc.title}</p>
                  <p className="text-[#64748B] mt-0.5">
                    {companyMap.get(doc.companyId) || doc.companyId} | {doc.type}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[#94A3B8]">{formatIstDate(doc.sentAt)}</span>
                  {doc.storageUrl && (
                    <a
                      href={doc.storageUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-lg border border-white/10 px-2.5 py-1 text-[#22D3EE] hover:bg-white/5"
                    >
                      Open
                    </a>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </AdminShell>
  );
}

import Link from 'next/link';
import { redirect } from 'next/navigation';
import { Plus } from 'lucide-react';
import { requireAdminSession } from '@/lib/auth';
import { canAccessAdminSection, getAdminCompanies } from '@/lib/admin-data';
import { formatIstDate } from '@/lib/portal-data';
import { AdminShell } from '@/components/admin/AdminShell';
import { AdminExportButtons } from '@/components/admin/AdminExportButtons';
import { AdminReferralsPanel } from '@/components/admin/AdminReferralsPanel';
import { RemoveClientButton } from '@/components/admin/RemoveClientButton';
import { getAdminReferrals } from '@/lib/tier-data';

export default async function AdminClientsPage() {
  const user = await requireAdminSession();
  if (!canAccessAdminSection(user.role, 'clients')) {
    redirect('/admin/dashboard');
  }

  const [companies, referrals] = await Promise.all([
    getAdminCompanies(),
    getAdminReferrals(),
  ]);
  const isOwner = user.role === 'owner';
  const canEditReferrals = user.role === 'owner' || user.role === 'sales';

  return (
    <AdminShell userName={user.name || user.email} userRole={user.role}>
      <div className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#22D3EE]">
              Accounts
            </p>
            <h1 className="text-2xl font-bold text-white mt-1">Clients</h1>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <AdminExportButtons
              filename="VineB-Clients-Directory"
              eyebrow="Client Directory"
              title="Onboarded Clients"
              subtitle={`${companies.length} active client account(s)`}
              kpis={[
                { label: 'Total Clients', value: String(companies.length) },
                {
                  label: 'Active',
                  value: String(companies.filter((c) => c.status === 'active').length),
                },
                {
                  label: 'Online Leads',
                  value: String(companies.filter((c) => c.source === 'online-lead').length),
                },
              ]}
              headers={['Company', 'Contact Person', 'Email', 'Phone', 'City', 'Source', 'Status', 'Onboarded']}
              rows={companies.map((c) => [
                c.name,
                c.contactPerson,
                c.email,
                c.phone,
                c.city || '-',
                c.source,
                c.status,
                formatIstDate(c.createdAt),
              ])}
              landscape
            />
            <Link
              href="/admin/clients/new"
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#0891B2] px-4 py-2 text-xs font-semibold text-white"
            >
              <Plus className="w-4 h-4" />
              Onboard New Client
            </Link>
          </div>
        </div>

        <div className="rounded-2xl bg-[#0B0F1A] border border-white/8 overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-white/8 font-mono uppercase text-[10px] text-[#64748B]">
                <th className="py-3 px-4">Company</th>
                <th className="py-3 px-4">Contact</th>
                <th className="py-3 px-4">City</th>
                <th className="py-3 px-4">Source</th>
                <th className="py-3 px-4">Status</th>
                {isOwner && <th className="py-3 px-4 text-right">Manage</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/8">
              {companies.length === 0 ? (
                <tr>
                  <td colSpan={isOwner ? 6 : 5} className="py-8 text-center text-[#64748B]">
                    No clients onboarded yet.
                  </td>
                </tr>
              ) : (
                companies.map((c) => (
                  <tr key={c.id} className="hover:bg-white/[0.02]">
                    <td className="py-3 px-4 font-semibold text-white">{c.name}</td>
                    <td className="py-3 px-4 text-[#94A3B8]">
                      {c.contactPerson} · {c.email}
                      {c.phone ? ` · ${c.phone}` : ''}
                    </td>
                    <td className="py-3 px-4 text-[#94A3B8]">{c.city || '-'}</td>
                    <td className="py-3 px-4 font-mono text-[#22D3EE]">{c.source}</td>
                    <td className="py-3 px-4 font-mono uppercase text-emerald-400">{c.status}</td>
                    {isOwner && (
                      <td className="py-3 px-4 text-right">
                        <RemoveClientButton
                          companyId={c.id}
                          companyName={c.name}
                          companyEmail={c.email}
                        />
                      </td>
                    )}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <AdminReferralsPanel referrals={referrals} canEdit={canEditReferrals} />
      </div>
    </AdminShell>
  );
}

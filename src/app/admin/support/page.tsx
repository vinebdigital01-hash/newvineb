import { redirect } from 'next/navigation';
import { requireAdminSession } from '@/lib/auth';
import { canAccessAdminSection, getAdminCompanies, getAdminTickets } from '@/lib/admin-data';
import { formatRelativeTime } from '@/lib/portal-data';
import { AdminShell } from '@/components/admin/AdminShell';
import { AdminTicketThread } from '@/components/admin/AdminTicketThread';

export default async function AdminSupportPage() {
  const user = await requireAdminSession();
  if (!canAccessAdminSection(user.role, 'support')) {
    redirect('/admin/dashboard');
  }

  const [tickets, companies] = await Promise.all([
    getAdminTickets(),
    getAdminCompanies(),
  ]);
  const companyMap = new Map(companies.map((c) => [c.id, c.name]));

  return (
    <AdminShell userName={user.name || user.email} userRole={user.role}>
      <div className="space-y-6">
        <div>
          <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#22D3EE]">
            Case Handling
          </p>
          <h1 className="text-2xl font-bold text-white mt-1">Support Inbox</h1>
        </div>

        <div className="space-y-4">
          {tickets.length === 0 ? (
            <div className="rounded-2xl bg-[#0B0F1A] border border-white/8 p-8 text-center text-xs text-[#64748B]">
              No support tickets open.
            </div>
          ) : (
            tickets.map((t) => (
              <div key={t.id} className="rounded-2xl bg-[#0B0F1A] border border-white/8 p-5 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="text-sm font-semibold text-white">{t.subject}</p>
                    <p className="text-xs font-mono text-[#64748B]">
                      {companyMap.get(t.companyId) || t.companyId} · Priority: {t.priority} · Updated{' '}
                      {formatRelativeTime(t.updatedAt)}
                    </p>
                  </div>
                  <span className="font-mono uppercase text-[10px] rounded bg-[#22D3EE]/10 text-[#22D3EE] px-2 py-0.5">
                    {t.status}
                  </span>
                </div>
                <AdminTicketThread ticketId={t.id} initialStatus={t.status} />
              </div>
            ))
          )}
        </div>
      </div>
    </AdminShell>
  );
}

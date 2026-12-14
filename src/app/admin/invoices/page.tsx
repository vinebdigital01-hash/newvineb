import Link from 'next/link';
import { redirect } from 'next/navigation';
import { requireAdminSession } from '@/lib/auth';
import { canAccessAdminSection, canViewFinancialAmounts, getAdminInvoices } from '@/lib/admin-data';
import { formatInr, formatIstDate } from '@/lib/portal-data';
import { AdminShell } from '@/components/admin/AdminShell';

export default async function AdminInvoicesPage() {
  const user = await requireAdminSession();
  if (!canAccessAdminSection(user.role, 'invoices')) {
    redirect('/admin/dashboard');
  }

  const invoices = await getAdminInvoices();
  const showMoney = canViewFinancialAmounts(user.role);

  return (
    <AdminShell userName={user.name || user.email} userRole={user.role}>
      <div className="space-y-6">
        <div>
          <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#22D3EE]">
            Billing Ledger
          </p>
          <h1 className="text-2xl font-bold text-white mt-1">Invoices</h1>
        </div>

        <div className="rounded-2xl bg-[#0B0F1A] border border-white/8 overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-white/8 font-mono uppercase text-[10px] text-[#64748B]">
                <th className="py-3 px-4">Invoice #</th>
                <th className="py-3 px-4">Company</th>
                <th className="py-3 px-4">Due</th>
                {showMoney && <th className="py-3 px-4 text-right">Total</th>}
                <th className="py-3 px-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/8">
              {invoices.length === 0 ? (
                <tr>
                  <td colSpan={showMoney ? 5 : 4} className="py-8 text-center text-[#64748B]">
                    No invoices yet.
                  </td>
                </tr>
              ) : (
                invoices.map((inv) => (
                  <tr key={inv.id} className="hover:bg-white/[0.02]">
                    <td className="py-3 px-4 font-mono font-semibold text-white">
                      <Link
                        href={`/portal/invoices/${inv.id}`}
                        className="hover:text-[#22D3EE] underline-offset-2 hover:underline"
                      >
                        {inv.number}
                      </Link>
                    </td>
                    <td className="py-3 px-4 text-[#94A3B8]">{inv.companyId}</td>
                    <td className="py-3 px-4 text-[#94A3B8]">{formatIstDate(inv.dueDate)}</td>
                    {showMoney && (
                      <td className="py-3 px-4 text-right font-mono font-semibold text-white">
                        {formatInr(inv.total)}
                      </td>
                    )}
                    <td className="py-3 px-4 font-mono uppercase text-[#22D3EE]">{inv.status}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </AdminShell>
  );
}

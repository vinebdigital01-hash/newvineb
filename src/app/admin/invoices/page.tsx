import Link from 'next/link';
import { redirect } from 'next/navigation';
import { requireAdminSession } from '@/lib/auth';
import {
  canAccessAdminSection,
  canViewFinancialAmounts,
  getAdminCompanies,
  getAdminInvoices,
} from '@/lib/admin-data';
import { formatInr, formatIstDate } from '@/lib/portal-data';
import { AdminShell } from '@/components/admin/AdminShell';
import { AdminCreateInvoiceForm } from '@/components/admin/AdminCreateInvoiceForm';
import { AdminExportButtons } from '@/components/admin/AdminExportButtons';

export default async function AdminInvoicesPage() {
  const user = await requireAdminSession();
  if (!canAccessAdminSection(user.role, 'invoices')) {
    redirect('/admin/dashboard');
  }

  const [invoices, companies] = await Promise.all([
    getAdminInvoices(),
    getAdminCompanies(),
  ]);
  const companyMap = new Map(companies.map((c) => [c.id, c.name]));
  const showMoney = canViewFinancialAmounts(user.role);

  return (
    <AdminShell userName={user.name || user.email} userRole={user.role}>
      <div className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#22D3EE]">
              Billing Ledger
            </p>
            <h1 className="text-2xl font-bold text-white mt-1">Invoices</h1>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            {showMoney && (
              <AdminExportButtons
                filename="VineB-Invoices-Ledger"
                eyebrow="Billing Ledger"
                title="Invoices & Receivables"
                subtitle={`${invoices.length} invoice record(s)`}
                kpis={[
                  {
                    label: 'Invoiced',
                    value: formatInr(invoices.reduce((s, i) => s + i.total, 0)),
                  },
                  {
                    label: 'Collected',
                    value: formatInr(invoices.reduce((s, i) => s + (i.paidAmount || 0), 0)),
                  },
                  {
                    label: 'Balance Due',
                    value: formatInr(
                      invoices
                        .filter((i) => i.status !== 'cancelled')
                        .reduce((s, i) => s + Math.max(0, i.total - (i.paidAmount || 0)), 0)
                    ),
                  },
                ]}
                headers={['Invoice #', 'Client', 'Title', 'Total (INR)', 'Paid (INR)', 'Balance Due (INR)', 'Status', 'Due Date']}
                rows={invoices.map((inv) => [
                  inv.number,
                  companyMap.get(inv.companyId) || inv.companyId,
                  inv.title || '-',
                  inv.total,
                  inv.paidAmount || 0,
                  inv.status === 'cancelled' ? 0 : Math.max(0, inv.total - (inv.paidAmount || 0)),
                  inv.status,
                  formatIstDate(inv.dueDate),
                ])}
                rightAlignCols={[3, 4, 5]}
                landscape
              />
            )}
            {user.role === 'owner' && (
              <AdminCreateInvoiceForm
                companies={companies.map((c) => ({ id: c.id, name: c.name }))}
              />
            )}
          </div>
        </div>

        <div className="rounded-2xl bg-[#0B0F1A] border border-white/8 overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-white/8 font-mono uppercase text-[10px] text-[#64748B]">
                <th className="py-3 px-4">Invoice #</th>
                <th className="py-3 px-4">Client</th>
                <th className="py-3 px-4">Due</th>
                {showMoney && <th className="py-3 px-4 text-right">Total</th>}
                {showMoney && <th className="py-3 px-4 text-right">Balance Due</th>}
                <th className="py-3 px-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/8">
              {invoices.length === 0 ? (
                <tr>
                  <td colSpan={showMoney ? 6 : 4} className="py-8 text-center text-[#64748B]">
                    No invoices yet.
                  </td>
                </tr>
              ) : (
                invoices.map((inv) => {
                  const balanceDue = Math.max(0, inv.total - (inv.paidAmount || 0));
                  return (
                    <tr key={inv.id} className="hover:bg-white/[0.02]">
                      <td className="py-3 px-4 font-mono font-semibold text-white">
                        <Link
                          href={`/portal/invoices/${inv.id}`}
                          className="hover:text-[#22D3EE] underline-offset-2 hover:underline"
                        >
                          {inv.number}
                        </Link>
                      </td>
                      <td className="py-3 px-4 text-[#E2E8F0]">
                        {companyMap.get(inv.companyId) || inv.companyId}
                      </td>
                      <td className="py-3 px-4 text-[#94A3B8]">{formatIstDate(inv.dueDate)}</td>
                      {showMoney && (
                        <td className="py-3 px-4 text-right font-mono text-[#CBD5E1] tabular-nums">
                          {formatInr(inv.total)}
                        </td>
                      )}
                      {showMoney && (
                        <td
                          className={`py-3 px-4 text-right font-mono font-semibold tabular-nums ${
                            balanceDue > 0 && inv.status !== 'cancelled'
                              ? 'text-amber-300'
                              : 'text-emerald-400'
                          }`}
                        >
                          {inv.status === 'cancelled' ? '-' : formatInr(balanceDue)}
                        </td>
                      )}
                      <td className="py-3 px-4 font-mono uppercase text-[#22D3EE]">{inv.status}</td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </AdminShell>
  );
}

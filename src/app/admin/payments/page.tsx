import Link from 'next/link';
import { redirect } from 'next/navigation';
import { requireAdminSession } from '@/lib/auth';
import {
  canAccessAdminSection,
  getAdminCompanies,
  getAdminInvoices,
  getAdminPayments,
} from '@/lib/admin-data';
import { AGENCY_BANK_DETAILS } from '@/lib/payment-config';
import { formatInr, formatIstDate } from '@/lib/portal-data';
import { AdminShell } from '@/components/admin/AdminShell';
import { AdminExportButtons } from '@/components/admin/AdminExportButtons';
import {
  RecordManualPaymentForm,
  VerifyPaymentButtons,
} from '@/components/admin/AdminPaymentActions';

export default async function AdminPaymentsPage() {
  const user = await requireAdminSession();
  if (!canAccessAdminSection(user.role, 'payments')) {
    redirect('/admin/dashboard');
  }

  const [payments, invoices, companies] = await Promise.all([
    getAdminPayments(),
    getAdminInvoices(),
    getAdminCompanies(),
  ]);
  const companyMap = new Map(companies.map((c) => [c.id, c.name]));

  const pendingPayments = payments.filter((p) => p.status === 'submitted');

  return (
    <AdminShell userName={user.name || user.email} userRole={user.role}>
      <div className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#22D3EE]">
              UPI QR &amp; Bank Reconciliation
            </p>
            <h1 className="text-2xl font-bold text-white mt-1">Payments</h1>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <AdminExportButtons
              filename="VineB-Payments-Ledger"
              eyebrow="Payment Reconciliation"
              title="Payments & UTR Ledger"
              subtitle={`${AGENCY_BANK_DETAILS.bankName} | ${AGENCY_BANK_DETAILS.upiId}`}
              kpis={[
                { label: 'Records', value: String(payments.length) },
                { label: 'Pending UTRs', value: String(pendingPayments.length) },
                {
                  label: 'Verified Total',
                  value: formatInr(
                    payments
                      .filter((p) => p.status === 'verified')
                      .reduce((s, p) => s + p.amount, 0)
                  ),
                },
              ]}
              headers={['Invoice #', 'Client', 'Method', 'UTR / Ref', 'Amount (INR)', 'Status', 'Date']}
              rows={payments.map((p) => [
                p.invoiceNumber || p.invoiceId,
                companyMap.get(p.companyId) || p.companyId,
                p.method,
                p.utrNumber,
                p.amount,
                p.status,
                formatIstDate(p.verifiedAt || p.submittedAt),
              ])}
              rightAlignCols={[4]}
              landscape
            />
            <div className="rounded-xl border border-white/8 bg-[#0B0F1A] px-3.5 py-2 text-[11px] text-[#94A3B8] font-mono">
              UPI: <span className="text-[#22D3EE]">{AGENCY_BANK_DETAILS.upiId}</span> |{' '}
              {AGENCY_BANK_DETAILS.bankName} ({AGENCY_BANK_DETAILS.ifsc})
            </div>
          </div>
        </div>

        {/* Pending UTR Queue */}
        <div className="rounded-2xl bg-[#0B0F1A] border border-white/8 overflow-hidden">
          <div className="px-5 py-4 border-b border-white/8 flex items-center justify-between">
            <div>
              <h2 className="text-sm font-semibold text-white">
                Pending UTR Verifications ({pendingPayments.length})
              </h2>
              <p className="text-xs text-[#64748B] mt-0.5">
                Match UTR against your slice Small Finance Bank statement before approving.
              </p>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-white/8 font-mono uppercase text-[10px] text-[#64748B]">
                  <th className="py-3 px-4">Invoice #</th>
                  <th className="py-3 px-4">Method</th>
                  <th className="py-3 px-4">UTR / Reference</th>
                  <th className="py-3 px-4 text-right">Amount</th>
                  <th className="py-3 px-4">Submitted</th>
                  <th className="py-3 px-4 text-right">Verify</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/8">
                {pendingPayments.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-6 text-center text-[#64748B]">
                      No pending UTR submissions right now.
                    </td>
                  </tr>
                ) : (
                  pendingPayments.map((p) => (
                    <tr key={p.id} className="hover:bg-white/[0.02]">
                      <td className="py-3 px-4">
                        <Link
                          href={`/portal/invoices/${p.invoiceId}`}
                          className="font-mono font-semibold text-white hover:text-[#22D3EE] underline-offset-2 hover:underline block"
                        >
                          {p.invoiceNumber || p.invoiceId}
                        </Link>
                        <span className="text-[10px] text-[#64748B]">
                          {companyMap.get(p.companyId) || p.companyId}
                        </span>
                      </td>
                      <td className="py-3 px-4 uppercase font-mono text-[#94A3B8]">
                        {p.method.replace('_', ' ')}
                      </td>
                      <td className="py-3 px-4 font-mono text-[#22D3EE]">{p.utrNumber}</td>
                      <td className="py-3 px-4 text-right font-mono font-semibold text-white tabular-nums">
                        {formatInr(p.amount)}
                      </td>
                      <td className="py-3 px-4 text-[#94A3B8]">
                        {formatIstDate(p.submittedAt)}
                      </td>
                      <td className="py-3 px-4 text-right">
                        <VerifyPaymentButtons paymentId={p.id} />
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Record Manual Payment */}
        <RecordManualPaymentForm invoices={invoices} />

        {/* Full Ledger */}
        <div className="rounded-2xl bg-[#0B0F1A] border border-white/8 overflow-hidden">
          <div className="px-5 py-4 border-b border-white/8">
            <h2 className="text-sm font-semibold text-white">All Payment Records</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-white/8 font-mono uppercase text-[10px] text-[#64748B]">
                  <th className="py-3 px-4">Invoice #</th>
                  <th className="py-3 px-4">Method</th>
                  <th className="py-3 px-4">UTR / Ref</th>
                  <th className="py-3 px-4 text-right">Amount</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/8">
                {payments.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-8 text-center text-[#64748B]">
                      No payment records yet.
                    </td>
                  </tr>
                ) : (
                  payments.map((p) => (
                    <tr key={p.id} className="hover:bg-white/[0.02]">
                      <td className="py-3 px-4 font-mono font-semibold text-white">
                        {p.invoiceNumber || p.invoiceId}
                      </td>
                      <td className="py-3 px-4 uppercase font-mono text-[#94A3B8]">
                        {p.method.replace('_', ' ')}
                      </td>
                      <td className="py-3 px-4 font-mono text-[#94A3B8]">{p.utrNumber}</td>
                      <td className="py-3 px-4 text-right font-mono font-semibold text-white tabular-nums">
                        {formatInr(p.amount)}
                      </td>
                      <td className="py-3 px-4 font-mono uppercase">
                        <span
                          className={
                            p.status === 'verified'
                              ? 'text-emerald-400'
                              : p.status === 'rejected'
                              ? 'text-red-400'
                              : 'text-amber-400'
                          }
                        >
                          {p.status}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-[#94A3B8]">
                        {formatIstDate(p.verifiedAt || p.submittedAt)}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AdminShell>
  );
}

import Link from 'next/link';
import { Receipt } from 'lucide-react';
import { requirePortalSession } from '@/lib/auth';
import {
  formatInr,
  formatIstDate,
  getPortalCompany,
  getPortalInvoices,
} from '@/lib/portal-data';
import { PortalShell } from '@/components/portal/PortalShell';
import { PayInvoiceButton } from '@/components/portal/PayInvoiceModal';
import { PrintInvoiceButton } from '@/components/portal/PrintInvoiceButton';
import { StatusPill } from '@/components/ui/StatusPill';
import { EmptyState } from '@/components/ui/EmptyState';

export default async function PortalInvoicesPage() {
  const user = await requirePortalSession();
  const [company, invoices] = await Promise.all([
    getPortalCompany(user.companyId),
    getPortalInvoices(user.companyId),
  ]);

  return (
    <PortalShell userName={user.name || user.email} companyName={company?.name}>
      <div className="space-y-6">
        <div>
          <p className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#0891B2]">
            Billing &amp; Receipts
          </p>
          <h1 className="text-2xl font-bold tracking-tight text-[#0F172A] mt-1">
            Invoices &amp; Payments
          </h1>
        </div>

        {invoices.length === 0 ? (
          <EmptyState
            icon={Receipt}
            title="No invoices issued yet"
            description="Your invoices, GST breakdowns, and UPI/Razorpay payment links will appear here."
          />
        ) : (
          <div className="rounded-2xl bg-white border border-[#E2E8F0] overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-[#E2E8F0] text-[11px] font-mono uppercase tracking-[0.08em] text-[#64748B]">
                  <th className="py-3.5 px-5">Invoice #</th>
                  <th className="py-3.5 px-5">Due Date</th>
                  <th className="py-3.5 px-5 text-right">Amount (INR)</th>
                  <th className="py-3.5 px-5">Status</th>
                  <th className="py-3.5 px-5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0]">
                {invoices.map((inv) => {
                  const balanceDue = Math.max(0, inv.total - (inv.paidAmount || 0));
                  return (
                    <tr key={inv.id} className="hover:bg-slate-50/70">
                      <td className="py-4 px-5 font-mono font-semibold text-[#0F172A]">
                        <Link href={`/portal/invoices/${inv.id}`} className="hover:text-[#0891B2] underline-offset-2 hover:underline">
                          {inv.number}
                        </Link>
                      </td>
                      <td className="py-4 px-5 text-xs text-[#64748B]">
                        {formatIstDate(inv.dueDate)}
                      </td>
                      <td className="py-4 px-5 text-right font-mono font-semibold tabular-nums text-[#0F172A]">
                        <span className="block">{formatInr(inv.total)}</span>
                        {inv.paidAmount > 0 && balanceDue > 0 && (
                          <span className="block text-[10px] font-medium text-amber-700 mt-0.5">
                            Paid {formatInr(inv.paidAmount)} · Due {formatInr(balanceDue)}
                          </span>
                        )}
                      </td>
                      <td className="py-4 px-5">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <StatusPill status={inv.status} />
                          {inv.paymentVerificationStatus === 'pending_verification' && inv.status !== 'paid' && (
                            <span className="inline-flex items-center rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-mono font-medium text-amber-800">
                              UTR Pending
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="py-4 px-5 text-right">
                        <div className="inline-flex items-center gap-2">
                          <Link
                            href={`/portal/invoices/${inv.id}`}
                            className="rounded-lg border border-[#E2E8F0] px-2.5 py-1.5 text-xs font-medium text-[#0F172A] hover:bg-slate-50"
                          >
                            View
                          </Link>
                          <PrintInvoiceButton
                            compact
                            invoice={{
                              number: inv.number,
                              title: inv.title,
                              status: inv.status,
                              subtotal: inv.subtotal,
                              gstRate: inv.gstRate || 0,
                              total: inv.total,
                              paidAmount: inv.paidAmount || 0,
                              issuedAt: inv.createdAt,
                              dueDate: inv.dueDate,
                              paidAt: inv.paidAt,
                              lastPaymentUtr: inv.lastPaymentUtr,
                              paymentTermNote: inv.paymentTermNote,
                              lineItems: inv.lineItems,
                              clientName: company?.name || inv.companyId,
                              clientContact: company?.contactPerson,
                              clientEmail: company?.email,
                              clientPhone: company?.phone,
                              clientCity: company?.city,
                              clientGstin: company?.gstin,
                            }}
                          />
                          {inv.status !== 'paid' && inv.status !== 'cancelled' ? (
                            <PayInvoiceButton invoice={inv} />
                          ) : (
                            <span className="text-xs text-[#059669] font-medium">Settled</span>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </PortalShell>
  );
}

import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { requirePortalSession } from '@/lib/auth';
import {
  formatInr,
  formatIstDate,
  getPortalCompany,
  getPortalInvoiceById,
} from '@/lib/portal-data';
import { AGENCY_BANK_DETAILS } from '@/lib/payment-config';
import { PortalShell } from '@/components/portal/PortalShell';
import { PayInvoiceButton } from '@/components/portal/PayInvoiceModal';
import { PrintInvoiceButton } from '@/components/portal/PrintInvoiceButton';
import { StatusPill } from '@/components/ui/StatusPill';

export default async function PortalInvoiceDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const user = await requirePortalSession();
  const invoice = await getPortalInvoiceById(
    user.companyId,
    id,
    user.role === 'owner'
  );

  if (!invoice) {
    notFound();
  }

  const company = await getPortalCompany(invoice.companyId);
  const gstAmount = Math.max(0, invoice.total - invoice.subtotal);
  const balanceDue = Math.max(0, invoice.total - (invoice.paidAmount || 0));

  return (
    <PortalShell userName={user.name || user.email} companyName={company?.name}>
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3 print:hidden">
          <Link
            href="/portal/invoices"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#64748B] hover:text-[#0F172A]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Invoices
          </Link>
          <div className="flex items-center gap-2.5">
            <PrintInvoiceButton
              invoice={{
                number: invoice.number,
                title: invoice.title,
                status: invoice.status,
                subtotal: invoice.subtotal,
                gstRate: invoice.gstRate || 0,
                total: invoice.total,
                paidAmount: invoice.paidAmount || 0,
                issuedAt: invoice.createdAt,
                dueDate: invoice.dueDate,
                paidAt: invoice.paidAt,
                lastPaymentUtr: invoice.lastPaymentUtr,
                paymentTermNote: invoice.paymentTermNote,
                lineItems: invoice.lineItems,
                clientName: company?.name || invoice.companyId,
                clientContact: company?.contactPerson,
                clientEmail: company?.email,
                clientPhone: company?.phone,
                clientCity: company?.city,
                clientGstin: company?.gstin,
              }}
            />
            {invoice.status !== 'paid' && invoice.status !== 'cancelled' && (
              <PayInvoiceButton invoice={invoice} variant="primary" />
            )}
          </div>
        </div>

        {/* Printable Invoice Card */}
        <div className="rounded-2xl bg-white border border-[#E2E8F0] p-6 sm:p-10 shadow-sm print:border-none print:shadow-none print:p-0">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6 border-b border-[#E2E8F0] pb-6">
            <div>
              <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#0891B2]">
                Tax / Service Invoice
              </p>
              <h1 className="text-2xl font-bold text-[#0F172A] mt-1 font-mono">
                {invoice.number}
              </h1>
              {invoice.title && (
                <p className="text-sm text-[#64748B] mt-1">{invoice.title}</p>
              )}
              <div className="mt-3">
                <StatusPill status={invoice.status} />
              </div>
            </div>

            <div className="text-left sm:text-right text-xs text-[#64748B] space-y-1">
              <div className="flex items-center gap-2 sm:justify-end mb-1.5">
                <img
                  src="/images/vineb-mark.png"
                  alt="Vine B Digital"
                  width={28}
                  height={28}
                  className="w-7 h-7 rounded-md object-contain"
                />
                <p className="text-sm font-bold text-[#0F172A]">Vine B Digital</p>
              </div>
              <p>{AGENCY_BANK_DETAILS.accountHolderName}</p>
              <p>G, Ravidas Nagar, Patel Nagar 2nd, Ghaziabad, UP 201001</p>
              <p className="font-mono">UDYAM-UP-29-0208780</p>
              <p>hello@vinebdigital.com | +91 97174 66626</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 py-6 border-b border-[#E2E8F0] text-xs">
            <div className="space-y-1">
              <p className="font-mono uppercase tracking-[0.08em] text-[#64748B] text-[10px]">
                Billed To
              </p>
              <p className="text-sm font-bold text-[#0F172A]">
                {company?.name || invoice.companyId}
              </p>
              {company?.city && <p className="text-[#64748B]">{company.city}</p>}
              {company?.gstin && (
                <p className="font-mono text-[#0F172A]">GSTIN: {company.gstin}</p>
              )}
              {company?.email && <p className="text-[#64748B]">{company.email}</p>}
            </div>

            <div className="space-y-1.5 sm:text-right">
              <div>
                <span className="text-[#64748B]">Issued Date: </span>
                <span className="font-mono font-semibold text-[#0F172A]">
                  {formatIstDate(invoice.createdAt)}
                </span>
              </div>
              <div>
                <span className="text-[#64748B]">Due Date: </span>
                <span className="font-mono font-semibold text-[#0F172A]">
                  {formatIstDate(invoice.dueDate)}
                </span>
              </div>
              {invoice.paidAt && (
                <div>
                  <span className="text-[#64748B]">Settled On: </span>
                  <span className="font-mono font-semibold text-[#059669]">
                    {formatIstDate(invoice.paidAt)}
                  </span>
                </div>
              )}
              {invoice.lastPaymentUtr && (
                <div>
                  <span className="text-[#64748B]">Latest UTR: </span>
                  <span className="font-mono font-semibold text-[#0F172A]">
                    {invoice.lastPaymentUtr}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Line Items */}
          <div className="py-6">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-[#E2E8F0] text-[10px] font-mono uppercase tracking-[0.08em] text-[#64748B]">
                  <th className="py-2.5">Description</th>
                  <th className="py-2.5 text-right">Amount (INR)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0]">
                {invoice.lineItems && invoice.lineItems.length > 0 ? (
                  invoice.lineItems.map((item, idx) => (
                    <tr key={idx}>
                      <td className="py-3.5 text-[#0F172A]">{item.label}</td>
                      <td className="py-3.5 text-right font-mono tabular-nums text-[#0F172A]">
                        {formatInr(item.amount)}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td className="py-3.5 text-[#0F172A]">
                      {invoice.title || 'Agency Services Retainer / Milestone'}
                    </td>
                    <td className="py-3.5 text-right font-mono tabular-nums text-[#0F172A]">
                      {formatInr(invoice.subtotal)}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>

            <div className="mt-6 flex justify-end">
              <div className="w-full max-w-xs space-y-2 text-xs">
                <div className="flex justify-between text-[#64748B]">
                  <span>Subtotal</span>
                  <span className="font-mono tabular-nums">{formatInr(invoice.subtotal)}</span>
                </div>
                <div className="flex justify-between text-[#64748B]">
                  <span>GST ({invoice.gstRate || 0}%)</span>
                  <span className="font-mono tabular-nums">{formatInr(gstAmount)}</span>
                </div>
                <div className="flex justify-between border-t border-[#E2E8F0] pt-2 text-sm font-bold text-[#0F172A]">
                  <span>Invoice Total</span>
                  <span className="font-mono tabular-nums">{formatInr(invoice.total)}</span>
                </div>
                {invoice.paidAmount > 0 && (
                  <div className="flex justify-between text-[#059669] font-medium">
                    <span>Paid</span>
                    <span className="font-mono tabular-nums">-{formatInr(invoice.paidAmount)}</span>
                  </div>
                )}
                <div className="flex justify-between rounded-xl border border-[#0891B2]/30 bg-cyan-50/60 px-3 py-2 text-sm font-bold text-[#0F172A]">
                  <span>Balance Due</span>
                  <span className="font-mono tabular-nums">{formatInr(balanceDue)}</span>
                </div>
                {invoice.paymentTermNote && (
                  <p className="pt-2 text-[11px] leading-relaxed text-[#475569]">
                    <strong className="text-[#0F172A]">Terms:</strong> {invoice.paymentTermNote}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Bank & UPI Footer */}
          <div className="mt-4 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 text-xs text-[#64748B] grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <p className="font-mono uppercase text-[10px] tracking-[0.08em] text-[#0F172A] font-semibold">
                Bank Transfer (NEFT / IMPS / RTGS)
              </p>
              <p className="mt-1">A/C Name: {AGENCY_BANK_DETAILS.accountHolderName}</p>
              <p className="font-mono">A/C No: {AGENCY_BANK_DETAILS.accountNumber}</p>
              <p className="font-mono">IFSC: {AGENCY_BANK_DETAILS.ifsc}</p>
              <p>
                {AGENCY_BANK_DETAILS.bankName} ({AGENCY_BANK_DETAILS.branch})
              </p>
            </div>
            <div>
              <p className="font-mono uppercase text-[10px] tracking-[0.08em] text-[#0F172A] font-semibold">
                Direct UPI Payment
              </p>
              <p className="mt-1 font-mono text-[#0F172A] font-semibold">
                UPI ID: {AGENCY_BANK_DETAILS.upiId}
              </p>
              <p className="mt-1">
                After payment, click &ldquo;Pay Now&rdquo; in the Client Portal to submit your
                12-digit UTR for instant receipt confirmation.
              </p>
            </div>
          </div>
        </div>
      </div>
    </PortalShell>
  );
}

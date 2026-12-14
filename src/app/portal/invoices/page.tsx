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
                {invoices.map((inv) => (
                  <tr key={inv.id} className="hover:bg-slate-50/70">
                    <td className="py-4 px-5 font-mono font-semibold text-[#0F172A]">{inv.number}</td>
                    <td className="py-4 px-5 text-xs text-[#64748B]">
                      {formatIstDate(inv.dueDate)}
                    </td>
                    <td className="py-4 px-5 text-right font-mono font-semibold tabular-nums text-[#0F172A]">
                      {formatInr(inv.total)}
                    </td>
                    <td className="py-4 px-5">
                      <StatusPill status={inv.status} />
                    </td>
                    <td className="py-4 px-5 text-right">
                      {inv.status !== 'paid' && inv.status !== 'cancelled' ? (
                        <Link
                          href="/portal/support"
                          className="inline-flex items-center justify-center rounded-lg bg-gradient-to-r from-[#2563EB] to-[#0891B2] px-3 py-1.5 text-xs font-semibold text-white"
                        >
                          Pay (Phase 4)
                        </Link>
                      ) : (
                        <span className="text-xs text-[#64748B]">Settled</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </PortalShell>
  );
}

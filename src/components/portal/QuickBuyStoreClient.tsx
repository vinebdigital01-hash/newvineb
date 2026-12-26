'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Check, Loader2, ShoppingBag } from 'lucide-react';
import { toast } from 'sonner';
import { QUICK_BUY_PACKS } from '@/lib/quick-buy-catalog';

function fmtInr(n: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(n);
}

export function QuickBuyStoreClient() {
  const router = useRouter();
  const [confirmPackId, setConfirmPackId] = useState<string | null>(null);
  const [orderingId, setOrderingId] = useState<string | null>(null);

  async function handleOrder(packId: string) {
    setOrderingId(packId);
    try {
      const res = await fetch('/api/portal/store/order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ packId }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        invoiceId?: string;
        invNumber?: string;
        error?: string;
      };
      if (!res.ok || !data.ok || !data.invoiceId) {
        toast.error(data.error || 'Could not place sprint order.');
        return;
      }
      toast.success(`Order placed! Opening invoice ${data.invNumber || ''} for UPI QR payment.`);
      setConfirmPackId(null);
      router.push(`/portal/invoices/${data.invoiceId}`);
    } catch {
      toast.error('Network error while ordering.');
    } finally {
      setOrderingId(null);
    }
  }

  return (
    <section className="space-y-4 pt-4 border-t border-[#E2E8F0]">
      <div>
        <p className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#0891B2] inline-flex items-center gap-1.5">
          <ShoppingBag className="w-3.5 h-3.5" /> Quick-Buy Sprint Packs
        </p>
        <h2 className="text-lg font-bold text-[#0F172A] mt-0.5">
          Fixed-Price Self-Serve Add-Ons
        </h2>
        <p className="text-xs text-[#64748B] mt-0.5">
          Order instantly to generate a zero-fee UPI QR invoice and kick off delivery inside your portal.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {QUICK_BUY_PACKS.map((pack) => {
          const isConfirming = confirmPackId === pack.id;
          const isOrdering = orderingId === pack.id;
          return (
            <div
              key={pack.id}
              className="rounded-2xl bg-white border border-[#E2E8F0] p-5 flex flex-col justify-between gap-4"
            >
              <div className="space-y-2.5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-sm font-bold text-[#0F172A]">{pack.name}</h3>
                    <p className="text-xs text-[#64748B] mt-0.5">{pack.tagline}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-base font-bold font-mono tabular-nums text-[#0F172A]">
                      {fmtInr(pack.priceInr)}
                    </p>
                    <p className="text-[10px] font-mono text-[#0891B2]">{pack.turnaround}</p>
                  </div>
                </div>
                <ul className="space-y-1 text-xs text-[#334155]">
                  {pack.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-1.5">
                      <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {isConfirming ? (
                <div className="flex items-center justify-between gap-2 pt-3 border-t border-[#E2E8F0]">
                  <span className="text-[11px] font-mono text-amber-700">
                    Create invoice ({fmtInr(pack.priceInr)})?
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={isOrdering}
                      onClick={() => setConfirmPackId(null)}
                      className="rounded-lg border border-[#E2E8F0] px-2.5 py-1.5 text-xs text-[#475569] cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      disabled={isOrdering}
                      onClick={() => void handleOrder(pack.id)}
                      className="inline-flex items-center gap-1 rounded-lg bg-[#0891B2] hover:bg-[#0E7490] px-3 py-1.5 text-xs font-semibold text-white disabled:opacity-60 cursor-pointer"
                    >
                      {isOrdering && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                      Confirm &amp; Pay UPI
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmPackId(pack.id)}
                  className="w-full rounded-xl bg-[#0F172A] hover:bg-[#1E293B] px-4 py-2.5 text-xs font-semibold text-white transition-colors cursor-pointer"
                >
                  Order Sprint Pack ({fmtInr(pack.priceInr)})
                </button>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Gift } from 'lucide-react';
import { toast } from 'sonner';
import type { ReferralRecord } from '@/lib/tier-data';

const REF_STATUSES: ReferralRecord['status'][] = [
  'pending',
  'onboarded',
  'credited',
  'declined',
];

export function AdminReferralsPanel({
  referrals,
  canEdit,
}: {
  referrals: ReferralRecord[];
  canEdit: boolean;
}) {
  const router = useRouter();
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  async function updateStatus(id: string, status: ReferralRecord['status'], creditAmountInr: number) {
    setUpdatingId(id);
    try {
      const res = await fetch(`/api/admin/referrals/${encodeURIComponent(id)}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status, creditAmountInr }),
      });
      if (!res.ok) {
        toast.error('Update failed.');
        return;
      }
      toast.success(`Referral marked ${status}.`);
      router.refresh();
    } finally {
      setUpdatingId(null);
    }
  }

  return (
    <section className="rounded-2xl bg-[#0B0F1A] border border-white/8 p-5 space-y-4">
      <div>
        <p className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#22D3EE] inline-flex items-center gap-1.5">
          <Gift className="w-3.5 h-3.5" /> Client Referral Credit Wallet
        </p>
        <h2 className="text-sm font-semibold text-white mt-0.5">
          Track submitted referrals &amp; unlock invoice credits ({referrals.length})
        </h2>
      </div>

      {referrals.length === 0 ? (
        <p className="text-xs text-[#64748B]">No client referrals submitted yet.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-white/8 font-mono uppercase text-[10px] text-[#64748B]">
                <th className="py-2 pr-3">Referrer</th>
                <th className="py-2 pr-3">Referred Contact</th>
                <th className="py-2 pr-3">Service</th>
                <th className="py-2 pr-3 text-right">Credit (INR)</th>
                <th className="py-2 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/8">
              {referrals.map((r) => (
                <tr key={r.id}>
                  <td className="py-2.5 pr-3 text-[#CBD5E1]">{r.referrerCompanyName || r.referralCode}</td>
                  <td className="py-2.5 pr-3 font-medium text-white">
                    {r.referredName} <span className="font-mono text-[#64748B]">({r.referredPhone})</span>
                  </td>
                  <td className="py-2.5 pr-3 text-[#94A3B8]">{r.serviceInterest || '-'}</td>
                  <td className="py-2.5 pr-3 text-right font-mono text-emerald-400 tabular-nums">
                    ₹{r.creditAmountInr.toLocaleString('en-IN')}
                  </td>
                  <td className="py-2.5 text-right">
                    {canEdit ? (
                      <select
                        value={r.status}
                        disabled={updatingId === r.id}
                        aria-label={`Referral status for ${r.referredName}`}
                        onChange={(e) =>
                          void updateStatus(
                            r.id,
                            e.target.value as ReferralRecord['status'],
                            r.creditAmountInr
                          )
                        }
                        className="h-7 rounded-lg bg-[#06080F] border border-white/12 px-2 text-[11px] font-mono text-white"
                      >
                        {REF_STATUSES.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    ) : (
                      <span className="font-mono uppercase text-[10px] text-[#94A3B8]">{r.status}</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

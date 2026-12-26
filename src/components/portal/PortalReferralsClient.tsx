'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Check, Copy, Gift, Loader2, MessageCircle, Send } from 'lucide-react';
import { toast } from 'sonner';
import type { ReferralRecord } from '@/lib/tier-data';

function fmtInr(n: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(n);
}

export function PortalReferralsClient({
  referralCode,
  referralUrl,
  defaultCreditInr,
  initialReferrals,
}: {
  referralCode: string;
  referralUrl: string;
  defaultCreditInr: number;
  initialReferrals: ReferralRecord[];
}) {
  const router = useRouter();
  const [referrals, setReferrals] = useState(initialReferrals);
  const [copied, setCopied] = useState(false);
  const [referredName, setReferredName] = useState('');
  const [referredCompany, setReferredCompany] = useState('');
  const [referredPhone, setReferredPhone] = useState('');
  const [serviceInterest, setServiceInterest] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const earnedInr = referrals
    .filter((r) => r.status === 'credited')
    .reduce((sum, r) => sum + r.creditAmountInr, 0);
  const pendingInr = referrals
    .filter((r) => r.status === 'pending' || r.status === 'onboarded')
    .reduce((sum, r) => sum + r.creditAmountInr, 0);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(referralUrl);
      setCopied(true);
      toast.success('Referral link copied!');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error('Copy failed.');
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!referredName.trim() || referredPhone.trim().length < 8) {
      toast.error('Enter referral name and valid phone number.');
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch('/api/portal/referrals', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          referredName: referredName.trim(),
          referredCompany: referredCompany.trim() || undefined,
          referredPhone: referredPhone.trim(),
          serviceInterest: serviceInterest.trim() || undefined,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        id?: string;
        error?: string;
      };
      if (!res.ok || !data.ok || !data.id) {
        toast.error(data.error || 'Could not submit referral.');
        return;
      }
      setReferrals((prev) => [
        {
          id: data.id!,
          referrerCompanyId: '',
          referralCode,
          referredName: referredName.trim(),
          referredCompany: referredCompany.trim() || undefined,
          referredPhone: referredPhone.trim(),
          serviceInterest: serviceInterest.trim() || undefined,
          status: 'pending',
          creditAmountInr: defaultCreditInr,
          createdAt: new Date().toISOString(),
        },
        ...prev,
      ]);
      setReferredName('');
      setReferredCompany('');
      setReferredPhone('');
      setServiceInterest('');
      toast.success('Referral submitted! Credit unlocks when they onboard.');
      router.refresh();
    } catch {
      toast.error('Network error.');
    } finally {
      setSubmitting(false);
    }
  }

  const shareText = `We are working with Vine B Digital for our website/growth work. If you need a website, CRM, or digital marketing partner, check them out using my referral link: ${referralUrl}`;

  return (
    <div className="space-y-6">
      {/* Wallet KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-2xl bg-white border border-[#E2E8F0] p-5">
          <p className="text-[10px] font-mono uppercase text-emerald-700">Available Wallet Credit</p>
          <p className="text-2xl font-bold font-mono text-emerald-700 mt-1 tabular-nums">
            {fmtInr(earnedInr)}
          </p>
          <p className="text-xs text-[#64748B] mt-0.5">Deductible on your next invoice</p>
        </div>
        <div className="rounded-2xl bg-white border border-[#E2E8F0] p-5">
          <p className="text-[10px] font-mono uppercase text-amber-700">Pending Credit</p>
          <p className="text-2xl font-bold font-mono text-amber-700 mt-1 tabular-nums">
            {fmtInr(pendingInr)}
          </p>
          <p className="text-xs text-[#64748B] mt-0.5">{fmtInr(defaultCreditInr)} per onboarded client</p>
        </div>
        <div className="rounded-2xl bg-white border border-[#E2E8F0] p-5">
          <p className="text-[10px] font-mono uppercase text-[#0891B2]">Referrals Submitted</p>
          <p className="text-2xl font-bold font-mono text-[#0F172A] mt-1 tabular-nums">
            {referrals.length}
          </p>
          <p className="text-xs text-[#64748B] mt-0.5">Code: {referralCode}</p>
        </div>
      </div>

      {/* Share Link */}
      <div className="rounded-2xl bg-white border border-[#E2E8F0] p-5 space-y-3">
        <p className="text-xs font-semibold text-[#0F172A] inline-flex items-center gap-1.5">
          <Gift className="w-4 h-4 text-[#0891B2]" /> Your Unique Referral Link
        </p>
        <div className="flex flex-col sm:flex-row gap-2">
          <input
            type="text"
            readOnly
            value={referralUrl}
            onFocus={(e) => e.currentTarget.select()}
            className="flex-1 h-10 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] px-3 text-xs font-mono text-[#0F172A]"
          />
          <button
            type="button"
            onClick={() => void handleCopy()}
            className="inline-flex items-center justify-center gap-1.5 h-10 rounded-xl bg-[#0F172A] hover:bg-[#1E293B] px-4 text-xs font-semibold text-white cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            Copy Link
          </button>
          <a
            href={`https://wa.me/?text=${encodeURIComponent(shareText)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 h-10 rounded-xl bg-emerald-600 hover:bg-emerald-700 px-4 text-xs font-semibold text-white"
          >
            <MessageCircle className="w-3.5 h-3.5" /> Share on WA
          </a>
        </div>
      </div>

      {/* Submit Referral */}
      <form
        onSubmit={handleSubmit}
        className="rounded-2xl bg-white border border-[#E2E8F0] p-5 space-y-4"
      >
        <div>
          <h2 className="text-sm font-bold text-[#0F172A]">Refer a Business Directly</h2>
          <p className="text-xs text-[#64748B] mt-0.5">
            Earn {fmtInr(defaultCreditInr)} wallet credit once your referred business completes onboarding.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <input
            placeholder="Contact Name *"
            value={referredName}
            onChange={(e) => setReferredName(e.target.value)}
            className="h-10 rounded-xl border border-[#E2E8F0] px-3 text-xs text-[#0F172A]"
          />
          <input
            placeholder="Company Name"
            value={referredCompany}
            onChange={(e) => setReferredCompany(e.target.value)}
            className="h-10 rounded-xl border border-[#E2E8F0] px-3 text-xs text-[#0F172A]"
          />
          <input
            placeholder="Phone / WhatsApp *"
            value={referredPhone}
            onChange={(e) => setReferredPhone(e.target.value)}
            className="h-10 rounded-xl border border-[#E2E8F0] px-3 text-xs text-[#0F172A]"
          />
          <input
            placeholder="Service Needed (e.g. Website)"
            value={serviceInterest}
            onChange={(e) => setServiceInterest(e.target.value)}
            className="h-10 rounded-xl border border-[#E2E8F0] px-3 text-xs text-[#0F172A]"
          />
        </div>
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#0891B2] px-4 py-2 text-xs font-semibold text-white disabled:opacity-60 cursor-pointer"
        >
          {submitting ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Send className="w-3.5 h-3.5" />}
          Submit Referral
        </button>
      </form>

      {/* Table */}
      <div className="rounded-2xl bg-white border border-[#E2E8F0] overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="border-b border-[#E2E8F0] font-mono uppercase text-[10px] text-[#64748B]">
              <th className="py-3 px-4">Referred Contact</th>
              <th className="py-3 px-4">Company</th>
              <th className="py-3 px-4">Service</th>
              <th className="py-3 px-4 text-right">Credit</th>
              <th className="py-3 px-4">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E2E8F0]">
            {referrals.length === 0 ? (
              <tr>
                <td colSpan={5} className="py-6 text-center text-[#64748B]">
                  No referrals submitted yet.
                </td>
              </tr>
            ) : (
              referrals.map((r) => (
                <tr key={r.id}>
                  <td className="py-2.5 px-4 font-semibold text-[#0F172A]">
                    {r.referredName} <span className="font-normal text-[#64748B]">({r.referredPhone})</span>
                  </td>
                  <td className="py-2.5 px-4 text-[#475569]">{r.referredCompany || '-'}</td>
                  <td className="py-2.5 px-4 text-[#475569]">{r.serviceInterest || '-'}</td>
                  <td className="py-2.5 px-4 text-right font-mono font-semibold tabular-nums">
                    {fmtInr(r.creditAmountInr)}
                  </td>
                  <td className="py-2.5 px-4 font-mono uppercase text-[10px]">
                    <span
                      className={
                        r.status === 'credited'
                          ? 'text-emerald-700 font-bold'
                          : r.status === 'declined'
                            ? 'text-red-600'
                            : 'text-amber-700'
                      }
                    >
                      {r.status}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

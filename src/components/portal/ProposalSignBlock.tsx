'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { CheckCircle2, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

export function ProposalSignBlock({ proposalId }: { proposalId: string }) {
  const router = useRouter();
  const [signedName, setSignedName] = useState('');
  const [accepted, setAccepted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSign = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!signedName.trim() || !accepted) {
      toast.error('Enter your full name and accept the terms to sign.');
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch('/api/portal/proposals/sign', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ proposalId, signedName: signedName.trim(), accepted: true }),
      });
      if (!res.ok) {
        toast.error('Could not record signature.');
        return;
      }
      toast.success('Proposal signed');
      router.refresh();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSign}
      className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-4 space-y-3"
    >
      <p className="text-xs font-mono uppercase tracking-[0.08em] text-[#64748B]">
        Electronic Approval
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <input
          type="text"
          value={signedName}
          onChange={(e) => setSignedName(e.target.value)}
          placeholder="Type your full legal name"
          className="h-10 rounded-xl bg-white border border-[#E2E8F0] px-3 text-sm text-[#0F172A] focus:border-[#0891B2] focus:outline-none"
        />
        <button
          type="submit"
          disabled={submitting}
          className="h-10 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#0891B2] text-white text-xs font-semibold flex items-center justify-center gap-2 hover:brightness-105 disabled:opacity-60"
        >
          {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <CheckCircle2 className="w-4 h-4" />}
          Approve &amp; Sign Proposal
        </button>
      </div>
      <label className="flex items-center gap-2 text-xs text-[#475569] cursor-pointer">
        <input
          type="checkbox"
          checked={accepted}
          onChange={(e) => setAccepted(e.target.checked)}
          className="rounded border-[#CBD5E1] text-[#0891B2]"
        />
        <span>I confirm the scope, timeline, and INR fee schedule listed above.</span>
      </label>
    </form>
  );
}

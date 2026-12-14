'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2, Send, Sparkles } from 'lucide-react';
import { toast } from 'sonner';

export function AdminProposalAiPanel({
  companies,
}: {
  companies: { id: string; name: string }[];
}) {
  const router = useRouter();
  const [companyId, setCompanyId] = useState(companies[0]?.id || '');
  const [title, setTitle] = useState('');
  const [totalInr, setTotalInr] = useState('25000');
  const [notes, setNotes] = useState('');
  const [content, setContent] = useState('');
  const [drafting, setDrafting] = useState(false);
  const [sending, setSending] = useState(false);

  if (companies.length === 0) return null;

  async function handleAiDraft() {
    const companyName = companies.find((c) => c.id === companyId)?.name || 'Client';
    setDrafting(true);
    try {
      const res = await fetch('/api/admin/ai/draft', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          kind: 'proposal_draft',
          clientName: companyName,
          service: title.trim() || 'Website & Growth Retainer',
          budgetInr: Number(totalInr) || 25000,
          notes: notes.trim() || undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || 'AI draft failed.');
        return;
      }
      setContent(data.text);
      toast.success('Gemini drafted proposal scope! Review and edit before sending.');
    } catch {
      toast.error('Network error.');
    } finally {
      setDrafting(false);
    }
  }

  async function handleSendProposal(e: React.FormEvent) {
    e.preventDefault();
    const amt = Number(totalInr);
    if (!companyId || title.trim().length < 3 || !Number.isFinite(amt) || amt <= 0) {
      toast.error('Enter proposal title and valid INR amount.');
      return;
    }

    setSending(true);
    try {
      const res = await fetch('/api/admin/proposals', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          companyId,
          title: title.trim(),
          totalInr: amt,
          sections: [
            {
              heading: 'Scope & Deliverables',
              body: content.trim() || 'Custom deliverables as discussed.',
            },
          ],
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || 'Could not create proposal.');
        return;
      }
      toast.success('Proposal sent to Client Portal for e-signature!');
      setTitle('');
      setContent('');
      setNotes('');
      router.refresh();
    } catch {
      toast.error('Network error.');
    } finally {
      setSending(false);
    }
  }

  return (
    <form
      onSubmit={handleSendProposal}
      className="rounded-2xl bg-[#0B0F1A] border border-white/8 p-5 space-y-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#22D3EE]">
            Gemini Proposal Assistant
          </p>
          <h2 className="text-sm font-semibold text-white mt-0.5">
            Draft &amp; Send Client Proposal
          </h2>
        </div>
        <button
          type="button"
          disabled={drafting}
          onClick={handleAiDraft}
          className="inline-flex items-center gap-1.5 rounded-xl border border-[#22D3EE]/40 bg-[#22D3EE]/10 px-3.5 py-2 text-xs font-semibold text-[#22D3EE] hover:bg-[#22D3EE]/20 disabled:opacity-50"
        >
          {drafting ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Sparkles className="h-3.5 w-3.5" />}
          Generate AI Scope Draft
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div>
          <label className="block text-[10px] font-mono uppercase text-[#64748B] mb-1">
            Client
          </label>
          <select
            value={companyId}
            onChange={(e) => setCompanyId(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-[#06080F] px-3 py-2 text-xs text-white focus:border-[#22D3EE] focus:outline-none"
          >
            {companies.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-[10px] font-mono uppercase text-[#64748B] mb-1">
            Proposal Title *
          </label>
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Next.js Website + Local SEO"
            className="w-full rounded-xl border border-white/10 bg-[#06080F] px-3 py-2 text-xs text-white focus:border-[#22D3EE] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-[10px] font-mono uppercase text-[#64748B] mb-1">
            Total Budget (INR) *
          </label>
          <input
            type="number"
            required
            min={500}
            value={totalInr}
            onChange={(e) => setTotalInr(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-[#06080F] px-3 py-2 text-xs font-mono text-white focus:border-[#22D3EE] focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label className="block text-[10px] font-mono uppercase text-[#64748B] mb-1">
          Brief Context for AI (Optional)
        </label>
        <input
          type="text"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="e.g. Clinic in Ghaziabad, needs WhatsApp appointment booking & GBP"
          className="w-full rounded-xl border border-white/10 bg-[#06080F] px-3 py-2 text-xs text-white focus:border-[#22D3EE] focus:outline-none"
        />
      </div>

      <div>
        <label className="block text-[10px] font-mono uppercase text-[#64748B] mb-1">
          Scope &amp; Deliverables Content
        </label>
        <textarea
          rows={5}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Click 'Generate AI Scope Draft' above or write scope directly..."
          className="w-full rounded-xl border border-white/10 bg-[#06080F] px-3 py-2 text-xs text-white focus:border-[#22D3EE] focus:outline-none"
        />
      </div>

      <div className="flex justify-end">
        <button
          type="submit"
          disabled={sending}
          className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#0891B2] px-4 py-2 text-xs font-semibold text-white hover:opacity-95 disabled:opacity-50"
        >
          {sending ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Send className="h-3.5 w-3.5" />}
          Send to Client Portal
        </button>
      </div>
    </form>
  );
}

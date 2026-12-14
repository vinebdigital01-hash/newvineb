'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { FileBarChart2, Loader2, Sparkles } from 'lucide-react';
import { toast } from 'sonner';

export function AdminInsightsAiPanel({
  metrics,
  companies,
}: {
  metrics: {
    totalLeads: number;
    newLeads: number;
    activeCompanies: number;
    paidInr: number;
    dueInr: number;
    overdueCount: number;
  };
  companies: { id: string; name: string }[];
}) {
  const router = useRouter();
  const [digest, setDigest] = useState('');
  const [loadingDigest, setLoadingDigest] = useState(false);

  // Monthly Report Publisher
  const [companyId, setCompanyId] = useState(companies[0]?.id || '');
  const [month, setMonth] = useState('December 2026');
  const [clicks, setClicks] = useState('0');
  const [impressions, setImpressions] = useState('0');
  const [sessions, setSessions] = useState('0');
  const [summary, setSummary] = useState('');
  const [draftingReport, setDraftingReport] = useState(false);
  const [publishing, setPublishing] = useState(false);

  async function handleGenerateDigest() {
    setLoadingDigest(true);
    try {
      const res = await fetch('/api/admin/ai/draft', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ kind: 'weekly_digest', ...metrics }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || 'Could not generate digest.');
        return;
      }
      setDigest(data.text);
      toast.success('Weekly AI brief ready.');
    } catch {
      toast.error('Network error.');
    } finally {
      setLoadingDigest(false);
    }
  }

  async function handleDraftSummary() {
    const compName = companies.find((c) => c.id === companyId)?.name || 'Client';
    setDraftingReport(true);
    try {
      const res = await fetch('/api/admin/ai/draft', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          kind: 'report_summary',
          companyName: compName,
          month,
          clicks: Number(clicks) || 0,
          impressions: Number(impressions) || 0,
          sessions: Number(sessions) || 0,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || 'Could not draft summary.');
        return;
      }
      setSummary(data.text);
      toast.success('AI report summary generated.');
    } catch {
      toast.error('Network error.');
    } finally {
      setDraftingReport(false);
    }
  }

  async function handlePublishReport(e: React.FormEvent) {
    e.preventDefault();
    if (!companyId || !month.trim()) return;
    setPublishing(true);
    try {
      const res = await fetch('/api/admin/reports', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          companyId,
          month: month.trim(),
          clicks: Number(clicks) || 0,
          impressions: Number(impressions) || 0,
          sessions: Number(sessions) || 0,
          summary: summary.trim() || undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || 'Failed to publish report.');
        return;
      }
      toast.success('Monthly report published to Client Portal + email sent!');
      setSummary('');
      router.refresh();
    } catch {
      toast.error('Network error.');
    } finally {
      setPublishing(false);
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Weekly Owner Brief */}
      <div className="rounded-2xl bg-[#0B0F1A] border border-white/8 p-5 space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#22D3EE]">
              Gemini COO Assistant
            </p>
            <h2 className="text-sm font-semibold text-white mt-0.5">
              Weekly Owner Action Brief
            </h2>
          </div>
          <button
            type="button"
            disabled={loadingDigest}
            onClick={handleGenerateDigest}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#22D3EE]/40 bg-[#22D3EE]/10 px-3.5 py-2 text-xs font-semibold text-[#22D3EE] hover:bg-[#22D3EE]/20 disabled:opacity-50"
          >
            {loadingDigest ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Sparkles className="h-3.5 w-3.5" />
            )}
            Generate Brief
          </button>
        </div>
        {digest ? (
          <div className="rounded-xl bg-[#06080F] border border-white/8 p-4 text-xs leading-relaxed text-[#CBD5E1] whitespace-pre-line">
            {digest}
          </div>
        ) : (
          <p className="text-xs text-[#64748B]">
            Click &ldquo;Generate Brief&rdquo; to turn your live leads, revenue, and overdue counts into a 4-point action plan.
          </p>
        )}
      </div>

      {/* Publish Client Monthly Report */}
      {companies.length > 0 && (
        <form
          onSubmit={handlePublishReport}
          className="rounded-2xl bg-[#0B0F1A] border border-white/8 p-5 space-y-3"
        >
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <FileBarChart2 className="h-4 w-4 text-[#22D3EE]" />
              <h2 className="text-sm font-semibold text-white">
                Publish Client Monthly Report
              </h2>
            </div>
            <button
              type="button"
              disabled={draftingReport}
              onClick={handleDraftSummary}
              className="inline-flex items-center gap-1 rounded-lg border border-[#22D3EE]/30 px-2.5 py-1 text-[11px] font-semibold text-[#22D3EE] hover:bg-[#22D3EE]/10"
            >
              {draftingReport ? (
                <Loader2 className="h-3 w-3 animate-spin" />
              ) : (
                <Sparkles className="h-3 w-3" />
              )}
              AI Summary
            </button>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <select
              value={companyId}
              onChange={(e) => setCompanyId(e.target.value)}
              className="rounded-xl border border-white/10 bg-[#06080F] px-3 py-2 text-xs text-white focus:border-[#22D3EE] focus:outline-none"
            >
              {companies.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
            <input
              type="text"
              required
              value={month}
              onChange={(e) => setMonth(e.target.value)}
              placeholder="December 2026"
              className="rounded-xl border border-white/10 bg-[#06080F] px-3 py-2 text-xs text-white focus:border-[#22D3EE] focus:outline-none"
            />
          </div>
          <div className="grid grid-cols-3 gap-2">
            <div>
              <label className="block text-[10px] font-mono text-[#64748B] mb-1">Clicks</label>
              <input
                type="number"
                min={0}
                value={clicks}
                onChange={(e) => setClicks(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-[#06080F] px-2.5 py-1.5 text-xs font-mono text-white"
              />
            </div>
            <div>
              <label className="block text-[10px] font-mono text-[#64748B] mb-1">Impressions</label>
              <input
                type="number"
                min={0}
                value={impressions}
                onChange={(e) => setImpressions(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-[#06080F] px-2.5 py-1.5 text-xs font-mono text-white"
              />
            </div>
            <div>
              <label className="block text-[10px] font-mono text-[#64748B] mb-1">Sessions</label>
              <input
                type="number"
                min={0}
                value={sessions}
                onChange={(e) => setSessions(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-[#06080F] px-2.5 py-1.5 text-xs font-mono text-white"
              />
            </div>
          </div>
          <textarea
            rows={2}
            value={summary}
            onChange={(e) => setSummary(e.target.value)}
            placeholder="Executive summary for client..."
            className="w-full rounded-xl border border-white/10 bg-[#06080F] px-3 py-2 text-xs text-white focus:border-[#22D3EE] focus:outline-none"
          />
          <div className="flex justify-end">
            <button
              type="submit"
              disabled={publishing}
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#0891B2] px-4 py-2 text-xs font-semibold text-white hover:opacity-95 disabled:opacity-50"
            >
              {publishing && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
              Publish Report
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

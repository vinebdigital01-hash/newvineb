'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2, Plus, Sparkles, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import type { GeoReportRecord } from '@/lib/tier-data';

export function AdminGeoReportsPanel({
  companies,
  initialReports,
}: {
  companies: { id: string; name: string }[];
  initialReports: GeoReportRecord[];
}) {
  const router = useRouter();
  const companyMap = new Map(companies.map((c) => [c.id, c.name]));
  const [companyId, setCompanyId] = useState(companies[0]?.id || '');
  const [month, setMonth] = useState('Dec 2026');
  const [promptQuery, setPromptQuery] = useState('');
  const [chatgptCited, setChatgptCited] = useState(false);
  const [perplexityCited, setPerplexityCited] = useState(false);
  const [googleAiCited, setGoogleAiCited] = useState(false);
  const [geminiCited, setGeminiCited] = useState(false);
  const [competitorsCited, setCompetitorsCited] = useState('');
  const [saving, setSaving] = useState(false);

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    if (!companyId || promptQuery.trim().length < 3) {
      toast.error('Select a client and enter the checked prompt.');
      return;
    }
    setSaving(true);
    try {
      const res = await fetch('/api/admin/geo-reports', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          companyId,
          month: month.trim() || 'Dec 2026',
          promptQuery: promptQuery.trim(),
          chatgptCited,
          perplexityCited,
          googleAiCited,
          geminiCited,
          competitorsCited: competitorsCited.trim() || undefined,
        }),
      });
      if (!res.ok) {
        toast.error('Could not save GEO check.');
        return;
      }
      setPromptQuery('');
      setCompetitorsCited('');
      toast.success('GEO citation check logged for client portal.');
      router.refresh();
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    const res = await fetch(`/api/admin/geo-reports?id=${encodeURIComponent(id)}`, {
      method: 'DELETE',
    });
    if (res.ok) {
      toast.success('Entry deleted.');
      router.refresh();
    }
  }

  return (
    <section className="rounded-2xl bg-[#0B0F1A] border border-white/8 p-5 space-y-4">
      <div>
        <p className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#22D3EE] inline-flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5" /> GEO / AI Search Citation Tracker
        </p>
        <h2 className="text-sm font-semibold text-white mt-0.5">
          Log real ChatGPT, Perplexity, Google AI &amp; Gemini citation checks
        </h2>
      </div>

      <form onSubmit={handleAdd} className="space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          <select
            value={companyId}
            onChange={(e) => setCompanyId(e.target.value)}
            className="h-9 rounded-xl bg-[#06080F] border border-white/12 px-3 text-xs text-white"
          >
            {companies.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
          <input
            placeholder="Month (e.g. Dec 2026)"
            value={month}
            onChange={(e) => setMonth(e.target.value)}
            className="h-9 rounded-xl bg-[#06080F] border border-white/12 px-3 text-xs text-white"
          />
          <input
            placeholder="Prompt checked (e.g. best interior designer Noida)"
            value={promptQuery}
            onChange={(e) => setPromptQuery(e.target.value)}
            className="h-9 rounded-xl bg-[#06080F] border border-white/12 px-3 text-xs text-white lg:col-span-2"
          />
        </div>
        <div className="flex flex-wrap items-center gap-4 text-xs text-[#CBD5E1]">
          {[
            ['ChatGPT', chatgptCited, setChatgptCited],
            ['Perplexity', perplexityCited, setPerplexityCited],
            ['Google AI', googleAiCited, setGoogleAiCited],
            ['Gemini', geminiCited, setGeminiCited],
          ].map(([label, val, setter]) => (
            <label key={label as string} className="inline-flex items-center gap-1.5 cursor-pointer">
              <input
                type="checkbox"
                checked={val as boolean}
                onChange={(e) => (setter as (v: boolean) => void)(e.target.checked)}
                className="accent-[#22D3EE]"
              />
              {label as string} Cited
            </label>
          ))}
          <input
            placeholder="Competitors cited (optional)"
            value={competitorsCited}
            onChange={(e) => setCompetitorsCited(e.target.value)}
            className="flex-1 min-w-[200px] h-8 rounded-lg bg-[#06080F] border border-white/12 px-2.5 text-xs text-white"
          />
          <button
            type="submit"
            disabled={saving || companies.length === 0}
            className="inline-flex items-center gap-1 h-8 rounded-lg bg-[#0891B2] hover:bg-[#06B6D4] px-3 text-xs font-semibold text-white disabled:opacity-60 cursor-pointer"
          >
            {saving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Plus className="w-3.5 h-3.5" />}
            Log Check
          </button>
        </div>
      </form>

      {initialReports.length > 0 && (
        <div className="overflow-x-auto border-t border-white/8 pt-3">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="font-mono uppercase text-[10px] text-[#64748B]">
                <th className="py-2 pr-3">Client</th>
                <th className="py-2 pr-3">Prompt</th>
                <th className="py-2 pr-3 text-center">ChatGPT</th>
                <th className="py-2 pr-3 text-center">Perplexity</th>
                <th className="py-2 pr-3 text-center">Google AI</th>
                <th className="py-2 pr-3 text-center">Gemini</th>
                <th className="py-2 text-right">Del</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/8">
              {initialReports.slice(0, 12).map((g) => (
                <tr key={g.id}>
                  <td className="py-2 pr-3 text-[#94A3B8]">{companyMap.get(g.companyId) || 'Client'}</td>
                  <td className="py-2 pr-3 text-white">{g.promptQuery}</td>
                  {[g.chatgptCited, g.perplexityCited, g.googleAiCited, g.geminiCited].map((c, i) => (
                    <td key={i} className={`py-2 pr-3 text-center font-mono text-[10px] ${c ? 'text-emerald-400' : 'text-[#64748B]'}`}>
                      {c ? 'YES' : 'NO'}
                    </td>
                  ))}
                  <td className="py-2 text-right">
                    <button
                      type="button"
                      aria-label="Delete GEO report"
                      onClick={() => void handleDelete(g.id)}
                      className="text-[#64748B] hover:text-red-400 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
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

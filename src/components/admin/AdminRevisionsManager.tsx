'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2, RefreshCw, Send } from 'lucide-react';
import { toast } from 'sonner';
import type { AdminProjectRevision } from '@/lib/admin-data';
import { StatusPill } from '@/components/ui/StatusPill';
import { formatIstDate } from '@/lib/portal-format';

const REV_STATUSES: AdminProjectRevision['status'][] = [
  'pending',
  'in-progress',
  'completed',
  'declined',
];

function RevisionRow({ rev }: { rev: AdminProjectRevision }) {
  const router = useRouter();
  const [status, setStatus] = useState<AdminProjectRevision['status']>(rev.status);
  const [adminNote, setAdminNote] = useState(rev.adminNote || '');
  const [notifyClient, setNotifyClient] = useState(true);
  const [saving, setSaving] = useState(false);

  async function handleUpdate(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch(`/api/admin/revisions/${encodeURIComponent(rev.id)}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          status,
          adminNote: adminNote.trim() || undefined,
          notifyClient,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || 'Failed to update revision.');
        return;
      }
      toast.success(
        notifyClient
          ? `Revision #${rev.revisionNumber} saved & client notified.`
          : `Revision #${rev.revisionNumber} saved.`
      );
      router.refresh();
    } catch {
      toast.error('Network error.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <form
      onSubmit={handleUpdate}
      className="rounded-2xl bg-[#0B0F1A] border border-white/10 p-5 space-y-4"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-[11px] font-semibold text-[#22D3EE]">
              Revision #{rev.revisionNumber}
            </span>
            <StatusPill status={rev.status} />
            {rev.scopeCheck && rev.scopeCheck.verdict !== 'unchecked' && (
              <span
                className={`rounded-full border px-2 py-0.5 text-[10px] font-mono font-semibold ${
                  rev.scopeCheck.verdict === 'in_scope'
                    ? 'bg-emerald-500/15 border-emerald-500/35 text-emerald-300'
                    : rev.scopeCheck.verdict === 'out_of_scope'
                      ? 'bg-red-500/15 border-red-500/35 text-red-300'
                      : 'bg-amber-500/15 border-amber-500/35 text-amber-300'
                }`}
              >
                {rev.scopeCheck.verdict === 'in_scope'
                  ? 'In Scope'
                  : rev.scopeCheck.verdict === 'out_of_scope'
                    ? `Out of Scope${rev.scopeCheck.suggestedAddonInr ? ` (~INR ${rev.scopeCheck.suggestedAddonInr.toLocaleString('en-IN')})` : ''}`
                    : 'Needs Scope Check'}
              </span>
            )}
          </div>
          {rev.scopeCheck?.reason && rev.scopeCheck.verdict !== 'unchecked' && (
            <p className="text-[11px] text-[#94A3B8] mt-1">
              <strong className="text-[#CBD5E1]">Scope Guard:</strong> {rev.scopeCheck.reason}
            </p>
          )}
          <h3 className="text-sm font-semibold text-white mt-1">
            {rev.projectName || 'Ongoing Project'}
          </h3>
          <p className="text-[11px] text-[#64748B] font-mono mt-0.5">
            By {rev.submittedByName || 'Client'} · {formatIstDate(rev.createdAt)}
          </p>
        </div>
        <select
          aria-label="Revision status"
          value={status}
          onChange={(e) => setStatus(e.target.value as AdminProjectRevision['status'])}
          className="h-8 rounded-lg bg-[#06080F] border border-white/15 px-2.5 text-xs text-white"
        >
          {REV_STATUSES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
        <div className="rounded-xl bg-[#06080F] border border-white/8 p-3">
          <p className="text-[10px] font-mono uppercase text-[#22D3EE] mb-1">
            Kaha problem aa rahi hai (Where)
          </p>
          <p className="text-[#E2E8F0] leading-relaxed">{rev.whereProblem}</p>
        </div>
        <div className="rounded-xl bg-[#06080F] border border-white/8 p-3">
          <p className="text-[10px] font-mono uppercase text-emerald-400 mb-1">
            Kya hona chahiye (Expected)
          </p>
          <p className="text-[#E2E8F0] leading-relaxed">{rev.expectedOutcome}</p>
        </div>
        <div className="rounded-xl bg-[#06080F] border border-white/8 p-3">
          <p className="text-[10px] font-mono uppercase text-sky-400 mb-1">
            Kaise hona chahiye (How)
          </p>
          <p className="text-[#E2E8F0] leading-relaxed">{rev.howItShouldWork}</p>
        </div>
        <div className="rounded-xl bg-[#06080F] border border-white/8 p-3">
          <p className="text-[10px] font-mono uppercase text-amber-300 mb-1">
            Justification (Why)
          </p>
          <p className="text-[#E2E8F0] leading-relaxed">{rev.justification}</p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center gap-3 pt-2 border-t border-white/8">
        <input
          type="text"
          value={adminNote}
          onChange={(e) => setAdminNote(e.target.value)}
          placeholder="Add team note visible to client (ETA, explanation, or next step)..."
          className="flex-1 h-9 rounded-lg bg-[#06080F] border border-white/12 px-3 text-xs text-white"
        />
        <label className="flex items-center gap-1.5 text-[11px] text-[#CBD5E1] shrink-0 cursor-pointer">
          <input
            type="checkbox"
            checked={notifyClient}
            onChange={(e) => setNotifyClient(e.target.checked)}
          />
          <span>Email + Portal Alert</span>
        </label>
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center justify-center gap-1.5 h-9 rounded-lg bg-gradient-to-r from-[#2563EB] to-[#0891B2] px-4 text-xs font-semibold text-white shrink-0 disabled:opacity-60"
        >
          {saving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Send className="w-3.5 h-3.5" />}
          Save &amp; Update
        </button>
      </div>
    </form>
  );
}

export function AdminRevisionsManager({
  revisions,
}: {
  revisions: AdminProjectRevision[];
}) {
  const [filter, setFilter] = useState<'all' | 'pending' | 'in-progress'>('all');
  const filtered =
    filter === 'all' ? revisions : revisions.filter((r) => r.status === filter);

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#22D3EE] flex items-center gap-1.5">
            <RefreshCw className="w-3.5 h-3.5" /> Justified Revision Requests
          </p>
          <h2 className="text-xl font-bold text-white mt-0.5">
            Client Revisions ({revisions.length})
          </h2>
        </div>
        <div className="flex items-center gap-1.5">
          {(['all', 'pending', 'in-progress'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`rounded-lg px-3 py-1.5 text-[11px] font-mono border transition-colors ${
                filter === tab
                  ? 'bg-[#22D3EE]/15 border-[#22D3EE]/40 text-[#22D3EE]'
                  : 'bg-[#0B0F1A] border-white/10 text-[#94A3B8] hover:text-white'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl bg-[#0B0F1A] border border-white/8 p-8 text-center text-xs text-[#64748B]">
          No revision requests in this view.
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((rev) => (
            <RevisionRow key={rev.id} rev={rev} />
          ))}
        </div>
      )}
    </section>
  );
}

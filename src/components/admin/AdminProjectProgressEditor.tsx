'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2, Save, SlidersHorizontal } from 'lucide-react';
import { toast } from 'sonner';
import type { AdminProject } from '@/lib/admin-data';

function fmtInr(n: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Number.isFinite(n) ? n : 0);
}

const STAGES: AdminProject['stage'][] = ['Discovery', 'Design', 'Development', 'Review', 'Live'];

export function AdminProjectProgressEditor({ project }: { project: AdminProject }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [stage, setStage] = useState<AdminProject['stage']>(project.stage);
  const [progressPct, setProgressPct] = useState<number>(project.progressPct ?? 0);
  const [progressNote, setProgressNote] = useState(project.progressNote || '');
  const [doneText, setDoneText] = useState((project.completedDeliverables || []).join('\n'));
  const [remainingText, setRemainingText] = useState((project.remainingDeliverables || []).join('\n'));
  const [totalScopeInr, setTotalScopeInr] = useState<number>(project.totalScopeInr ?? 0);
  const [paidAmountInr, setPaidAmountInr] = useState<number>(project.paidAmountInr ?? 0);
  const [remainingAmountInr, setRemainingAmountInr] = useState<number>(
    project.remainingAmountInr ?? Math.max(0, (project.totalScopeInr ?? 0) - (project.paidAmountInr ?? 0))
  );
  const [paymentDripEnabled, setPaymentDripEnabled] = useState<boolean>(
    project.paymentDripEnabled ?? true
  );
  const [maxRevisions, setMaxRevisions] = useState<number>(project.maxRevisions ?? 3);
  const [revisionsUsed, setRevisionsUsed] = useState<number>(project.revisionsUsed ?? 0);
  const [stagingUrl, setStagingUrl] = useState(project.stagingUrl || '');
  const [previewImageUrl, setPreviewImageUrl] = useState(project.previewImageUrl || '');
  const [walkthroughVideoUrl, setWalkthroughVideoUrl] = useState(project.walkthroughVideoUrl || '');
  const [notifyClient, setNotifyClient] = useState(true);
  const [saving, setSaving] = useState(false);

  const remainingPct = Math.max(0, 100 - progressPct);

  function handleScopeChange(val: number) {
    const clean = Math.max(0, Math.round(val || 0));
    setTotalScopeInr(clean);
    setRemainingAmountInr(Math.max(0, clean - paidAmountInr));
  }

  function handlePaidChange(val: number) {
    const clean = Math.max(0, Math.round(val || 0));
    setPaidAmountInr(clean);
    setRemainingAmountInr(Math.max(0, totalScopeInr - clean));
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const completedDeliverables = doneText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean);
      const remainingDeliverables = remainingText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean);

      const res = await fetch(`/api/admin/projects/${encodeURIComponent(project.id)}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          stage,
          progressPct,
          progressNote: progressNote.trim(),
          completedDeliverables,
          remainingDeliverables,
          totalScopeInr,
          paidAmountInr,
          remainingAmountInr,
          paymentDripEnabled,
          maxRevisions,
          revisionsUsed,
          stagingUrl: stagingUrl.trim(),
          previewImageUrl: previewImageUrl.trim(),
          walkthroughVideoUrl: walkthroughVideoUrl.trim(),
          notifyClient,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || 'Could not update progress.');
        return;
      }
      toast.success(`Saved: ${progressPct}% done, ${fmtInr(remainingAmountInr)} due, ${revisionsUsed}/${maxRevisions} revisions.`);
      setOpen(false);
      router.refresh();
    } catch {
      toast.error('Network error.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-3 pt-2 border-t border-white/8">
      {/* Live Mini Progress Bar */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-[11px] font-mono">
          <span className="text-[#22D3EE]">{progressPct}% done</span>
          <span className="text-[#64748B]">{remainingPct}% remaining</span>
        </div>
        <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#2563EB] to-[#22D3EE] transition-all"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {/* Quick Finance & Revision Status Badges */}
      <div className="flex flex-wrap items-center gap-1.5 text-[10px] font-mono">
        {totalScopeInr > 0 && (
          <span
            className={`rounded-md border px-2 py-0.5 ${
              remainingAmountInr > 0
                ? 'bg-amber-500/10 border-amber-500/30 text-amber-300'
                : 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
            }`}
          >
            {remainingAmountInr > 0 ? `Due ${fmtInr(remainingAmountInr)}` : 'Paid Full'}
          </span>
        )}
        <span className="rounded-md bg-white/[0.04] border border-white/10 px-2 py-0.5 text-[#CBD5E1]">
          Rev {revisionsUsed}/{maxRevisions}
        </span>
        {remainingAmountInr > 0 && (
          <span
            className={`rounded-md border px-2 py-0.5 ${
              paymentDripEnabled
                ? 'bg-cyan-500/10 border-cyan-500/30 text-[#22D3EE]'
                : 'bg-white/[0.03] border-white/10 text-[#64748B]'
            }`}
          >
            Drip {paymentDripEnabled ? 'ON' : 'OFF'}
          </span>
        )}
      </div>

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center gap-1.5 rounded-lg border border-white/12 bg-white/[0.03] hover:border-[#22D3EE] px-3 py-1.5 text-[11px] font-medium text-[#CBD5E1]"
      >
        <SlidersHorizontal className="w-3 h-3 text-[#22D3EE]" />
        {open ? 'Hide Editor' : 'Edit Progress, Balance & Revisions'}
      </button>

      {open && (
        <form onSubmit={handleSave} className="space-y-3 rounded-xl bg-[#06080F] border border-white/10 p-3.5 text-xs">
          <div className="grid grid-cols-2 gap-2.5">
            <div className="space-y-1">
              <label className="block text-[10px] font-mono uppercase text-[#64748B]">Stage</label>
              <select
                value={stage}
                onChange={(e) => setStage(e.target.value as AdminProject['stage'])}
                className="w-full h-8 rounded-lg bg-[#0B0F1A] border border-white/12 px-2 text-xs text-white"
              >
                {STAGES.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
            <div className="space-y-1">
              <label className="block text-[10px] font-mono uppercase text-[#64748B]">% Done</label>
              <input
                type="number"
                min={0}
                max={100}
                value={progressPct}
                onChange={(e) => setProgressPct(Math.max(0, Math.min(100, Number(e.target.value) || 0)))}
                className="w-full h-8 rounded-lg bg-[#0B0F1A] border border-white/12 px-2 text-xs font-mono text-white"
              />
            </div>
          </div>

          <input
            type="range"
            min={0}
            max={100}
            value={progressPct}
            onChange={(e) => setProgressPct(Number(e.target.value))}
            className="w-full accent-[#22D3EE]"
          />

          <div className="space-y-1">
            <label className="block text-[10px] font-mono uppercase text-[#64748B]">Status Update (Visible to Client)</label>
            <input
              type="text"
              value={progressNote}
              onChange={(e) => setProgressNote(e.target.value)}
              placeholder="e.g., Homepage & cart done, checkout QA remaining"
              className="w-full h-8 rounded-lg bg-[#0B0F1A] border border-white/12 px-2.5 text-xs text-white"
            />
          </div>

          <div className="grid grid-cols-1 gap-2">
            <div className="space-y-1">
              <label className="block text-[10px] font-mono uppercase text-emerald-400">Completed Work (1 per line)</label>
              <textarea
                rows={2}
                value={doneText}
                onChange={(e) => setDoneText(e.target.value)}
                className="w-full rounded-lg bg-[#0B0F1A] border border-white/12 p-2 text-xs text-white"
              />
            </div>
            <div className="space-y-1">
              <label className="block text-[10px] font-mono uppercase text-amber-300">Remaining Work (1 per line)</label>
              <textarea
                rows={2}
                value={remainingText}
                onChange={(e) => setRemainingText(e.target.value)}
                className="w-full rounded-lg bg-[#0B0F1A] border border-white/12 p-2 text-xs text-white"
              />
            </div>
          </div>

          {/* Balance Ledger & Revision Quota */}
          <div className="space-y-2.5 pt-2 border-t border-white/8">
            <p className="text-[10px] font-mono uppercase tracking-wider text-[#22D3EE]">
              Balance &amp; Payment Drip
            </p>
            <div className="grid grid-cols-3 gap-2">
              <div className="space-y-1">
                <label className="block text-[9px] font-mono uppercase text-[#64748B]">Scope (INR)</label>
                <input
                  type="number"
                  min={0}
                  value={totalScopeInr}
                  onChange={(e) => handleScopeChange(Number(e.target.value))}
                  className="w-full h-8 rounded-lg bg-[#0B0F1A] border border-white/12 px-2 text-xs font-mono text-white"
                />
              </div>
              <div className="space-y-1">
                <label className="block text-[9px] font-mono uppercase text-[#64748B]">Paid (INR)</label>
                <input
                  type="number"
                  min={0}
                  value={paidAmountInr}
                  onChange={(e) => handlePaidChange(Number(e.target.value))}
                  className="w-full h-8 rounded-lg bg-[#0B0F1A] border border-white/12 px-2 text-xs font-mono text-white"
                />
              </div>
              <div className="space-y-1">
                <label className="block text-[9px] font-mono uppercase text-amber-300">Remaining</label>
                <input
                  type="number"
                  min={0}
                  value={remainingAmountInr}
                  onChange={(e) => setRemainingAmountInr(Math.max(0, Number(e.target.value) || 0))}
                  className="w-full h-8 rounded-lg bg-[#0B0F1A] border border-amber-500/30 px-2 text-xs font-mono text-amber-300"
                />
              </div>
            </div>
            <label className="flex items-center gap-2 text-[11px] text-[#CBD5E1] cursor-pointer">
              <input
                type="checkbox"
                checked={paymentDripEnabled}
                onChange={(e) => setPaymentDripEnabled(e.target.checked)}
              />
              <span>Auto-remind client on remaining balance (Day 3 / 7 / 14)</span>
            </label>

            <div className="grid grid-cols-2 gap-2 pt-1">
              <div className="space-y-1">
                <label className="block text-[9px] font-mono uppercase text-[#64748B]">Allowed Revisions</label>
                <input
                  type="number"
                  min={0}
                  max={50}
                  value={maxRevisions}
                  onChange={(e) => setMaxRevisions(Math.max(0, Math.min(50, Number(e.target.value) || 0)))}
                  className="w-full h-8 rounded-lg bg-[#0B0F1A] border border-white/12 px-2 text-xs font-mono text-white"
                />
              </div>
              <div className="space-y-1">
                <label className="block text-[9px] font-mono uppercase text-[#64748B]">Revisions Used</label>
                <input
                  type="number"
                  min={0}
                  max={50}
                  value={revisionsUsed}
                  onChange={(e) => setRevisionsUsed(Math.max(0, Math.min(50, Number(e.target.value) || 0)))}
                  className="w-full h-8 rounded-lg bg-[#0B0F1A] border border-white/12 px-2 text-xs font-mono text-white"
                />
              </div>
            </div>
          </div>

          <div className="space-y-2 pt-1 border-t border-white/8">
            <input
              type="url"
              value={stagingUrl}
              onChange={(e) => setStagingUrl(e.target.value)}
              placeholder="Live staging URL (https://...)"
              className="w-full h-8 rounded-lg bg-[#0B0F1A] border border-white/12 px-2.5 text-xs text-white"
            />
            <input
              type="url"
              value={walkthroughVideoUrl}
              onChange={(e) => setWalkthroughVideoUrl(e.target.value)}
              placeholder="Walkthrough video URL (MP4 / embed)"
              className="w-full h-8 rounded-lg bg-[#0B0F1A] border border-white/12 px-2.5 text-xs text-white"
            />
            <input
              type="url"
              value={previewImageUrl}
              onChange={(e) => setPreviewImageUrl(e.target.value)}
              placeholder="Static preview screenshot URL (optional)"
              className="w-full h-8 rounded-lg bg-[#0B0F1A] border border-white/12 px-2.5 text-xs text-white"
            />
          </div>

          <label className="flex items-center gap-2 text-[11px] text-[#CBD5E1] cursor-pointer">
            <input
              type="checkbox"
              checked={notifyClient}
              onChange={(e) => setNotifyClient(e.target.checked)}
            />
            <span>Notify client inside portal</span>
          </label>

          <button
            type="submit"
            disabled={saving}
            className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-[#2563EB] to-[#0891B2] py-2 text-xs font-semibold text-white disabled:opacity-60"
          >
            {saving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
            Save Progress &amp; Sync Portal
          </button>
        </form>
      )}
    </div>
  );
}

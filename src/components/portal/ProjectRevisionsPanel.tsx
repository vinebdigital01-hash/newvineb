'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { AlertCircle, ChevronDown, ChevronUp, Loader2, RefreshCw, Send } from 'lucide-react';
import { toast } from 'sonner';
import type { PortalProjectRevision } from '@/lib/portal-data';
import { formatIstDate } from '@/lib/portal-format';
import { StatusPill } from '@/components/ui/StatusPill';

interface ProjectRevisionsPanelProps {
  projectId: string;
  projectName: string;
  maxRevisions: number;
  initialRevisionsUsed: number;
  initialRevisions: PortalProjectRevision[];
}

export function ProjectRevisionsPanel({
  projectId,
  projectName,
  maxRevisions,
  initialRevisionsUsed,
  initialRevisions,
}: ProjectRevisionsPanelProps) {
  const router = useRouter();
  const [open, setOpen] = useState(initialRevisions.length > 0);
  const [showForm, setShowForm] = useState(false);
  const [revisions, setRevisions] = useState<PortalProjectRevision[]>(initialRevisions);
  const [revisionsUsed, setRevisionsUsed] = useState(initialRevisionsUsed);

  const [whereProblem, setWhereProblem] = useState('');
  const [expectedOutcome, setExpectedOutcome] = useState('');
  const [howItShouldWork, setHowItShouldWork] = useState('');
  const [justification, setJustification] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const remaining = Math.max(0, maxRevisions - revisionsUsed);
  const limitReached = revisionsUsed >= maxRevisions;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (limitReached) return;
    setSubmitting(true);
    try {
      const res = await fetch(`/api/portal/projects/${encodeURIComponent(projectId)}/revisions`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          whereProblem: whereProblem.trim(),
          expectedOutcome: expectedOutcome.trim(),
          howItShouldWork: howItShouldWork.trim(),
          justification: justification.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.message || data.error || 'Please complete all 4 revision fields.');
        return;
      }
      if (data.revision) {
        setRevisions((prev) => [data.revision as PortalProjectRevision, ...prev]);
      }
      setRevisionsUsed(
        typeof data.revisionsUsed === 'number' ? data.revisionsUsed : revisionsUsed + 1
      );
      setWhereProblem('');
      setExpectedOutcome('');
      setHowItShouldWork('');
      setJustification('');
      setShowForm(false);
      toast.success(`Revision #${data.revisionsUsed ?? revisionsUsed + 1} submitted.`);
      router.refresh();
    } catch {
      toast.error('Network error while submitting revision.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="w-full px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-left hover:bg-slate-100/70 transition-colors"
      >
        <div className="flex items-center gap-2.5">
          <RefreshCw className="w-4 h-4 text-[#0891B2]" />
          <span className="text-sm font-semibold text-[#0F172A]">Revision Requests</span>
          <span
            className={`rounded-full border px-2.5 py-0.5 text-[11px] font-mono font-semibold ${
              limitReached
                ? 'bg-red-50 border-red-200 text-red-700'
                : 'bg-cyan-50 border-cyan-200 text-[#0891B2]'
            }`}
          >
            {revisionsUsed} / {maxRevisions} used · {remaining} left
          </span>
        </div>
        {open ? (
          <ChevronUp className="w-4 h-4 text-[#64748B]" />
        ) : (
          <ChevronDown className="w-4 h-4 text-[#64748B]" />
        )}
      </button>

      {open && (
        <div className="px-4 pb-4 pt-2 border-t border-[#E2E8F0] space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs text-[#475569]">
              Every revision for <strong>{projectName}</strong> requires clear details and justification so our team fixes it accurately on the first pass.
            </p>
            {!limitReached ? (
              <button
                type="button"
                onClick={() => setShowForm((v) => !v)}
                className="rounded-lg bg-[#0F172A] hover:bg-[#1E293B] px-3.5 py-1.5 text-xs font-semibold text-white shrink-0"
              >
                {showForm ? 'Cancel' : '+ Request Revision'}
              </button>
            ) : (
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-amber-50 border border-amber-200 px-3 py-1.5 text-[11px] font-medium text-amber-800">
                <AlertCircle className="w-3.5 h-3.5" />
                Quota complete ({maxRevisions}/{maxRevisions})
              </span>
            )}
          </div>

          {limitReached && (
            <div className="rounded-xl bg-amber-50 border border-amber-200 p-3 text-xs text-amber-900">
              You have used all {maxRevisions} included revision round(s). Need more changes? Submit an Add-On Service request above or message us in Project Chat to unlock additional rounds.
            </div>
          )}

          {showForm && !limitReached && (
            <form
              onSubmit={handleSubmit}
              className="rounded-xl bg-white border border-[#CBD5E1] p-4 space-y-3"
            >
              <div className="flex items-center justify-between gap-2 border-b border-[#E2E8F0] pb-2">
                <p className="text-xs font-semibold text-[#0F172A]">
                  Submit Revision #{revisionsUsed + 1} of {maxRevisions}
                </p>
                <span className="text-[11px] font-mono text-[#64748B]">All 4 fields required</span>
              </div>

              <div className="space-y-1">
                <label
                  htmlFor={`rev-where-${projectId}`}
                  className="block text-[11px] font-semibold text-[#0F172A]"
                >
                  1. Kaha problem aa rahi hai? (Exact page / section / device) *
                </label>
                <input
                  id={`rev-where-${projectId}`}
                  type="text"
                  required
                  minLength={4}
                  maxLength={300}
                  value={whereProblem}
                  onChange={(e) => setWhereProblem(e.target.value)}
                  placeholder="e.g., Homepage hero banner on mobile (390px) or Checkout UPI button"
                  className="w-full h-9 rounded-lg bg-white border border-[#CBD5E1] focus:border-[#0891B2] focus:outline-none px-3 text-xs text-[#0F172A]"
                />
              </div>

              <div className="space-y-1">
                <label
                  htmlFor={`rev-what-${projectId}`}
                  className="block text-[11px] font-semibold text-[#0F172A]"
                >
                  2. Kya hona chahiye? (Expected outcome) *
                </label>
                <textarea
                  id={`rev-what-${projectId}`}
                  rows={2}
                  required
                  minLength={5}
                  maxLength={800}
                  value={expectedOutcome}
                  onChange={(e) => setExpectedOutcome(e.target.value)}
                  placeholder="e.g., Headline should sit above the fold without cropping and CTA button should stay clearly visible."
                  className="w-full rounded-lg bg-white border border-[#CBD5E1] focus:border-[#0891B2] focus:outline-none p-2.5 text-xs text-[#0F172A]"
                />
              </div>

              <div className="space-y-1">
                <label
                  htmlFor={`rev-how-${projectId}`}
                  className="block text-[11px] font-semibold text-[#0F172A]"
                >
                  3. Kaise hona chahiye? (Reference / exact behavior or layout) *
                </label>
                <textarea
                  id={`rev-how-${projectId}`}
                  rows={2}
                  required
                  minLength={5}
                  maxLength={1200}
                  value={howItShouldWork}
                  onChange={(e) => setHowItShouldWork(e.target.value)}
                  placeholder="e.g., Reduce top padding on mobile to 24px, stack badge + title left-aligned, link button to /contact-us."
                  className="w-full rounded-lg bg-white border border-[#CBD5E1] focus:border-[#0891B2] focus:outline-none p-2.5 text-xs text-[#0F172A]"
                />
              </div>

              <div className="space-y-1">
                <label
                  htmlFor={`rev-why-${projectId}`}
                  className="block text-[11px] font-semibold text-[#0F172A]"
                >
                  4. Justification (Aur kya context hai / kyu change zaroori hai?) *
                </label>
                <textarea
                  id={`rev-why-${projectId}`}
                  rows={2}
                  required
                  minLength={12}
                  maxLength={1500}
                  value={justification}
                  onChange={(e) => setJustification(e.target.value)}
                  placeholder="e.g., Most buyers arrive from Instagram mobile ads, so the current cut-off reduces first-impression clarity."
                  className="w-full rounded-lg bg-white border border-[#CBD5E1] focus:border-[#0891B2] focus:outline-none p-2.5 text-xs text-[#0F172A]"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-[#2563EB] to-[#0891B2] px-4 py-2 text-xs font-semibold text-white disabled:opacity-60"
              >
                {submitting ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Send className="w-3.5 h-3.5" />
                )}
                Submit Revision Request
              </button>
            </form>
          )}

          {revisions.length === 0 ? (
            <p className="text-xs text-[#64748B] py-2">
              No revisions submitted yet. You have {remaining} round(s) available.
            </p>
          ) : (
            <div className="space-y-2.5">
              {revisions.map((rev) => (
                <div
                  key={rev.id}
                  className="rounded-xl bg-white border border-[#E2E8F0] p-3.5 space-y-2 text-xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-semibold text-[#0F172A]">
                        Revision #{rev.revisionNumber}
                      </span>
                      <StatusPill status={rev.status} />
                    </div>
                    <span className="font-mono text-[11px] text-[#64748B]">
                      {formatIstDate(rev.createdAt)}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[#334155]">
                    <div>
                      <span className="text-[10px] font-mono uppercase text-[#64748B] block">Where</span>
                      <span>{rev.whereProblem}</span>
                    </div>
                    <div>
                      <span className="text-[10px] font-mono uppercase text-[#64748B] block">Expected</span>
                      <span>{rev.expectedOutcome}</span>
                    </div>
                    <div>
                      <span className="text-[10px] font-mono uppercase text-[#64748B] block">How</span>
                      <span>{rev.howItShouldWork}</span>
                    </div>
                    <div>
                      <span className="text-[10px] font-mono uppercase text-[#64748B] block">Justification</span>
                      <span>{rev.justification}</span>
                    </div>
                  </div>
                  {rev.adminNote && (
                    <div className="rounded-lg bg-cyan-50/70 border border-cyan-200 px-3 py-2 text-[#0F172A]">
                      <span className="text-[10px] font-mono uppercase text-[#0369A1] font-semibold block mb-0.5">
                        Team Update
                      </span>
                      {rev.adminNote}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

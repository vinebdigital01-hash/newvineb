'use client';

import React, { useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  AlertCircle,
  ChevronDown,
  ChevronUp,
  Loader2,
  Mic,
  MicOff,
  RefreshCw,
  Send,
  Sparkles,
} from 'lucide-react';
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
  const [voiceNote, setVoiceNote] = useState('');
  const [voiceLang, setVoiceLang] = useState<'en-IN' | 'hi-IN'>('en-IN');
  const [listening, setListening] = useState(false);
  const [parsingVoice, setParsingVoice] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const recognitionRef = useRef<{ stop: () => void } | null>(null);

  function toggleVoiceMic() {
    if (listening) {
      recognitionRef.current?.stop();
      setListening(false);
      return;
    }
    const w = window as unknown as {
      SpeechRecognition?: new () => {
        lang: string;
        continuous: boolean;
        interimResults: boolean;
        onresult: ((e: { results: ArrayLike<{ 0: { transcript: string } }> }) => void) | null;
        onerror: (() => void) | null;
        onend: (() => void) | null;
        start: () => void;
        stop: () => void;
      };
      webkitSpeechRecognition?: new () => {
        lang: string;
        continuous: boolean;
        interimResults: boolean;
        onresult: ((e: { results: ArrayLike<{ 0: { transcript: string } }> }) => void) | null;
        onerror: (() => void) | null;
        onend: (() => void) | null;
        start: () => void;
        stop: () => void;
      };
    };
    const SpeechRec = w.SpeechRecognition || w.webkitSpeechRecognition;
    if (!SpeechRec) {
      toast.error('Voice mic is supported in Chrome / Edge / Android. You can also type or paste your note below.');
      return;
    }
    const rec = new SpeechRec();
    rec.lang = voiceLang;
    rec.continuous = true;
    rec.interimResults = false;
    rec.onresult = (event) => {
      let chunk = '';
      for (let i = 0; i < event.results.length; i++) {
        chunk += `${event.results[i][0].transcript} `;
      }
      setVoiceNote(chunk.trim());
    };
    rec.onerror = () => {
      setListening(false);
      toast.error('Mic access denied or stopped.');
    };
    rec.onend = () => {
      setListening(false);
    };
    recognitionRef.current = rec;
    setListening(true);
    rec.start();
  }

  async function autoFillFromVoice() {
    if (voiceNote.trim().length < 6) {
      toast.error('Speak or type at least a short sentence first.');
      return;
    }
    setParsingVoice(true);
    try {
      const res = await fetch(
        `/api/portal/projects/${encodeURIComponent(projectId)}/revisions/voice-parse`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ transcript: voiceNote.trim() }),
        }
      );
      const data = await res.json();
      if (!res.ok || !data.fields) {
        toast.error(data.message || data.error || 'Could not structure voice note.');
        return;
      }
      setWhereProblem(data.fields.whereProblem || '');
      setExpectedOutcome(data.fields.expectedOutcome || '');
      setHowItShouldWork(data.fields.howItShouldWork || '');
      setJustification(data.fields.justification || '');
      toast.success(
        data.fields.source === 'gemini'
          ? 'AI filled all 4 fields from your note. Review & submit!'
          : 'Auto-filled draft fields from your note. Polish if needed & submit!'
      );
    } catch {
      toast.error('Network error while structuring voice note.');
    } finally {
      setParsingVoice(false);
    }
  }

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

              {/* Hinglish Voice-to-Structured-Revision Helper */}
              <div className="rounded-xl bg-cyan-50/70 border border-cyan-200 p-3 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-[11px] font-semibold text-[#0369A1] inline-flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" /> Speak in Hinglish (Auto-fills all 4 fields)
                  </p>
                  <div className="inline-flex items-center gap-1.5">
                    <select
                      aria-label="Voice language"
                      value={voiceLang}
                      onChange={(e) => setVoiceLang(e.target.value as 'en-IN' | 'hi-IN')}
                      className="h-7 rounded-md border border-cyan-200 bg-white px-2 text-[10px] font-mono text-[#0F172A]"
                    >
                      <option value="en-IN">Hinglish (en-IN)</option>
                      <option value="hi-IN">Hindi (hi-IN)</option>
                    </select>
                    <button
                      type="button"
                      onClick={toggleVoiceMic}
                      className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-semibold transition ${
                        listening
                          ? 'bg-red-600 text-white animate-pulse'
                          : 'bg-[#0891B2] text-white hover:brightness-105'
                      }`}
                    >
                      {listening ? <MicOff className="w-3.5 h-3.5" /> : <Mic className="w-3.5 h-3.5" />}
                      {listening ? 'Stop Mic' : 'Speak'}
                    </button>
                  </div>
                </div>
                <textarea
                  rows={2}
                  value={voiceNote}
                  onChange={(e) => setVoiceNote(e.target.value)}
                  placeholder='Example: "Mobile pe homepage title cut raha hai, neeche laao kyunki Instagram ads se users aa rahe hain"'
                  className="w-full rounded-lg border border-cyan-200 bg-white p-2 text-xs text-[#0F172A] focus:border-[#0891B2] focus:outline-none"
                />
                <button
                  type="button"
                  disabled={parsingVoice || voiceNote.trim().length < 6}
                  onClick={() => void autoFillFromVoice()}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F172A] hover:bg-[#1E293B] px-3 py-1.5 text-[11px] font-semibold text-white disabled:opacity-40"
                >
                  {parsingVoice ? (
                    <Loader2 className="w-3 h-3 animate-spin" />
                  ) : (
                    <Sparkles className="w-3 h-3 text-[#22D3EE]" />
                  )}
                  Auto-Fill 4 Fields
                </button>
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

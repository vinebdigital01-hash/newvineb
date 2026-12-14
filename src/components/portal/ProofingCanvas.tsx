'use client';

import { useEffect, useState } from 'react';
import { Check, Loader2, MapPin, MessageSquarePlus } from 'lucide-react';
import { toast } from 'sonner';

interface ProofPin {
  id: string;
  xPercent: number;
  yPercent: number;
  comment: string;
  authorName: string;
  authorRole: string;
  resolved: boolean;
}

export function ProofingCanvas({
  projectId,
  projectName,
  previewUrl,
}: {
  projectId: string;
  projectName: string;
  previewUrl?: string;
}) {
  const [expanded, setExpanded] = useState(false);
  const [pins, setPins] = useState<ProofPin[]>([]);
  const [loading, setLoading] = useState(false);
  const [pinMode, setPinMode] = useState(false);
  const [draftPos, setDraftPos] = useState<{ x: number; y: number } | null>(null);
  const [comment, setComment] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!expanded) return;
    let active = true;
    setLoading(true);
    fetch(`/api/portal/proofing?projectId=${encodeURIComponent(projectId)}`)
      .then((r) => r.json())
      .then((data) => {
        if (active && Array.isArray(data.pins)) {
          setPins(data.pins);
        }
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [expanded, projectId]);

  function handleCanvasClick(e: React.MouseEvent<HTMLDivElement>) {
    if (!pinMode) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.round(((e.clientX - rect.left) / rect.width) * 100);
    const y = Math.round(((e.clientY - rect.top) / rect.height) * 100);
    setDraftPos({ x: Math.max(2, Math.min(98, x)), y: Math.max(2, Math.min(98, y)) });
  }

  async function handleSavePin(e: React.FormEvent) {
    e.preventDefault();
    if (!draftPos || comment.trim().length < 2) return;
    setSaving(true);
    try {
      const res = await fetch('/api/portal/proofing', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          projectId,
          xPercent: draftPos.x,
          yPercent: draftPos.y,
          comment: comment.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || 'Could not save pin.');
        return;
      }
      setPins((prev) => [...prev, data.pin]);
      setDraftPos(null);
      setComment('');
      setPinMode(false);
      toast.success('Feedback pin added.');
    } catch {
      toast.error('Network error.');
    } finally {
      setSaving(false);
    }
  }

  async function toggleResolved(pin: ProofPin) {
    const next = !pin.resolved;
    setPins((prev) => prev.map((p) => (p.id === pin.id ? { ...p, resolved: next } : p)));
    await fetch('/api/portal/proofing', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ pinId: pin.id, resolved: next }),
    });
  }

  return (
    <div className="pt-4 border-t border-[#E2E8F0]">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-[11px] font-mono uppercase tracking-[0.08em] text-[#64748B]">
          Visual Design Proofing
        </p>
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] px-3 py-1.5 text-xs font-semibold text-[#0F172A] hover:bg-slate-50"
        >
          <MapPin className="h-3.5 w-3.5 text-[#0891B2]" />
          {expanded ? 'Hide Proofing Board' : 'Open Proofing Board'}
        </button>
      </div>

      {expanded && (
        <div className="mt-4 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs text-[#64748B]">
              Click &ldquo;Add Feedback Pin&rdquo; and tap anywhere on the preview canvas to leave revision notes.
            </p>
            <button
              type="button"
              onClick={() => {
                setPinMode((v) => !v);
                setDraftPos(null);
              }}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                pinMode
                  ? 'bg-[#0891B2] text-white'
                  : 'border border-[#0891B2]/40 bg-cyan-50 text-[#0891B2]'
              }`}
            >
              <MessageSquarePlus className="h-3.5 w-3.5" />
              {pinMode ? 'Click Canvas to Drop Pin...' : 'Add Feedback Pin'}
            </button>
          </div>

          <div
            onClick={handleCanvasClick}
            className={`relative w-full min-h-[240px] rounded-xl border border-[#E2E8F0] bg-gradient-to-br from-slate-50 to-slate-100 overflow-hidden select-none ${
              pinMode ? 'cursor-crosshair ring-2 ring-[#0891B2]' : ''
            }`}
          >
            {previewUrl ? (
              <img
                src={previewUrl}
                alt={`${projectName} preview`}
                className="w-full h-auto object-cover pointer-events-none"
              />
            ) : (
              <div className="p-8 text-center space-y-2 pointer-events-none">
                <p className="text-xs font-mono uppercase tracking-[0.12em] text-[#0891B2]">
                  {projectName}
                </p>
                <p className="text-sm font-semibold text-[#0F172A]">
                  Interactive Revision Canvas
                </p>
                <p className="text-xs text-[#64748B] max-w-md mx-auto">
                  Drop pins anywhere on this frame to mark layout, copy, or section feedback for our design team.
                </p>
              </div>
            )}

            {pins.map((pin, idx) => (
              <div
                key={pin.id}
                style={{ left: `${pin.xPercent}%`, top: `${pin.yPercent}%` }}
                className={`absolute -translate-x-1/2 -translate-y-1/2 h-6 w-6 rounded-full flex items-center justify-center text-[11px] font-mono font-bold shadow-md border-2 border-white ${
                  pin.resolved ? 'bg-[#059669] text-white' : 'bg-[#2563EB] text-white'
                }`}
                title={pin.comment}
              >
                {idx + 1}
              </div>
            ))}

            {draftPos && (
              <div
                style={{ left: `${draftPos.x}%`, top: `${draftPos.y}%` }}
                className="absolute -translate-x-1/2 -translate-y-1/2 h-6 w-6 rounded-full bg-[#0891B2] text-white flex items-center justify-center text-xs font-bold shadow-lg ring-4 ring-cyan-200"
              >
                +
              </div>
            )}
          </div>

          {draftPos && (
            <form
              onSubmit={handleSavePin}
              className="flex flex-wrap items-center gap-2 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3"
            >
              <input
                type="text"
                required
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Describe the change or approval note for this spot..."
                className="flex-1 min-w-[200px] rounded-lg border border-[#E2E8F0] bg-white px-3 py-1.5 text-xs text-[#0F172A] focus:border-[#0891B2] focus:outline-none"
              />
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-1 rounded-lg bg-[#0891B2] px-3 py-1.5 text-xs font-semibold text-white"
              >
                {saving && <Loader2 className="h-3 w-3 animate-spin" />}
                Save Pin
              </button>
            </form>
          )}

          {loading ? (
            <p className="text-xs text-[#64748B]">Loading pins...</p>
          ) : pins.length > 0 ? (
            <div className="space-y-2">
              {pins.map((pin, idx) => (
                <div
                  key={pin.id}
                  className="flex items-center justify-between gap-3 rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2.5 text-xs"
                >
                  <div className="flex items-start gap-2.5 min-w-0">
                    <span
                      className={`shrink-0 h-5 w-5 rounded-full flex items-center justify-center text-[10px] font-mono font-bold text-white ${
                        pin.resolved ? 'bg-[#059669]' : 'bg-[#2563EB]'
                      }`}
                    >
                      {idx + 1}
                    </span>
                    <div className="min-w-0">
                      <p className={pin.resolved ? 'line-through text-[#64748B]' : 'text-[#0F172A]'}>
                        {pin.comment}
                      </p>
                      <p className="text-[10px] text-[#64748B] mt-0.5">
                        {pin.authorName} ({pin.authorRole})
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleResolved(pin)}
                    className={`shrink-0 inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-medium ${
                      pin.resolved
                        ? 'bg-emerald-50 text-[#059669] border border-emerald-200'
                        : 'border border-[#E2E8F0] text-[#475569] hover:bg-slate-50'
                    }`}
                  >
                    <Check className="h-3 w-3" />
                    {pin.resolved ? 'Resolved' : 'Mark Resolved'}
                  </button>
                </div>
              ))}
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
}

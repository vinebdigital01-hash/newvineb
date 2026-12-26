'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Check, Loader2, MessageSquareWarning } from 'lucide-react';
import { toast } from 'sonner';

export function PortalTaskActions({
  taskId,
  initialStatus,
  approvedBy,
  revisionNote,
}: {
  taskId: string;
  initialStatus: string;
  approvedBy?: string;
  revisionNote?: string;
}) {
  const router = useRouter();
  const [status, setStatus] = useState(initialStatus);
  const [noteOpen, setNoteOpen] = useState(false);
  const [note, setNote] = useState('');
  const [busy, setBusy] = useState(false);

  async function submitAction(action: 'approve' | 'request_changes') {
    if (action === 'request_changes' && note.trim().length < 4) {
      toast.error('Please add a brief note explaining what needs changing.');
      return;
    }
    setBusy(true);
    try {
      const res = await fetch(`/api/portal/tasks/${encodeURIComponent(taskId)}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action,
          ...(action === 'request_changes' ? { note: note.trim() } : {}),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.message || data.error || 'Could not update task.');
        return;
      }
      setStatus(data.status);
      setNoteOpen(false);
      setNote('');
      toast.success(action === 'approve' ? 'Task approved!' : 'Change request sent.');
      router.refresh();
    } catch {
      toast.error('Network error.');
    } finally {
      setBusy(false);
    }
  }

  if (status === 'approved' || status === 'done' || status === 'completed') {
    return (
      <p className="text-[11px] font-mono text-[#059669]">
        Approved{approvedBy ? ` by ${approvedBy}` : ''}
      </p>
    );
  }

  return (
    <div className="space-y-2.5 w-full sm:w-auto">
      {revisionNote && status === 'changes-requested' && (
        <p className="text-[11px] text-orange-800 bg-orange-50 border border-orange-200 rounded-lg px-2.5 py-1.5 max-w-md">
          Note: {revisionNote}
        </p>
      )}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          disabled={busy}
          onClick={() => void submitAction('approve')}
          className="inline-flex items-center gap-1 rounded-lg bg-[#059669] px-3 py-1.5 text-xs font-semibold text-white hover:brightness-105 disabled:opacity-60"
        >
          {busy ? <Loader2 className="w-3 h-3 animate-spin" /> : <Check className="w-3 h-3" />}
          Approve
        </button>
        <button
          type="button"
          disabled={busy}
          onClick={() => setNoteOpen((v) => !v)}
          className="inline-flex items-center gap-1 rounded-lg border border-[#E2E8F0] bg-white px-3 py-1.5 text-xs font-medium text-[#475569] hover:border-orange-400 hover:text-orange-700"
        >
          <MessageSquareWarning className="w-3 h-3" />
          Request Changes
        </button>
      </div>

      {noteOpen && (
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <input
            type="text"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Describe what to change..."
            className="flex-1 min-w-[200px] h-9 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 text-xs text-[#0F172A] focus:border-[#0891B2] focus:outline-none"
          />
          <button
            type="button"
            disabled={busy}
            onClick={() => void submitAction('request_changes')}
            className="rounded-lg bg-orange-600 px-3 py-1.5 text-xs font-semibold text-white"
          >
            Send Note
          </button>
        </div>
      )}
    </div>
  );
}

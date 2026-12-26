'use client';

import React, { useEffect, useState } from 'react';
import { Loader2, MessageSquare, Send } from 'lucide-react';
import { toast } from 'sonner';
import { formatRelativeTime } from '@/lib/portal-format';
import type { PortalMessage } from '@/lib/portal-data';

export function AdminTicketThread({
  ticketId,
  initialStatus,
}: {
  ticketId: string;
  initialStatus: string;
}) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<PortalMessage[]>([]);
  const [loading, setLoading] = useState(false);
  const [body, setBody] = useState('');
  const [status, setStatus] = useState(initialStatus);
  const [sending, setSending] = useState(false);

  useEffect(() => {
    if (!open) return;
    let active = true;
    fetch(`/api/admin/tickets/${encodeURIComponent(ticketId)}/messages`)
      .then((r) => r.json())
      .then((data) => {
        if (active && Array.isArray(data.messages)) {
          setMessages(data.messages);
        }
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [open, ticketId]);

  async function handleSend(e: React.FormEvent) {
    e.preventDefault();
    if (!body.trim()) return;
    setSending(true);
    try {
      const res = await fetch(`/api/admin/tickets/${encodeURIComponent(ticketId)}/messages`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          body: body.trim(),
          status: status === 'open' || status === 'in-progress' || status === 'closed' ? status : 'in-progress',
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || 'Could not send reply.');
        return;
      }
      setMessages((prev) => [...prev, data.message]);
      setBody('');
      toast.success('Reply posted & client notified in portal.');
    } catch {
      toast.error('Network error.');
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="pt-2">
      <button
        type="button"
        onClick={() => {
          const next = !open;
          if (next) setLoading(true);
          setOpen(next);
        }}
        className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-[#22D3EE] hover:bg-white/10"
      >
        <MessageSquare className="w-3.5 h-3.5" />
        {open ? 'Hide Thread' : 'Open Conversation Thread'}
      </button>

      {open && (
        <div className="mt-3 rounded-xl border border-white/10 bg-[#06080F] p-4 space-y-3">
          <div className="space-y-2.5 max-h-[260px] overflow-y-auto">
            {loading ? (
              <p className="text-xs text-[#64748B]">Loading messages...</p>
            ) : messages.length === 0 ? (
              <p className="text-xs text-[#64748B]">No messages yet.</p>
            ) : (
              messages.map((m) => {
                const isStaff = ['owner', 'manager', 'developer'].includes(m.authorRole);
                return (
                  <div
                    key={m.id}
                    className={`rounded-xl px-3.5 py-2.5 text-xs border ${
                      isStaff
                        ? 'bg-[#22D3EE]/10 border-[#22D3EE]/25 text-white ml-6'
                        : 'bg-white/5 border-white/10 text-slate-200 mr-6'
                    }`}
                  >
                    <p className="text-[10px] font-mono text-[#94A3B8] mb-0.5">
                      {m.authorName} · {m.authorRole} · {formatRelativeTime(m.createdAt)}
                    </p>
                    <p className="whitespace-pre-wrap">{m.body}</p>
                  </div>
                );
              })
            )}
          </div>

          <form onSubmit={handleSend} className="space-y-2 pt-2 border-t border-white/10">
            <textarea
              rows={2}
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="Reply to client inside portal..."
              className="w-full rounded-lg border border-white/10 bg-[#0B0F1A] p-2.5 text-xs text-white focus:border-[#22D3EE] focus:outline-none"
            />
            <div className="flex flex-wrap items-center justify-between gap-2">
              <select
                value={status}
                aria-label="Ticket status"
                onChange={(e) => setStatus(e.target.value)}
                className="h-8 rounded-lg border border-white/10 bg-[#0B0F1A] px-2.5 text-xs text-white"
              >
                <option value="open">Open</option>
                <option value="in-progress">In Progress</option>
                <option value="closed">Closed</option>
              </select>
              <button
                type="submit"
                disabled={sending || !body.trim()}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#22D3EE] px-3.5 py-1.5 text-xs font-semibold text-[#06080F] disabled:opacity-60"
              >
                {sending ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Send className="w-3.5 h-3.5" />}
                Send &amp; Notify Client
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

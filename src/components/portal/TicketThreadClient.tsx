'use client';

import React, { useState } from 'react';
import { Loader2, Paperclip, Send, X } from 'lucide-react';
import { toast } from 'sonner';
import { formatRelativeTime } from '@/lib/portal-format';
import type { PortalMessage, PortalMessageAttachment } from '@/lib/portal-data';
import { ClientFileDropzone } from './ClientFileDropzone';

export function TicketThreadClient({
  ticketId,
  initialMessages,
}: {
  ticketId: string;
  initialMessages: PortalMessage[];
}) {
  const [messages, setMessages] = useState<PortalMessage[]>(initialMessages);
  const [body, setBody] = useState('');
  const [pendingAttachments, setPendingAttachments] = useState<PortalMessageAttachment[]>([]);
  const [sending, setSending] = useState(false);

  async function handleSend(e: React.FormEvent) {
    e.preventDefault();
    if (!body.trim()) return;
    setSending(true);
    try {
      const res = await fetch(`/api/portal/tickets/${encodeURIComponent(ticketId)}/messages`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          body: body.trim(),
          attachments: pendingAttachments,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || 'Could not send reply.');
        return;
      }
      setMessages((prev) => [...prev, data.message]);
      setBody('');
      setPendingAttachments([]);
      toast.success('Reply sent');
    } catch {
      toast.error('Network error while sending reply.');
    } finally {
      setSending(false);
    }
  }

  async function openAttachment(docId: string, title: string) {
    try {
      const res = await fetch(`/api/portal/files/${encodeURIComponent(docId)}/download?mode=attachment`);
      const data = await res.json();
      if (!res.ok || !data.url) {
        toast.error('Could not download attachment.');
        return;
      }
      const a = document.createElement('a');
      a.href = data.url;
      a.download = title;
      document.body.appendChild(a);
      a.click();
      a.remove();
    } catch {
      toast.error('Network error.');
    }
  }

  return (
    <div className="rounded-2xl bg-white border border-[#E2E8F0] overflow-hidden flex flex-col">
      <div className="p-5 sm:p-6 space-y-4 max-h-[520px] overflow-y-auto bg-[#F8FAFC]">
        {messages.length === 0 ? (
          <p className="text-xs text-[#64748B] text-center py-8">
            No messages in this thread yet. Reply below to message the Vine B Digital team directly.
          </p>
        ) : (
          messages.map((m) => {
            const isStaff = ['owner', 'manager', 'developer'].includes(m.authorRole);
            return (
              <div
                key={m.id}
                className={`flex flex-col ${isStaff ? 'items-start' : 'items-end'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed border ${
                    isStaff
                      ? 'bg-white border-[#E2E8F0] text-[#0F172A]'
                      : 'bg-[#0891B2] border-[#0891B2] text-white'
                  }`}
                >
                  <p className={`text-[11px] font-mono mb-1 ${isStaff ? 'text-[#0891B2]' : 'text-cyan-100'}`}>
                    {m.authorName} {isStaff ? '· Vine B Digital' : ''} · {formatRelativeTime(m.createdAt)}
                  </p>
                  <p className="whitespace-pre-wrap">{m.body}</p>
                  {m.attachments && m.attachments.length > 0 && (
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {m.attachments.map((att) => (
                        <button
                          key={att.documentId}
                          type="button"
                          onClick={() => openAttachment(att.documentId, att.title)}
                          className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-medium border ${
                            isStaff
                              ? 'bg-[#F8FAFC] border-[#E2E8F0] text-[#0F172A]'
                              : 'bg-white/15 border-white/25 text-white'
                          }`}
                        >
                          <Paperclip className="w-3 h-3" />
                          {att.title}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>

      <form onSubmit={handleSend} className="p-4 border-t border-[#E2E8F0] bg-white space-y-3">
        {pendingAttachments.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {pendingAttachments.map((att) => (
              <span
                key={att.documentId}
                className="inline-flex items-center gap-1.5 rounded-full bg-cyan-50 border border-cyan-200 px-3 py-1 text-[11px] font-medium text-[#0891B2]"
              >
                <Paperclip className="w-3 h-3" />
                {att.title}
                <button
                  type="button"
                  aria-label={`Remove ${att.title}`}
                  onClick={() =>
                    setPendingAttachments((prev) => prev.filter((p) => p.documentId !== att.documentId))
                  }
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
          </div>
        )}

        <textarea
          rows={3}
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder="Reply directly inside the portal, no need to switch to WhatsApp or email..."
          className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3 text-sm text-[#0F172A] focus:border-[#0891B2] focus:bg-white focus:outline-none"
        />

        <div className="flex flex-wrap items-center justify-between gap-2">
          <ClientFileDropzone
            compact
            onUploaded={(doc) =>
              setPendingAttachments((prev) => [
                ...prev,
                { documentId: doc.id, title: doc.title, mimeType: doc.mimeType },
              ])
            }
          />
          <button
            type="submit"
            disabled={sending || !body.trim()}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#0891B2] px-5 py-2 text-xs font-semibold text-white hover:brightness-105 disabled:opacity-60"
          >
            {sending ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Send className="w-3.5 h-3.5" />}
            Send Reply
          </button>
        </div>
      </form>
    </div>
  );
}

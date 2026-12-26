'use client';

import React, { useEffect, useState } from 'react';
import { Loader2, MessageSquare, Paperclip, Send, X } from 'lucide-react';
import { toast } from 'sonner';
import { formatRelativeTime } from '@/lib/portal-format';
import type { PortalMessage, PortalMessageAttachment } from '@/lib/portal-data';
import { ClientFileDropzone } from './ClientFileDropzone';

export function ProjectChatPanel({
  projectId,
  projectName,
}: {
  projectId: string;
  projectName: string;
}) {
  const [expanded, setExpanded] = useState(false);
  const [messages, setMessages] = useState<PortalMessage[]>([]);
  const [loading, setLoading] = useState(false);
  const [body, setBody] = useState('');
  const [attachments, setAttachments] = useState<PortalMessageAttachment[]>([]);
  const [sending, setSending] = useState(false);

  useEffect(() => {
    if (!expanded) return;
    let active = true;
    fetch(`/api/portal/projects/${encodeURIComponent(projectId)}/messages`)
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
  }, [expanded, projectId]);

  async function handleSend(e: React.FormEvent) {
    e.preventDefault();
    if (!body.trim()) return;
    setSending(true);
    try {
      const res = await fetch(`/api/portal/projects/${encodeURIComponent(projectId)}/messages`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ body: body.trim(), attachments }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || 'Could not send message.');
        return;
      }
      setMessages((prev) => [...prev, data.message]);
      setBody('');
      setAttachments([]);
    } catch {
      toast.error('Network error.');
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="pt-4 border-t border-[#E2E8F0]">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-[11px] font-mono uppercase tracking-[0.08em] text-[#64748B]">
          Project Chat &amp; Updates
        </p>
        <button
          type="button"
          onClick={() => {
            const next = !expanded;
            if (next) setLoading(true);
            setExpanded(next);
          }}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] px-3 py-1.5 text-xs font-semibold text-[#0F172A] hover:bg-slate-50"
        >
          <MessageSquare className="h-3.5 w-3.5 text-[#0891B2]" />
          {expanded ? 'Hide Chat' : 'Open Project Chat'}
        </button>
      </div>

      {expanded && (
        <div className="mt-4 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] overflow-hidden">
          <div className="p-4 space-y-3 max-h-[300px] overflow-y-auto">
            {loading ? (
              <p className="text-xs text-[#64748B]">Loading conversation...</p>
            ) : messages.length === 0 ? (
              <p className="text-xs text-[#64748B]">
                Start the conversation for <strong>{projectName}</strong> right here. Every update, approval, and file stays linked to this project.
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
                      className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed border ${
                        isStaff
                          ? 'bg-white border-[#E2E8F0] text-[#0F172A]'
                          : 'bg-[#0891B2] border-[#0891B2] text-white'
                      }`}
                    >
                      <p className={`text-[10px] font-mono mb-0.5 ${isStaff ? 'text-[#0891B2]' : 'text-cyan-100'}`}>
                        {m.authorName} · {formatRelativeTime(m.createdAt)}
                      </p>
                      <p className="whitespace-pre-wrap">{m.body}</p>
                      {m.attachments && m.attachments.length > 0 && (
                        <div className="mt-1.5 flex flex-wrap gap-1">
                          {m.attachments.map((att) => (
                            <span
                              key={att.documentId}
                              className="inline-flex items-center gap-1 rounded px-2 py-0.5 text-[10px] bg-black/10"
                            >
                              <Paperclip className="w-2.5 h-2.5" />
                              {att.title}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>

          <form onSubmit={handleSend} className="p-3 bg-white border-t border-[#E2E8F0] space-y-2">
            {attachments.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {attachments.map((att) => (
                  <span
                    key={att.documentId}
                    className="inline-flex items-center gap-1 rounded-full bg-cyan-50 border border-cyan-200 px-2.5 py-0.5 text-[11px] text-[#0891B2]"
                  >
                    <Paperclip className="w-3 h-3" />
                    {att.title}
                    <button
                      type="button"
                      aria-label={`Remove ${att.title}`}
                      onClick={() =>
                        setAttachments((prev) => prev.filter((a) => a.documentId !== att.documentId))
                      }
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>
            )}
            <div className="flex flex-wrap items-center gap-2">
              <input
                type="text"
                value={body}
                onChange={(e) => setBody(e.target.value)}
                placeholder="Write a project update or question..."
                className="flex-1 min-w-[180px] h-9 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 text-xs text-[#0F172A] focus:border-[#0891B2] focus:bg-white focus:outline-none"
              />
              <ClientFileDropzone
                compact
                projectId={projectId}
                onUploaded={(doc) =>
                  setAttachments((prev) => [
                    ...prev,
                    { documentId: doc.id, title: doc.title, mimeType: doc.mimeType },
                  ])
                }
              />
              <button
                type="submit"
                disabled={sending || !body.trim()}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#0891B2] px-3.5 py-2 text-xs font-semibold text-white disabled:opacity-60"
              >
                {sending ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Send className="w-3.5 h-3.5" />}
                Send
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

'use client';

import { useState } from 'react';
import { Check, Copy, Link2, Loader2, ShieldOff } from 'lucide-react';
import { toast } from 'sonner';

export function AdminShareLinkButton({ projectId }: { projectId: string }) {
  const [creating, setCreating] = useState(false);
  const [revoking, setRevoking] = useState(false);
  const [shareUrl, setShareUrl] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  async function handleCreate() {
    setCreating(true);
    try {
      const res = await fetch(`/api/admin/projects/${encodeURIComponent(projectId)}/share`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ttlDays: 7 }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        shareUrl?: string;
        error?: string;
      };
      if (!res.ok || !data.ok || !data.shareUrl) {
        toast.error(data.error || 'Could not generate share link.');
        return;
      }
      setShareUrl(data.shareUrl);
      try {
        await navigator.clipboard.writeText(data.shareUrl);
        setCopied(true);
        toast.success('7-day read-only share link copied!');
        setTimeout(() => setCopied(false), 2000);
      } catch {
        toast.success('7-day share link ready.');
      }
    } catch {
      toast.error('Network error while creating share link.');
    } finally {
      setCreating(false);
    }
  }

  async function handleCopy() {
    if (!shareUrl) return;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      toast.success('Copied share link.');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error('Copy failed.');
    }
  }

  async function handleRevoke() {
    setRevoking(true);
    try {
      const res = await fetch(`/api/admin/projects/${encodeURIComponent(projectId)}/share`, {
        method: 'DELETE',
      });
      if (!res.ok) {
        toast.error('Could not revoke share links.');
        return;
      }
      setShareUrl(null);
      toast.success('Active share links revoked.');
    } catch {
      toast.error('Network error while revoking.');
    } finally {
      setRevoking(false);
    }
  }

  return (
    <div className="pt-2 border-t border-white/8 space-y-2">
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          disabled={creating}
          onClick={() => void handleCreate()}
          className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/[0.03] hover:border-[#22D3EE] px-2.5 py-1 text-[10px] font-mono text-[#CBD5E1] disabled:opacity-60 cursor-pointer"
        >
          {creating ? <Loader2 className="w-3 h-3 animate-spin" /> : <Link2 className="w-3 h-3" />}
          {shareUrl ? 'New 7d Link' : 'Share 7d Read-Only'}
        </button>
        {shareUrl && (
          <>
            <button
              type="button"
              onClick={() => void handleCopy()}
              className="inline-flex items-center gap-1 rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-1 text-[10px] font-mono text-[#7DD3FC] cursor-pointer"
            >
              {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
              Copy
            </button>
            <button
              type="button"
              disabled={revoking}
              onClick={() => void handleRevoke()}
              className="inline-flex items-center gap-1 rounded-lg border border-red-500/30 bg-red-500/10 px-2.5 py-1 text-[10px] font-mono text-red-300 disabled:opacity-60 cursor-pointer"
            >
              {revoking ? <Loader2 className="w-3 h-3 animate-spin" /> : <ShieldOff className="w-3 h-3" />}
              Revoke
            </button>
          </>
        )}
      </div>
      {shareUrl && (
        <input
          type="text"
          readOnly
          value={shareUrl}
          aria-label="Generated share link"
          onFocus={(e) => e.currentTarget.select()}
          className="w-full h-7 rounded-md bg-[#06080F] border border-white/10 px-2 text-[10px] font-mono text-[#94A3B8]"
        />
      )}
    </div>
  );
}

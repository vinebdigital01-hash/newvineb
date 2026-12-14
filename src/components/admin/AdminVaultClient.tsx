'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Copy, Eye, EyeOff, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

export function DecryptCredentialButton({
  credentialId,
  maskedSecret,
}: {
  credentialId: string;
  maskedSecret: string;
}) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [revealed, setRevealed] = useState<string | null>(null);

  async function handleReveal() {
    if (revealed !== null) {
      setRevealed(null);
      return;
    }
    setLoading(true);
    try {
      const res = await fetch('/api/admin/vault/decrypt', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ credentialId }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || 'Could not decrypt.');
        return;
      }
      setRevealed(data.secret);
      toast.success('Decrypted & logged to vault audit trail.');
      router.refresh();
    } catch {
      toast.error('Network error.');
    } finally {
      setLoading(false);
    }
  }

  async function handleCopy() {
    if (!revealed) return;
    await navigator.clipboard.writeText(revealed);
    toast.success('Secret copied to clipboard.');
  }

  return (
    <div className="inline-flex items-center gap-2">
      <span className="font-mono text-xs rounded-lg bg-[#06080F] border border-white/10 px-2.5 py-1 text-[#CBD5E1]">
        {revealed !== null ? revealed : maskedSecret}
      </span>
      <button
        type="button"
        disabled={loading}
        onClick={handleReveal}
        className="inline-flex items-center gap-1 rounded-lg border border-white/10 px-2.5 py-1 text-[11px] font-medium text-[#22D3EE] hover:bg-white/5 disabled:opacity-50"
      >
        {loading ? (
          <Loader2 className="h-3.5 w-3.5 animate-spin" />
        ) : revealed !== null ? (
          <EyeOff className="h-3.5 w-3.5" />
        ) : (
          <Eye className="h-3.5 w-3.5" />
        )}
        {revealed !== null ? 'Hide' : 'Decrypt'}
      </button>
      {revealed !== null && (
        <button
          type="button"
          onClick={handleCopy}
          className="rounded-lg border border-white/10 p-1 text-[#94A3B8] hover:text-white"
          title="Copy secret"
        >
          <Copy className="h-3.5 w-3.5" />
        </button>
      )}
    </div>
  );
}

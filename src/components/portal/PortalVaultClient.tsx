'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { KeyRound, Loader2, Lock, Plus } from 'lucide-react';
import { toast } from 'sonner';

export function AddCredentialForm({ companyId }: { companyId?: string }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [label, setLabel] = useState('');
  const [url, setUrl] = useState('');
  const [username, setUsername] = useState('');
  const [secret, setSecret] = useState('');
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch('/api/portal/vault', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          companyId,
          label: label.trim(),
          url: url.trim() || undefined,
          username: username.trim(),
          secret,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || 'Could not save credential.');
        return;
      }
      toast.success('Credential encrypted with AES-256-GCM and stored.');
      setLabel('');
      setUrl('');
      setUsername('');
      setSecret('');
      setOpen(false);
      router.refresh();
    } catch {
      toast.error('Network error.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <div>
      {!open ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#0891B2] px-4 py-2 text-xs font-semibold text-white hover:opacity-95"
        >
          <Plus className="h-3.5 w-3.5" />
          Add Encrypted Credential
        </button>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl bg-white border border-[#E2E8F0] p-5 space-y-4 shadow-sm"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Lock className="h-4 w-4 text-[#0891B2]" />
              <h2 className="text-sm font-bold text-[#0F172A]">
                Share Login Securely (AES-256-GCM)
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="text-xs text-[#64748B] hover:text-[#0F172A]"
            >
              Cancel
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[10px] font-mono uppercase tracking-[0.08em] text-[#64748B] mb-1">
                Account / Platform *
              </label>
              <input
                type="text"
                required
                value={label}
                onChange={(e) => setLabel(e.target.value)}
                placeholder="e.g. GoDaddy Domain / Shopify Admin"
                className="w-full rounded-xl border border-[#E2E8F0] px-3 py-2 text-xs text-[#0F172A] focus:border-[#0891B2] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-[10px] font-mono uppercase tracking-[0.08em] text-[#64748B] mb-1">
                Login URL (Optional)
              </label>
              <input
                type="text"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://admin.shopify.com"
                className="w-full rounded-xl border border-[#E2E8F0] px-3 py-2 text-xs text-[#0F172A] focus:border-[#0891B2] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-[10px] font-mono uppercase tracking-[0.08em] text-[#64748B] mb-1">
                Username / Email *
              </label>
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="owner@company.com"
                className="w-full rounded-xl border border-[#E2E8F0] px-3 py-2 text-xs font-mono text-[#0F172A] focus:border-[#0891B2] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-[10px] font-mono uppercase tracking-[0.08em] text-[#64748B] mb-1">
                Password / API Secret *
              </label>
              <input
                type="password"
                required
                value={secret}
                onChange={(e) => setSecret(e.target.value)}
                placeholder="Stored encrypted, never plaintext"
                className="w-full rounded-xl border border-[#E2E8F0] px-3 py-2 text-xs font-mono text-[#0F172A] focus:border-[#0891B2] focus:outline-none"
              />
            </div>
          </div>
          <div className="flex items-center justify-between pt-1">
            <p className="text-[11px] text-[#64748B] flex items-center gap-1.5">
              <KeyRound className="h-3.5 w-3.5 text-[#0891B2]" />
              Masked for viewing; only verified agency owner can decrypt with audit log.
            </p>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#0891B2] px-4 py-2 text-xs font-semibold text-white hover:opacity-95 disabled:opacity-60"
            >
              {saving && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
              Encrypt &amp; Save
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

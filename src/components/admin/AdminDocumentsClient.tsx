'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { FilePlus2, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

export function ShareDocumentForm({
  companies,
}: {
  companies: { id: string; name: string }[];
}) {
  const router = useRouter();
  const [companyId, setCompanyId] = useState(companies[0]?.id || '');
  const [type, setType] = useState<'onboarding' | 'agreement' | 'welcome_kit' | 'other'>(
    'agreement'
  );
  const [title, setTitle] = useState('');
  const [storageUrl, setStorageUrl] = useState('');
  const [saving, setSaving] = useState(false);

  if (companies.length === 0) return null;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch('/api/admin/documents', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          companyId,
          type,
          title: title.trim(),
          storageUrl: storageUrl.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || 'Could not share document.');
        return;
      }
      toast.success('Document shared with Client Portal!');
      setTitle('');
      setStorageUrl('');
      router.refresh();
    } catch {
      toast.error('Network error.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl bg-[#0B0F1A] border border-white/8 p-5 space-y-4"
    >
      <div className="flex items-center gap-2">
        <FilePlus2 className="h-4 w-4 text-[#22D3EE]" />
        <h2 className="text-sm font-semibold text-white">
          Share Onboarding Letter / Agreement
        </h2>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div>
          <label className="block text-[10px] font-mono uppercase text-[#64748B] mb-1">
            Client
          </label>
          <select
            value={companyId}
            onChange={(e) => setCompanyId(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-[#06080F] px-3 py-2 text-xs text-white focus:border-[#22D3EE] focus:outline-none"
          >
            {companies.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-[10px] font-mono uppercase text-[#64748B] mb-1">
            Type
          </label>
          <select
            value={type}
            onChange={(e) =>
              setType(e.target.value as 'onboarding' | 'agreement' | 'welcome_kit' | 'other')
            }
            className="w-full rounded-xl border border-white/10 bg-[#06080F] px-3 py-2 text-xs text-white focus:border-[#22D3EE] focus:outline-none"
          >
            <option value="agreement">Service Agreement</option>
            <option value="onboarding">Onboarding Letter</option>
            <option value="welcome_kit">Welcome Kit</option>
            <option value="other">Other Document</option>
          </select>
        </div>
        <div>
          <label className="block text-[10px] font-mono uppercase text-[#64748B] mb-1">
            Title *
          </label>
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="MSA & Scope Agreement"
            className="w-full rounded-xl border border-white/10 bg-[#06080F] px-3 py-2 text-xs text-white focus:border-[#22D3EE] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-[10px] font-mono uppercase text-[#64748B] mb-1">
            PDF / Drive URL *
          </label>
          <input
            type="url"
            required
            value={storageUrl}
            onChange={(e) => setStorageUrl(e.target.value)}
            placeholder="https://drive.google.com/..."
            className="w-full rounded-xl border border-white/10 bg-[#06080F] px-3 py-2 text-xs text-white focus:border-[#22D3EE] focus:outline-none"
          />
        </div>
      </div>
      <div className="flex justify-end">
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#0891B2] px-4 py-2 text-xs font-semibold text-white hover:opacity-95 disabled:opacity-50"
        >
          {saving && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
          Publish Document
        </button>
      </div>
    </form>
  );
}

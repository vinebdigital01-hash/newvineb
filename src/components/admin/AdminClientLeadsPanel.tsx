'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2, Plus, Trash2, Users } from 'lucide-react';
import { toast } from 'sonner';
import type { AdminCompany } from '@/lib/admin-data';
import type { ClientLeadRecord } from '@/lib/tier-data';

export function AdminClientLeadsPanel({
  companies,
  initialClientLeads,
}: {
  companies: AdminCompany[];
  initialClientLeads: ClientLeadRecord[];
}) {
  const router = useRouter();
  const companyMap = new Map(companies.map((c) => [c.id, c.name]));
  const [companyId, setCompanyId] = useState(companies[0]?.id || '');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [source, setSource] = useState('Meta Ads');
  const [costInr, setCostInr] = useState('');
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    if (!companyId || !name.trim() || phone.trim().length < 6) {
      toast.error('Select a client and enter lead name + phone.');
      return;
    }
    setSaving(true);
    try {
      const res = await fetch('/api/admin/client-leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          companyId,
          name: name.trim(),
          phone: phone.trim(),
          source: source.trim() || 'Meta Ads',
          costInr: costInr.trim() ? Number(costInr) : undefined,
        }),
      });
      if (!res.ok) {
        toast.error('Could not assign lead.');
        return;
      }
      setName('');
      setPhone('');
      setCostInr('');
      toast.success('Lead pushed to client portal inbox.');
      router.refresh();
    } catch {
      toast.error('Network error.');
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    setDeletingId(id);
    try {
      const res = await fetch(`/api/admin/client-leads?id=${encodeURIComponent(id)}`, {
        method: 'DELETE',
      });
      if (!res.ok) {
        toast.error('Delete failed.');
        return;
      }
      toast.success('Lead removed.');
      router.refresh();
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <section
      id="client-lead-inbox"
      className="scroll-mt-20 rounded-2xl bg-[#0B0F1A] border border-white/8 p-5 space-y-4"
    >
      <div>
        <p className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#22D3EE] inline-flex items-center gap-1.5">
          <Users className="w-3.5 h-3.5" /> Client Portal Lead Inbox
        </p>
        <h2 className="text-sm font-semibold text-white mt-0.5">
          Assign campaign leads directly to a client&apos;s workspace
        </h2>
      </div>

      <form onSubmit={handleAdd} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-2.5">
        <select
          value={companyId}
          onChange={(e) => setCompanyId(e.target.value)}
          className="h-9 rounded-xl bg-[#06080F] border border-white/12 px-3 text-xs text-white"
        >
          {companies.length === 0 && <option value="">No clients</option>}
          {companies.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
        <input
          placeholder="Lead Name *"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="h-9 rounded-xl bg-[#06080F] border border-white/12 px-3 text-xs text-white"
        />
        <input
          placeholder="Phone / WA *"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="h-9 rounded-xl bg-[#06080F] border border-white/12 px-3 text-xs text-white"
        />
        <input
          placeholder="Source (e.g. Meta Ads)"
          value={source}
          onChange={(e) => setSource(e.target.value)}
          className="h-9 rounded-xl bg-[#06080F] border border-white/12 px-3 text-xs text-white"
        />
        <input
          type="number"
          min={0}
          placeholder="CPL INR"
          value={costInr}
          onChange={(e) => setCostInr(e.target.value)}
          className="h-9 rounded-xl bg-[#06080F] border border-white/12 px-3 text-xs text-white"
        />
        <button
          type="submit"
          disabled={saving || companies.length === 0}
          className="inline-flex items-center justify-center gap-1 h-9 rounded-xl bg-[#0891B2] hover:bg-[#06B6D4] px-3 text-xs font-semibold text-white disabled:opacity-60 cursor-pointer"
        >
          {saving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Plus className="w-3.5 h-3.5" />}
          Push Lead
        </button>
      </form>

      {initialClientLeads.length > 0 && (
        <div className="overflow-x-auto border-t border-white/8 pt-3">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="font-mono uppercase text-[10px] text-[#64748B]">
                <th className="py-2 pr-3">Client</th>
                <th className="py-2 pr-3">Lead</th>
                <th className="py-2 pr-3">Source</th>
                <th className="py-2 pr-3">Status</th>
                <th className="py-2 text-right">Remove</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/8">
              {initialClientLeads.slice(0, 15).map((l) => (
                <tr key={l.id}>
                  <td className="py-2 pr-3 text-[#94A3B8]">{companyMap.get(l.companyId) || 'Client'}</td>
                  <td className="py-2 pr-3 font-medium text-white">
                    {l.name} <span className="font-mono text-[#64748B]">({l.phone})</span>
                  </td>
                  <td className="py-2 pr-3 font-mono text-[#22D3EE]">{l.source}</td>
                  <td className="py-2 pr-3 font-mono uppercase text-[10px] text-[#CBD5E1]">{l.status}</td>
                  <td className="py-2 text-right">
                    <button
                      type="button"
                      disabled={deletingId === l.id}
                      aria-label={`Remove ${l.name}`}
                      onClick={() => void handleDelete(l.id)}
                      className="inline-flex p-1 text-[#64748B] hover:text-red-400 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

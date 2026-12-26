'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2, Plus, X } from 'lucide-react';
import { toast } from 'sonner';

export function AdminCreateInvoiceForm({
  companies,
}: {
  companies: { id: string; name: string }[];
}) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [companyId, setCompanyId] = useState(companies[0]?.id || '');
  const [title, setTitle] = useState('');
  const [subtotal, setSubtotal] = useState('14999');
  const [gstRate, setGstRate] = useState('0');
  const [dueDays, setDueDays] = useState('7');
  const [saving, setSaving] = useState(false);

  if (companies.length === 0) return null;

  const previewTotal = Math.round(
    (Number(subtotal) || 0) * (1 + (Number(gstRate) || 0) / 100)
  );

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const sub = Math.round(Number(subtotal));
    if (!companyId || title.trim().length < 2 || !Number.isFinite(sub) || sub < 100) {
      toast.error('Select a client, add a title, and enter at least INR 100.');
      return;
    }

    setSaving(true);
    try {
      const res = await fetch('/api/admin/invoices', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          companyId,
          title: title.trim(),
          subtotal: sub,
          gstRate: Number(gstRate) || 0,
          dueDays: Number(dueDays) || 0,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || 'Could not create invoice.');
        return;
      }
      toast.success(`Invoice ${data.number} issued (INR ${data.total.toLocaleString('en-IN')}).`);
      setTitle('');
      setOpen(false);
      router.refresh();
    } catch {
      toast.error('Network error.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-3">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#0891B2] px-4 py-2 text-xs font-semibold text-white hover:brightness-105"
      >
        {open ? <X className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
        {open ? 'Cancel' : 'Create Invoice'}
      </button>

      {open && (
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl bg-[#0B0F1A] border border-white/10 p-5 space-y-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-sm font-semibold text-white">Issue New Client Invoice</h2>
            <span className="text-xs font-mono text-[#22D3EE]">
              Total: INR {previewTotal.toLocaleString('en-IN')}
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            <div>
              <label className="block text-[10px] font-mono uppercase text-[#64748B] mb-1">
                Client
              </label>
              <select
                value={companyId}
                onChange={(e) => setCompanyId(e.target.value)}
                className="w-full h-9 rounded-xl bg-[#06080F] border border-white/10 px-3 text-xs text-white"
              >
                {companies.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="lg:col-span-2">
              <label className="block text-[10px] font-mono uppercase text-[#64748B] mb-1">
                Invoice Title / Milestone *
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Milestone 2 - Development Balance"
                className="w-full h-9 rounded-xl bg-[#06080F] border border-white/10 px-3 text-xs text-white"
              />
            </div>
            <div>
              <label className="block text-[10px] font-mono uppercase text-[#64748B] mb-1">
                Subtotal (INR) *
              </label>
              <input
                type="number"
                required
                min={100}
                value={subtotal}
                onChange={(e) => setSubtotal(e.target.value)}
                className="w-full h-9 rounded-xl bg-[#06080F] border border-white/10 px-3 text-xs font-mono text-white"
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-[10px] font-mono uppercase text-[#64748B] mb-1">
                  GST %
                </label>
                <select
                  value={gstRate}
                  onChange={(e) => setGstRate(e.target.value)}
                  className="w-full h-9 rounded-xl bg-[#06080F] border border-white/10 px-2 text-xs font-mono text-white"
                >
                  <option value="0">0%</option>
                  <option value="18">18%</option>
                </select>
              </div>
              <div>
                <label className="block text-[10px] font-mono uppercase text-[#64748B] mb-1">
                  Due Days
                </label>
                <input
                  type="number"
                  min={0}
                  max={90}
                  value={dueDays}
                  onChange={(e) => setDueDays(e.target.value)}
                  className="w-full h-9 rounded-xl bg-[#06080F] border border-white/10 px-2 text-xs font-mono text-white"
                />
              </div>
            </div>
          </div>
          <div className="flex justify-end">
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#0891B2] px-4 py-2 text-xs font-semibold text-white disabled:opacity-50"
            >
              {saving && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
              Issue &amp; Notify Client
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

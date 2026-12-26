'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Download, Loader2, MessageCircle, Phone, Save } from 'lucide-react';
import { toast } from 'sonner';
import type { ClientLeadRecord } from '@/lib/tier-data';

const STATUS_OPTIONS: ClientLeadRecord['status'][] = [
  'new',
  'called',
  'qualified',
  'converted',
  'lost',
];

function csvCell(val: string | number | undefined): string {
  const s = String(val ?? '');
  const safe = /^[=+\-@\t\r]/.test(s) ? `'${s}` : s;
  return `"${safe.replace(/"/g, '""')}"`;
}

function toWaDigits(phone: string): string | null {
  const d = phone.replace(/[^\d]/g, '');
  if (d.length < 10) return null;
  return d.length === 10 ? `91${d}` : d;
}

export function PortalLeadInboxClient({
  initialLeads,
}: {
  initialLeads: ClientLeadRecord[];
}) {
  const router = useRouter();
  const [leads, setLeads] = useState(initialLeads);
  const [savingId, setSavingId] = useState<string | null>(null);
  const [filterStatus, setFilterStatus] = useState<'all' | ClientLeadRecord['status']>('all');

  const visible =
    filterStatus === 'all' ? leads : leads.filter((l) => l.status === filterStatus);

  async function saveLead(
    id: string,
    patch: { status?: ClientLeadRecord['status']; notes?: string }
  ) {
    setSavingId(id);
    try {
      const res = await fetch(`/api/portal/leads/${encodeURIComponent(id)}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(patch),
      });
      if (!res.ok) {
        toast.error('Could not update lead.');
        return;
      }
      setLeads((prev) => prev.map((l) => (l.id === id ? { ...l, ...patch } : l)));
      toast.success('Lead updated.');
      router.refresh();
    } catch {
      toast.error('Network error.');
    } finally {
      setSavingId(null);
    }
  }

  function handleExportCsv() {
    const header = ['Name', 'Phone', 'Email', 'Source', 'Cost (INR)', 'Status', 'Notes'];
    const lines = [
      header.map(csvCell).join(','),
      ...visible.map((l) =>
        [l.name, l.phone, l.email || '', l.source, l.costInr ?? '', l.status, l.notes || '']
          .map(csvCell)
          .join(',')
      ),
    ];
    const blob = new Blob(['\uFEFF' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'My-Leads-Inbox.csv';
    a.click();
    URL.revokeObjectURL(url);
  }

  const totalCount = leads.length;
  const newCount = leads.filter((l) => l.status === 'new').length;
  const calledCount = leads.filter((l) => l.status === 'called' || l.status === 'qualified').length;
  const convertedCount = leads.filter((l) => l.status === 'converted').length;

  return (
    <div className="space-y-6">
      {/* KPIs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="rounded-2xl bg-white border border-[#E2E8F0] p-4">
          <p className="text-[10px] font-mono uppercase text-[#64748B]">Total Leads</p>
          <p className="text-2xl font-bold font-mono text-[#0F172A] mt-1 tabular-nums">{totalCount}</p>
        </div>
        <div className="rounded-2xl bg-white border border-[#E2E8F0] p-4">
          <p className="text-[10px] font-mono uppercase text-[#0891B2]">New</p>
          <p className="text-2xl font-bold font-mono text-[#0891B2] mt-1 tabular-nums">{newCount}</p>
        </div>
        <div className="rounded-2xl bg-white border border-[#E2E8F0] p-4">
          <p className="text-[10px] font-mono uppercase text-amber-700">Called / Qualified</p>
          <p className="text-2xl font-bold font-mono text-amber-700 mt-1 tabular-nums">{calledCount}</p>
        </div>
        <div className="rounded-2xl bg-white border border-[#E2E8F0] p-4">
          <p className="text-[10px] font-mono uppercase text-emerald-700">Converted</p>
          <p className="text-2xl font-bold font-mono text-emerald-700 mt-1 tabular-nums">{convertedCount}</p>
        </div>
      </div>

      {/* Filter & Export */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {(['all', ...STATUS_OPTIONS] as const).map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setFilterStatus(st)}
              className={`rounded-full px-3 py-1 text-xs font-medium capitalize border cursor-pointer ${
                filterStatus === st
                  ? 'bg-[#0F172A] border-[#0F172A] text-white'
                  : 'bg-white border-[#E2E8F0] text-[#475569] hover:border-[#0891B2]'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
        {visible.length > 0 && (
          <button
            type="button"
            onClick={handleExportCsv}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-white hover:border-[#0891B2] px-3 py-1.5 text-xs font-semibold text-[#0F172A] cursor-pointer"
          >
            <Download className="w-3.5 h-3.5 text-[#0891B2]" /> Export CSV
          </button>
        )}
      </div>

      {/* List */}
      {visible.length === 0 ? (
        <div className="rounded-2xl bg-white border border-[#E2E8F0] p-8 text-center text-xs text-[#64748B]">
          No leads in this view yet. Leads generated from your website, Meta Ads, or Google Ads appear here automatically once assigned by your team.
        </div>
      ) : (
        <div className="space-y-3">
          {visible.map((lead) => {
            const waDigits = toWaDigits(lead.phone);
            return (
              <div
                key={lead.id}
                className="rounded-2xl bg-white border border-[#E2E8F0] p-4 space-y-3"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-sm font-semibold text-[#0F172A]">{lead.name}</p>
                      <span className="rounded-full bg-cyan-50 border border-cyan-200 px-2 py-0.5 text-[10px] font-mono text-[#0891B2]">
                        {lead.source}
                      </span>
                      {typeof lead.costInr === 'number' && (
                        <span className="text-[10px] font-mono text-[#64748B]">
                          CPL ₹{lead.costInr.toLocaleString('en-IN')}
                        </span>
                      )}
                    </div>
                    <p className="text-xs font-mono text-[#475569] mt-0.5">
                      {lead.phone}
                      {lead.email ? ` · ${lead.email}` : ''}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <a
                      href={`tel:${lead.phone.replace(/[^\d+]/g, '')}`}
                      className="inline-flex items-center gap-1 rounded-lg border border-[#E2E8F0] hover:border-[#0891B2] px-2.5 py-1.5 text-[11px] font-semibold text-[#0F172A]"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#0891B2]" /> Call
                    </a>
                    {waDigits && (
                      <a
                        href={`https://wa.me/${waDigits}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-lg border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 px-2.5 py-1.5 text-[11px] font-semibold text-emerald-800"
                      >
                        <MessageCircle className="w-3.5 h-3.5" /> WhatsApp
                      </a>
                    )}
                    <select
                      aria-label={`Lead status for ${lead.name}`}
                      value={lead.status}
                      disabled={savingId === lead.id}
                      onChange={(e) =>
                        void saveLead(lead.id, {
                          status: e.target.value as ClientLeadRecord['status'],
                        })
                      }
                      className="h-8 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-2 text-xs font-medium text-[#0F172A] capitalize"
                    >
                      {STATUS_OPTIONS.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="text"
                    placeholder="Add call notes..."
                    value={lead.notes || ''}
                    onChange={(e) => {
                      const val = e.target.value;
                      setLeads((prev) =>
                        prev.map((l) => (l.id === lead.id ? { ...l, notes: val } : l))
                      );
                    }}
                    className="flex-1 h-9 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 text-xs text-[#0F172A] focus:border-[#0891B2] focus:outline-none"
                  />
                  <button
                    type="button"
                    disabled={savingId === lead.id}
                    onClick={() => void saveLead(lead.id, { notes: lead.notes || '' })}
                    className="inline-flex items-center justify-center gap-1.5 h-9 rounded-xl bg-[#0F172A] hover:bg-[#1E293B] px-3.5 text-xs font-semibold text-white disabled:opacity-60 cursor-pointer"
                  >
                    {savingId === lead.id ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <Save className="w-3.5 h-3.5" />
                    )}
                    Save Note
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

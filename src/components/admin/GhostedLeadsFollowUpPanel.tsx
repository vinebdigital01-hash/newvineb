'use client';

import React, { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  CheckCircle2,
  Copy,
  ExternalLink,
  Loader2,
  Mail,
  MessageCircle,
  Phone,
  Save,
  ShieldCheck,
} from 'lucide-react';
import { toast } from 'sonner';
import { PUBLIC_SERVICES } from '@/lib/agency-knowledge';
import type { AdminLead } from '@/lib/admin-data';
import { formatIstDate } from '@/lib/portal-format';

function normalizeWhatsappDigits(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (!digits) return '';
  if (digits.length === 10) return `91${digits}`;
  return digits;
}

function buildDefaultEmailSubject(lead: AdminLead, serviceWanted: string): string {
  const svc = serviceWanted.trim() || 'your digital project';
  return `Still planning ${svc}${lead.company ? ` for ${lead.company}` : ''}?`;
}

function buildDefaultEmailBody(lead: AdminLead, serviceWanted: string): string {
  const svc = serviceWanted.trim() || 'your digital project';
  return [
    `You reached out to us earlier about ${svc}. We never got to close the loop, so our team wanted to check in briefly.`,
    `If timing shifted or you had questions on budget, ownership, or deliverables, just reply with one line and we will send a clear scope and exact timeline.`,
    `No hard pitch, you can also test our live builds first at vinebdigital.com/projects before deciding.`,
  ].join('\n\n');
}

function buildDefaultWaMessage(lead: AdminLead, serviceWanted: string): string {
  const svc = serviceWanted.trim() || 'your digital project';
  const target = lead.company ? `${svc} (${lead.company})` : svc;
  return `Hi ${lead.name}, Neeraj here from Vine B Digital (Ghaziabad). You had reached out earlier regarding ${target}. Are you still planning this, or did the timeline shift? Happy to share a quick demo or exact quote if useful. Live work: https://vinebdigital.com/projects`;
}

function daysSince(iso?: string): number | null {
  if (!iso) return null;
  const ms = Date.parse(iso);
  if (Number.isNaN(ms)) return null;
  return Math.max(0, Math.floor((Date.now() - ms) / 86400000));
}

function GhostedLeadCard({ lead }: { lead: AdminLead }) {
  const router = useRouter();
  const initialService = lead.service?.trim() || 'Business Website & Growth';

  const [service, setService] = useState(initialService);
  const [phone, setPhone] = useState(lead.phone || '');
  const [notes, setNotes] = useState(lead.notes || '');
  const [expanded, setExpanded] = useState(false);

  const [emailSubject, setEmailSubject] = useState(() =>
    buildDefaultEmailSubject(lead, initialService)
  );
  const [emailBody, setEmailBody] = useState(() =>
    buildDefaultEmailBody(lead, initialService)
  );
  const [waText, setWaText] = useState(() =>
    buildDefaultWaMessage(lead, initialService)
  );
  const [approvedToSend, setApprovedToSend] = useState(false);

  const [savingMeta, setSavingMeta] = useState(false);
  const [sendingEmail, setSendingEmail] = useState(false);
  const [markingWa, setMarkingWa] = useState(false);

  const ageDays = daysSince(lead.lastFollowUpAt || lead.createdAt);
  const waDigits = normalizeWhatsappDigits(phone);
  const waHref = waDigits
    ? `https://wa.me/${waDigits}?text=${encodeURIComponent(waText)}`
    : '';
  const hasValidEmail = Boolean(lead.email && lead.email.includes('@'));

  function handleServiceUpdate(nextService: string) {
    setService(nextService);
    setEmailSubject(buildDefaultEmailSubject(lead, nextService));
    setEmailBody(buildDefaultEmailBody(lead, nextService));
    setWaText(buildDefaultWaMessage(lead, nextService));
  }

  async function saveDetails() {
    setSavingMeta(true);
    try {
      const res = await fetch(`/api/admin/leads/${encodeURIComponent(lead.id)}/follow-up`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          service: service.trim() || 'Digital Growth',
          phone: phone.trim(),
          notes: notes.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || 'Could not save lead details.');
        return;
      }
      toast.success('Service & contact details saved.');
      router.refresh();
    } catch {
      toast.error('Network error.');
    } finally {
      setSavingMeta(false);
    }
  }

  async function handleApproveAndSendEmail() {
    if (!approvedToSend) {
      toast.error('Tick the approval checkbox first before sending email.');
      return;
    }
    setSendingEmail(true);
    try {
      const res = await fetch(`/api/admin/leads/${encodeURIComponent(lead.id)}/follow-up`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          approved: true,
          service: service.trim() || 'Digital Growth',
          subject: emailSubject.trim(),
          body: emailBody.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.message || data.error || 'Email send failed.');
        return;
      }
      setApprovedToSend(false);
      toast.success(`Approved email sent to ${lead.email}.`);
      router.refresh();
    } catch {
      toast.error('Network error.');
    } finally {
      setSendingEmail(false);
    }
  }

  async function handleMarkWhatsappSent() {
    setMarkingWa(true);
    try {
      const res = await fetch(`/api/admin/leads/${encodeURIComponent(lead.id)}/follow-up`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          service: service.trim() || 'Digital Growth',
          phone: phone.trim(),
          markWhatsappSent: true,
        }),
      });
      if (!res.ok) {
        toast.error('Could not log WhatsApp follow-up.');
        return;
      }
      toast.success(`WhatsApp follow-up logged for ${lead.name}.`);
      router.refresh();
    } catch {
      toast.error('Network error.');
    } finally {
      setMarkingWa(false);
    }
  }

  return (
    <div className="rounded-2xl bg-[#0B0F1A] border border-white/10 p-5 space-y-4">
      {/* Top Row: Lead Identity, Exact Number & Follow-Up History */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-sm font-bold text-white">{lead.name}</h3>
            {lead.company && (
              <span className="text-xs text-[#94A3B8]">({lead.company})</span>
            )}
            <span className="rounded-full bg-white/[0.06] border border-white/10 px-2 py-0.5 text-[10px] font-mono uppercase text-[#22D3EE]">
              {lead.stage}
            </span>
            {ageDays !== null && (
              <span
                className={`rounded-full border px-2 py-0.5 text-[10px] font-mono ${
                  ageDays >= 3
                    ? 'bg-amber-500/10 border-amber-500/30 text-amber-300'
                    : 'bg-white/[0.04] border-white/10 text-[#94A3B8]'
                }`}
              >
                {ageDays === 0 ? 'Today' : `${ageDays}d since activity`}
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-[#CBD5E1] pt-0.5">
            <span className="inline-flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-emerald-400" />
              <strong className="text-white select-all">{phone || 'No phone number'}</strong>
              {phone && (
                <button
                  type="button"
                  aria-label="Copy phone number"
                  onClick={async () => {
                    await navigator.clipboard.writeText(phone);
                    toast.success('Phone copied.');
                  }}
                  className="text-[#64748B] hover:text-white"
                >
                  <Copy className="w-3 h-3" />
                </button>
              )}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-[#22D3EE]" />
              <span className="select-all">{lead.email || 'No email'}</span>
            </span>
          </div>

          <p className="text-[11px] text-[#64748B] font-mono">
            Follow-ups sent: {lead.followUpCount ?? 0}
            {lead.lastFollowUpAt
              ? ` · Last: ${formatIstDate(lead.lastFollowUpAt)} via ${lead.lastFollowUpChannel || 'manual'}`
              : ' · No follow-up logged yet'}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="rounded-lg border border-white/15 bg-white/[0.04] hover:border-[#22D3EE] px-3.5 py-2 text-xs font-semibold text-white shrink-0"
        >
          {expanded ? 'Hide Follow-Up Composer' : 'Compose Email / WhatsApp'}
        </button>
      </div>

      {/* Inline Service Wanted & Contact Editor */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-2.5 items-end pt-2 border-t border-white/8">
        <div className="md:col-span-4 space-y-1">
          <label className="block text-[10px] font-mono uppercase text-[#64748B]">
            Service Wanted (Editable)
          </label>
          <select
            value={
              PUBLIC_SERVICES.some((s) => s.name === service) ? service : '__custom__'
            }
            onChange={(e) => {
              if (e.target.value !== '__custom__') handleServiceUpdate(e.target.value);
            }}
            className="w-full h-9 rounded-lg bg-[#06080F] border border-white/12 px-2.5 text-xs text-white"
          >
            {PUBLIC_SERVICES.map((s) => (
              <option key={s.slug} value={s.name}>
                {s.name}
              </option>
            ))}
            <option value="__custom__">Custom: {service}</option>
          </select>
        </div>
        <div className="md:col-span-3 space-y-1">
          <label className="block text-[10px] font-mono uppercase text-[#64748B]">
            Exact Phone / WA
          </label>
          <input
            type="text"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98XXXXXXXX"
            className="w-full h-9 rounded-lg bg-[#06080F] border border-white/12 px-2.5 text-xs font-mono text-white"
          />
        </div>
        <div className="md:col-span-3 space-y-1">
          <label className="block text-[10px] font-mono uppercase text-[#64748B]">
            Quick Note
          </label>
          <input
            type="text"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="e.g., Asked price then stopped replying"
            className="w-full h-9 rounded-lg bg-[#06080F] border border-white/12 px-2.5 text-xs text-white"
          />
        </div>
        <div className="md:col-span-2">
          <button
            type="button"
            disabled={savingMeta}
            onClick={saveDetails}
            className="w-full h-9 inline-flex items-center justify-center gap-1.5 rounded-lg border border-white/15 hover:border-[#22D3EE] text-xs font-medium text-[#CBD5E1] hover:text-white disabled:opacity-60"
          >
            {savingMeta ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
            Save
          </button>
        </div>
      </div>

      {/* Expandable Personalized Email (Approval-Gated) + WhatsApp Composer */}
      {expanded && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 pt-3 border-t border-white/10">
          {/* Email Follow-Up (Approval-Gated) */}
          <div className="rounded-xl bg-[#06080F] border border-[#22D3EE]/25 p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-semibold text-white flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-[#22D3EE]" /> Personalized Email
              </p>
              <span className="inline-flex items-center gap-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 px-2 py-0.5 text-[10px] font-mono text-[#22D3EE]">
                <ShieldCheck className="w-3 h-3" /> Approval-Gated
              </span>
            </div>

            <div className="space-y-1">
              <label className="block text-[10px] font-mono uppercase text-[#64748B]">Subject</label>
              <input
                type="text"
                value={emailSubject}
                onChange={(e) => setEmailSubject(e.target.value)}
                className="w-full h-9 rounded-lg bg-[#0B0F1A] border border-white/12 px-3 text-xs text-white"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-[10px] font-mono uppercase text-[#64748B]">
                Email Body (VB Logo + Branded Template Applied Automatically)
              </label>
              <textarea
                rows={5}
                value={emailBody}
                onChange={(e) => setEmailBody(e.target.value)}
                className="w-full rounded-lg bg-[#0B0F1A] border border-white/12 p-3 text-xs text-[#E2E8F0] leading-relaxed"
              />
            </div>

            <label className="flex items-start gap-2 text-[11px] text-[#CBD5E1] cursor-pointer">
              <input
                type="checkbox"
                checked={approvedToSend}
                onChange={(e) => setApprovedToSend(e.target.checked)}
                className="mt-0.5"
              />
              <span>
                I approve sending this exact follow-up email to{' '}
                <strong className="text-white">{lead.email || 'this lead'}</strong>. (No auto-emails ever send without approval.)
              </span>
            </label>

            <button
              type="button"
              disabled={!approvedToSend || !hasValidEmail || sendingEmail}
              onClick={handleApproveAndSendEmail}
              className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-[#2563EB] to-[#0891B2] py-2 text-xs font-semibold text-white disabled:opacity-40"
            >
              {sendingEmail ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Mail className="w-3.5 h-3.5" />
              )}
              Approve &amp; Send Email
            </button>
          </div>

          {/* WhatsApp Follow-Up */}
          <div className="rounded-xl bg-[#06080F] border border-emerald-500/25 p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-semibold text-white flex items-center gap-1.5">
                <MessageCircle className="w-3.5 h-3.5 text-emerald-400" /> Personalized WhatsApp
              </p>
              <span className="text-[10px] font-mono text-emerald-400">
                {waDigits ? `+${waDigits}` : 'Add number above'}
              </span>
            </div>

            <div className="space-y-1">
              <label className="block text-[10px] font-mono uppercase text-[#64748B]">
                Message Preview (Editable)
              </label>
              <textarea
                rows={6}
                value={waText}
                onChange={(e) => setWaText(e.target.value)}
                className="w-full rounded-lg bg-[#0B0F1A] border border-white/12 p-3 text-xs text-[#E2E8F0] leading-relaxed"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={async () => {
                  await navigator.clipboard.writeText(waText);
                  toast.success('WhatsApp message copied.');
                }}
                className="flex-1 min-w-[110px] inline-flex items-center justify-center gap-1.5 rounded-lg border border-white/15 py-2 text-xs font-medium text-[#CBD5E1] hover:text-white"
              >
                <Copy className="w-3.5 h-3.5" /> Copy Text
              </button>
              {waHref ? (
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 min-w-[140px] inline-flex items-center justify-center gap-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 py-2 text-xs font-semibold text-white"
                >
                  <ExternalLink className="w-3.5 h-3.5" /> Open WhatsApp
                </a>
              ) : (
                <span className="flex-1 min-w-[140px] inline-flex items-center justify-center rounded-lg bg-white/5 py-2 text-xs text-[#64748B]">
                  Phone Missing
                </span>
              )}
              <button
                type="button"
                disabled={markingWa}
                onClick={handleMarkWhatsappSent}
                className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg border border-emerald-500/40 bg-emerald-500/10 hover:bg-emerald-500/20 py-2 text-xs font-semibold text-emerald-300 disabled:opacity-60"
              >
                {markingWa ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <CheckCircle2 className="w-3.5 h-3.5" />
                )}
                Mark WhatsApp Follow-Up Sent
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function GhostedLeadsFollowUpPanel({ leads }: { leads: AdminLead[] }) {
  const [filter, setFilter] = useState<'ghosted' | 'active' | 'all'>('ghosted');

  const filtered = useMemo(() => {
    return leads
      .filter((lead) => {
        if (filter === 'all') return true;
        if (lead.stage === 'won') return false;
        if (filter === 'active') return lead.stage === 'new' || lead.stage === 'contacted';
        const age = daysSince(lead.lastFollowUpAt || lead.createdAt);
        return (age === null || age >= 3) || lead.stage === 'lost' || lead.stage === 'contacted';
      })
      .sort((a, b) => (a.lastFollowUpAt || a.createdAt || '').localeCompare(b.lastFollowUpAt || b.createdAt || ''));
  }, [leads, filter]);

  return (
    <section className="space-y-4 pt-6 border-t border-white/10">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#22D3EE] flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5" /> Approval-Gated Outreach Queue
          </p>
          <h2 className="text-xl font-bold text-white mt-0.5">
            Ghosted Leads Follow-Up ({filtered.length})
          </h2>
          <p className="text-xs text-[#64748B] mt-1">
            Set the service each lead wanted, inspect their exact WhatsApp number and personalized message, and send emails only after you explicitly approve.
          </p>
        </div>

        <div className="flex items-center gap-1.5">
          {[
            { id: 'ghosted' as const, label: 'Ghosted / 3d+' },
            { id: 'active' as const, label: 'New & Contacted' },
            { id: 'all' as const, label: 'All Leads' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`rounded-lg px-3 py-1.5 text-[11px] font-mono border transition-colors ${
                filter === tab.id
                  ? 'bg-[#22D3EE]/15 border-[#22D3EE]/40 text-[#22D3EE]'
                  : 'bg-[#0B0F1A] border-white/10 text-[#94A3B8] hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl bg-[#0B0F1A] border border-white/8 p-8 text-center text-xs text-[#64748B]">
          No leads in this filter right now. Switch to &quot;All Leads&quot; to follow up manually.
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((lead) => (
            <GhostedLeadCard key={lead.id} lead={lead} />
          ))}
        </div>
      )}
    </section>
  );
}

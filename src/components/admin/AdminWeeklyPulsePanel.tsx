'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { CalendarClock, Check, Copy, Loader2, MessageCircle, Send } from 'lucide-react';
import { toast } from 'sonner';
import type { AdminCompany, AdminProject } from '@/lib/admin-data';

function formatIstDate(iso?: string): string {
  if (!iso) return 'N/A';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return 'N/A';
  return new Intl.DateTimeFormat('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    timeZone: 'Asia/Kolkata',
  }).format(d);
}

const STAGE_DEFAULT_PCT: Record<string, number> = {
  Discovery: 15,
  Design: 35,
  Development: 65,
  Review: 85,
  Live: 100,
};

function toWaDigits(phone?: string): string | null {
  if (!phone) return null;
  const digits = phone.replace(/[^\d]/g, '');
  if (digits.length < 10) return null;
  return digits.length === 10 ? `91${digits}` : digits;
}

function buildLocalWaText(project: AdminProject, company?: AdminCompany): string {
  const pct =
    typeof project.progressPct === 'number'
      ? Math.max(0, Math.min(100, Math.round(project.progressPct)))
      : (STAGE_DEFAULT_PCT[project.stage] ?? 15);
  const rem = Math.max(0, 100 - pct);
  const recipient = company?.contactPerson || company?.name || 'there';
  const done = (project.completedDeliverables || []).slice(0, 3);
  const next = (project.remainingDeliverables || []).slice(0, 3);

  return [
    `Hi ${recipient}, here is your Weekly Pulse for *${project.name}*:`,
    `Stage: ${project.stage} | Progress: ${pct}% done (${rem}% remaining)`,
    project.progressNote?.trim() ? `Update: ${project.progressNote.trim()}` : '',
    done.length > 0 ? `Done: ${done.join(', ')}` : '',
    next.length > 0 ? `Next: ${next.join(', ')}` : '',
    `Live workspace: https://vinebdigital.com/portal/projects`,
    `- Vine B Digital Team`,
  ]
    .filter(Boolean)
    .join('\n');
}

interface AdminWeeklyPulsePanelProps {
  projects: AdminProject[];
  companies: AdminCompany[];
}

export function AdminWeeklyPulsePanel({ projects, companies }: AdminWeeklyPulsePanelProps) {
  const router = useRouter();
  const companyMap = new Map(companies.map((c) => [c.id, c]));
  const [sendingId, setSendingId] = useState<string | null>(null);
  const [sendingAll, setSendingAll] = useState(false);
  const [confirmAll, setConfirmAll] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const activeProjects = projects.filter((p) => {
    const pct =
      typeof p.progressPct === 'number'
        ? p.progressPct
        : (STAGE_DEFAULT_PCT[p.stage] ?? 15);
    return !(p.stage === 'Live' && pct >= 100);
  });

  async function handleCopyWa(project: AdminProject) {
    const company = companyMap.get(project.companyId);
    const text = buildLocalWaText(project, company);
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(project.id);
      toast.success('WhatsApp Weekly Pulse copied.');
      setTimeout(() => setCopiedId((prev) => (prev === project.id ? null : prev)), 2000);
    } catch {
      toast.error('Could not copy to clipboard.');
    }
  }

  async function handleSendOne(projectId: string) {
    setSendingId(projectId);
    try {
      const res = await fetch('/api/admin/projects/weekly-pulse', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ projectId }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        sentCount?: number;
        results?: { sent?: boolean; skippedReason?: string }[];
        error?: string;
      };
      if (!res.ok || !data.ok) {
        toast.error(data.error || 'Could not send Weekly Pulse.');
        return;
      }
      const first = data.results?.[0];
      if (first?.sent) {
        toast.success('Weekly Pulse email sent & portal notified.');
      } else {
        toast.error(`Skipped: ${first?.skippedReason || 'check client email / Resend key'}`);
      }
      router.refresh();
    } catch {
      toast.error('Network error while sending pulse.');
    } finally {
      setSendingId(null);
    }
  }

  async function handleSendAll() {
    setSendingAll(true);
    try {
      const res = await fetch('/api/admin/projects/weekly-pulse', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sendAll: true }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        sentCount?: number;
        results?: { sent?: boolean }[];
        error?: string;
      };
      if (!res.ok || !data.ok) {
        toast.error(data.error || 'Could not send Weekly Pulses.');
        return;
      }
      toast.success(`Sent ${data.sentCount || 0} Weekly Pulse email(s).`);
      setConfirmAll(false);
      router.refresh();
    } catch {
      toast.error('Network error while running Weekly Pulse.');
    } finally {
      setSendingAll(false);
    }
  }

  return (
    <section
      id="weekly-pulse-section"
      className="scroll-mt-20 rounded-2xl bg-[#0B0F1A] border border-white/8 p-5 space-y-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#22D3EE] inline-flex items-center gap-1.5">
            <CalendarClock className="w-3.5 h-3.5" /> Friday Weekly Pulse Digest
          </p>
          <h2 className="text-base font-semibold text-white mt-0.5">
            One-click progress update emails &amp; WhatsApp summaries
          </h2>
          <p className="text-xs text-[#64748B] mt-0.5">
            Auto-runs every Friday via the daily cron for active non-paused projects (5-day cooldown).
          </p>
        </div>

        {activeProjects.length > 0 && (
          <div className="flex items-center gap-2">
            {confirmAll ? (
              <>
                <span className="text-[11px] text-amber-300 font-mono">
                  Send to eligible ({activeProjects.length})?
                </span>
                <button
                  type="button"
                  disabled={sendingAll}
                  onClick={() => void handleSendAll()}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#0891B2] hover:bg-[#06B6D4] px-3 py-1.5 text-xs font-semibold text-white disabled:opacity-60 cursor-pointer"
                >
                  {sendingAll && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  Confirm Send
                </button>
                <button
                  type="button"
                  disabled={sendingAll}
                  onClick={() => setConfirmAll(false)}
                  className="rounded-lg border border-white/10 px-2.5 py-1.5 text-xs text-[#94A3B8] hover:text-white cursor-pointer"
                >
                  Cancel
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmAll(true)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-[#2563EB] to-[#0891B2] px-3.5 py-2 text-xs font-semibold text-white hover:brightness-105 cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" /> Send All Weekly Pulses
              </button>
            )}
          </div>
        )}
      </div>

      {activeProjects.length === 0 ? (
        <p className="text-xs text-[#64748B]">All current projects are live at 100% or none are active yet.</p>
      ) : (
        <div className="divide-y divide-white/8 border-t border-white/8">
          {activeProjects.map((project) => {
            const company = companyMap.get(project.companyId);
            const pct =
              typeof project.progressPct === 'number'
                ? Math.max(0, Math.min(100, Math.round(project.progressPct)))
                : (STAGE_DEFAULT_PCT[project.stage] ?? 15);
            const waDigits = toWaDigits(company?.whatsapp || company?.phone);
            const waHref = waDigits
              ? `https://wa.me/${waDigits}?text=${encodeURIComponent(buildLocalWaText(project, company))}`
              : null;

            return (
              <div
                key={project.id}
                className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="min-w-0 space-y-0.5">
                  <p className="text-sm font-medium text-white truncate">
                    {project.name}{' '}
                    <span className="text-xs font-normal text-[#94A3B8]">
                      · {company?.name || project.companyName || 'Client'}
                    </span>
                  </p>
                  <p className="text-[11px] font-mono text-[#64748B]">
                    {project.stage} · {pct}% done ·{' '}
                    {project.lastWeeklyPulseAt
                      ? `Last sent ${formatIstDate(project.lastWeeklyPulseAt)}`
                      : 'Never sent'}
                    {company?.automationsPaused ? ' · Auto-paused' : ''}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => void handleCopyWa(project)}
                    className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/[0.03] hover:border-[#22D3EE] px-2.5 py-1.5 text-[11px] font-medium text-[#CBD5E1] cursor-pointer"
                  >
                    {copiedId === project.id ? (
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                    Copy WA
                  </button>
                  {waHref && (
                    <a
                      href={waHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg border border-emerald-500/30 bg-emerald-500/10 hover:bg-emerald-500/20 px-2.5 py-1.5 text-[11px] font-medium text-emerald-300"
                    >
                      <MessageCircle className="w-3.5 h-3.5" /> Open WA
                    </a>
                  )}
                  <button
                    type="button"
                    disabled={sendingId === project.id}
                    onClick={() => void handleSendOne(project.id)}
                    className="inline-flex items-center gap-1 rounded-lg bg-[#0891B2]/20 border border-[#0891B2]/40 hover:bg-[#0891B2]/30 px-2.5 py-1.5 text-[11px] font-semibold text-[#7DD3FC] disabled:opacity-60 cursor-pointer"
                  >
                    {sendingId === project.id ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <Send className="w-3.5 h-3.5" />
                    )}
                    Send Email
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}

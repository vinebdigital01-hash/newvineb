'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2, Play, Send } from 'lucide-react';
import { toast } from 'sonner';

export function RunAutomationsButton() {
  const router = useRouter();
  const [running, setRunning] = useState(false);

  async function handleRun() {
    setRunning(true);
    try {
      const res = await fetch('/api/cron/run-automations', { method: 'POST' });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || 'Automation run failed.');
        return;
      }
      toast.success(
        `Done: ${data.overdueMarked} overdue, ${data.remindersSent} invoice reminder(s), ${data.projectDripsSent || 0} balance drip(s), ${data.dripsSent || 0} lead drip(s).`
      );
      router.refresh();
    } catch {
      toast.error('Network error.');
    } finally {
      setRunning(false);
    }
  }

  return (
    <button
      type="button"
      disabled={running}
      onClick={handleRun}
      className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#0891B2] px-4 py-2 text-xs font-semibold text-white hover:opacity-95 disabled:opacity-60"
    >
      {running ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Play className="h-3.5 w-3.5" />}
      Run Automations Now
    </button>
  );
}

export function SendClientUpdateForm({
  companies,
}: {
  companies: { id: string; name: string; email?: string }[];
}) {
  const router = useRouter();
  const [companyId, setCompanyId] = useState(companies[0]?.id || '');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [sendEmail, setSendEmail] = useState(true);
  const [sending, setSending] = useState(false);

  if (companies.length === 0) return null;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!companyId || subject.trim().length < 3 || message.trim().length < 5) {
      toast.error('Enter subject and message.');
      return;
    }

    setSending(true);
    try {
      const res = await fetch('/api/admin/automations/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          companyId,
          subject: subject.trim(),
          message: message.trim(),
          sendEmail,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || 'Failed to send.');
        return;
      }
      toast.success(
        data.emailSent
          ? 'Portal notification + email delivered!'
          : 'Portal notification delivered!'
      );
      setSubject('');
      setMessage('');
      router.refresh();
    } catch {
      toast.error('Network error.');
    } finally {
      setSending(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl bg-[#0B0F1A] border border-white/8 p-5 space-y-4"
    >
      <div>
        <p className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#22D3EE]">
          Direct Broadcast
        </p>
        <h2 className="text-sm font-semibold text-white mt-0.5">
          Send Client Notification &amp; Email
        </h2>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="block text-[10px] font-mono uppercase text-[#64748B] mb-1">
            Client Company
          </label>
          <select
            value={companyId}
            onChange={(e) => setCompanyId(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-[#06080F] px-3 py-2 text-xs text-white focus:border-[#22D3EE] focus:outline-none"
          >
            {companies.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name} {c.email ? `(${c.email})` : ''}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-[10px] font-mono uppercase text-[#64748B] mb-1">
            Subject *
          </label>
          <input
            type="text"
            required
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="e.g. Monthly SEO Report Ready"
            className="w-full rounded-xl border border-white/10 bg-[#06080F] px-3 py-2 text-xs text-white focus:border-[#22D3EE] focus:outline-none"
          />
        </div>
      </div>
      <div>
        <label className="block text-[10px] font-mono uppercase text-[#64748B] mb-1">
          Message *
        </label>
        <textarea
          rows={3}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Write the update for your client..."
          className="w-full rounded-xl border border-white/10 bg-[#06080F] px-3 py-2 text-xs text-white focus:border-[#22D3EE] focus:outline-none"
        />
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <label className="inline-flex items-center gap-2 text-xs text-[#94A3B8] cursor-pointer">
          <input
            type="checkbox"
            checked={sendEmail}
            onChange={(e) => setSendEmail(e.target.checked)}
            className="rounded border-white/20 bg-[#06080F]"
          />
          Also send email via Resend
        </label>
        <button
          type="submit"
          disabled={sending}
          className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#0891B2] px-4 py-2 text-xs font-semibold text-white hover:opacity-95 disabled:opacity-50"
        >
          {sending ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Send className="h-3.5 w-3.5" />}
          Send Update
        </button>
      </div>
    </form>
  );
}

export function CompanyAutomationToggles({
  companies,
}: {
  companies: { id: string; name: string; email?: string; automationsPaused?: boolean }[];
}) {
  const router = useRouter();
  const [busyId, setBusyId] = useState<string | null>(null);

  async function toggle(companyId: string, nextPaused: boolean) {
    setBusyId(companyId);
    try {
      const res = await fetch('/api/admin/automations/toggle', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ companyId, automationsPaused: nextPaused }),
      });
      if (!res.ok) {
        toast.error('Failed to update toggle.');
        return;
      }
      toast.success(nextPaused ? 'Automations paused for client.' : 'Automations resumed.');
      router.refresh();
    } catch {
      toast.error('Network error.');
    } finally {
      setBusyId(null);
    }
  }

  return (
    <div className="rounded-2xl bg-[#0B0F1A] border border-white/8 overflow-hidden">
      <div className="px-5 py-4 border-b border-white/8">
        <h2 className="text-sm font-semibold text-white">Per-Client Reminder Toggles</h2>
        <p className="text-xs text-[#64748B] mt-0.5">
          Pause automated invoice email reminders for specific clients when needed.
        </p>
      </div>
      <div className="divide-y divide-white/8">
        {companies.length === 0 ? (
          <p className="py-6 text-center text-xs text-[#64748B]">No client companies yet.</p>
        ) : (
          companies.map((c) => {
            const paused = Boolean(c.automationsPaused);
            return (
              <div
                key={c.id}
                className="px-5 py-3 flex items-center justify-between gap-4 text-xs"
              >
                <div className="min-w-0">
                  <p className="font-semibold text-white truncate">{c.name}</p>
                  {c.email && <p className="text-[11px] text-[#64748B] truncate">{c.email}</p>}
                </div>
                <button
                  type="button"
                  disabled={busyId === c.id}
                  onClick={() => toggle(c.id, !paused)}
                  className={`shrink-0 rounded-lg px-3 py-1.5 text-[11px] font-mono uppercase transition ${
                    paused
                      ? 'bg-amber-500/15 text-amber-300 border border-amber-500/30 hover:bg-amber-500/25'
                      : 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 hover:bg-emerald-500/25'
                  }`}
                >
                  {busyId === c.id ? 'Saving...' : paused ? 'Paused' : 'Active'}
                </button>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

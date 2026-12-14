import { redirect } from 'next/navigation';
import { requireAdminSession } from '@/lib/auth';
import {
  canAccessAdminSection,
  getAdminAutomationLogs,
  getAdminCompanies,
} from '@/lib/admin-data';
import { formatIstDate } from '@/lib/portal-data';
import { AdminShell } from '@/components/admin/AdminShell';
import {
  RunAutomationsButton,
  SendClientUpdateForm,
} from '@/components/admin/AdminAutomationsClient';

function StatusChip({ label, active }: { label: string; active: boolean }) {
  return (
    <div className="rounded-xl bg-[#0B0F1A] border border-white/8 px-4 py-3 flex items-center justify-between gap-3">
      <span className="text-xs font-medium text-white">{label}</span>
      <span
        className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-mono uppercase ${
          active
            ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
            : 'bg-slate-800 text-slate-400 border border-white/10'
        }`}
      >
        {active ? 'Connected' : 'Pending Env'}
      </span>
    </div>
  );
}

export default async function AdminAutomationsPage() {
  const user = await requireAdminSession();
  if (!canAccessAdminSection(user.role, 'automations')) {
    redirect('/admin/dashboard');
  }

  const [logs, companies] = await Promise.all([
    getAdminAutomationLogs(),
    getAdminCompanies(),
  ]);

  const resendReady = Boolean(process.env.RESEND_API_KEY);
  const telegramReady = Boolean(
    process.env.TELEGRAM_BOT_TOKEN && process.env.TELEGRAM_CHAT_ID
  );
  const whatsappReady = Boolean(
    process.env.WHATSAPP_CLOUD_TOKEN && process.env.WHATSAPP_PHONE_NUMBER_ID
  );
  const cronReady = Boolean(process.env.CRON_SECRET);

  return (
    <AdminShell userName={user.name || user.email} userRole={user.role}>
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#22D3EE]">
              Email, Telegram &amp; Daily Cron
            </p>
            <h1 className="text-2xl font-bold text-white mt-1">Automations Control</h1>
          </div>
          <RunAutomationsButton />
        </div>

        {/* Channel Status */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <StatusChip label="Resend Email" active={resendReady} />
          <StatusChip label="Telegram Bot Alerts" active={telegramReady} />
          <StatusChip label="Daily Cron Secret" active={cronReady} />
          <StatusChip label="WhatsApp Cloud API" active={whatsappReady} />
        </div>

        {/* Send Update Form */}
        <SendClientUpdateForm
          companies={companies.map((c) => ({ id: c.id, name: c.name, email: c.email }))}
        />

        {/* Execution Logs */}
        <div className="rounded-2xl bg-[#0B0F1A] border border-white/8 overflow-hidden">
          <div className="px-5 py-4 border-b border-white/8">
            <h2 className="text-sm font-semibold text-white">Recent Automation Runs</h2>
            <p className="text-xs text-[#64748B] mt-0.5">
              Scheduled twice daily at 9:30 AM &amp; 6:30 PM IST via GitHub Actions, or triggered manually above.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-white/8 font-mono uppercase text-[10px] text-[#64748B]">
                  <th className="py-3 px-4">Run At</th>
                  <th className="py-3 px-4">Triggered By</th>
                  <th className="py-3 px-4 text-right">Overdue Marked</th>
                  <th className="py-3 px-4 text-right">Reminders Sent</th>
                  <th className="py-3 px-4 text-right">UTR Digests</th>
                  <th className="py-3 px-4">Errors</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/8">
                {logs.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-8 text-center text-[#64748B]">
                      No automation runs logged yet. Click &ldquo;Run Automations Now&rdquo; to test.
                    </td>
                  </tr>
                ) : (
                  logs.map((log) => (
                    <tr key={log.id} className="hover:bg-white/[0.02]">
                      <td className="py-3 px-4 font-mono text-[#94A3B8]">
                        {formatIstDate(log.runAt)}
                      </td>
                      <td className="py-3 px-4 font-mono text-white">{log.triggeredBy}</td>
                      <td className="py-3 px-4 text-right font-mono text-white tabular-nums">
                        {log.overdueMarked}
                      </td>
                      <td className="py-3 px-4 text-right font-mono text-[#22D3EE] tabular-nums">
                        {log.remindersSent}
                      </td>
                      <td className="py-3 px-4 text-right font-mono text-white tabular-nums">
                        {log.pendingUtrsNotified}
                      </td>
                      <td className="py-3 px-4 text-xs text-red-400">
                        {log.errors.length > 0 ? log.errors.join(', ') : 'None'}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AdminShell>
  );
}

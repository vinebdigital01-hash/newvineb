import { redirect } from 'next/navigation';
import { requireAdminSession } from '@/lib/auth';
import {
  canAccessAdminSection,
  getAdminAutomationLogs,
  getAdminCompanies,
  getAdminEmailLogs,
} from '@/lib/admin-data';
import { formatIstDate } from '@/lib/portal-data';
import { AdminShell } from '@/components/admin/AdminShell';
import {
  CompanyAutomationToggles,
  RunAutomationsButton,
  SendClientUpdateForm,
} from '@/components/admin/AdminAutomationsClient';
import { AdminWhatsAppSender } from '@/components/admin/AdminWhatsAppSender';
import { getAdminWhatsAppLogs } from '@/lib/tier-data';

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

  const [logs, emailLogs, companies, waLogs] = await Promise.all([
    getAdminAutomationLogs(),
    getAdminEmailLogs(),
    getAdminCompanies(),
    getAdminWhatsAppLogs(),
  ]);

  const resendReady = Boolean(process.env.RESEND_API_KEY);
  const telegramReady = Boolean(
    process.env.TELEGRAM_BOT_TOKEN && process.env.TELEGRAM_CHAT_ID
  );
  const whatsappReady = Boolean(
    process.env.WHATSAPP_CLOUD_TOKEN && process.env.WHATSAPP_PHONE_NUMBER_ID
  );
  const razorpayReady = Boolean(process.env.RAZORPAY_WEBHOOK_SECRET);
  const cronReady = Boolean(process.env.CRON_SECRET);

  return (
    <AdminShell userName={user.name || user.email} userRole={user.role}>
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#22D3EE]">
              Email, Telegram &amp; Lead Drip
            </p>
            <h1 className="text-2xl font-bold text-white mt-1">Automations Control</h1>
          </div>
          <RunAutomationsButton />
        </div>

        {/* Channel Status */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          <StatusChip label="Resend Email + Drip" active={resendReady} />
          <StatusChip label="Telegram Bot Alerts" active={telegramReady} />
          <StatusChip label="Daily Cron Secret" active={cronReady} />
          <StatusChip label="WhatsApp Cloud API" active={whatsappReady} />
          <StatusChip label="Razorpay AutoPay" active={razorpayReady} />
        </div>

        <AdminWhatsAppSender configured={whatsappReady} />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          <SendClientUpdateForm
            companies={companies.map((c) => ({ id: c.id, name: c.name, email: c.email }))}
          />
          <CompanyAutomationToggles
            companies={companies.map((c) => ({
              id: c.id,
              name: c.name,
              email: c.email,
              automationsPaused: c.automationsPaused,
            }))}
          />
        </div>

        {/* Automation Runs */}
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
                  <th className="py-3 px-4 text-right">Overdue</th>
                  <th className="py-3 px-4 text-right">Reminders</th>
                  <th className="py-3 px-4 text-right">Lead Drips</th>
                  <th className="py-3 px-4 text-right">UTR Digests</th>
                  <th className="py-3 px-4">Errors</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/8">
                {logs.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="py-8 text-center text-[#64748B]">
                      No automation runs logged yet.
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
                      <td className="py-3 px-4 text-right font-mono text-emerald-400 tabular-nums">
                        {log.dripsSent}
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

        {/* Email Delivery Log */}
        <div className="rounded-2xl bg-[#0B0F1A] border border-white/8 overflow-hidden">
          <div className="px-5 py-4 border-b border-white/8">
            <h2 className="text-sm font-semibold text-white">Email Delivery Log (email_log)</h2>
            <p className="text-xs text-[#64748B] mt-0.5">
              Tracks invoice reminders, Day 1/3/7 lead drips, and manual broadcasts.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-white/8 font-mono uppercase text-[10px] text-[#64748B]">
                  <th className="py-3 px-4">Sent At</th>
                  <th className="py-3 px-4">Recipient</th>
                  <th className="py-3 px-4">Template</th>
                  <th className="py-3 px-4">Subject</th>
                  <th className="py-3 px-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/8">
                {emailLogs.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="py-8 text-center text-[#64748B]">
                      No email deliveries logged yet.
                    </td>
                  </tr>
                ) : (
                  emailLogs.map((e) => (
                    <tr key={e.id} className="hover:bg-white/[0.02]">
                      <td className="py-3 px-4 font-mono text-[#94A3B8]">
                        {formatIstDate(e.createdAt)}
                      </td>
                      <td className="py-3 px-4 font-mono text-white">{e.to}</td>
                      <td className="py-3 px-4 font-mono text-[#22D3EE]">{e.template}</td>
                      <td className="py-3 px-4 text-[#CBD5E1] max-w-xs truncate">{e.subject}</td>
                      <td className="py-3 px-4 font-mono uppercase">
                        <span
                          className={
                            e.status === 'sent'
                              ? 'text-emerald-400'
                              : e.status === 'failed'
                              ? 'text-red-400'
                              : 'text-amber-400'
                          }
                        >
                          {e.status}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
        {/* WhatsApp Delivery Log */}
        <div className="rounded-2xl bg-[#0B0F1A] border border-white/8 overflow-hidden">
          <div className="px-5 py-4 border-b border-white/8">
            <h2 className="text-sm font-semibold text-white">WhatsApp Template Log (whatsapp_log)</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-white/8 font-mono uppercase text-[10px] text-[#64748B]">
                  <th className="py-3 px-4">Sent At</th>
                  <th className="py-3 px-4">Phone</th>
                  <th className="py-3 px-4">Template</th>
                  <th className="py-3 px-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/8">
                {waLogs.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="py-6 text-center text-[#64748B]">
                      No WhatsApp templates logged yet.
                    </td>
                  </tr>
                ) : (
                  waLogs.map((w) => (
                    <tr key={w.id}>
                      <td className="py-2.5 px-4 font-mono text-[#94A3B8]">{formatIstDate(w.createdAt)}</td>
                      <td className="py-2.5 px-4 font-mono text-white">{w.toPhone}</td>
                      <td className="py-2.5 px-4 font-mono text-[#22D3EE]">{w.templateName}</td>
                      <td className="py-2.5 px-4 font-mono uppercase text-[10px] text-[#CBD5E1]">{w.status}</td>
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

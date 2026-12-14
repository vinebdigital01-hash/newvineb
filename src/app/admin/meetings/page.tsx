import { redirect } from 'next/navigation';
import { requireAdminSession } from '@/lib/auth';
import {
  canAccessAdminSection,
  getAdminCompanies,
  getAdminMeetings,
} from '@/lib/admin-data';
import { formatIstDate } from '@/lib/portal-data';
import { AdminShell } from '@/components/admin/AdminShell';
import { ScheduleMeetingForm } from '@/components/admin/AdminMeetingsClient';

export default async function AdminMeetingsPage() {
  const user = await requireAdminSession();
  if (!canAccessAdminSection(user.role, 'meetings')) {
    redirect('/admin/dashboard');
  }

  const [meetings, companies] = await Promise.all([
    getAdminMeetings(),
    getAdminCompanies(),
  ]);

  return (
    <AdminShell userName={user.name || user.email} userRole={user.role}>
      <div className="space-y-6">
        <div>
          <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#22D3EE]">
            Cal.id Sync &amp; Manual Schedule
          </p>
          <h1 className="text-2xl font-bold text-white mt-1">Meetings</h1>
        </div>

        <ScheduleMeetingForm
          companies={companies.map((c) => ({ id: c.id, name: c.name }))}
        />

        <div className="rounded-2xl bg-[#0B0F1A] border border-white/8 divide-y divide-white/8">
          {meetings.length === 0 ? (
            <p className="p-8 text-center text-xs text-[#64748B]">No meetings logged yet.</p>
          ) : (
            meetings.map((m) => (
              <div key={m.id} className="p-4 flex items-center justify-between gap-4 text-xs">
                <div>
                  <p className="font-semibold text-white text-sm">{m.title}</p>
                  <p className="text-[#64748B]">{m.attendeeEmail || m.companyId || '-'}</p>
                </div>
                <span className="font-mono text-[#22D3EE]">{formatIstDate(m.scheduledAt)}</span>
              </div>
            ))
          )}
        </div>
      </div>
    </AdminShell>
  );
}

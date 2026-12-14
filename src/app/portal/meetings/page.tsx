import { Calendar, ExternalLink } from 'lucide-react';
import { requirePortalSession } from '@/lib/auth';
import { formatIstDate, getPortalCompany, getPortalMeetings } from '@/lib/portal-data';
import { SITE_CONFIG } from '@/lib/site-config';
import { PortalShell } from '@/components/portal/PortalShell';
import { StatusPill } from '@/components/ui/StatusPill';
import { EmptyState } from '@/components/ui/EmptyState';

export default async function PortalMeetingsPage() {
  const user = await requirePortalSession();
  const [company, meetings] = await Promise.all([
    getPortalCompany(user.companyId),
    getPortalMeetings(user.companyId),
  ]);

  return (
    <PortalShell userName={user.name || user.email} companyName={company?.name}>
      <div className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#0891B2]">
              Strategy &amp; Review Calls
            </p>
            <h1 className="text-2xl font-bold tracking-tight text-[#0F172A] mt-1">Meetings</h1>
          </div>
          <a
            href={SITE_CONFIG.calBookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#0891B2] px-4 py-2.5 text-xs font-semibold text-white hover:brightness-105"
          >
            Book Review Call <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        {meetings.length === 0 ? (
          <EmptyState
            icon={Calendar}
            title="No scheduled meetings yet"
            description="Book a strategy or sprint review call directly via Cal.id using the button above."
          />
        ) : (
          <div className="space-y-3">
            {meetings.map((m) => (
              <div
                key={m.id}
                className="rounded-2xl bg-white border border-[#E2E8F0] p-5 flex flex-wrap items-center justify-between gap-4"
              >
                <div>
                  <p className="text-sm font-semibold text-[#0F172A]">{m.title}</p>
                  <p className="text-xs font-mono text-[#64748B] mt-0.5">
                    {formatIstDate(m.scheduledAt)}
                  </p>
                  {m.notes && <p className="text-xs text-[#475569] mt-1">{m.notes}</p>}
                </div>
                <div className="flex items-center gap-3">
                  <StatusPill status={m.status || 'active'} />
                  {m.joinUrl && (
                    <a
                      href={m.joinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-xl border border-[#E2E8F0] px-3 py-1.5 text-xs font-medium text-[#0891B2] hover:border-[#0891B2]"
                    >
                      Join
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </PortalShell>
  );
}

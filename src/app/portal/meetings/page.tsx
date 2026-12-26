import { Calendar } from 'lucide-react';
import { requirePortalSession } from '@/lib/auth';
import { formatIstDate, getPortalCompany, getPortalMeetings } from '@/lib/portal-data';
import { SITE_CONFIG } from '@/lib/site-config';
import { PortalShell } from '@/components/portal/PortalShell';
import { EmbeddedBookingPanel } from '@/components/portal/EmbeddedBookingPanel';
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
        <div>
          <p className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#0891B2]">
            Strategy &amp; Review Calls
          </p>
          <h1 className="text-2xl font-bold tracking-tight text-[#0F172A] mt-1">Meetings</h1>
        </div>

        <EmbeddedBookingPanel
          calBookingUrl={SITE_CONFIG.calBookingUrl}
          userName={user.name || company?.contactPerson}
          userEmail={user.email}
          companyId={user.companyId}
        />

        {meetings.length === 0 ? (
          <EmptyState
            icon={Calendar}
            title="No scheduled meetings yet"
            description="Open the scheduler above to pick a review slot directly inside your portal."
          />
        ) : (
          <div className="space-y-3">
            {meetings.map((m) => (
              <div
                key={m.id}
                className="rounded-2xl bg-white border border-[#E2E8F0] p-5 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-4">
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
                        Join Call
                      </a>
                    )}
                  </div>
                </div>
                {m.recordingUrl && /^https?:\/\//i.test(m.recordingUrl) && (
                  <div className="pt-3 border-t border-[#E2E8F0]">
                    <p className="text-[11px] font-mono uppercase text-[#64748B] mb-2">
                      Call Recording
                    </p>
                    {/\.(mp4|webm|ogg)($|\?)/i.test(m.recordingUrl) ? (
                      <video controls src={m.recordingUrl} className="w-full max-h-[360px] rounded-xl bg-black" />
                    ) : (
                      <iframe
                        src={m.recordingUrl}
                        title={`${m.title} recording`}
                        className="w-full h-[320px] rounded-xl border border-[#E2E8F0]"
                        loading="lazy"
                      />
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </PortalShell>
  );
}

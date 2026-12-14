import Link from 'next/link';
import { Bell } from 'lucide-react';
import { requirePortalSession } from '@/lib/auth';
import { formatRelativeTime, getPortalCompany, getPortalNotifications } from '@/lib/portal-data';
import { PortalShell } from '@/components/portal/PortalShell';
import { MarkNotificationsReadButton } from '@/components/portal/MarkNotificationsReadButton';
import { EmptyState } from '@/components/ui/EmptyState';

export default async function PortalNotificationsPage() {
  const user = await requirePortalSession();
  const [company, notifications] = await Promise.all([
    getPortalCompany(user.companyId),
    getPortalNotifications(user.uid, user.companyId),
  ]);

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <PortalShell
      userName={user.name || user.email}
      companyName={company?.name}
      unreadCount={unreadCount}
    >
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#0891B2]">
              Activity Feed
            </p>
            <h1 className="text-2xl font-bold tracking-tight text-[#0F172A] mt-1">
              Notifications
            </h1>
          </div>
          <MarkNotificationsReadButton unreadCount={unreadCount} />
        </div>

        {notifications.length === 0 ? (
          <EmptyState
            icon={Bell}
            title="No notifications yet"
            description="Updates for new invoices, proposals, and project milestones appear here."
          />
        ) : (
          <div className="rounded-2xl bg-white border border-[#E2E8F0] divide-y divide-[#E2E8F0]">
            {notifications.map((n) => (
              <div
                key={n.id}
                className={`p-5 flex items-start justify-between gap-4 ${
                  !n.read ? 'bg-cyan-50/40' : ''
                }`}
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    {!n.read && (
                      <span className="h-2 w-2 rounded-full bg-[#0891B2] shrink-0" />
                    )}
                    <p className="text-sm font-semibold text-[#0F172A]">{n.title}</p>
                  </div>
                  <p className="text-xs text-[#64748B] mt-0.5">{n.body}</p>
                  {n.href && (
                    <Link
                      href={n.href}
                      className="inline-block mt-2 text-xs font-semibold text-[#0891B2] hover:underline"
                    >
                      Open details
                    </Link>
                  )}
                </div>
                <span className="text-[11px] font-mono text-[#64748B] shrink-0">
                  {formatRelativeTime(n.createdAt)}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </PortalShell>
  );
}

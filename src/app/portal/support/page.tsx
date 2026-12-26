import Link from 'next/link';
import { ArrowRight, LifeBuoy } from 'lucide-react';
import { requirePortalSession } from '@/lib/auth';
import { formatRelativeTime, getPortalCompany, getPortalTickets } from '@/lib/portal-data';
import { PortalShell } from '@/components/portal/PortalShell';
import { SupportTicketForm } from '@/components/portal/SupportTicketForm';
import { StatusPill } from '@/components/ui/StatusPill';
import { EmptyState } from '@/components/ui/EmptyState';

export default async function PortalSupportPage() {
  const user = await requirePortalSession();
  const [company, tickets] = await Promise.all([
    getPortalCompany(user.companyId),
    getPortalTickets(user.companyId),
  ]);

  return (
    <PortalShell userName={user.name || user.email} companyName={company?.name}>
      <div className="space-y-6">
        <div>
          <p className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#0891B2]">
            Case Handling &amp; Requests
          </p>
          <h1 className="text-2xl font-bold tracking-tight text-[#0F172A] mt-1">Support</h1>
        </div>

        <SupportTicketForm />

        {tickets.length === 0 ? (
          <EmptyState
            icon={LifeBuoy}
            title="No support tickets yet"
            description="Raise a request above anytime you need an update, bug fix, or campaign change."
          />
        ) : (
          <div className="rounded-2xl bg-white border border-[#E2E8F0] divide-y divide-[#E2E8F0]">
            {tickets.map((t) => (
              <Link
                key={t.id}
                href={`/portal/support/${t.id}`}
                className="p-5 flex flex-wrap items-center justify-between gap-3 hover:bg-slate-50 transition-colors"
              >
                <div>
                  <p className="text-sm font-semibold text-[#0F172A]">{t.subject}</p>
                  <p className="text-xs font-mono text-[#64748B] mt-0.5">
                    Priority: {t.priority} · Updated {formatRelativeTime(t.updatedAt)}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <StatusPill status={t.status} />
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#0891B2]">
                    Open Thread <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </PortalShell>
  );
}

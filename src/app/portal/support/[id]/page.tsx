import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { requirePortalSession } from '@/lib/auth';
import {
  formatRelativeTime,
  getPortalCompany,
  getPortalTicketById,
  getPortalTicketMessages,
} from '@/lib/portal-data';
import { PortalShell } from '@/components/portal/PortalShell';
import { TicketThreadClient } from '@/components/portal/TicketThreadClient';
import { StatusPill } from '@/components/ui/StatusPill';

export default async function PortalTicketDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const user = await requirePortalSession();
  const isStaff = ['owner', 'manager', 'developer'].includes(user.role);
  const ticket = await getPortalTicketById(user.companyId, id, isStaff);

  if (!ticket) {
    notFound();
  }

  const [company, messages] = await Promise.all([
    getPortalCompany(ticket.companyId),
    getPortalTicketMessages(ticket.id, ticket.companyId, isStaff),
  ]);

  return (
    <PortalShell userName={user.name || user.email} companyName={company?.name}>
      <div className="space-y-6 max-w-4xl">
        <Link
          href="/portal/support"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#64748B] hover:text-[#0F172A]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Support
        </Link>

        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#0891B2]">
              Support Thread · Priority: {ticket.priority}
            </p>
            <h1 className="text-2xl font-bold tracking-tight text-[#0F172A] mt-1">
              {ticket.subject}
            </h1>
            {ticket.updatedAt && (
              <p className="text-xs text-[#64748B] mt-0.5">
                Last updated {formatRelativeTime(ticket.updatedAt)}
              </p>
            )}
          </div>
          <StatusPill status={ticket.status} />
        </div>

        <TicketThreadClient ticketId={ticket.id} initialMessages={messages} />
      </div>
    </PortalShell>
  );
}

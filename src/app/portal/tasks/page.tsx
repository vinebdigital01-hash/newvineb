import { CheckSquare } from 'lucide-react';
import { requirePortalSession } from '@/lib/auth';
import { formatIstDate, getPortalCompany, getPortalTasks } from '@/lib/portal-data';
import { PortalShell } from '@/components/portal/PortalShell';
import { PortalTaskActions } from '@/components/portal/PortalTaskActions';
import { StatusPill } from '@/components/ui/StatusPill';
import { EmptyState } from '@/components/ui/EmptyState';

export default async function PortalTasksPage() {
  const user = await requirePortalSession();
  const [company, tasks] = await Promise.all([
    getPortalCompany(user.companyId),
    getPortalTasks(user.companyId),
  ]);

  return (
    <PortalShell userName={user.name || user.email} companyName={company?.name}>
      <div className="space-y-6">
        <div>
          <p className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#0891B2]">
            Client Action Items
          </p>
          <h1 className="text-2xl font-bold tracking-tight text-[#0F172A] mt-1">
            Tasks &amp; Approvals
          </h1>
        </div>

        {tasks.length === 0 ? (
          <EmptyState
            icon={CheckSquare}
            title="All caught up"
            description="Pending asset requests, design approvals, or content sign-offs appear here."
          />
        ) : (
          <div className="rounded-2xl bg-white border border-[#E2E8F0] divide-y divide-[#E2E8F0]">
            {tasks.map((t) => (
              <div key={t.id} className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <p className="text-sm font-semibold text-[#0F172A]">{t.title}</p>
                    <StatusPill status={t.status} />
                  </div>
                  {t.description && <p className="text-xs text-[#64748B]">{t.description}</p>}
                  {t.dueDate && (
                    <p className="text-[11px] font-mono text-[#64748B]">
                      Due {formatIstDate(t.dueDate)}
                    </p>
                  )}
                </div>
                <PortalTaskActions
                  taskId={t.id}
                  initialStatus={t.status}
                  approvedBy={t.approvedBy}
                  revisionNote={t.revisionNote}
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </PortalShell>
  );
}

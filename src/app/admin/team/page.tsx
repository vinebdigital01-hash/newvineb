import { redirect } from 'next/navigation';
import { requireAdminSession } from '@/lib/auth';
import { canAccessAdminSection, getAdminTeam } from '@/lib/admin-data';
import { AdminShell } from '@/components/admin/AdminShell';
import { TeamInviteForm } from '@/components/admin/AdminForms';

export default async function AdminTeamPage() {
  const user = await requireAdminSession();
  if (!canAccessAdminSection(user.role, 'team')) {
    redirect('/admin/dashboard');
  }

  const members = await getAdminTeam();

  return (
    <AdminShell userName={user.name || user.email} userRole={user.role}>
      <div className="space-y-6">
        <div>
          <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#22D3EE]">
            Role-Based Access Control
          </p>
          <h1 className="text-2xl font-bold text-white mt-1">Team &amp; Permissions</h1>
        </div>

        <TeamInviteForm />

        <div className="rounded-2xl bg-[#0B0F1A] border border-white/8 divide-y divide-white/8">
          {members.length === 0 ? (
            <p className="p-8 text-center text-xs text-[#64748B]">No team members found.</p>
          ) : (
            members.map((m) => (
              <div key={m.uid} className="p-4 flex items-center justify-between gap-4 text-xs">
                <div>
                  <p className="font-semibold text-white text-sm">{m.name}</p>
                  <p className="font-mono text-[#64748B]">{m.email}</p>
                </div>
                <span className="font-mono uppercase text-[10px] rounded bg-[#22D3EE]/10 text-[#22D3EE] px-2.5 py-1">
                  {m.role}
                </span>
              </div>
            ))
          )}
        </div>
      </div>
    </AdminShell>
  );
}

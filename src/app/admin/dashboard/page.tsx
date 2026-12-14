import { requireAdminSession } from '@/lib/auth';
import LogoutButton from '@/components/auth/LogoutButton';

export default async function AdminDashboardPage() {
  const user = await requireAdminSession();

  return (
    <main className="max-w-6xl mx-auto px-6 py-12 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#22D3EE]">
            Vine B Digital · Admin CRM
          </p>
          <h1 className="text-2xl font-bold text-white mt-1">
            Operations Console ({user.name || user.email})
          </h1>
          <p className="text-xs font-mono text-[#64748B] mt-1">
            Role: {user.role.toUpperCase()} · Session verified
          </p>
        </div>
        <LogoutButton redirectTo="/admin/login" dark />
      </div>

      <div className="rounded-2xl bg-[#0B0F1A] border border-white/10 p-6 text-sm text-[#94A3B8]">
        Phase 1 role-based authentication verified. Full Admin CRM modules (leads kanban, client
        onboarding wizard, projects, invoices, and team RBAC) arrive in Phase 3.
      </div>
    </main>
  );
}

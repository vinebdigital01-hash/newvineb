import { requirePortalSession } from '@/lib/auth';
import LogoutButton from '@/components/auth/LogoutButton';

export default async function PortalDashboardPage() {
  const user = await requirePortalSession();

  return (
    <main className="max-w-5xl mx-auto px-6 py-12 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E2E8F0] pb-6">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#0891B2]">
            Vine B Digital · Client Portal
          </p>
          <h1 className="text-2xl font-bold text-[#0F172A] mt-1">
            Welcome, {user.name || user.email}
          </h1>
          <p className="text-xs font-mono text-[#64748B] mt-1">
            Role: {user.role} {user.companyId ? `· Company: ${user.companyId}` : ''}
          </p>
        </div>
        <LogoutButton redirectTo="/portal/login" />
      </div>

      <div className="rounded-2xl bg-white border border-[#E2E8F0] p-6 text-sm text-[#475569]">
        Phase 1 authentication verified. Full Client Portal modules (services, projects, invoices,
        documents, and support) arrive in Phase 2.
      </div>
    </main>
  );
}

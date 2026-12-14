import { redirect } from 'next/navigation';
import { requireAdminSession } from '@/lib/auth';
import { canAccessAdminSection } from '@/lib/admin-data';
import { AdminShell } from '@/components/admin/AdminShell';

export default async function AdminDocumentsPage() {
  const user = await requireAdminSession();
  if (!canAccessAdminSection(user.role, 'documents')) {
    redirect('/admin/dashboard');
  }

  return (
    <AdminShell userName={user.name || user.email} userRole={user.role}>
      <div className="space-y-6">
        <div>
          <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#22D3EE]">
            Onboarding &amp; Legal
          </p>
          <h1 className="text-2xl font-bold text-white mt-1">Documents</h1>
        </div>
        <div className="rounded-2xl bg-[#0B0F1A] border border-white/8 p-8 text-sm text-[#94A3B8]">
          Onboarding letters, agreements, and welcome-kit dispatch engine connects in Phase 5.
        </div>
      </div>
    </AdminShell>
  );
}

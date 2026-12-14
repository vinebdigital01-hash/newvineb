import { redirect } from 'next/navigation';
import { requireAdminSession } from '@/lib/auth';
import { canAccessAdminSection } from '@/lib/admin-data';
import { AdminShell } from '@/components/admin/AdminShell';

export default async function AdminAutomationsPage() {
  const user = await requireAdminSession();
  if (!canAccessAdminSection(user.role, 'automations')) {
    redirect('/admin/dashboard');
  }

  return (
    <AdminShell userName={user.name || user.email} userRole={user.role}>
      <div className="space-y-6">
        <div>
          <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#22D3EE]">
            Email, WhatsApp &amp; Push
          </p>
          <h1 className="text-2xl font-bold text-white mt-1">Automations Control</h1>
        </div>
        <div className="rounded-2xl bg-[#0B0F1A] border border-white/8 p-8 text-sm text-[#94A3B8]">
          Template resend controls, per-client drip toggles, and Meta WhatsApp Cloud API logs
          activate in Phase 5.
        </div>
      </div>
    </AdminShell>
  );
}

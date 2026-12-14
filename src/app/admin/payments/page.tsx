import { redirect } from 'next/navigation';
import { requireAdminSession } from '@/lib/auth';
import { canAccessAdminSection } from '@/lib/admin-data';
import { AdminShell } from '@/components/admin/AdminShell';

export default async function AdminPaymentsPage() {
  const user = await requireAdminSession();
  if (!canAccessAdminSection(user.role, 'payments')) {
    redirect('/admin/dashboard');
  }

  return (
    <AdminShell userName={user.name || user.email} userRole={user.role}>
      <div className="space-y-6">
        <div>
          <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#22D3EE]">
            Reconciliation
          </p>
          <h1 className="text-2xl font-bold text-white mt-1">Payments</h1>
        </div>
        <div className="rounded-2xl bg-[#0B0F1A] border border-white/8 p-8 text-sm text-[#94A3B8]">
          Razorpay Orders, UPI QR, and webhook reconciliation activate in Phase 4.
        </div>
      </div>
    </AdminShell>
  );
}

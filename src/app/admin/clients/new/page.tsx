import { redirect } from 'next/navigation';
import { requireAdminSession } from '@/lib/auth';
import { canAccessAdminSection, getAdminLeads } from '@/lib/admin-data';
import { AdminShell } from '@/components/admin/AdminShell';
import { OnboardingWizard } from '@/components/admin/OnboardingWizard';

export default async function AdminNewClientPage({
  searchParams,
}: {
  searchParams: Promise<{ leadId?: string }>;
}) {
  const user = await requireAdminSession();
  if (!canAccessAdminSection(user.role, 'clients')) {
    redirect('/admin/dashboard');
  }

  const { leadId } = await searchParams;
  let prefill:
    | {
        leadId?: string;
        companyName?: string;
        contactPerson?: string;
        email?: string;
        phone?: string;
        source?: 'online-lead' | 'offline';
      }
    | undefined;

  if (leadId) {
    const leads = await getAdminLeads();
    const match = leads.find((l) => l.id === leadId);
    if (match) {
      prefill = {
        leadId: match.id,
        companyName: match.company || match.name,
        contactPerson: match.name,
        email: match.email,
        phone: match.phone,
        source: 'online-lead',
      };
    }
  }

  return (
    <AdminShell userName={user.name || user.email} userRole={user.role}>
      <div className="space-y-6">
        <div>
          <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#22D3EE]">
            Unified Onboarding
          </p>
          <h1 className="text-2xl font-bold text-white mt-1">
            Client Onboarding Wizard
          </h1>
          <p className="text-xs text-[#64748B] mt-1">
            Creates company record, service scope, initial project, first invoice, and portal invite.
          </p>
        </div>

        <OnboardingWizard prefill={prefill} />
      </div>
    </AdminShell>
  );
}

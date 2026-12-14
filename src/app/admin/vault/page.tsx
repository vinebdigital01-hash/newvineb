import { redirect } from 'next/navigation';
import { requireAdminSession } from '@/lib/auth';
import {
  canAccessAdminSection,
  getAdminCompanies,
  getAdminCredentials,
  getAdminVaultAccessLogs,
} from '@/lib/admin-data';
import { formatIstDate } from '@/lib/portal-data';
import { AdminShell } from '@/components/admin/AdminShell';
import { DecryptCredentialButton } from '@/components/admin/AdminVaultClient';

export default async function AdminVaultPage() {
  const user = await requireAdminSession();
  if (!canAccessAdminSection(user.role, 'vault')) {
    redirect('/admin/dashboard');
  }

  const [credentials, logs, companies] = await Promise.all([
    getAdminCredentials(),
    getAdminVaultAccessLogs(),
    getAdminCompanies(),
  ]);

  const companyNameMap = new Map(companies.map((c) => [c.id, c.name]));
  const masterKeyConfigured = Boolean(process.env.CREDENTIALS_MASTER_KEY);

  return (
    <AdminShell userName={user.name || user.email} userRole={user.role}>
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#22D3EE]">
              AES-256-GCM Owner-Only Decrypt
            </p>
            <h1 className="text-2xl font-bold text-white mt-1">Credential Vault</h1>
          </div>
          <span
            className={`rounded-full px-3 py-1 text-[10px] font-mono uppercase ${
              masterKeyConfigured
                ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                : 'bg-amber-500/15 text-amber-300 border border-amber-500/30'
            }`}
          >
            {masterKeyConfigured ? 'Master Key Active' : 'Set CREDENTIALS_MASTER_KEY in Vercel'}
          </span>
        </div>

        <div className="rounded-2xl bg-[#0B0F1A] border border-white/8 overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-white/8 font-mono uppercase text-[10px] text-[#64748B]">
                <th className="py-3 px-4">Company</th>
                <th className="py-3 px-4">Platform</th>
                <th className="py-3 px-4">Username</th>
                <th className="py-3 px-4">Secret (Audit Logged)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/8">
              {credentials.length === 0 ? (
                <tr>
                  <td colSpan={4} className="py-8 text-center text-[#64748B]">
                    No client credentials stored yet.
                  </td>
                </tr>
              ) : (
                credentials.map((cred) => (
                  <tr key={cred.id} className="hover:bg-white/[0.02]">
                    <td className="py-3 px-4 text-[#CBD5E1]">
                      {companyNameMap.get(cred.companyId) || cred.companyId}
                    </td>
                    <td className="py-3 px-4 font-semibold text-white">
                      {cred.label}
                      {cred.url && (
                        <span className="block text-[10px] font-normal text-[#64748B]">
                          {cred.url}
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-4 font-mono text-[#94A3B8]">{cred.username}</td>
                    <td className="py-3 px-4">
                      <DecryptCredentialButton
                        credentialId={cred.id}
                        maskedSecret={cred.maskedSecret}
                      />
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="rounded-2xl bg-[#0B0F1A] border border-white/8 overflow-hidden">
          <div className="px-5 py-4 border-b border-white/8">
            <h2 className="text-sm font-semibold text-white">Vault Decrypt Audit Log</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-white/8 font-mono uppercase text-[10px] text-[#64748B]">
                  <th className="py-3 px-4">Accessed At</th>
                  <th className="py-3 px-4">Actor</th>
                  <th className="py-3 px-4">Credential</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/8">
                {logs.length === 0 ? (
                  <tr>
                    <td colSpan={3} className="py-6 text-center text-[#64748B]">
                      No decrypt events recorded yet.
                    </td>
                  </tr>
                ) : (
                  logs.map((l) => (
                    <tr key={l.id}>
                      <td className="py-3 px-4 font-mono text-[#94A3B8]">
                        {formatIstDate(l.accessedAt)}
                      </td>
                      <td className="py-3 px-4 font-mono text-white">{l.actorEmail}</td>
                      <td className="py-3 px-4 text-[#22D3EE]">{l.label}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AdminShell>
  );
}

import Link from 'next/link';
import { Shield } from 'lucide-react';

export default function AdminLoginPage() {
  return (
    <main className="min-h-screen flex items-center justify-center px-6 py-16 bg-[#06080F] text-[#E2E8F0]">
      <div className="w-full max-w-md rounded-2xl bg-[#0B0F1A] border border-white/10 p-8 space-y-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.16em] text-[#22D3EE]">
            <Shield className="w-3.5 h-3.5" />
            <span>Vine B Digital · Admin CRM</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-white">
            Team Sign In
          </h1>
          <p className="text-sm text-[#64748B]">
            Role-based agency authentication and CRM workspace are being provisioned in Phase 1.
          </p>
        </div>

        <Link
          href="/"
          className="inline-flex items-center justify-center w-full rounded-xl border border-white/12 hover:border-[#22D3EE]/50 text-sm font-medium text-white py-2.5 transition-colors"
        >
          Back to vinebdigital.com
        </Link>
      </div>
    </main>
  );
}

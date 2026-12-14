import Link from 'next/link';
import { Lock } from 'lucide-react';

export default function PortalLoginPage() {
  return (
    <main className="min-h-screen flex items-center justify-center px-6 py-16 bg-[#F8FAFC] text-[#0F172A]">
      <div className="w-full max-w-md rounded-2xl bg-white border border-[#E2E8F0] shadow-[0_8px_24px_rgba(2,6,23,0.06)] p-8 space-y-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.16em] text-[#0891B2]">
            <Lock className="w-3.5 h-3.5" />
            <span>Vine B Digital · Client Portal</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-[#0F172A]">
            Client Sign In
          </h1>
          <p className="text-sm text-[#64748B]">
            Authentication and project dashboard are being provisioned in Phase 1.
          </p>
        </div>

        <div className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-4 text-xs text-[#475569] space-y-1">
          <p className="font-semibold text-[#0F172A]">Need immediate assistance?</p>
          <p>Reach your project team on hello@vinebdigital.com or +91 97174 66626.</p>
        </div>

        <Link
          href="/"
          className="inline-flex items-center justify-center w-full rounded-xl border border-[#E2E8F0] hover:border-[#0891B2] text-sm font-medium text-[#0F172A] py-2.5 transition-colors"
        >
          Back to vinebdigital.com
        </Link>
      </div>
    </main>
  );
}

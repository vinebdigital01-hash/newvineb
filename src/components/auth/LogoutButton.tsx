'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { LogOut } from 'lucide-react';
import { signOut } from 'firebase/auth';
import { getFirebaseAuth } from '@/lib/firebase';

export default function LogoutButton({
  redirectTo,
  dark = false,
}: {
  redirectTo: string;
  dark?: boolean;
}) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleLogout = async () => {
    setLoading(true);
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      const auth = getFirebaseAuth();
      if (auth) await signOut(auth);
    } finally {
      router.push(redirectTo);
      router.refresh();
    }
  };

  return (
    <button
      type="button"
      onClick={handleLogout}
      disabled={loading}
      className={
        dark
          ? 'inline-flex items-center gap-2 rounded-xl border border-white/12 hover:border-[#22D3EE]/50 px-4 py-2 text-xs font-medium text-white transition-colors disabled:opacity-60'
          : 'inline-flex items-center gap-2 rounded-xl border border-[#E2E8F0] hover:border-[#0891B2] px-4 py-2 text-xs font-medium text-[#0F172A] transition-colors disabled:opacity-60'
      }
    >
      <LogOut className="w-3.5 h-3.5" />
      {loading ? 'Signing out...' : 'Sign Out'}
    </button>
  );
}

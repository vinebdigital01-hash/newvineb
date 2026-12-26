'use client';

import { Suspense, useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { signInWithCustomToken } from 'firebase/auth';
import { AlertCircle, CheckCircle2, Loader2 } from 'lucide-react';
import { getFirebaseAuth } from '@/lib/firebase';

function MagicLinkAcceptInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get('token') || '';
  const [status, setStatus] = useState<'verifying' | 'ok' | 'error'>('verifying');
  const [message, setMessage] = useState('Verifying your one-tap sign-in link...');

  useEffect(() => {
    let active = true;
    async function run() {
      if (!token || !/^[a-f0-9]{64}$/.test(token)) {
        if (active) {
          setStatus('error');
          setMessage('This sign-in link is invalid or incomplete.');
        }
        return;
      }

      const auth = getFirebaseAuth();
      if (!auth) {
        if (active) {
          setStatus('error');
          setMessage('Authentication service is not configured.');
        }
        return;
      }

      try {
        const res = await fetch('/api/auth/magic-accept', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ token }),
        });
        const data = (await res.json().catch(() => ({}))) as {
          ok?: boolean;
          customToken?: string;
          message?: string;
        };
        if (!res.ok || !data.customToken) {
          if (active) {
            setStatus('error');
            setMessage(data.message || 'This sign-in link has expired or was already used.');
          }
          return;
        }

        const cred = await signInWithCustomToken(auth, data.customToken);
        const idToken = await cred.user.getIdToken();
        const sessionRes = await fetch('/api/auth/session', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ idToken, scope: 'portal' }),
        });
        if (!sessionRes.ok) {
          if (active) {
            setStatus('error');
            setMessage('Could not start your portal session. Please sign in again.');
          }
          return;
        }

        if (active) {
          setStatus('ok');
          setMessage('Signed in! Opening your portal...');
        }
        router.replace('/portal/dashboard');
        router.refresh();
      } catch {
        if (active) {
          setStatus('error');
          setMessage('Sign-in failed. Please request a fresh link.');
        }
      }
    }

    void run();
    return () => {
      active = false;
    };
  }, [token, router]);

  return (
    <div className="w-full max-w-md rounded-2xl bg-white border border-[#E2E8F0] shadow-[0_8px_24px_rgba(2,6,23,0.06)] p-8 text-center space-y-5">
      <div className="mx-auto w-11 h-11 rounded-xl bg-white border border-slate-200 flex items-center justify-center p-1 shadow-sm">
        <Image src="/images/vineb-mark.png" alt="Vine B Digital" width={32} height={32} className="w-8 h-8 object-contain" />
      </div>

      {status === 'verifying' && (
        <div className="space-y-3">
          <Loader2 className="w-7 h-7 animate-spin text-[#0891B2] mx-auto" />
          <h1 className="text-lg font-bold text-[#0F172A]">Signing you in</h1>
          <p className="text-sm text-[#64748B]">{message}</p>
        </div>
      )}

      {status === 'ok' && (
        <div className="space-y-3">
          <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
          <h1 className="text-lg font-bold text-[#0F172A]">Welcome back</h1>
          <p className="text-sm text-[#64748B]">{message}</p>
        </div>
      )}

      {status === 'error' && (
        <div className="space-y-4">
          <AlertCircle className="w-8 h-8 text-red-500 mx-auto" />
          <h1 className="text-lg font-bold text-[#0F172A]">Link unavailable</h1>
          <p className="text-sm text-[#64748B]">{message}</p>
          <Link
            href="/portal/login"
            className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-[#2563EB] to-[#0891B2] px-5 py-2.5 text-xs font-semibold text-white"
          >
            Back to Sign In
          </Link>
        </div>
      )}
    </div>
  );
}

export default function PortalMagicPage() {
  return (
    <main className="min-h-screen flex items-center justify-center px-6 py-16 bg-[#F8FAFC]">
      <Suspense fallback={<p className="text-sm text-[#64748B]">Loading...</p>}>
        <MagicLinkAcceptInner />
      </Suspense>
    </main>
  );
}

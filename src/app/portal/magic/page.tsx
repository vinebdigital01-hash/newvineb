'use client';

import { Suspense, useRef, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { signInWithCustomToken } from 'firebase/auth';
import { AlertCircle, ArrowRight, CheckCircle2, Loader2, ShieldCheck } from 'lucide-react';
import { getFirebaseAuth } from '@/lib/firebase';

function MagicLinkAcceptInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get('token') || '';
  const isTokenFormatValid = /^[a-f0-9]{64}$/.test(token);
  const submittedRef = useRef(false);

  const [status, setStatus] = useState<'ready' | 'verifying' | 'ok' | 'error'>(
    isTokenFormatValid ? 'ready' : 'error'
  );
  const [message, setMessage] = useState(
    isTokenFormatValid
      ? 'Click below to complete your passwordless sign-in to Vine B Digital Client Portal.'
      : 'This sign-in link is invalid or incomplete. Request a fresh link.'
  );

  // Consume single-use token only on explicit user click so email scanners,
  // link previewers, and tab reloads never burn the token before login.
  async function handleConfirmSignIn() {
    if (submittedRef.current || !isTokenFormatValid) return;
    submittedRef.current = true;

    const auth = getFirebaseAuth();
    if (!auth) {
      submittedRef.current = false;
      setStatus('error');
      setMessage('Authentication service is not configured.');
      return;
    }

    setStatus('verifying');
    setMessage('Verifying your one-tap sign-in link...');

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
        setStatus('error');
        setMessage(data.message || 'This sign-in link has expired or was already used.');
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
        setStatus('error');
        setMessage('Could not start your portal session. Please sign in again.');
        return;
      }

      setStatus('ok');
      setMessage('Signed in! Opening your portal...');
      router.replace('/portal/dashboard');
      router.refresh();
    } catch {
      setStatus('error');
      setMessage('Sign-in failed. Please request a fresh link.');
    }
  }

  return (
    <div className="w-full max-w-md rounded-2xl bg-white border border-[#E2E8F0] shadow-[0_8px_24px_rgba(2,6,23,0.06)] p-8 text-center space-y-5">
      <div className="mx-auto w-11 h-11 rounded-xl bg-white border border-slate-200 flex items-center justify-center p-1 shadow-sm">
        <Image src="/images/vineb-mark.png" alt="Vine B Digital" width={32} height={32} className="w-8 h-8 object-contain" />
      </div>

      {status === 'ready' && (
        <div className="space-y-4">
          <ShieldCheck className="w-8 h-8 text-[#0891B2] mx-auto" />
          <div className="space-y-1.5">
            <h1 className="text-lg font-bold text-[#0F172A]">Confirm your sign-in</h1>
            <p className="text-sm text-[#64748B]">{message}</p>
          </div>
          <button
            type="button"
            onClick={() => void handleConfirmSignIn()}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#0891B2] px-5 py-3 text-sm font-semibold text-white hover:brightness-105 transition cursor-pointer"
          >
            Continue to Client Portal <ArrowRight className="w-4 h-4" />
          </button>
          <p className="text-[11px] text-[#64748B]">
            This extra tap protects your link from email security scanners.
          </p>
        </div>
      )}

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

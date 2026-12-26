'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { Loader2, Lock, Mail, Shield } from 'lucide-react';
import { toast } from 'sonner';
import { getFirebaseAuth } from '@/lib/firebase';
import TurnstileWidget from '@/components/TurnstileWidget';

const loginSchema = z.object({
  email: z.string().trim().email('Enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

type LoginValues = z.infer<typeof loginSchema>;

interface AuthLoginFormProps {
  variant: 'portal' | 'admin';
  nextPath?: string;
}

export default function AuthLoginForm({ variant, nextPath }: AuthLoginFormProps) {
  const router = useRouter();
  const [turnstileToken, setTurnstileToken] = useState<string>('');
  const [serverError, setServerError] = useState<string | null>(null);
  const [mode, setMode] = useState<'password' | 'magic'>('password');
  const [magicEmail, setMagicEmail] = useState('');
  const [magicSending, setMagicSending] = useState(false);
  const [magicSentMsg, setMagicSentMsg] = useState<string | null>(null);
  const isPortal = variant === 'portal';

  const handleMagicLinkSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError(null);
    setMagicSentMsg(null);
    if (!magicEmail.trim() || !magicEmail.includes('@')) {
      setServerError('Enter a valid work email address.');
      return;
    }
    setMagicSending(true);
    try {
      const res = await fetch('/api/auth/magic-link', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: magicEmail.trim() }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; message?: string };
      if (!res.ok) {
        setServerError(data.message || 'Could not send link right now. Try password login.');
        return;
      }
      setMagicSentMsg(
        data.message || 'If an active portal account matches that email, a sign-in link has been sent.'
      );
      toast.success('Check your inbox for the 15-min sign-in link.');
    } catch {
      setServerError('Network error. Please retry.');
    } finally {
      setMagicSending(false);
    }
  };

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (values: LoginValues) => {
    setServerError(null);
    const auth = getFirebaseAuth();
    if (!auth) {
      setServerError('Authentication service is not configured yet.');
      return;
    }

    try {
      const credential = await signInWithEmailAndPassword(auth, values.email, values.password);
      const idToken = await credential.user.getIdToken();

      const res = await fetch('/api/auth/session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          idToken,
          turnstileToken: turnstileToken || undefined,
          scope: variant,
        }),
      });

      const data = (await res.json()) as { ok?: boolean; redirectTo?: string; error?: string };
      if (!res.ok || !data.ok) {
        setServerError('Invalid email or password.');
        toast.error('Sign in failed');
        return;
      }

      toast.success('Signed in');
      const target =
        nextPath && nextPath.startsWith(isPortal ? '/portal' : '/admin')
          ? nextPath
          : data.redirectTo || (isPortal ? '/portal/dashboard' : '/admin/dashboard');
      router.push(target);
      router.refresh();
    } catch {
      // Generic error prevents email enumeration
      setServerError('Invalid email or password.');
      toast.error('Sign in failed');
    }
  };

  return (
    <div
      className={
        isPortal
          ? 'w-full max-w-md rounded-2xl bg-white border border-[#E2E8F0] shadow-[0_8px_24px_rgba(2,6,23,0.06)] p-8 space-y-6'
          : 'w-full max-w-md rounded-2xl bg-[#0B0F1A] border border-white/10 p-8 space-y-6'
      }
    >
      <div className="space-y-2.5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center p-1 shrink-0 shadow-sm">
            <Image
              src="/images/vineb-mark.png"
              alt="Vine B Digital"
              width={32}
              height={32}
              className="w-8 h-8 object-contain"
              priority
            />
          </div>
          <div
            className={`inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.14em] ${
              isPortal ? 'text-[#0891B2]' : 'text-[#22D3EE]'
            }`}
          >
            {isPortal ? <Lock className="w-3.5 h-3.5" /> : <Shield className="w-3.5 h-3.5" />}
            <span>{isPortal ? 'Vine B Digital · Client Portal' : 'Vine B Digital · Admin CRM'}</span>
          </div>
        </div>
        <h1
          className={`text-2xl font-bold tracking-tight ${
            isPortal ? 'text-[#0F172A]' : 'text-white'
          }`}
        >
          {isPortal ? 'Sign in to your portal' : 'Team sign in'}
        </h1>
        <p className="text-sm text-[#64748B]">
          {isPortal
            ? 'View project progress, invoices, documents, and support updates.'
            : 'Access leads pipeline, client onboarding, and delivery operations.'}
        </p>
      </div>

      {serverError && (
        <div
          role="alert"
          className={
            isPortal
              ? 'rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs px-3.5 py-2.5'
              : 'rounded-xl bg-red-950/50 border border-red-500/30 text-red-300 text-xs px-3.5 py-2.5'
          }
        >
          {serverError}
        </div>
      )}

      {isPortal && (
        <div className="grid grid-cols-2 gap-1 rounded-xl bg-slate-100 p-1 text-xs font-medium">
          <button
            type="button"
            onClick={() => {
              setMode('password');
              setServerError(null);
              setMagicSentMsg(null);
            }}
            className={`rounded-lg py-1.5 transition ${
              mode === 'password' ? 'bg-white text-[#0F172A] shadow-xs font-semibold' : 'text-[#64748B]'
            }`}
          >
            Password
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('magic');
              setServerError(null);
            }}
            className={`inline-flex items-center justify-center gap-1 rounded-lg py-1.5 transition ${
              mode === 'magic' ? 'bg-white text-[#0F172A] shadow-xs font-semibold' : 'text-[#64748B]'
            }`}
          >
            <Mail className="w-3.5 h-3.5" /> Magic Link
          </button>
        </div>
      )}

      {magicSentMsg && (
        <div
          role="status"
          className="rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs px-3.5 py-3 leading-relaxed"
        >
          {magicSentMsg}
        </div>
      )}

      {isPortal && mode === 'magic' ? (
        <form onSubmit={handleMagicLinkSubmit} className="space-y-4" noValidate>
          <div className="space-y-1.5">
            <label
              htmlFor="magic-email"
              className="block text-[11px] font-mono uppercase tracking-[0.08em] text-[#64748B]"
            >
              Registered Portal Email
            </label>
            <input
              id="magic-email"
              type="email"
              autoComplete="email"
              placeholder="name@company.com"
              value={magicEmail}
              onChange={(e) => setMagicEmail(e.target.value)}
              className="w-full h-11 rounded-xl bg-white border border-[#E2E8F0] focus:border-[#0891B2] focus:outline-none focus:ring-2 focus:ring-[#0891B2]/20 px-3.5 text-sm text-[#0F172A]"
            />
          </div>
          <p className="text-[11px] text-[#64748B]">
            No password needed. We email a one-tap link valid for 15 minutes.
          </p>
          <button
            type="submit"
            disabled={magicSending}
            className="w-full h-11 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#0891B2] text-white text-sm font-semibold flex items-center justify-center gap-2 hover:brightness-105 disabled:opacity-60"
          >
            {magicSending && <Loader2 className="w-4 h-4 animate-spin" />}
            {magicSending ? 'Sending link...' : 'Email Me a Sign-In Link'}
          </button>
        </form>
      ) : (
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
        <div className="space-y-1.5">
          <label
            htmlFor="auth-email"
            className="block text-[11px] font-mono uppercase tracking-[0.08em] text-[#64748B]"
          >
            Work Email
          </label>
          <input
            id="auth-email"
            type="email"
            autoComplete="email"
            placeholder="name@company.com"
            {...register('email')}
            className={
              isPortal
                ? 'w-full h-11 rounded-xl bg-white border border-[#E2E8F0] focus:border-[#0891B2] focus:outline-none focus:ring-2 focus:ring-[#0891B2]/20 px-3.5 text-sm text-[#0F172A]'
                : 'w-full h-10 rounded-xl bg-[#06080F] border border-white/12 focus:border-[#22D3EE] focus:outline-none focus:ring-2 focus:ring-[#22D3EE]/20 px-3.5 text-sm text-white'
            }
          />
          {errors.email && <p className="text-xs text-red-500">{errors.email.message}</p>}
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="auth-password"
            className="block text-[11px] font-mono uppercase tracking-[0.08em] text-[#64748B]"
          >
            Password
          </label>
          <input
            id="auth-password"
            type="password"
            autoComplete="current-password"
            placeholder="••••••••"
            {...register('password')}
            className={
              isPortal
                ? 'w-full h-11 rounded-xl bg-white border border-[#E2E8F0] focus:border-[#0891B2] focus:outline-none focus:ring-2 focus:ring-[#0891B2]/20 px-3.5 text-sm text-[#0F172A]'
                : 'w-full h-10 rounded-xl bg-[#06080F] border border-white/12 focus:border-[#22D3EE] focus:outline-none focus:ring-2 focus:ring-[#22D3EE]/20 px-3.5 text-sm text-white'
            }
          />
          {errors.password && <p className="text-xs text-red-500">{errors.password.message}</p>}
        </div>

        <TurnstileWidget
          onToken={(tok: string) => setTurnstileToken(tok)}
          theme={isPortal ? 'light' : 'dark'}
        />

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full h-11 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#0891B2] text-white text-sm font-semibold flex items-center justify-center gap-2 hover:brightness-105 active:scale-[0.98] transition-all disabled:opacity-60"
        >
          {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
          {isSubmitting ? 'Signing in...' : 'Sign In'}
        </button>
      </form>
      )}

      <div className="pt-2 border-t border-black/5 dark:border-white/10 flex items-center justify-between text-xs text-[#64748B]">
        <Link href="/" className="hover:underline">
          Back to site
        </Link>
        <a href="mailto:hello@vinebdigital.com" className="hover:underline">
          Need access?
        </a>
      </div>
    </div>
  );
}

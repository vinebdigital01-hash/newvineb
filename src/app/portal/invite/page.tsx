'use client';

import { Suspense, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { CheckCircle2, Loader2, Lock } from 'lucide-react';
import { toast } from 'sonner';

const inviteSchema = z
  .object({
    name: z.string().trim().min(2, 'Enter your full name'),
    password: z.string().min(8, 'Password must be at least 8 characters'),
    confirmPassword: z.string(),
  })
  .refine((v) => v.password === v.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

type InviteValues = z.infer<typeof inviteSchema>;

function InviteAcceptFormInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get('token') || '';
  const [done, setDone] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<InviteValues>({
    resolver: zodResolver(inviteSchema),
  });

  const onSubmit = async (values: InviteValues) => {
    setErrorMsg(null);
    if (!token) {
      setErrorMsg('Invite link is missing a token.');
      return;
    }

    try {
      const res = await fetch('/api/auth/invite-accept', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          token,
          password: values.password,
          name: values.name,
        }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setErrorMsg('Invite link is invalid or expired. Contact hello@vinebdigital.com.');
        return;
      }
      setDone(true);
      toast.success('Account activated. Please sign in.');
      setTimeout(() => router.push('/portal/login'), 1500);
    } catch {
      setErrorMsg('Could not activate account. Please try again.');
    }
  };

  return (
    <div className="w-full max-w-md rounded-2xl bg-white border border-[#E2E8F0] shadow-[0_8px_24px_rgba(2,6,23,0.06)] p-8 space-y-6">
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.14em] text-[#0891B2]">
          <Lock className="w-3.5 h-3.5" />
          <span>Vine B Digital · Portal Activation</span>
        </div>
        <h1 className="text-2xl font-bold tracking-tight text-[#0F172A]">
          Set your portal password
        </h1>
        <p className="text-sm text-[#64748B]">
          Complete your account setup to access project timelines, invoices, and documents.
        </p>
      </div>

      {done ? (
        <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4 flex items-center gap-3 text-sm text-emerald-800">
          <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-600" />
          <span>Account activated. Redirecting to sign in...</span>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
          {errorMsg && (
            <div className="rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs px-3.5 py-2.5">
              {errorMsg}
            </div>
          )}

          <div className="space-y-1.5">
            <label
              htmlFor="invite-name"
              className="block text-[11px] font-mono uppercase tracking-[0.08em] text-[#64748B]"
            >
              Your Name
            </label>
            <input
              id="invite-name"
              type="text"
              {...register('name')}
              className="w-full h-11 rounded-xl bg-white border border-[#E2E8F0] focus:border-[#0891B2] focus:outline-none px-3.5 text-sm text-[#0F172A]"
            />
            {errors.name && <p className="text-xs text-red-500">{errors.name.message}</p>}
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="invite-password"
              className="block text-[11px] font-mono uppercase tracking-[0.08em] text-[#64748B]"
            >
              New Password
            </label>
            <input
              id="invite-password"
              type="password"
              {...register('password')}
              className="w-full h-11 rounded-xl bg-white border border-[#E2E8F0] focus:border-[#0891B2] focus:outline-none px-3.5 text-sm text-[#0F172A]"
            />
            {errors.password && <p className="text-xs text-red-500">{errors.password.message}</p>}
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="invite-confirm"
              className="block text-[11px] font-mono uppercase tracking-[0.08em] text-[#64748B]"
            >
              Confirm Password
            </label>
            <input
              id="invite-confirm"
              type="password"
              {...register('confirmPassword')}
              className="w-full h-11 rounded-xl bg-white border border-[#E2E8F0] focus:border-[#0891B2] focus:outline-none px-3.5 text-sm text-[#0F172A]"
            />
            {errors.confirmPassword && (
              <p className="text-xs text-red-500">{errors.confirmPassword.message}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full h-11 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#0891B2] text-white text-sm font-semibold flex items-center justify-center gap-2 hover:brightness-105 disabled:opacity-60"
          >
            {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
            Activate Portal Account
          </button>
        </form>
      )}

      <div className="pt-2 border-t border-slate-100 text-xs text-[#64748B] flex justify-between">
        <Link href="/portal/login" className="hover:underline">
          Already activated? Sign in
        </Link>
        <Link href="/" className="hover:underline">
          vinebdigital.com
        </Link>
      </div>
    </div>
  );
}

export default function PortalInvitePage() {
  return (
    <main className="min-h-screen flex items-center justify-center px-6 py-16 bg-[#F8FAFC]">
      <Suspense fallback={<div className="text-sm text-[#64748B]">Loading invite...</div>}>
        <InviteAcceptFormInner />
      </Suspense>
    </main>
  );
}

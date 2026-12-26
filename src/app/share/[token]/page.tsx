import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { CheckCircle2, Circle, ExternalLink, Lock, PlayCircle, ShieldCheck } from 'lucide-react';
import { resolveProjectShareLink } from '@/lib/share-links';

export const metadata: Metadata = {
  title: 'Project Progress Share | Vine B Digital',
  robots: { index: false, follow: false },
};

const STAGES = ['Discovery', 'Design', 'Development', 'Review', 'Live'] as const;

function fmtDate(iso?: string): string {
  if (!iso) return 'Recently';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return 'Recently';
  return new Intl.DateTimeFormat('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    timeZone: 'Asia/Kolkata',
  }).format(d);
}

export default async function ProjectSharePage(context: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await context.params;
  const data = await resolveProjectShareLink(token);

  if (!data) {
    return (
      <main className="min-h-screen bg-[#F8FAFC] flex items-center justify-center px-6 py-16">
        <div className="w-full max-w-md rounded-2xl bg-white border border-[#E2E8F0] shadow-sm p-8 text-center space-y-4">
          <div className="mx-auto w-11 h-11 rounded-xl bg-white border border-slate-200 flex items-center justify-center p-1">
            <Image src="/images/vineb-mark.png" alt="Vine B Digital" width={32} height={32} className="w-8 h-8 object-contain" />
          </div>
          <Lock className="w-7 h-7 text-slate-400 mx-auto" />
          <h1 className="text-lg font-bold text-[#0F172A]">Share link expired or revoked</h1>
          <p className="text-sm text-[#64748B]">
            This read-only progress link is no longer active. Request a fresh link from your Vine B Digital project manager.
          </p>
          <Link
            href="/portal/login"
            className="inline-flex items-center justify-center rounded-xl bg-[#0F172A] px-4 py-2.5 text-xs font-semibold text-white"
          >
            Client Portal Sign In
          </Link>
        </div>
      </main>
    );
  }

  const remainingPct = Math.max(0, 100 - data.progressPct);
  const currentStageIdx = Math.max(
    0,
    STAGES.indexOf(data.stage as (typeof STAGES)[number])
  );

  return (
    <main className="min-h-screen bg-[#F8FAFC] text-[#0F172A] py-10 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto space-y-6">
        {/* Header */}
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Image
              src="/images/vineb-mark.png"
              alt="Vine B Digital"
              width={36}
              height={36}
              className="w-9 h-9 rounded-lg object-contain bg-white p-1 border border-[#E2E8F0]"
            />
            <div>
              <p className="text-sm font-bold text-[#0F172A]">Vine B Digital</p>
              <p className="text-[11px] font-mono text-[#64748B]">
                Read-Only Progress View
              </p>
            </div>
          </div>
          <div className="inline-flex items-center gap-1.5 rounded-full bg-cyan-50 border border-cyan-200 px-3 py-1 text-[11px] font-mono text-[#0891B2]">
            <ShieldCheck className="w-3.5 h-3.5" />
            Expires {fmtDate(data.expiresAt)}
          </div>
        </header>

        {/* Main Progress Card */}
        <section className="rounded-2xl bg-white border border-[#E2E8F0] shadow-sm p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#0891B2]">
                {data.companyName}
              </p>
              <h1 className="text-2xl font-bold tracking-tight text-[#0F172A] mt-1">
                {data.projectName}
              </h1>
              <p className="text-xs font-mono text-[#64748B] mt-1">
                Last updated {fmtDate(data.updatedAt)}
              </p>
            </div>
            <span className="rounded-full bg-cyan-50 border border-cyan-200 px-3 py-1 text-xs font-mono font-semibold text-[#0891B2]">
              {data.stage}
            </span>
          </div>

          {/* Stage Bar */}
          <div className="grid grid-cols-5 gap-1.5">
            {STAGES.map((stageName, idx) => (
              <div key={stageName} className="space-y-1.5">
                <div
                  className={`h-1.5 rounded-full ${
                    idx <= currentStageIdx
                      ? 'bg-gradient-to-r from-[#2563EB] to-[#0891B2]'
                      : 'bg-slate-200'
                  }`}
                />
                <p
                  className={`text-[10px] font-mono text-center truncate ${
                    idx === currentStageIdx
                      ? 'text-[#0891B2] font-bold'
                      : idx < currentStageIdx
                        ? 'text-[#0F172A]'
                        : 'text-[#64748B]'
                  }`}
                >
                  {stageName}
                </p>
              </div>
            ))}
          </div>

          {/* Progress Percentage */}
          <div className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-4 space-y-2.5">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="font-bold text-[#0891B2]">{data.progressPct}% Complete</span>
              <span className="text-[#64748B]">{remainingPct}% Remaining</span>
            </div>
            <div className="h-2.5 w-full rounded-full bg-slate-200 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#2563EB] to-[#0891B2]"
                style={{ width: `${data.progressPct}%` }}
              />
            </div>
            {data.progressNote && (
              <p className="text-xs text-[#334155] leading-relaxed pt-1">
                <strong className="text-[#0F172A]">Latest Note:</strong> {data.progressNote}
              </p>
            )}
          </div>

          {/* Deliverables */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="rounded-xl border border-emerald-200/80 bg-emerald-50/40 p-4 space-y-2">
              <p className="text-[11px] font-mono uppercase tracking-[0.08em] text-emerald-800 font-semibold">
                Completed ({data.completedDeliverables.length})
              </p>
              {data.completedDeliverables.length === 0 ? (
                <p className="text-xs text-[#64748B]">Nothing marked complete yet.</p>
              ) : (
                <ul className="space-y-1.5 text-xs text-[#1E293B]">
                  {data.completedDeliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="rounded-xl border border-amber-200/80 bg-amber-50/40 p-4 space-y-2">
              <p className="text-[11px] font-mono uppercase tracking-[0.08em] text-amber-800 font-semibold">
                Remaining ({data.remainingDeliverables.length})
              </p>
              {data.remainingDeliverables.length === 0 ? (
                <p className="text-xs text-emerald-700">All listed deliverables are complete.</p>
              ) : (
                <ul className="space-y-1.5 text-xs text-[#1E293B]">
                  {data.remainingDeliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Circle className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          {/* Preview Links */}
          {(data.stagingUrl || data.walkthroughVideoUrl) && (
            <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-[#E2E8F0]">
              {data.stagingUrl && (
                <a
                  href={data.stagingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F172A] hover:bg-[#1E293B] px-4 py-2 text-xs font-semibold text-white"
                >
                  Open Staging Preview <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
              {data.walkthroughVideoUrl && (
                <a
                  href={data.walkthroughVideoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#E2E8F0] hover:border-[#0891B2] px-4 py-2 text-xs font-semibold text-[#0F172A]"
                >
                  <PlayCircle className="w-3.5 h-3.5 text-[#0891B2]" /> Watch Walkthrough
                </a>
              )}
            </div>
          )}
        </section>

        <footer className="text-center text-[11px] text-[#64748B] space-y-1">
          <p>
            Billing details, invoices, chats, and credentials are hidden on this read-only view.
          </p>
          <p>Vine B Digital · Patel Nagar 2nd, Ghaziabad · vinebdigital.com</p>
        </footer>
      </div>
    </main>
  );
}

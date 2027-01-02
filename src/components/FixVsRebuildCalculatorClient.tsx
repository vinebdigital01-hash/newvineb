'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, MessageCircle, RotateCcw, Wrench } from 'lucide-react';
import { CalculatorLeadBridge } from '@/components/CalculatorLeadBridge';
import { getWhatsAppUrl } from '@/lib/site-config';

interface QuestionOption {
  label: string;
  score: { fix: number; starter: number; rebuild: number; migrate: number };
}

interface TriageQuestion {
  id: string;
  title: string;
  options: QuestionOption[];
}

const QUESTIONS: TriageQuestion[] = [
  {
    id: 'platform',
    title: '1. Abhi aapki website kis platform par bani hai?',
    options: [
      { label: 'Lovable / v0 / Google AI Studio / Antigravity', score: { fix: 3, starter: 1, rebuild: 1, migrate: 0 } },
      { label: 'Wix / Framer / Durable / Hostinger AI Builder', score: { fix: 0, starter: 1, rebuild: 1, migrate: 4 } },
      { label: 'Purani WordPress / PHP / HTML website', score: { fix: 1, starter: 1, rebuild: 2, migrate: 3 } },
      { label: 'Dead Google .business.site ya koi site nahi', score: { fix: 0, starter: 4, rebuild: 2, migrate: 0 } },
    ],
  },
  {
    id: 'ownership',
    title: '2. Kya domain (.in/.com) aur GitHub/code aapke account mein hain?',
    options: [
      { label: 'Haan, domain + code dono mere paas hain', score: { fix: 3, starter: 0, rebuild: 1, migrate: 1 } },
      { label: 'Domain mera hai, code export locked/missing hai', score: { fix: 0, starter: 2, rebuild: 2, migrate: 2 } },
      { label: 'Domain hi developer ke naam par fasa hai', score: { fix: 0, starter: 3, rebuild: 2, migrate: 0 } },
      { label: 'Pata nahi (WHOIS check karna padega)', score: { fix: 1, starter: 2, rebuild: 1, migrate: 0 } },
    ],
  },
  {
    id: 'blocker',
    title: '3. Sabse bada emergency blocker kya hai?',
    options: [
      { label: 'Custom domain / SSL / Razorpay 6 pages / GSC bacha hai', score: { fix: 4, starter: 0, rebuild: 0, migrate: 0 } },
      { label: 'Google par show/rank nahi ho rahi (blank HTML / noindex)', score: { fix: 2, starter: 1, rebuild: 2, migrate: 0 } },
      { label: 'Mobile layout broken / slow / enquiry nahi aa rahi', score: { fix: 0, starter: 1, rebuild: 4, migrate: 0 } },
      { label: 'Yearly renewal cliff / Vercel 503 pause / lock-in', score: { fix: 1, starter: 0, rebuild: 1, migrate: 4 } },
    ],
  },
  {
    id: 'codeState',
    title: '4. Design aur code ki current haalat kaisi hai?',
    options: [
      { label: 'Clean ready frontend hai, sirf live + wire karna hai', score: { fix: 4, starter: 0, rebuild: 0, migrate: 0 } },
      { label: 'Thik-thak dikhti hai par mobile buttons/forms toot rahe hain', score: { fix: 0, starter: 2, rebuild: 3, migrate: 0 } },
      { label: 'Heavy bugs, auth/DB errors, ya AI spaghetti code', score: { fix: 0, starter: 1, rebuild: 4, migrate: 1 } },
      { label: 'Purani site live hai par SEO ranking bachani hai (301)', score: { fix: 0, starter: 0, rebuild: 1, migrate: 4 } },
    ],
  },
  {
    id: 'pages',
    title: '5. Aapko kitne core pages chahiye?',
    options: [
      { label: '1 to 3 core pages (Home, Services, Contact)', score: { fix: 1, starter: 4, rebuild: 0, migrate: 0 } },
      { label: '5 to 8 business pages (SEO-ready + policies)', score: { fix: 1, starter: 0, rebuild: 4, migrate: 2 } },
      { label: '9 to 25 pages / blog / multi-service hub', score: { fix: 0, starter: 0, rebuild: 2, migrate: 4 } },
      { label: 'Full product / Shopify cart chahiye', score: { fix: 0, starter: 0, rebuild: 2, migrate: 3 } },
    ],
  },
  {
    id: 'razorpay',
    title: '6. Kya Razorpay live API keys ya payments chahiye?',
    options: [
      { label: 'Haan, Razorpay rejected ya live keys locked hain', score: { fix: 3, starter: 1, rebuild: 1, migrate: 0 } },
      { label: 'Sirf WhatsApp + Call + Form enquiries chahiye', score: { fix: 1, starter: 2, rebuild: 1, migrate: 0 } },
      { label: 'Online store checkout (UPI + COD) chahiye', score: { fix: 0, starter: 0, rebuild: 2, migrate: 2 } },
    ],
  },
  {
    id: 'email',
    title: '7. Kya business email (name@yourdomain.in) abhi live hai?',
    options: [
      { label: 'Haan, MX records bilkul tootne nahi chahiye', score: { fix: 1, starter: 0, rebuild: 1, migrate: 3 } },
      { label: 'Nahi, abhi Gmail use kar rahe hain', score: { fix: 1, starter: 1, rebuild: 1, migrate: 0 } },
    ],
  },
  {
    id: 'urgency',
    title: '8. Kitni jaldi live karna chahte ho?',
    options: [
      { label: '3 to 5 working days (urgent launch / verification)', score: { fix: 3, starter: 1, rebuild: 0, migrate: 0 } },
      { label: '5 to 7 working days (simple clean site)', score: { fix: 1, starter: 3, rebuild: 1, migrate: 0 } },
      { label: '7 to 14 days (proper SEO + full ownership build)', score: { fix: 0, starter: 0, rebuild: 3, migrate: 2 } },
    ],
  },
];

type RecommendationKey = 'fix' | 'starter' | 'rebuild' | 'migrate';

const RECOMMENDATIONS: Record<
  RecommendationKey,
  {
    tier: string;
    title: string;
    price: string;
    cap: string;
    timeline: string;
    why: string;
    nextHref: string;
    nextLabel: string;
    badgeClass: string;
  }
> = {
  fix: {
    tier: 'Tier 1 · Fix Sprint',
    title: 'AI Website Finishing Sprint',
    price: '₹6,999',
    cap: '5 hrs max',
    timeline: '3 to 5 business days',
    why: 'Aapka base code/ownership salvageable hai. Full rebuild ka paisa kharch kiye bina custom domain, SSL, WhatsApp/form alerts, Razorpay 6 pages, aur GSC verify karke live karna best ROI hai.',
    nextHref: '/start/ai-website-rescue',
    nextLabel: 'View ₹6,999 Sprint Scope',
    badgeClass: 'border-emerald-500/35 bg-emerald-500/12 text-emerald-300',
  },
  starter: {
    tier: 'Tier 2 · Starter Rebuild',
    title: '3-Page Local / Rescue Starter Site',
    price: '₹9,999',
    cap: '7 hrs max',
    timeline: '5 to 7 business days',
    why: 'Lockout, dead .business.site, ya unfixable code ki wajah se purani site patch karna waste hai. Clean 3-page Next.js site + WhatsApp/Call bar + Maps + 100% domain ownership sabse fast safe exit hai.',
    nextHref: '/start/ai-website-rescue',
    nextLabel: 'View ₹9,999 Starter Scope',
    badgeClass: 'border-[#38BDF8]/35 bg-[#38BDF8]/12 text-[#7DD3FC]',
  },
  rebuild: {
    tier: 'Tier 3 · Full Rebuild',
    title: 'Full 5 to 8 Page Business Next.js Website',
    price: '₹14,999',
    cap: '12 hrs max',
    timeline: '7 to 14 business days',
    why: 'Spaghetti code, broken mobile UX, ya weak SEO foundation ko ₹6,999 patch se sudhaarna risky hai. Lean SSR Next.js rebuild, visible JSON-LD schema, aur proper enquiry funnels 3-year mein sabse sasta padta hai.',
    nextHref: '/start/website-development',
    nextLabel: 'View ₹14,999 Full Scope',
    badgeClass: 'border-violet-400/35 bg-violet-500/12 text-violet-200',
  },
  migrate: {
    tier: 'Tier 4 · Platform Migration',
    title: 'Zero-Downtime Migration Pack',
    price: '₹14,999 / ₹24,999',
    cap: '14 hrs (<=8 pgs) / 22 hrs (9-25 pgs)',
    timeline: '7 to 14 business days',
    why: 'Wix, Framer, Hostinger renewal cliff, ya WordPress exit ke liye pre-move URL crawl, 1-to-1 301/308 redirects, media extraction, aur MX email record protection zaroori hai.',
    nextHref: '/blog/wix-se-nextjs-wordpress-migration-india-guide',
    nextLabel: 'Read Migration Blueprint',
    badgeClass: 'border-amber-400/35 bg-amber-500/12 text-amber-200',
  },
};

export function FixVsRebuildCalculatorClient() {
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const answeredCount = Object.keys(answers).length;
  const totalQuestions = QUESTIONS.length;

  const result = useMemo(() => {
    const totals: Record<RecommendationKey, number> = {
      fix: 0,
      starter: 0,
      rebuild: 0,
      migrate: 0,
    };
    QUESTIONS.forEach((q) => {
      const idx = answers[q.id];
      if (idx === undefined) return;
      const opt = q.options[idx];
      totals.fix += opt.score.fix;
      totals.starter += opt.score.starter;
      totals.rebuild += opt.score.rebuild;
      totals.migrate += opt.score.migrate;
    });
    const best = (Object.entries(totals).sort((a, b) => b[1] - a[1])[0]?.[0] ||
      'fix') as RecommendationKey;
    return { totals, best, rec: RECOMMENDATIONS[best] };
  }, [answers]);

  const summaryText = `Fix vs Rebuild Triage (${answeredCount}/${totalQuestions} answered): Recommended ${result.rec.tier} (${result.rec.price}) - ${result.rec.title}`;
  const waUrl = getWhatsAppUrl(
    `[REF:FIX-VS-REBUILD] Namaste Vine B Digital, maine Fix vs Rebuild Calculator complete kiya (${answeredCount}/${totalQuestions}). Result: ${result.rec.tier} (${result.rec.price}). Please share free 5-min check.`
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Questions */}
      <div className="lg:col-span-7 space-y-4">
        <div className="flex items-center justify-between gap-2 pb-2 border-b border-white/10">
          <p className="font-mono text-xs text-[#38BDF8] flex items-center gap-1.5">
            <Wrench className="w-3.5 h-3.5" />
            {answeredCount}/{totalQuestions} Questions Answered
          </p>
          <button
            type="button"
            onClick={() => setAnswers({})}
            className="inline-flex items-center gap-1 text-xs font-mono text-white/55 hover:text-white transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" /> Reset
          </button>
        </div>

        {QUESTIONS.map((q) => (
          <div
            key={q.id}
            className="rounded-xl border border-white/12 bg-[#0B0E14] p-4 sm:p-5 space-y-3"
          >
            <h2 className="text-sm sm:text-base font-semibold text-white leading-snug">
              {q.title}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {q.options.map((opt, idx) => {
                const selected = answers[q.id] === idx;
                return (
                  <button
                    key={opt.label}
                    type="button"
                    onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: idx }))}
                    className={`rounded-lg border px-3 py-2.5 text-left text-xs sm:text-[13px] leading-snug transition-colors cursor-pointer ${
                      selected
                        ? 'border-[#38BDF8] bg-[#38BDF8]/12 text-white font-medium'
                        : 'border-white/10 bg-[#06080F] text-slate-300 hover:border-white/25'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Live Sticky Recommendation Panel */}
      <div className="lg:col-span-5 lg:sticky lg:top-28 rounded-2xl border border-white/15 bg-[#0B0E14] p-5 sm:p-7 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className={`font-mono text-[10px] uppercase tracking-[0.14em] px-2.5 py-1 rounded-full border ${result.rec.badgeClass}`}>
            {answeredCount === 0 ? 'Preview Verdict' : result.rec.tier}
          </span>
          <span className="font-mono text-[11px] text-white/50">
            {result.rec.timeline}
          </span>
        </div>

        <div className="space-y-1.5">
          <h3 className="text-xl sm:text-2xl font-bold text-white leading-snug">
            {answeredCount === 0
              ? 'Answer 8 quick questions for an honest verdict'
              : result.rec.title}
          </h3>
          {answeredCount > 0 && (
            <p className="text-2xl sm:text-3xl font-mono font-bold text-emerald-400">
              {result.rec.price}{' '}
              <span className="text-xs font-normal text-white/55">({result.rec.cap})</span>
            </p>
          )}
        </div>

        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
          {answeredCount === 0
            ? 'Zero login, zero data upload. Each answer scores Fit across ₹6,999 Sprint, ₹9,999 Starter, ₹14,999 Full Rebuild, and Platform Migration.'
            : result.rec.why}
        </p>

        {/* Score breakdown bars */}
        {answeredCount > 0 && (
          <div className="space-y-2 border-t border-white/10 pt-4">
            <p className="font-mono text-[10px] uppercase tracking-wider text-white/50">
              Fit Score Breakdown
            </p>
            {(Object.keys(RECOMMENDATIONS) as RecommendationKey[]).map((k) => {
              const maxScore = Math.max(1, ...Object.values(result.totals));
              const pct = Math.round((result.totals[k] / maxScore) * 100);
              const isBest = k === result.best;
              return (
                <div key={k} className="space-y-1">
                  <div className="flex justify-between text-[11px] font-mono">
                    <span className={isBest ? 'text-white font-semibold' : 'text-white/55'}>
                      {RECOMMENDATIONS[k].tier}
                    </span>
                    <span className={isBest ? 'text-emerald-300' : 'text-white/45'}>
                      {result.totals[k]} pts
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full bg-white/8 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${
                        isBest ? 'bg-emerald-400' : 'bg-white/25'
                      }`}
                      style={{ width: `${Math.max(4, pct)}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}

        <div className="space-y-2.5 pt-2">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 w-full rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold px-5 py-3.5 transition-colors"
          >
            <MessageCircle className="w-4 h-4 shrink-0" />
            Send Verdict for Free 5-Min Check
          </a>
          <Link
            href={result.rec.nextHref}
            className="inline-flex items-center justify-center gap-1.5 w-full rounded-xl border border-white/15 hover:border-white/35 text-white text-xs sm:text-sm font-medium px-4 py-2.5 transition-colors"
          >
            {result.rec.nextLabel} <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <CalculatorLeadBridge
            source="fix-vs-rebuild-calculator"
            serviceTag={result.rec.tier}
            summaryText={summaryText}
            heading="Save Triage Result for Written Scope"
            ctaLabel="Save My Result & Get Written Quote"
          />
        </div>

        <p className="text-[11px] text-white/45 flex items-center gap-1.5 pt-1 border-t border-white/10">
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
          Final tier confirmed after inspecting live URL or GitHub export (15 min max).
        </p>
      </div>
    </div>
  );
}

'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import {
  MessageCircle,
  Calendar,
  ArrowRight,
  ArrowLeft,
  ArrowUpRight,
  Check,
  ChevronDown,
  CornerDownLeft,
  Monitor,
} from 'lucide-react';
import { SITE_CONFIG, SERVICE_OPTIONS, getWhatsAppUrl } from '@/lib/site-config';
import { SHOWCASE_ITEMS } from '@/lib/demos';
import { submitLead, trackEvent } from '@/lib/telemetry';
import TurnstileWidget from '@/components/TurnstileWidget';

const MARKET_OPTIONS = [
  {
    value: 'Ghaziabad / Delhi NCR',
    hint: 'Ghaziabad, Noida, Gurugram, New Delhi & Faridabad',
  },
  {
    value: 'Chandigarh Tricity / Punjab',
    hint: 'Chandigarh, Panchkula, Mohali, Zirakpur, Kharar, Patiala & Ludhiana',
  },
  {
    value: 'UP / Uttarakhand Corridor',
    hint: 'Meerut, Dehradun, Lucknow, Kanpur & regional MSMEs',
  },
  {
    value: 'Pan-India (Mumbai, Bengaluru, etc.)',
    hint: 'National D2C stores, SaaS, or multi-city lead funnels',
  },
  {
    value: 'International (US / UK / UAE / Global)',
    hint: 'Remote engineering, USD milestone billing & global SEO',
  },
] as const;

const BUDGET_BANDS = [
  { value: 'Under ₹25,000 (Starter / Template Scope)', hint: 'Starter site, funnel, or monthly SEO/GBP' },
  { value: '₹25,000 – ₹75,000 (Growth Website / Store / Funnel)', hint: 'Custom Next.js, Shopify, or WhatsApp CRM' },
  { value: '₹75,000 – ₹2,00,000 (Custom CRM / Web App / Scale)', hint: 'Multi-module portals & full growth systems' },
  { value: '₹2,00,000+ / International (USD)', hint: 'Full-stack product engineering & scale' },
] as const;

const TIMELINE_OPTIONS = [
  { value: 'Urgent Launch (1–2 Weeks)', hint: 'Fastest sprint for active campaigns' },
  { value: 'Standard Sprint (2–4 Weeks)', hint: 'Custom architecture, QA & optimization' },
  { value: 'Ongoing Monthly Growth Retainer', hint: 'SEO, GBP, Meta/Google Ads & CRO' },
] as const;

const SERVICE_PRICE_HINTS: Record<string, string> = {
  'Website Development (Business & Custom Web)': 'From ₹14,999',
  'Custom CRM Development (WhatsApp & Lead Pipeline)': 'From ₹25,000',
  'Custom Web Apps & System Design': 'From ₹45,000+',
  'Search Engine Optimization (SEO)': 'From ₹9,999/mo',
  'Google Business Profile (GMB) & Local Pack': 'From ₹9,999/mo',
  'Performance Marketing (Meta & Google Ads)': 'From ₹12,000/mo',
  'Shopify & E-Commerce Store Development': 'From ₹24,999',
  'Amazon & Flipkart Seller Management': 'From ₹9,999/mo',
  'Sales Funnels & Lead Automation': 'From ₹14,999',
  'Social Media & Brand Identity': 'Custom Scope',
};

export interface GuidedProjectFunnelProps {
  initialService?: string;
  initialDemoId?: string;
  initialMode?: 'brief' | 'calendar';
  variant?: 'full' | 'quick';
  defaultCity?: string;
  defaultMarket?: string;
}

/**
 * Normalizes service labels from route configs and demo items to a canonical SERVICE_OPTIONS entry.
 */
function resolveServiceOption(initialService: string): string {
  const query = initialService.trim().toLowerCase();
  if (!query) return SERVICE_OPTIONS[0];

  const exactOrSubstring = SERVICE_OPTIONS.find(
    (option) =>
      option.toLowerCase().includes(query) || query.includes(option.toLowerCase())
  );
  if (exactOrSubstring) return exactOrSubstring;

  const tokenize = (text: string) =>
    text
      .toLowerCase()
      .replace(/e-commerce/g, 'ecommerce')
      .split(/[^a-z0-9]+/)
      .filter((token) => token.length >= 2);

  const queryTokens = new Set(tokenize(query));
  let bestOption: string = SERVICE_OPTIONS[0];
  let bestScore = 0;

  for (const option of SERVICE_OPTIONS) {
    const score = tokenize(option).reduce(
      (count, token) => (queryTokens.has(token) ? count + 1 : count),
      0
    );
    if (score > bestScore) {
      bestScore = score;
      bestOption = option;
    }
  }

  return bestOption;
}

const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J'];

export default function GuidedProjectFunnel({
  initialService = '',
  initialDemoId = '',
  initialMode = 'brief',
  variant = 'full',
  defaultCity = 'Ghaziabad / Delhi NCR',
  defaultMarket = '',
}: GuidedProjectFunnelProps) {
  const hasPrefilledService = Boolean(initialService.trim());
  const matchedService = resolveServiceOption(initialService);
  const matchedDemo = initialDemoId
    ? SHOWCASE_ITEMS.find((d) => d.id === initialDemoId)
    : undefined;

  const isQuick = variant === 'quick';
  const totalSteps = isQuick ? 4 : 7;
  const startingStep = !isQuick && (hasPrefilledService || Boolean(matchedDemo)) ? 2 : 1;

  const [funnelTab, setFunnelTab] = useState<'brief' | 'calendar'>(initialMode);
  const [step, setStep] = useState<number>(startingStep);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [demoMenuOpen, setDemoMenuOpen] = useState(false);

  const [service, setService] = useState<string>(matchedService);
  const [demoId, setDemoId] = useState<string>(matchedDemo?.id || 'custom');
  const [market, setMarket] = useState<string>(defaultMarket || MARKET_OPTIONS[0].value);
  const [budget, setBudget] = useState<string>(BUDGET_BANDS[1].value);
  const [timeline, setTimeline] = useState<string>(TIMELINE_OPTIONS[1].value);
  const [website, setWebsite] = useState('');
  const [message, setMessage] = useState('');

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState(defaultCity);
  const [consentChecked, setConsentChecked] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const advanceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hasInteractedRef = useRef(false);
  const activeInputRef = useRef<HTMLInputElement | null>(null);

  const activeDemo = SHOWCASE_ITEMS.find((d) => d.id === demoId) || null;
  const progressPercent = submitted ? 100 : Math.round((step / totalSteps) * 100);

  useEffect(() => {
    return () => {
      if (advanceTimerRef.current) clearTimeout(advanceTimerRef.current);
    };
  }, []);

  // Only focus typed inputs after the user has navigated inside the form (never hijack initial page scroll)
  useEffect(() => {
    if (!hasInteractedRef.current) return;
    const timer = setTimeout(() => {
      activeInputRef.current?.focus({ preventScroll: true });
    }, 180);
    return () => clearTimeout(timer);
  }, [step]);

  const goToStep = (nextStep: number) => {
    if (advanceTimerRef.current) {
      clearTimeout(advanceTimerRef.current);
      advanceTimerRef.current = null;
    }
    hasInteractedRef.current = true;
    setDemoMenuOpen(false);
    setErrorMsg('');
    setDirection(nextStep >= step ? 1 : -1);
    setStep(Math.max(1, Math.min(totalSteps, nextStep)));
  };

  const handleSelectAndAdvance = (setter: (val: string) => void, val: string, nextStep: number) => {
    if (advanceTimerRef.current) clearTimeout(advanceTimerRef.current);
    hasInteractedRef.current = true;
    setErrorMsg('');
    setter(val);
    advanceTimerRef.current = setTimeout(() => {
      setDirection(1);
      setStep(Math.min(totalSteps, nextStep));
    }, 220);
  };

  const handleValidateNameNext = (nextStep: number) => {
    if (!name.trim()) {
      setErrorMsg('Please enter your name so we know how to address you.');
      return;
    }
    goToStep(nextStep);
  };

  const handleValidatePhoneNext = (nextStep: number) => {
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 7) {
      setErrorMsg('Please enter a valid WhatsApp or phone number (at least 7 digits).');
      return;
    }
    goToStep(nextStep);
  };

  const handleSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (submitting || submitted) return;
    if (step < totalSteps) return;

    if (!name.trim()) {
      setErrorMsg('Please enter your name.');
      goToStep(isQuick ? 2 : 6);
      return;
    }
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 7) {
      setErrorMsg('Please enter a valid WhatsApp or phone number.');
      return;
    }
    if (!consentChecked) {
      setErrorMsg('Please confirm the Privacy Policy checkbox before sending.');
      return;
    }

    setSubmitting(true);
    setErrorMsg('');

    const structuredNotes = isQuick
      ? `Quick Conversational Inquiry | Service: ${service}`
      : [
          `Target Market: ${market}`,
          `Budget Range: ${budget}`,
          `Timeline: ${timeline}`,
          activeDemo
            ? `Reference Demo: ${activeDemo.name} (${activeDemo.domain})`
            : 'Reference Demo: Custom',
          message ? `Goals: ${message}` : '',
        ]
          .filter(Boolean)
          .join(' | ');

    try {
      await submitLead({
        name,
        phone,
        email,
        city: isQuick ? 'Delhi NCR' : city,
        service,
        website: isQuick ? '' : website,
        message: structuredNotes,
        source: isQuick ? 'footer_quick_form' : 'guided_project_funnel',
        consentAccepted: true,
        consentTimestamp: new Date().toISOString(),
        turnstileToken,
      });
      setSubmitted(true);
    } catch (err) {
      setErrorMsg(
        err instanceof Error && err.message
          ? err.message
          : 'Submission failed. Please message us directly on WhatsApp or call.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleKeyDownAdvance = (
    e: React.KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>,
    action: () => void
  ) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      action();
    }
  };

  const slideVariants = {
    enter: (dir: 1 | -1) => ({ opacity: 0, y: dir > 0 ? 14 : -14 }),
    center: { opacity: 1, y: 0 },
    exit: (dir: 1 | -1) => ({ opacity: 0, y: dir > 0 ? -12 : 12 }),
  };

  return (
    <div
      id="project-funnel"
      className="scroll-mt-28 w-full max-w-full min-w-0 bg-white text-[#0F172A] border border-slate-200 rounded-3xl overflow-hidden shadow-[0_28px_72px_-18px_rgba(0,0,0,0.5)]"
    >
      {/* Top Progress Completion Bar */}
      {funnelTab === 'brief' && (
        <div
          className="w-full h-1.5 bg-slate-100 overflow-hidden"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={progressPercent}
          aria-label="Form completion progress"
        >
          <motion.div
            className={`h-full transition-colors duration-300 ${
              submitted ? 'bg-emerald-600' : 'bg-[#0F172A]'
            }`}
            initial={false}
            animate={{ width: `${progressPercent}%` }}
            transition={{ type: 'spring', stiffness: 160, damping: 24 }}
          />
        </div>
      )}

      <div className="p-4 sm:p-8 lg:p-10">
        {/* Top Bar: Step Progress Meta & Mode Switch */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-6 border-b border-slate-200">
          <div>
            {funnelTab === 'brief' ? (
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs font-semibold tracking-wider text-[#0F172A] bg-slate-100 px-2.5 py-1 rounded-md">
                  {submitted
                    ? 'COMPLETE'
                    : `${String(step).padStart(2, '0')} / ${String(totalSteps).padStart(2, '0')}`}
                </span>
                <span className="text-xs font-medium text-slate-600">
                  {submitted ? '100% Sent' : `${progressPercent}% complete · Takes ~30s`}
                </span>
              </div>
            ) : (
              <p className="font-mono text-xs uppercase tracking-wider text-[#1D4ED8] font-semibold">
                45-Minute Strategy &amp; Architecture Call
              </p>
            )}
          </div>

          {!isQuick && (
            <div className="inline-flex rounded-xl bg-slate-100 border border-slate-200 p-1">
              <button
                type="button"
                onClick={() => setFunnelTab('brief')}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  funnelTab === 'brief'
                    ? 'bg-white text-[#0F172A] shadow-sm'
                    : 'text-slate-600 hover:text-[#0F172A]'
                }`}
              >
                Guided Questions
              </button>
              <button
                type="button"
                onClick={() => setFunnelTab('calendar')}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  funnelTab === 'calendar'
                    ? 'bg-white text-[#0F172A] shadow-sm'
                    : 'text-slate-600 hover:text-[#0F172A]'
                }`}
              >
                Book Cal.id Slot
              </button>
            </div>
          )}
        </div>

        {/* Selected Reference Demo Strip */}
        {!isQuick && activeDemo && funnelTab === 'brief' && !submitted && (
          <div className="mb-6 rounded-xl bg-slate-50 border border-slate-200 px-4 py-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <Monitor className="w-4 h-4 text-[#1D4ED8] shrink-0" />
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[#0F172A] truncate">
                  Reference Build: {activeDemo.name} ({activeDemo.domain})
                </p>
                <p className="text-[11px] text-slate-600">
                  {activeDemo.recommendedService} · Starts {activeDemo.startingPriceInr}
                </p>
              </div>
            </div>
            <Link
              href={`/projects/${activeDemo.id}`}
              className="text-xs font-semibold text-[#1D4ED8] hover:underline inline-flex items-center gap-1 shrink-0"
            >
              Inspect Live Demo <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        )}

        {/* Quick-Jump Answer Summary Chips (Editable) */}
        {funnelTab === 'brief' && !submitted && (step > 1 || hasPrefilledService) && (
          <div className="flex flex-wrap items-center gap-2 mb-6">
            <button
              type="button"
              onClick={() => goToStep(1)}
              className={`inline-flex items-center gap-1.5 text-[11px] font-medium px-2.5 py-1 rounded-full border transition-colors cursor-pointer ${
                step === 1
                  ? 'border-[#0F172A] bg-[#0F172A] text-white'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-400'
              }`}
              title="Click to change service"
            >
              <span>{service.split('(')[0].trim()}</span>
            </button>

            {!isQuick && step > 2 && (
              <button
                type="button"
                onClick={() => goToStep(2)}
                className="inline-flex items-center gap-1 text-[11px] font-medium px-2.5 py-1 rounded-full border border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-400 transition-colors cursor-pointer"
                title="Click to change market"
              >
                {market.split('(')[0].trim()}
              </button>
            )}

            {!isQuick && step > 3 && (
              <button
                type="button"
                onClick={() => goToStep(3)}
                className="inline-flex items-center gap-1 text-[11px] font-medium px-2.5 py-1 rounded-full border border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-400 transition-colors cursor-pointer"
                title="Click to change budget"
              >
                {budget.split('(')[0].trim()}
              </button>
            )}

            {!isQuick && step > 4 && (
              <button
                type="button"
                onClick={() => goToStep(4)}
                className="inline-flex items-center gap-1 text-[11px] font-medium px-2.5 py-1 rounded-full border border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-400 transition-colors cursor-pointer"
                title="Click to change timeline"
              >
                {timeline}
              </button>
            )}

            {((isQuick && step > 2) || (!isQuick && step > 6)) && name.trim() && (
              <button
                type="button"
                onClick={() => goToStep(isQuick ? 2 : 6)}
                className="inline-flex items-center gap-1 text-[11px] font-medium px-2.5 py-1 rounded-full border border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-400 transition-colors cursor-pointer"
              >
                {name}
              </button>
            )}
          </div>
        )}

        {/* Calendar Tab */}
        {funnelTab === 'calendar' ? (
          <div className="py-2 space-y-6">
            <div className="space-y-2">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A]">
                Book your 45-minute strategy call
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Reserve a direct slot on our Cal.id calendar to walk through your scope, inspect
                relevant live builds, and lock transparent INR pricing.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-y border-slate-200 py-5 text-sm">
              <div>
                <span className="font-mono text-[10px] uppercase text-[#1D4ED8] font-semibold block mb-1">
                  01 · Live Audit
                </span>
                <span className="text-slate-700">
                  Speed, SEO &amp; conversion review of your current site
                </span>
              </div>
              <div>
                <span className="font-mono text-[10px] uppercase text-[#1D4ED8] font-semibold block mb-1">
                  02 · Demo Walkthrough
                </span>
                <span className="text-slate-700">
                  Inspect live builds tailored to your industry
                </span>
              </div>
              <div>
                <span className="font-mono text-[10px] uppercase text-[#1D4ED8] font-semibold block mb-1">
                  03 · Exact INR Quote
                </span>
                <span className="text-slate-700">Written milestone pricing &amp; launch schedule</span>
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={SITE_CONFIG.calBookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => void trackEvent('cal_click', { location: 'guided_funnel' })}
                className="inline-flex items-center gap-2 bg-[#0F172A] hover:bg-slate-800 text-white text-sm font-semibold px-6 py-3.5 rounded-xl transition-colors"
              >
                <Calendar className="w-4 h-4" /> Open Cal.id Time Slots{' '}
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={() => setFunnelTab('brief')}
                className="inline-flex items-center gap-2 border border-slate-300 hover:border-[#0F172A] text-[#0F172A] text-sm font-semibold px-5 py-3.5 rounded-xl transition-colors cursor-pointer"
              >
                Answer Quick Questions Instead
              </button>
            </div>
          </div>
        ) : submitted ? (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="py-6 space-y-5"
          >
            <div className="inline-flex items-center gap-2 text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-full font-mono text-xs font-semibold uppercase tracking-wider">
              <Check className="w-4 h-4" /> Brief Confirmed &amp; Logged
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A]">
              Thanks {name} - we&apos;ve received your brief.
            </h3>
            <p className="text-slate-600 leading-relaxed max-w-xl text-sm sm:text-base">
              We&apos;ve logged <strong>{service}</strong>
              {!isQuick ? ` (${budget} · ${timeline})` : ''}
              {!isQuick && activeDemo ? ` inspired by ${activeDemo.name}` : ''}. Our team replies
              within a couple of working hours on WhatsApp ({phone}) with a written scope &amp;
              timeline.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={SITE_CONFIG.calBookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#0F172A] hover:bg-slate-800 text-white font-semibold text-sm px-6 py-3 rounded-xl transition-colors"
              >
                Lock 45-Min Cal.id Slot <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href={getWhatsAppUrl(
                  `Hi Vine B Digital, I submitted a brief as ${name} for ${service}${
                    !isQuick ? ` (${budget})` : ''
                  }.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-slate-300 hover:border-[#0F172A] text-[#0F172A] font-semibold text-sm px-5 py-3 rounded-xl transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-emerald-600" /> Chat on WhatsApp
              </a>
              {!isQuick && (
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2 text-slate-600 hover:text-[#0F172A] font-medium text-sm px-4 py-3 rounded-xl transition-colors"
                >
                  Explore Live Demos
                </Link>
              )}
            </div>
          </motion.div>
        ) : (
          <form
            onSubmit={(e) => e.preventDefault()}
            className="min-h-[290px] w-full max-w-full min-w-0 flex flex-col justify-between"
            {...({
              toolname: 'submitProjectBrief',
              tooldescription:
                'Guided project inquiry form for Vine B Digital websites, Shopify stores, Custom CRM, Local SEO, and paid ads in Delhi NCR & Ghaziabad.',
            } as Record<string, string>)}
          >
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={`${variant}-${step}`}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-5"
              >
                {/* STEP 1 (BOTH FULL & QUICK): SERVICE SELECTION -> AUTO-ADVANCE */}
                {step === 1 && (
                  <div className="space-y-4">
                    <div>
                      <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#0F172A]">
                        What would you like us to build or grow?
                      </h2>
                      <p className="text-sm text-slate-600 mt-1">
                        Tap one option below to continue automatically.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {SERVICE_OPTIONS.map((opt, idx) => {
                        const selected = service === opt;
                        const priceHint = SERVICE_PRICE_HINTS[opt];
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => handleSelectAndAdvance(setService, opt, 2)}
                            className={`group p-3.5 rounded-xl border text-left transition-all active:scale-[0.98] cursor-pointer flex items-center justify-between gap-3 ${
                              selected
                                ? 'border-[#0F172A] bg-[#0F172A] text-white shadow-sm'
                                : 'border-slate-200 bg-white text-[#0F172A] hover:border-[#0F172A] hover:bg-slate-50'
                            }`}
                          >
                            <div className="flex items-start gap-2.5 min-w-0">
                              <span
                                className={`font-mono text-[10px] font-bold w-5 h-5 rounded flex items-center justify-center shrink-0 mt-0.5 ${
                                  selected
                                    ? 'bg-white text-[#0F172A]'
                                    : 'bg-slate-100 text-slate-600 group-hover:bg-slate-200'
                                }`}
                              >
                                {LETTERS[idx]}
                              </span>
                              <div className="min-w-0">
                                <span className="text-xs sm:text-sm font-semibold block leading-snug">
                                  {opt}
                                </span>
                                {priceHint && (
                                  <span
                                    className={`font-mono text-[11px] block mt-0.5 ${
                                      selected ? 'text-slate-300' : 'text-slate-500'
                                    }`}
                                  >
                                    {priceHint}
                                  </span>
                                )}
                              </div>
                            </div>
                            {selected && <Check className="w-4 h-4 text-white shrink-0" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* QUICK MODE STEP 2: NAME (TYPE -> ENTER / NEXT) */}
                {isQuick && step === 2 && (
                  <div className="space-y-5">
                    <div>
                      <label
                        htmlFor="quick-name"
                        className="text-xl sm:text-2xl font-bold tracking-tight text-[#0F172A] block"
                      >
                        What&apos;s your name?
                      </label>
                      <p className="text-sm text-slate-600 mt-1">
                        So our team knows who we&apos;re preparing the growth plan for.
                      </p>
                    </div>

                    <input
                      ref={activeInputRef}
                      id="quick-name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errorMsg) setErrorMsg('');
                      }}
                      onKeyDown={(e) => handleKeyDownAdvance(e, () => handleValidateNameNext(3))}
                      placeholder="Type your full name..."
                      className="w-full text-lg sm:text-2xl font-medium text-[#0F172A] placeholder:text-slate-400 bg-transparent border-b-2 border-slate-300 focus:border-[#0F172A] pb-3 pt-1 focus:outline-none transition-colors"
                    />
                  </div>
                )}

                {/* QUICK MODE STEP 3: PHONE (TYPE -> ENTER / NEXT) */}
                {isQuick && step === 3 && (
                  <div className="space-y-5">
                    <div>
                      <label
                        htmlFor="quick-phone"
                        className="text-xl sm:text-2xl font-bold tracking-tight text-[#0F172A] block"
                      >
                        Hi {name}, what&apos;s your WhatsApp or phone number?
                      </label>
                      <p className="text-sm text-slate-600 mt-1">
                        We&apos;ll message your tailored INR scope here - zero spam calls.
                      </p>
                    </div>

                    <input
                      ref={activeInputRef}
                      id="quick-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (errorMsg) setErrorMsg('');
                      }}
                      onKeyDown={(e) => handleKeyDownAdvance(e, () => handleValidatePhoneNext(4))}
                      placeholder="+91 98XXXXXXXX"
                      className="w-full text-lg sm:text-2xl font-medium text-[#0F172A] placeholder:text-slate-400 bg-transparent border-b-2 border-slate-300 focus:border-[#0F172A] pb-3 pt-1 focus:outline-none transition-colors"
                    />
                  </div>
                )}

                {/* QUICK MODE STEP 4: OPTIONAL EMAIL + CONSENT + SUBMIT */}
                {isQuick && step === 4 && (
                  <div className="space-y-5">
                    <div>
                      <label
                        htmlFor="quick-email"
                        className="text-xl sm:text-2xl font-bold tracking-tight text-[#0F172A] block"
                      >
                        Email address (optional) &amp; confirm
                      </label>
                      <p className="text-sm text-slate-600 mt-1">
                        Leave blank if you prefer WhatsApp only.
                      </p>
                    </div>

                    <input
                      ref={activeInputRef}
                      id="quick-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      onKeyDown={(e) => handleKeyDownAdvance(e, () => void handleSubmit())}
                      placeholder="you@company.com (optional)"
                      className="w-full text-base sm:text-xl font-medium text-[#0F172A] placeholder:text-slate-400 bg-transparent border-b-2 border-slate-300 focus:border-[#0F172A] pb-3 pt-1 focus:outline-none transition-colors"
                    />

                    <div className="max-w-full overflow-hidden">
                      <div className="origin-left scale-[0.92] sm:scale-100">
                        <TurnstileWidget theme="light" onToken={setTurnstileToken} />
                      </div>
                    </div>

                    <label className="flex items-start gap-2.5 text-xs text-slate-600 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={consentChecked}
                        onChange={(e) => setConsentChecked(e.target.checked)}
                        className="h-4 w-4 mt-0.5 rounded border-slate-300 accent-[#0F172A] shrink-0 cursor-pointer"
                      />
                      <span>
                        I agree to the{' '}
                        <a
                          href="/privacy-policy"
                          className="text-[#0F172A] font-semibold underline underline-offset-2 hover:text-[#1D4ED8]"
                        >
                          Privacy Policy
                        </a>{' '}
                        and consent to being contacted regarding this inquiry.
                      </span>
                    </label>
                  </div>
                )}

                {/* FULL MODE STEP 2: TARGET MARKET -> AUTO-ADVANCE */}
                {!isQuick && step === 2 && (
                  <div className="space-y-4">
                    <div>
                      <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#0F172A]">
                        Where are your target customers located?
                      </h2>
                      <p className="text-sm text-slate-600 mt-1">
                        Tap one option to continue automatically.
                      </p>
                    </div>

                    <div className="space-y-2.5">
                      {MARKET_OPTIONS.map((opt, idx) => {
                        const selected = market === opt.value;
                        return (
                          <button
                            key={opt.value}
                            type="button"
                            onClick={() => handleSelectAndAdvance(setMarket, opt.value, 3)}
                            className={`w-full p-4 rounded-xl border text-left transition-all active:scale-[0.98] cursor-pointer flex items-center justify-between gap-4 ${
                              selected
                                ? 'border-[#0F172A] bg-[#0F172A] text-white shadow-sm'
                                : 'border-slate-200 bg-white text-[#0F172A] hover:border-[#0F172A] hover:bg-slate-50'
                            }`}
                          >
                            <div className="flex items-start gap-3">
                              <span
                                className={`font-mono text-xs font-bold w-6 h-6 rounded flex items-center justify-center shrink-0 mt-0.5 ${
                                  selected
                                    ? 'bg-white text-[#0F172A]'
                                    : 'bg-slate-100 text-slate-600'
                                }`}
                              >
                                {LETTERS[idx]}
                              </span>
                              <div>
                                <span className="text-sm sm:text-base font-semibold block">
                                  {opt.value}
                                </span>
                                <span
                                  className={`text-xs block mt-0.5 ${
                                    selected ? 'text-slate-300' : 'text-slate-500'
                                  }`}
                                >
                                  {opt.hint}
                                </span>
                              </div>
                            </div>
                            {selected && <Check className="w-4 h-4 text-white shrink-0" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* FULL MODE STEP 3: BUDGET RANGE -> AUTO-ADVANCE */}
                {!isQuick && step === 3 && (
                  <div className="space-y-4">
                    <div>
                      <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#0F172A]">
                        What investment range fits this project?
                      </h2>
                      <p className="text-sm text-slate-600 mt-1">
                        Helps us recommend the exact deliverables - tap to continue.
                      </p>
                    </div>

                    <div className="space-y-2.5">
                      {BUDGET_BANDS.map((band, idx) => {
                        const selected = budget === band.value;
                        return (
                          <button
                            key={band.value}
                            type="button"
                            onClick={() => handleSelectAndAdvance(setBudget, band.value, 4)}
                            className={`w-full p-4 rounded-xl border text-left transition-all active:scale-[0.98] cursor-pointer flex items-center justify-between gap-4 ${
                              selected
                                ? 'border-[#0F172A] bg-[#0F172A] text-white shadow-sm'
                                : 'border-slate-200 bg-white text-[#0F172A] hover:border-[#0F172A] hover:bg-slate-50'
                            }`}
                          >
                            <div className="flex items-start gap-3">
                              <span
                                className={`font-mono text-xs font-bold w-6 h-6 rounded flex items-center justify-center shrink-0 mt-0.5 ${
                                  selected
                                    ? 'bg-white text-[#0F172A]'
                                    : 'bg-slate-100 text-slate-600'
                                }`}
                              >
                                {LETTERS[idx]}
                              </span>
                              <div>
                                <span className="text-sm sm:text-base font-semibold block">
                                  {band.value}
                                </span>
                                <span
                                  className={`text-xs block mt-0.5 ${
                                    selected ? 'text-slate-300' : 'text-slate-500'
                                  }`}
                                >
                                  {band.hint}
                                </span>
                              </div>
                            </div>
                            {selected && <Check className="w-4 h-4 text-white shrink-0" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* FULL MODE STEP 4: TIMELINE -> AUTO-ADVANCE */}
                {!isQuick && step === 4 && (
                  <div className="space-y-4">
                    <div>
                      <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#0F172A]">
                        How soon do you want to launch?
                      </h2>
                      <p className="text-sm text-slate-600 mt-1">
                        Tap one option to continue automatically.
                      </p>
                    </div>

                    <div className="space-y-2.5">
                      {TIMELINE_OPTIONS.map((opt, idx) => {
                        const selected = timeline === opt.value;
                        return (
                          <button
                            key={opt.value}
                            type="button"
                            onClick={() => handleSelectAndAdvance(setTimeline, opt.value, 5)}
                            className={`w-full p-4 rounded-xl border text-left transition-all active:scale-[0.98] cursor-pointer flex items-center justify-between gap-4 ${
                              selected
                                ? 'border-[#0F172A] bg-[#0F172A] text-white shadow-sm'
                                : 'border-slate-200 bg-white text-[#0F172A] hover:border-[#0F172A] hover:bg-slate-50'
                            }`}
                          >
                            <div className="flex items-start gap-3">
                              <span
                                className={`font-mono text-xs font-bold w-6 h-6 rounded flex items-center justify-center shrink-0 mt-0.5 ${
                                  selected
                                    ? 'bg-white text-[#0F172A]'
                                    : 'bg-slate-100 text-slate-600'
                                }`}
                              >
                                {LETTERS[idx]}
                              </span>
                              <div>
                                <span className="text-sm sm:text-base font-semibold block">
                                  {opt.value}
                                </span>
                                <span
                                  className={`text-xs block mt-0.5 ${
                                    selected ? 'text-slate-300' : 'text-slate-500'
                                  }`}
                                >
                                  {opt.hint}
                                </span>
                              </div>
                            </div>
                            {selected && <Check className="w-4 h-4 text-white shrink-0" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* FULL MODE STEP 5: OPTIONAL WEBSITE / DEMO STYLE / GOAL NOTES */}
                {!isQuick && step === 5 && (
                  <div className="space-y-5">
                    <div>
                      <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#0F172A]">
                        Any current website or goal we should see?
                      </h2>
                      <p className="text-sm text-slate-600 mt-1">
                        Optional - type a quick note or skip straight to the next question.
                      </p>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <label
                          htmlFor="contact-message"
                          className="block text-xs font-mono uppercase tracking-wider text-slate-500 mb-1.5"
                        >
                          Project Goal / Key Requirements
                        </label>
                        <input
                          ref={activeInputRef}
                          id="contact-message"
                          type="text"
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          onKeyDown={(e) => handleKeyDownAdvance(e, () => goToStep(6))}
                          placeholder="e.g., Need a real estate lead portal with WhatsApp alerts..."
                          className="w-full text-base sm:text-lg font-medium text-[#0F172A] placeholder:text-slate-400 bg-transparent border-b-2 border-slate-300 focus:border-[#0F172A] pb-2.5 pt-1 focus:outline-none transition-colors"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                        <div>
                          <label
                            htmlFor="contact-website"
                            className="block text-xs font-mono uppercase tracking-wider text-slate-500 mb-1.5"
                          >
                            Current Website (Optional)
                          </label>
                          <input
                            id="contact-website"
                            type="text"
                            value={website}
                            onChange={(e) => setWebsite(e.target.value)}
                            onKeyDown={(e) => handleKeyDownAdvance(e, () => goToStep(6))}
                            placeholder="https://yourbusiness.com"
                            className="w-full h-[44px] bg-slate-50 border border-slate-300 focus:border-[#0F172A] rounded-xl px-3.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:outline-none transition-colors"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="funnel-demo-trigger"
                            className="block text-xs font-mono uppercase tracking-wider text-slate-500 mb-1.5"
                          >
                            Reference Demo Style (Optional)
                          </label>
                          <div className="relative">
                            <button
                              id="funnel-demo-trigger"
                              type="button"
                              aria-expanded={demoMenuOpen}
                              onClick={() => setDemoMenuOpen((open) => !open)}
                              className="w-full h-[44px] bg-slate-50 border border-slate-300 hover:border-slate-400 focus:border-[#0F172A] rounded-xl px-3.5 text-sm text-[#0F172A] focus:outline-none transition-colors cursor-pointer flex items-center justify-between gap-2 text-left"
                            >
                              <span className="truncate">
                                {activeDemo
                                  ? `${activeDemo.name} (${activeDemo.categoryLabel})`
                                  : 'Custom Design (No specific demo)'}
                              </span>
                              <ChevronDown
                                className={`w-4 h-4 text-slate-500 shrink-0 transition-transform ${
                                  demoMenuOpen ? 'rotate-180' : ''
                                }`}
                              />
                            </button>

                            {demoMenuOpen && (
                              <div className="mt-1.5 max-h-56 overflow-y-auto rounded-xl border border-slate-200 bg-white shadow-lg p-1.5 space-y-0.5 z-30 relative">
                                <button
                                  type="button"
                                  onClick={() => {
                                    setDemoId('custom');
                                    setDemoMenuOpen(false);
                                  }}
                                  className={`w-full text-left px-3 py-2 rounded-lg text-xs sm:text-sm transition-colors cursor-pointer flex items-center justify-between ${
                                    demoId === 'custom'
                                      ? 'bg-[#0F172A] text-white font-semibold'
                                      : 'text-[#0F172A] hover:bg-slate-100'
                                  }`}
                                >
                                  <span>Custom Design (No specific demo)</span>
                                  {demoId === 'custom' && <Check className="w-3.5 h-3.5 shrink-0" />}
                                </button>
                                {SHOWCASE_ITEMS.map((item) => (
                                  <button
                                    key={item.id}
                                    type="button"
                                    onClick={() => {
                                      setDemoId(item.id);
                                      setDemoMenuOpen(false);
                                    }}
                                    className={`w-full text-left px-3 py-2 rounded-lg text-xs sm:text-sm transition-colors cursor-pointer flex items-center justify-between gap-2 ${
                                      demoId === item.id
                                        ? 'bg-[#0F172A] text-white font-semibold'
                                        : 'text-[#0F172A] hover:bg-slate-100'
                                    }`}
                                  >
                                    <span className="truncate">
                                      {item.name} ({item.categoryLabel})
                                    </span>
                                    {demoId === item.id && <Check className="w-3.5 h-3.5 shrink-0" />}
                                  </button>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* FULL MODE STEP 6: NAME (TYPE -> ENTER / NEXT) */}
                {!isQuick && step === 6 && (
                  <div className="space-y-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="text-xl sm:text-2xl font-bold tracking-tight text-[#0F172A] block"
                      >
                        What&apos;s your name?
                      </label>
                      <p className="text-sm text-slate-600 mt-1">
                        Almost done - one final detail after this.
                      </p>
                    </div>

                    <input
                      ref={activeInputRef}
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errorMsg) setErrorMsg('');
                      }}
                      onKeyDown={(e) => handleKeyDownAdvance(e, () => handleValidateNameNext(7))}
                      placeholder="Type your full name..."
                      className="w-full text-lg sm:text-2xl font-medium text-[#0F172A] placeholder:text-slate-400 bg-transparent border-b-2 border-slate-300 focus:border-[#0F172A] pb-3 pt-1 focus:outline-none transition-colors"
                    />
                  </div>
                )}

                {/* FULL MODE STEP 7: FINAL CONTACT + CONSENT + TURNSTILE + SUBMIT */}
                {!isQuick && step === 7 && (
                  <div className="space-y-5">
                    <div>
                      <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#0F172A]">
                        Where should we send your written INR scope, {name}?
                      </h2>
                      <p className="text-sm text-slate-600 mt-1">
                        We reply within a couple of working hours on WhatsApp and email.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="contact-phone"
                          className="block text-xs font-mono uppercase tracking-wider text-slate-500 mb-1.5"
                        >
                          Phone / WhatsApp *
                        </label>
                        <input
                          ref={activeInputRef}
                          id="contact-phone"
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => {
                            setPhone(e.target.value);
                            if (errorMsg) setErrorMsg('');
                          }}
                          placeholder="+91 98XXXXXXXX"
                          className="w-full h-[46px] bg-slate-50 border border-slate-300 focus:border-[#0F172A] rounded-xl px-4 text-sm text-[#0F172A] placeholder:text-slate-400 focus:outline-none transition-colors"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-xs font-mono uppercase tracking-wider text-slate-500 mb-1.5"
                        >
                          Email Address (Optional)
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@business.com"
                          className="w-full h-[46px] bg-slate-50 border border-slate-300 focus:border-[#0F172A] rounded-xl px-4 text-sm text-[#0F172A] placeholder:text-slate-400 focus:outline-none transition-colors"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-city"
                        className="block text-xs font-mono uppercase tracking-wider text-slate-500 mb-1.5"
                      >
                        City / Location
                      </label>
                      <input
                        id="contact-city"
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="Ghaziabad / Noida / Gurugram / Delhi"
                        className="w-full h-[46px] bg-slate-50 border border-slate-300 focus:border-[#0F172A] rounded-xl px-4 text-sm text-[#0F172A] placeholder:text-slate-400 focus:outline-none transition-colors"
                      />
                    </div>

                    <div className="max-w-full overflow-hidden">
                      <div className="origin-left scale-[0.92] sm:scale-100">
                        <TurnstileWidget theme="light" onToken={setTurnstileToken} />
                      </div>
                    </div>

                    <label className="flex items-start gap-2.5 text-xs text-slate-600 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={consentChecked}
                        onChange={(e) => setConsentChecked(e.target.checked)}
                        className="h-4 w-4 mt-0.5 rounded border-slate-300 accent-[#0F172A] shrink-0 cursor-pointer"
                      />
                      <span>
                        I agree to the{' '}
                        <a
                          href="/privacy-policy"
                          className="text-[#0F172A] font-semibold underline underline-offset-2 hover:text-[#1D4ED8]"
                        >
                          Privacy Policy
                        </a>{' '}
                        and consent to being contacted regarding this inquiry.
                      </span>
                    </label>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            {/* Inline Error Bar */}
            {errorMsg && (
              <div className="mt-5 rounded-xl border border-rose-200 bg-rose-50 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <p className="text-xs sm:text-sm text-rose-700 font-medium">{errorMsg}</p>
                <a
                  href={getWhatsAppUrl(
                    `Hi Vine B Digital, I am ${name || 'a prospect'} reaching out regarding ${service}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 text-xs font-semibold bg-[#25D366] text-black px-3.5 py-2 rounded-full hover:brightness-105 transition-all shrink-0"
                >
                  <MessageCircle className="w-3.5 h-3.5" /> Chat on WhatsApp
                </a>
              </div>
            )}

            {/* Bottom Controls: Back + Next / Skip / Submit */}
            <div className="pt-6 mt-7 border-t border-slate-200 flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center justify-between sm:justify-start gap-3">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={() => goToStep(step - 1)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-[#0F172A] transition-colors cursor-pointer py-1"
                  >
                    <ArrowLeft className="w-4 h-4" /> Previous
                  </button>
                ) : (
                  <Link
                    href="/projects"
                    className="text-xs font-semibold text-[#1D4ED8] hover:underline inline-flex items-center gap-1"
                  >
                    Inspect Live Demos First <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-end gap-3 w-full sm:w-auto">
                {/* Optional Skip on Step 5 of Full Mode */}
                {!isQuick && step === 5 && (
                  <button
                    key="btn-skip-step"
                    type="button"
                    onClick={() => goToStep(6)}
                    className="text-xs sm:text-sm font-medium text-slate-500 hover:text-[#0F172A] px-3 py-2 transition-colors cursor-pointer"
                  >
                    Skip
                  </button>
                )}

                {/* Next / Continue Button for Selection Steps (fallback) & Text Steps */}
                {step < totalSteps ? (
                  <button
                    key="btn-next-step"
                    type="button"
                    onClick={() => {
                      if (isQuick && step === 2) handleValidateNameNext(3);
                      else if (isQuick && step === 3) handleValidatePhoneNext(4);
                      else if (!isQuick && step === 6) handleValidateNameNext(7);
                      else goToStep(step + 1);
                    }}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#0F172A] hover:bg-slate-800 text-white font-semibold text-sm px-5 py-3 rounded-xl transition-all active:scale-[0.98] cursor-pointer"
                  >
                    <span>
                      {(isQuick && (step === 2 || step === 3)) || (!isQuick && (step === 5 || step === 6))
                        ? 'Continue'
                        : 'Next'}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                    {((isQuick && (step === 2 || step === 3)) || (!isQuick && (step === 5 || step === 6))) && (
                      <span className="hidden sm:inline-flex items-center gap-1 text-[10px] font-mono text-slate-300 border-l border-white/20 pl-2 ml-0.5">
                        Enter <CornerDownLeft className="w-3 h-3" />
                      </span>
                    )}
                  </button>
                ) : (
                  <button
                    key="btn-submit-step"
                    type="button"
                    disabled={submitting}
                    onClick={() => void handleSubmit()}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#0F172A] hover:bg-slate-800 text-white font-semibold text-sm sm:text-base px-6 py-3.5 rounded-xl transition-all active:scale-[0.98] cursor-pointer disabled:opacity-60"
                  >
                    <span>
                      {submitting
                        ? 'Sending...'
                        : isQuick
                        ? 'Get Free Growth Plan'
                        : 'Submit & Get Proposal'}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

'use client';

import React, { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  Calendar,
  ArrowRight,
  ArrowLeft,
  ArrowUpRight,
  Check,
  ChevronDown,
  Monitor,
} from 'lucide-react';
import {
  SITE_CONFIG,
  SERVICE_OPTIONS,
  getWhatsAppUrl,
  getTelUrl,
  getMailtoUrl,
} from '@/lib/site-config';
import { SHOWCASE_ITEMS } from '@/lib/demos';
import { submitLead, trackEvent } from '@/lib/firebase';
import TurnstileWidget from '@/components/TurnstileWidget';

const MARKET_OPTIONS = [
  'Ghaziabad / Delhi NCR',
  'Pan-India (Mumbai, Bengaluru, etc.)',
  'International (US / UK / UAE / Global)',
] as const;

const BUDGET_BANDS = [
  '₹9,999 – ₹15,000 (Starter Build / Monthly Retainer)',
  '₹15,000 – ₹35,000 (Custom Website / E-Commerce)',
  '₹35,000 – ₹75,000+ (Full Store + Growth Funnel)',
  'Custom Scope / International (USD)',
] as const;

const TIMELINE_OPTIONS = [
  'Urgent Launch (1–2 Weeks)',
  'Standard Sprint (2–4 Weeks)',
  'Ongoing Monthly Growth Retainer',
] as const;

function GuidedProjectFunnel() {
  const searchParams = useSearchParams();
  const paramService = searchParams.get('service') || '';
  const paramDemoId = searchParams.get('demo') || '';
  const paramMode = searchParams.get('mode') || '';

  const matchedService =
    SERVICE_OPTIONS.find((s) => s.toLowerCase().includes(paramService.toLowerCase())) ||
    SERVICE_OPTIONS[0];
  const matchedDemo = SHOWCASE_ITEMS.find((d) => d.id === paramDemoId);

  const [funnelTab, setFunnelTab] = useState<'brief' | 'calendar'>(
    paramMode === 'call' ? 'calendar' : 'brief'
  );
  const [step, setStep] = useState<1 | 2 | 3>(1);

  const [service, setService] = useState<string>(matchedService);
  const [demoId, setDemoId] = useState<string>(matchedDemo?.id || 'custom');
  const [market, setMarket] = useState<string>(MARKET_OPTIONS[0]);
  const [budget, setBudget] = useState<string>(BUDGET_BANDS[1]);
  const [timeline, setTimeline] = useState<string>(TIMELINE_OPTIONS[1]);
  const [website, setWebsite] = useState('');
  const [message, setMessage] = useState('');

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('Ghaziabad / Delhi NCR');
  const [turnstileToken, setTurnstileToken] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    const t = setTimeout(() => {
      if (paramService) {
        const found = SERVICE_OPTIONS.find((s) =>
          s.toLowerCase().includes(paramService.toLowerCase())
        );
        if (found) setService(found);
      }
      if (paramDemoId && SHOWCASE_ITEMS.some((d) => d.id === paramDemoId)) {
        setDemoId(paramDemoId);
      }
      if (paramMode === 'call') {
        setFunnelTab('calendar');
      }
    }, 0);
    return () => clearTimeout(t);
  }, [paramService, paramDemoId, paramMode]);

  const activeDemo = SHOWCASE_ITEMS.find((d) => d.id === demoId) || null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      setErrorMsg('Please provide your name and WhatsApp / phone number.');
      return;
    }

    setSubmitting(true);
    setErrorMsg('');

    const structuredNotes = [
      `Target Market: ${market}`,
      `Budget Range: ${budget}`,
      `Timeline: ${timeline}`,
      activeDemo ? `Reference Demo: ${activeDemo.name} (${activeDemo.domain})` : 'Reference Demo: Custom',
      message ? `Goals: ${message}` : '',
    ]
      .filter(Boolean)
      .join(' | ');

    try {
      await submitLead({
        name,
        phone,
        email,
        city,
        service,
        website,
        message: structuredNotes,
        source: 'guided_project_funnel',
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

  return (
    <div id="project-funnel" className="scroll-mt-28 bg-[#0B0E14] border border-white/12 rounded-2xl p-6 sm:p-10">
      {/* Top Mode Switcher: Guided Brief vs Direct Calendar */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-7 border-b border-white/10">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-wider text-[#38BDF8]">
            Guided Conversion Funnel · No Popups
          </p>
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight mt-1">
            {funnelTab === 'brief' ? 'Configure your project scope' : 'Schedule a 45-min strategy call'}
          </h2>
        </div>

        <div className="inline-flex rounded-lg bg-[#06080F] border border-white/10 p-1">
          <button
            type="button"
            onClick={() => setFunnelTab('brief')}
            className={`px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
              funnelTab === 'brief'
                ? 'bg-white text-[#06080F]'
                : 'text-white/65 hover:text-white'
            }`}
          >
            3-Step Project Brief
          </button>
          <button
            type="button"
            onClick={() => setFunnelTab('calendar')}
            className={`px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
              funnelTab === 'calendar'
                ? 'bg-white text-[#06080F]'
                : 'text-white/65 hover:text-white'
            }`}
          >
            Book Cal.id Slot
          </button>
        </div>
      </div>

      {/* Selected Reference Demo Strip */}
      {activeDemo && (
        <div className="mb-7 rounded-xl bg-[#06080F] border border-[#38BDF8]/30 px-4 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <Monitor className="w-4 h-4 text-[#38BDF8] shrink-0" />
            <div className="min-w-0">
              <p className="text-xs font-semibold text-white truncate">
                Reference Build: {activeDemo.name} ({activeDemo.domain})
              </p>
              <p className="text-[11px] text-white/55">
                {activeDemo.recommendedService} · Starts {activeDemo.startingPriceInr}
              </p>
            </div>
          </div>
          <Link
            href={`/projects?demo=${encodeURIComponent(activeDemo.id)}`}
            className="text-xs font-medium text-[#38BDF8] hover:underline inline-flex items-center gap-1 shrink-0"
          >
            Inspect Live Demo <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      )}

      {funnelTab === 'calendar' ? (
        <div className="py-4 space-y-6">
          <div className="space-y-2">
            <p className="text-sm sm:text-base text-white/75 leading-relaxed">
              Reserve a dedicated 45-minute strategy, architecture &amp; pricing call directly on
              our Cal.id calendar. Prefer sending your requirements first? Switch back to the
              3-Step Project Brief tab anytime.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-y border-white/10 py-5 text-sm">
            <div>
              <span className="font-mono text-[10px] uppercase text-[#38BDF8] block mb-1">
                01 · Live Audit
              </span>
              <span className="text-white/85">Speed, SEO &amp; conversion check of your current presence</span>
            </div>
            <div>
              <span className="font-mono text-[10px] uppercase text-[#38BDF8] block mb-1">
                02 · Demo Walkthrough
              </span>
              <span className="text-white/85">Walk through relevant live builds from our portfolio</span>
            </div>
            <div>
              <span className="font-mono text-[10px] uppercase text-[#38BDF8] block mb-1">
                03 · Exact INR Quote
              </span>
              <span className="text-white/85">Clear milestone pricing &amp; launch calendar</span>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={SITE_CONFIG.calBookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white hover:bg-slate-200 text-[#06080F] text-sm font-semibold px-6 py-3.5 rounded-xl transition-colors"
            >
              <Calendar className="w-4 h-4" /> Open Cal.id Time Slots <ArrowUpRight className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={() => setFunnelTab('brief')}
              className="inline-flex items-center gap-2 border border-white/15 hover:border-white/35 text-white text-sm font-medium px-5 py-3.5 rounded-xl transition-colors cursor-pointer"
            >
              Fill Project Brief Instead
            </button>
          </div>
        </div>
      ) : submitted ? (
        <div className="py-8 space-y-5">
          <div className="inline-flex items-center gap-2 text-emerald-400 font-mono text-xs uppercase tracking-widest">
            <Check className="w-4 h-4" /> Brief Confirmed &amp; Logged
          </div>
          <h3 className="text-3xl font-bold tracking-tight">
            Thanks {name} — we&apos;ve received your tailored scope.
          </h3>
          <p className="text-white/70 leading-relaxed max-w-lg text-sm sm:text-base">
            We&apos;ve logged <strong>{service}</strong> ({budget} · {timeline})
            {activeDemo ? ` inspired by ${activeDemo.name}` : ''}. Our team replies within a couple
            of working hours on WhatsApp and email with a proposal &amp; milestone schedule.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href={SITE_CONFIG.calBookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white hover:bg-slate-200 text-[#06080F] font-semibold text-sm px-6 py-3 rounded-xl transition-colors"
            >
              Lock 45-Min Cal.id Slot <ArrowUpRight className="w-4 h-4" />
            </a>
            <a
              href={getWhatsAppUrl(
                `Hi Vine B Digital, I submitted a funnel brief as ${name} for ${service} (${budget}).`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-white/20 hover:border-white/40 text-white font-medium text-sm px-5 py-3 rounded-xl transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-[#25D366]" /> Chat on WhatsApp
            </a>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 border border-white/10 text-white/75 hover:text-white font-medium text-sm px-5 py-3 rounded-xl transition-colors"
            >
              Explore More Live Demos
            </Link>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Funnel Step Indicator */}
          <div className="grid grid-cols-3 gap-2">
            {[
              { id: 1 as const, label: '01 · Service & Demo' },
              { id: 2 as const, label: '02 · Scope & Budget' },
              { id: 3 as const, label: '03 · Contact Details' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setStep(item.id)}
                className={`py-2.5 px-3 rounded-lg text-left border transition-colors cursor-pointer ${
                  step === item.id
                    ? 'border-[#38BDF8] bg-white/[0.06] text-white'
                    : step > item.id
                    ? 'border-white/20 bg-white/[0.02] text-white/80'
                    : 'border-white/10 text-white/45'
                }`}
              >
                <span className="font-mono text-[11px] block truncate">{item.label}</span>
              </button>
            ))}
          </div>

          {/* Step 1: Service, Reference Demo & Market */}
          {step === 1 && (
            <div className="space-y-5">
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-white/55 mb-2.5">
                  1. What would you like us to build or grow?
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {SERVICE_OPTIONS.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setService(opt)}
                      className={`p-3 rounded-xl border text-left text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                        service === opt
                          ? 'border-[#38BDF8] bg-[#38BDF8]/10 text-white'
                          : 'border-white/12 bg-[#06080F] text-white/70 hover:border-white/30'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="funnel-demo"
                    className="block text-xs font-mono uppercase tracking-wider text-white/55 mb-2"
                  >
                    2. Reference Demo Style (Optional)
                  </label>
                  <div className="relative">
                    <select
                      id="funnel-demo"
                      value={demoId}
                      onChange={(e) => setDemoId(e.target.value)}
                      style={{ WebkitAppearance: 'none', appearance: 'none' }}
                      className="dark-form-select !w-full h-[46px] truncate whitespace-nowrap appearance-none bg-[#06080F] border border-white/15 focus:border-[#38BDF8] rounded-lg px-4 pr-10 text-sm text-white focus:outline-none transition-colors cursor-pointer"
                    >
                      <option value="custom" className="bg-[#0D111C] text-white">
                        Custom Design (No specific demo)
                      </option>
                      {SHOWCASE_ITEMS.map((item) => (
                        <option key={item.id} value={item.id} className="bg-[#0D111C] text-white">
                          {item.name} ({item.categoryLabel})
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="w-4 h-4 text-white/50 pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2" />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="funnel-market"
                    className="block text-xs font-mono uppercase tracking-wider text-white/55 mb-2"
                  >
                    3. Target Audience / Market
                  </label>
                  <div className="relative">
                    <select
                      id="funnel-market"
                      value={market}
                      onChange={(e) => setMarket(e.target.value)}
                      style={{ WebkitAppearance: 'none', appearance: 'none' }}
                      className="dark-form-select !w-full h-[46px] truncate whitespace-nowrap appearance-none bg-[#06080F] border border-white/15 focus:border-[#38BDF8] rounded-lg px-4 pr-10 text-sm text-white focus:outline-none transition-colors cursor-pointer"
                    >
                      {MARKET_OPTIONS.map((m) => (
                        <option key={m} value={m} className="bg-[#0D111C] text-white">
                          {m}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="w-4 h-4 text-white/50 pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2" />
                  </div>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                <Link
                  href="/projects"
                  className="text-xs font-medium text-[#38BDF8] hover:underline inline-flex items-center gap-1"
                >
                  Want to watch demos first? Open Interactive Stage <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="inline-flex items-center gap-2 bg-white hover:bg-slate-200 text-[#06080F] font-semibold text-sm px-6 py-3 rounded-xl transition-colors cursor-pointer"
                >
                  Continue to Budget &amp; Timeline <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* Step 2: Budget, Timeline & Project Notes */}
          {step === 2 && (
            <div className="space-y-5">
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-white/55 mb-2.5">
                  Estimated Investment Range
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {BUDGET_BANDS.map((band) => (
                    <button
                      key={band}
                      type="button"
                      onClick={() => setBudget(band)}
                      className={`p-3 rounded-xl border text-left text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                        budget === band
                          ? 'border-[#38BDF8] bg-[#38BDF8]/10 text-white'
                          : 'border-white/12 bg-[#06080F] text-white/70 hover:border-white/30'
                      }`}
                    >
                      {band}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="funnel-timeline"
                    className="block text-xs font-mono uppercase tracking-wider text-white/55 mb-2"
                  >
                    Target Timeline
                  </label>
                  <div className="relative">
                    <select
                      id="funnel-timeline"
                      value={timeline}
                      onChange={(e) => setTimeline(e.target.value)}
                      style={{ WebkitAppearance: 'none', appearance: 'none' }}
                      className="dark-form-select !w-full h-[46px] truncate whitespace-nowrap appearance-none bg-[#06080F] border border-white/15 focus:border-[#38BDF8] rounded-lg px-4 pr-10 text-sm text-white focus:outline-none transition-colors cursor-pointer"
                    >
                      {TIMELINE_OPTIONS.map((t) => (
                        <option key={t} value={t} className="bg-[#0D111C] text-white">
                          {t}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="w-4 h-4 text-white/50 pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2" />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-website"
                    className="block text-xs font-mono uppercase tracking-wider text-white/55 mb-2"
                  >
                    Current Website (Optional)
                  </label>
                  <input
                    id="contact-website"
                    type="text"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                    placeholder="https://example.com"
                    className="w-full h-[46px] bg-[#06080F] border border-white/15 focus:border-[#38BDF8] rounded-lg px-4 text-sm text-white placeholder:text-white/30 focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-mono uppercase tracking-wider text-white/55 mb-2"
                >
                  Business Goals / Pages / Requirements
                </label>
                <textarea
                  id="contact-message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us what you want to launch, improve, or rank..."
                  className="w-full bg-[#06080F] border border-white/15 focus:border-[#38BDF8] rounded-lg px-4 py-3 text-sm text-white placeholder:text-white/30 focus:outline-none transition-colors resize-none"
                />
              </div>

              <div className="pt-2 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-white/70 hover:text-white transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" /> Back
                </button>
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="inline-flex items-center gap-2 bg-white hover:bg-slate-200 text-[#06080F] font-semibold text-sm px-6 py-3 rounded-xl transition-colors cursor-pointer"
                >
                  Final Step: Your Contact <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Contact Details, Turnstile & Submit */}
          {step === 3 && (
            <div className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-mono uppercase tracking-wider text-white/55 mb-2"
                  >
                    Full Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your Name"
                    className="w-full h-[46px] bg-[#06080F] border border-white/15 focus:border-[#38BDF8] rounded-lg px-4 text-sm text-white placeholder:text-white/30 focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-xs font-mono uppercase tracking-wider text-white/55 mb-2"
                  >
                    Phone / WhatsApp *
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXXXXXXX"
                    className="w-full h-[46px] bg-[#06080F] border border-white/15 focus:border-[#38BDF8] rounded-lg px-4 text-sm text-white placeholder:text-white/30 focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-mono uppercase tracking-wider text-white/55 mb-2"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@business.com"
                    className="w-full h-[46px] bg-[#06080F] border border-white/15 focus:border-[#38BDF8] rounded-lg px-4 text-sm text-white placeholder:text-white/30 focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-city"
                    className="block text-xs font-mono uppercase tracking-wider text-white/55 mb-2"
                  >
                    City / Location
                  </label>
                  <input
                    id="contact-city"
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Ghaziabad / Noida / Gurugram / Delhi"
                    className="w-full h-[46px] bg-[#06080F] border border-white/15 focus:border-[#38BDF8] rounded-lg px-4 text-sm text-white placeholder:text-white/30 focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <TurnstileWidget theme="dark" onToken={setTurnstileToken} />

              <label className="flex items-center gap-2.5 text-xs text-white/65 cursor-pointer select-none">
                <input
                  type="checkbox"
                  required
                  className="h-4 w-4 rounded border-white/25 bg-[#06080F] accent-[#38BDF8] shrink-0 cursor-pointer"
                />
                <span>
                  I agree to the{' '}
                  <a
                    href="/privacy-policy"
                    className="text-white underline underline-offset-2 hover:text-[#38BDF8]"
                  >
                    Privacy Policy
                  </a>{' '}
                  and consent to being contacted regarding this inquiry.
                </span>
              </label>

              {errorMsg && (
                <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <p className="text-sm text-rose-300 font-medium">{errorMsg}</p>
                  <a
                    href={getWhatsAppUrl(
                      `Hi Vine B Digital, I am ${name || 'a prospect'} (${city}) reaching out regarding ${service} (${budget}).`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 text-xs font-semibold bg-[#25D366] text-black px-4 py-2 rounded-full hover:brightness-105 transition-all shrink-0"
                  >
                    <MessageCircle className="w-3.5 h-3.5" /> Send Brief on WhatsApp
                  </a>
                </div>
              )}

              <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-white/70 hover:text-white transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" /> Back
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="bg-white hover:bg-slate-200 text-[#06080F] font-semibold text-sm sm:text-base px-7 py-3.5 rounded-xl transition-colors w-full sm:w-auto cursor-pointer disabled:opacity-60"
                >
                  {submitting ? 'Submitting Brief...' : 'Submit Scope & Request Proposal'}
                </button>
              </div>
            </div>
          )}
        </form>
      )}
    </div>
  );
}

export default function Contact() {
  return (
    <div className="bg-[#06080F] text-white min-h-screen pt-28 sm:pt-36 pb-28">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Top Heading */}
        <div className="max-w-3xl mb-14 sm:mb-16">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8] mb-4">
            Start a Project · Delhi NCR &amp; Global
          </p>
          <h1 className="text-4xl sm:text-6xl lg:text-[64px] font-bold tracking-tight leading-[1.05] mb-5">
            Build your project roadmap in 60 seconds.
          </h1>
          <p className="text-base sm:text-xl text-white/70 leading-relaxed">
            Pick your service, attach a live demo style from our showcase, choose your target
            timeline, and receive a clear INR proposal or book a 45-minute call directly.
          </p>
        </div>

        {/* Main Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Column: Direct Details + Map */}
          <div className="lg:col-span-5 space-y-8">
            <div className="border-t border-white/15 pt-6 space-y-6">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-white/45 mb-1.5">
                  Phone &amp; WhatsApp (Sales &amp; Support)
                </p>
                <div className="flex flex-wrap items-center gap-4">
                  <a
                    href={getTelUrl()}
                    onClick={() => void trackEvent('phone_click', { location: 'contact_page' })}
                    className="inline-flex items-center gap-2 text-lg sm:text-xl font-semibold text-white hover:text-[#38BDF8] transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#38BDF8]" />
                    {SITE_CONFIG.phoneDisplay}
                  </a>
                  <a
                    href={getWhatsAppUrl('Hi Vine B Digital, connecting from the Contact page.')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold px-3.5 py-1.5 rounded-lg bg-[#25D366]/15 text-[#25D366] border border-[#25D366]/30 hover:bg-[#25D366] hover:text-black transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5" /> WhatsApp Chat
                  </a>
                </div>
              </div>

              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-white/45 mb-1.5">
                  Email &amp; Support Desk
                </p>
                <a
                  href={getMailtoUrl()}
                  className="inline-flex items-center gap-2 text-base sm:text-lg text-white hover:text-[#38BDF8] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#38BDF8]" />
                  {SITE_CONFIG.email}
                </a>
                <p className="text-xs text-white/45 mt-1">
                  Direct studio desk: {SITE_CONFIG.backupEmail}
                </p>
              </div>

              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-white/45 mb-1.5">
                  Registered Office · Ghaziabad
                </p>
                <p className="inline-flex items-start gap-2 text-sm sm:text-base text-white/85 leading-relaxed">
                  <MapPin className="w-4 h-4 text-[#38BDF8] shrink-0 mt-1" />
                  <span>{SITE_CONFIG.address.full}</span>
                </p>
                <p className="text-xs text-white/55 mt-2">
                  {SITE_CONFIG.legalName} ({SITE_CONFIG.entityType}) · Mon–Sat, 10:00 AM – 7:30 PM
                  IST
                </p>
                <div className="mt-3 flex flex-wrap gap-3">
                  <a
                    href={SITE_CONFIG.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#38BDF8] hover:underline underline-offset-4"
                  >
                    Open in Google Maps &amp; Reviews <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  <span className="text-xs font-mono text-white/45">
                    {SITE_CONFIG.udyamNumber}
                  </span>
                </div>
              </div>
            </div>

            {/* Embedded Google Map */}
            <div className="rounded-2xl overflow-hidden border border-white/12 bg-[#0B0E14] h-[240px]">
              <iframe
                src={SITE_CONFIG.googleMapsEmbedUrl}
                title="Vine B Digital Ghaziabad Office Map"
                width="100%"
                height="100%"
                loading="lazy"
                className="w-full h-full border-0 grayscale contrast-125 opacity-90 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Right Column: Guided 3-Step Funnel */}
          <div className="lg:col-span-7">
            <Suspense
              fallback={
                <div className="h-[520px] rounded-2xl bg-[#0B0E14] border border-white/10 p-8 animate-pulse" />
              }
            >
              <GuidedProjectFunnel />
            </Suspense>
          </div>
        </div>
      </div>
    </div>
  );
}

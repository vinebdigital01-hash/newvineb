'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { X, ArrowUpRight, Check, Calendar, MessageCircle, Phone, ChevronDown } from 'lucide-react';
import {
  SITE_CONFIG,
  SERVICE_OPTIONS,
  getWhatsAppUrl,
  getTelUrl,
} from '@/lib/site-config';
import { submitLead, trackEvent } from '@/lib/firebase';
import TurnstileWidget from '@/components/TurnstileWidget';

type BookingMode = 'calendar' | 'brief';

interface OpenOptions {
  service?: string;
  mode?: BookingMode;
  source?: string;
}

interface BookingModalContextValue {
  openBooking: (options?: OpenOptions) => void;
  closeBooking: () => void;
}

const BookingModalContext = createContext<BookingModalContextValue>({
  openBooking: () => {},
  closeBooking: () => {},
});

/**
 * Hook allowing any CTA button across the site to trigger the Strategy Call & Quick Brief modal.
 */
export function useBookingModal() {
  return useContext(BookingModalContext);
}

/**
 * Provides a shared editorial dark-obsidian booking modal integrating Cal.id, Firebase leads,
 * direct phone, and pre-filled WhatsApp handoff.
 */
export function BookingModalProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [mode, setMode] = useState<BookingMode>('brief');
  const [source, setSource] = useState('website_cta');

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('Ghaziabad / Delhi NCR');
  const [service, setService] = useState<string>(SERVICE_OPTIONS[0]);
  const [website, setWebsite] = useState('');
  const [turnstileToken, setTurnstileToken] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const openBooking = useCallback((options?: OpenOptions) => {
    if (options?.service) setService(options.service);
    if (options?.mode) setMode(options.mode);
    if (options?.source) setSource(options.source);
    setSubmitted(false);
    setErrorMsg('');
    setIsOpen(true);
    void trackEvent('open_booking_modal', { source: options?.source || 'cta' });
  }, []);

  const closeBooking = useCallback(() => {
    setIsOpen(false);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeBooking();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, closeBooking]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      setErrorMsg('Please enter your name and WhatsApp / phone number.');
      return;
    }

    setSubmitting(true);
    setErrorMsg('');
    try {
      await submitLead({
        name,
        phone,
        email,
        city,
        service,
        website,
        source,
        turnstileToken,
      });
      setSubmitted(true);
    } catch (err) {
      setErrorMsg(
        err instanceof Error && err.message
          ? err.message
          : 'Could not submit right now. Tap WhatsApp below for an instant reply.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappSummaryUrl = getWhatsAppUrl(
    `Hi Vine B Digital, I am ${name || 'a business owner'} from ${city}. Looking for help with: ${service}.${website ? ` Website: ${website}` : ''}`
  );

  return (
    <BookingModalContext.Provider value={{ openBooking, closeBooking }}>
      {children}

      {isOpen && (
        <div
          className="fixed inset-0 z-[100000] bg-black/80 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Book Strategy Call"
          onClick={closeBooking}
        >
          <div
            className="relative w-full sm:max-w-2xl max-h-[92dvh] overflow-y-auto bg-[#0D111C] text-white border border-white/15 rounded-t-2xl sm:rounded-2xl shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header Bar */}
            <div className="flex items-start justify-between gap-4 px-5 sm:px-7 pt-5 pb-4 border-b border-white/10">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#22D3EE]">
                  Vine B Digital · Delhi NCR &amp; Global
                </p>
                <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-white mt-1">
                  Start Your 45-Min Growth Audit
                </h3>
              </div>
              <button
                type="button"
                onClick={closeBooking}
                aria-label="Close booking dialog"
                className="p-2 text-white/60 hover:text-white transition-colors rounded-full border border-white/10 hover:border-white/30 shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Clean Hairline Mode Switcher */}
            <div className="grid grid-cols-2 border-b border-white/10 text-xs sm:text-sm font-medium">
              <button
                type="button"
                onClick={() => setMode('brief')}
                className={`py-3.5 px-4 text-center transition-colors border-b-2 ${
                  mode === 'brief'
                    ? 'border-[#22D3EE] text-white bg-white/[0.03]'
                    : 'border-transparent text-white/50 hover:text-white/80'
                }`}
              >
                01 · 60-Sec Callback Brief
              </button>
              <button
                type="button"
                onClick={() => setMode('calendar')}
                className={`py-3.5 px-4 text-center transition-colors border-b-2 ${
                  mode === 'calendar'
                    ? 'border-[#22D3EE] text-white bg-white/[0.03]'
                    : 'border-transparent text-white/50 hover:text-white/80'
                }`}
              >
                02 · Pick 45-Min Slot (Cal.id)
              </button>
            </div>

            {/* Body */}
            <div className="p-5 sm:p-7">
              {mode === 'brief' ? (
                submitted ? (
                  <div className="py-6 space-y-5">
                    <div className="inline-flex items-center gap-2 text-[#22D3EE] font-mono text-xs uppercase tracking-widest">
                      <Check className="w-4 h-4" /> Request Saved
                    </div>
                    <h4 className="text-2xl font-semibold text-white tracking-tight">
                      We&apos;ve received your brief, {name}.
                    </h4>
                    <p className="text-sm text-white/70 leading-relaxed max-w-lg">
                      Want to lock your 45-minute strategy slot right now or message us directly on
                      WhatsApp?
                    </p>
                    <div className="flex flex-col sm:flex-row gap-3 pt-2">
                      <button
                        type="button"
                        onClick={() => setMode('calendar')}
                        className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#2563EB] to-[#0891B2] text-white font-semibold text-sm px-5 py-3 rounded-full hover:brightness-110 transition-all"
                      >
                        <Calendar className="w-4 h-4" />
                        Book 45-Min Slot Now
                      </button>
                      <a
                        href={whatsappSummaryUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 border border-white/20 text-white font-medium text-sm px-5 py-3 rounded-full hover:border-[#22D3EE] transition-colors"
                      >
                        <MessageCircle className="w-4 h-4 text-[#25D366]" />
                        Send Brief on WhatsApp
                      </a>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[11px] font-mono uppercase tracking-wider text-white/55 mb-1.5">
                          Your Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="e.g., Rohit Sharma"
                          className="w-full bg-white/[0.04] border border-white/15 focus:border-[#22D3EE] rounded-lg px-3.5 py-2.5 text-sm text-white placeholder:text-white/30 focus:outline-none transition-colors"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-mono uppercase tracking-wider text-white/55 mb-1.5">
                          WhatsApp / Phone *
                        </label>
                        <input
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+91 98XXXXXXXX"
                          className="w-full bg-white/[0.04] border border-white/15 focus:border-[#22D3EE] rounded-lg px-3.5 py-2.5 text-sm text-white placeholder:text-white/30 focus:outline-none transition-colors"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[11px] font-mono uppercase tracking-wider text-white/55 mb-1.5">
                          Email
                        </label>
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@company.com"
                          className="w-full bg-white/[0.04] border border-white/15 focus:border-[#22D3EE] rounded-lg px-3.5 py-2.5 text-sm text-white placeholder:text-white/30 focus:outline-none transition-colors"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-mono uppercase tracking-wider text-white/55 mb-1.5">
                          City / Region
                        </label>
                        <input
                          type="text"
                          value={city}
                          onChange={(e) => setCity(e.target.value)}
                          placeholder="Ghaziabad / Noida / Gurugram / Delhi"
                          className="w-full bg-white/[0.04] border border-white/15 focus:border-[#22D3EE] rounded-lg px-3.5 py-2.5 text-sm text-white placeholder:text-white/30 focus:outline-none transition-colors"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[11px] font-mono uppercase tracking-wider text-white/55 mb-1.5">
                          Primary Focus
                        </label>
                        <div className="relative">
                          <select
                            value={service}
                            onChange={(e) => setService(e.target.value)}
                            style={{ WebkitAppearance: 'none', appearance: 'none' }}
                            className="dark-form-select !w-full h-[42px] truncate whitespace-nowrap appearance-none bg-[#06080F] border border-white/15 focus:border-[#22D3EE] rounded-lg px-3.5 pr-10 text-sm text-white focus:outline-none transition-colors cursor-pointer"
                          >
                            {SERVICE_OPTIONS.map((opt) => (
                              <option key={opt} value={opt} className="bg-[#0D111C] text-white">
                                {opt}
                              </option>
                            ))}
                          </select>
                          <ChevronDown className="w-4 h-4 text-white/50 pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" />
                        </div>
                      </div>
                      <div>
                        <label className="block text-[11px] font-mono uppercase tracking-wider text-white/55 mb-1.5">
                          Website URL (Optional)
                        </label>
                        <input
                          type="text"
                          value={website}
                          onChange={(e) => setWebsite(e.target.value)}
                          placeholder="https://yourbusiness.com"
                          className="w-full bg-white/[0.04] border border-white/15 focus:border-[#22D3EE] rounded-lg px-3.5 py-2.5 text-sm text-white placeholder:text-white/30 focus:outline-none transition-colors"
                        />
                      </div>
                    </div>

                    <TurnstileWidget theme="dark" onToken={setTurnstileToken} className="pt-1" />

                    <label className="flex items-center gap-2.5 text-xs text-white/65 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        required
                        className="h-4 w-4 rounded border-white/25 bg-[#06080F] accent-[#22D3EE] shrink-0 cursor-pointer"
                      />
                      <span>
                        I agree to the{' '}
                        <a
                          href="/privacy-policy"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-white underline underline-offset-2 hover:text-[#22D3EE]"
                        >
                          Privacy Policy
                        </a>{' '}
                        and consent to being contacted regarding this inquiry.
                      </span>
                    </label>

                    {errorMsg && (
                      <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                        <p className="text-xs text-rose-300 font-medium">{errorMsg}</p>
                        <a
                          href={whatsappSummaryUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-1.5 text-xs font-semibold bg-[#25D366] text-black px-3.5 py-1.5 rounded-full hover:brightness-105 transition-all shrink-0"
                        >
                          <MessageCircle className="w-3.5 h-3.5" /> Send Brief on WhatsApp
                        </a>
                      </div>
                    )}

                    <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                      <button
                        type="submit"
                        disabled={submitting}
                        className="bg-gradient-to-r from-[#2563EB] to-[#0891B2] text-white font-semibold text-sm px-6 py-3 rounded-full hover:brightness-110 disabled:opacity-60 transition-all cursor-pointer shadow-[0_8px_24px_rgba(37,99,235,0.3)]"
                      >
                        {submitting ? 'Saving Brief...' : 'Request Free Audit & Callback'}
                      </button>

                      <div className="flex items-center justify-center gap-4 text-xs text-white/65">
                        <a
                          href={getTelUrl()}
                          onClick={() => void trackEvent('phone_click', { location: 'booking_modal' })}
                          className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                        >
                          <Phone className="w-3.5 h-3.5 text-[#22D3EE]" />
                          {SITE_CONFIG.phoneDisplay}
                        </a>
                        <span className="text-white/25">|</span>
                        <a
                          href={whatsappSummaryUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => void trackEvent('whatsapp_click', { location: 'booking_modal' })}
                          className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                        >
                          <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" />
                          WhatsApp
                        </a>
                      </div>
                    </div>
                  </form>
                )
              ) : (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-white/10">
                    <div>
                      <p className="text-sm font-medium text-white">
                        45-Minute Strategy Call · Google Meet / In-Person NCR
                      </p>
                      <p className="text-xs text-white/55">
                        Pick any open slot directly on our Cal.id calendar below.
                      </p>
                    </div>
                    <a
                      href={SITE_CONFIG.calBookingUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => void trackEvent('cal_external_open', { location: 'booking_modal' })}
                      className="inline-flex items-center gap-1.5 bg-gradient-to-r from-[#2563EB] to-[#0891B2] text-white text-xs font-semibold px-4 py-2 rounded-full hover:brightness-110 transition-all shrink-0"
                    >
                      Open in New Tab <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>

                  <div className="w-full h-[460px] rounded-xl overflow-hidden border border-white/10 bg-[#06080F]">
                    <iframe
                      src={SITE_CONFIG.calBookingUrl}
                      title="Schedule a 45-Minute Strategy Call with Vine B Digital"
                      className="w-full h-full border-0"
                      loading="lazy"
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </BookingModalContext.Provider>
  );
}

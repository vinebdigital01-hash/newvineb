'use client';

import React, { useState } from 'react';
import { Phone, Mail, MapPin, MessageCircle, Calendar, ArrowUpRight, Check } from 'lucide-react';
import {
  SITE_CONFIG,
  SERVICE_OPTIONS,
  getWhatsAppUrl,
  getTelUrl,
  getMailtoUrl,
} from '@/lib/site-config';
import { submitLead, trackEvent } from '@/lib/firebase';
import TurnstileWidget from '@/components/TurnstileWidget';

export default function Contact() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('Ghaziabad / Delhi NCR');
  const [service, setService] = useState<string>(SERVICE_OPTIONS[0]);
  const [website, setWebsite] = useState('');
  const [message, setMessage] = useState('');
  const [turnstileToken, setTurnstileToken] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      setErrorMsg('Please provide your name and WhatsApp / phone number.');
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
        message,
        source: 'contact_page',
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
    <div className="bg-[#04060D] text-white min-h-screen pt-32 pb-28">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Top Heading */}
        <div className="max-w-3xl mb-16">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#9AFD0D] mb-4">
            Contact &amp; Discovery · Delhi NCR &amp; Global
          </p>
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.06] mb-6">
            Let&apos;s build something that converts.
          </h1>
          <p className="text-base sm:text-xl text-white/70 leading-relaxed">
            Share your project brief below or pick a 45-minute strategy call slot on Cal.id. Meetings available online or in-person across Ghaziabad, Noida, Gurugram, and New Delhi by appointment.
          </p>
        </div>

        {/* Main Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Direct Details + Map */}
          <div className="lg:col-span-5 space-y-8">
            <div className="border-t border-white/15 pt-6 space-y-6">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-white/45 mb-1.5">
                  Phone &amp; WhatsApp
                </p>
                <div className="flex flex-wrap items-center gap-4">
                  <a
                    href={getTelUrl()}
                    onClick={() => void trackEvent('phone_click', { location: 'contact_page' })}
                    className="inline-flex items-center gap-2 text-lg sm:text-xl font-semibold text-white hover:text-[#9AFD0D] transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#9AFD0D]" />
                    {SITE_CONFIG.phoneDisplay}
                  </a>
                  <a
                    href={getWhatsAppUrl('Hi Vine B Digital, connecting from the Contact page.')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold px-3.5 py-1.5 rounded-full bg-[#25D366]/15 text-[#25D366] border border-[#25D366]/30 hover:bg-[#25D366] hover:text-black transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5" /> WhatsApp Chat
                  </a>
                </div>
              </div>

              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-white/45 mb-1.5">
                  Email
                </p>
                <a
                  href={getMailtoUrl()}
                  className="inline-flex items-center gap-2 text-base sm:text-lg text-white hover:text-[#9AFD0D] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#9AFD0D]" />
                  {SITE_CONFIG.backupEmail}
                </a>
                <p className="text-xs text-white/45 mt-1">Alias: {SITE_CONFIG.email}</p>
              </div>

              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-white/45 mb-1.5">
                  Ghaziabad HQ (By Appointment)
                </p>
                <p className="inline-flex items-start gap-2 text-sm sm:text-base text-white/85 leading-relaxed">
                  <MapPin className="w-4 h-4 text-[#9AFD0D] shrink-0 mt-1" />
                  <span>{SITE_CONFIG.address.full}</span>
                </p>
                <div className="mt-3 flex flex-wrap gap-3">
                  <a
                    href={SITE_CONFIG.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#9AFD0D] hover:underline underline-offset-4"
                  >
                    Open in Google Maps &amp; Reviews <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  <span className="text-xs font-mono text-white/40">
                    {SITE_CONFIG.udyamNumber}
                  </span>
                </div>
              </div>
            </div>

            {/* Embedded Google Map */}
            <div className="rounded-2xl overflow-hidden border border-white/15 bg-[#090A0D] h-[260px]">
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

            {/* Direct 45-min Cal.id Block */}
            <div className="border border-white/15 rounded-2xl p-6 bg-white/[0.02]">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#9AFD0D] mb-2">
                Prefer Immediate Scheduling?
              </p>
              <h2 className="text-xl font-semibold mb-2">Book a 45-Min Strategy Call</h2>
              <p className="text-sm text-white/65 mb-4">
                Skip email back-and-forth and reserve a direct Google Meet or NCR call slot on our Cal.id calendar.
              </p>
              <a
                href={SITE_CONFIG.calBookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#9AFD0D] text-black text-sm font-semibold px-5 py-3 rounded-full hover:bg-[#8fed00] transition-colors"
              >
                <Calendar className="w-4 h-4" />
                Open Cal.id Scheduler
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Firestore + API Form */}
          <div className="lg:col-span-7 bg-[#090A0D] border border-white/12 rounded-2xl p-6 sm:p-10">
            {submitted ? (
              <div className="py-10 space-y-5">
                <div className="inline-flex items-center gap-2 text-[#9AFD0D] font-mono text-xs uppercase tracking-widest">
                  <Check className="w-4 h-4" /> Brief Received
                </div>
                <h2 className="text-3xl font-bold tracking-tight">
                  Thanks {name} — we&apos;ve logged your brief.
                </h2>
                <p className="text-white/70 leading-relaxed max-w-lg">
                  We usually respond within a couple of working hours on WhatsApp and email. For fastest turnaround, pick a 45-minute call slot right now.
                </p>
                <div className="flex flex-wrap gap-3 pt-3">
                  <a
                    href={SITE_CONFIG.calBookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[#9AFD0D] text-black font-semibold text-sm px-6 py-3.5 rounded-full hover:bg-[#8fed00] transition-colors"
                  >
                    <Calendar className="w-4 h-4" /> Schedule 45-Min Call
                  </a>
                  <a
                    href={getWhatsAppUrl(`Hi Vine B Digital, I am ${name} (${city}) and just submitted the contact form regarding ${service}.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-white/20 text-white text-sm font-medium px-6 py-3.5 rounded-full hover:border-white/50 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-[#25D366]" /> Send on WhatsApp
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <h2 className="text-2xl font-semibold tracking-tight">Send Project Brief</h2>
                  <p className="text-sm text-white/55 mt-1">
                    Saves directly to our active CRM queue — zero spam.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-mono uppercase tracking-wider text-white/55 mb-2">
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your Name"
                      className="w-full bg-white/[0.04] border border-white/15 focus:border-[#9AFD0D] rounded-lg px-4 py-3 text-sm text-white placeholder:text-white/30 focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-phone" className="block text-xs font-mono uppercase tracking-wider text-white/55 mb-2">
                      Phone / WhatsApp *
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98XXXXXXXX"
                      className="w-full bg-white/[0.04] border border-white/15 focus:border-[#9AFD0D] rounded-lg px-4 py-3 text-sm text-white placeholder:text-white/30 focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-mono uppercase tracking-wider text-white/55 mb-2">
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@business.com"
                      className="w-full bg-white/[0.04] border border-white/15 focus:border-[#9AFD0D] rounded-lg px-4 py-3 text-sm text-white placeholder:text-white/30 focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-city" className="block text-xs font-mono uppercase tracking-wider text-white/55 mb-2">
                      City / Market
                    </label>
                    <input
                      id="contact-city"
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="Ghaziabad / Noida / Gurugram / Delhi"
                      className="w-full bg-white/[0.04] border border-white/15 focus:border-[#9AFD0D] rounded-lg px-4 py-3 text-sm text-white placeholder:text-white/30 focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="contact-service" className="block text-xs font-mono uppercase tracking-wider text-white/55 mb-2">
                      Service Needed
                    </label>
                    <select
                      id="contact-service"
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="w-full bg-[#111318] border border-white/15 focus:border-[#9AFD0D] rounded-lg px-4 py-3 text-sm text-white focus:outline-none transition-colors"
                    >
                      {SERVICE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="contact-website" className="block text-xs font-mono uppercase tracking-wider text-white/55 mb-2">
                      Current Website (Optional)
                    </label>
                    <input
                      id="contact-website"
                      type="text"
                      value={website}
                      onChange={(e) => setWebsite(e.target.value)}
                      placeholder="https://example.com"
                      className="w-full bg-white/[0.04] border border-white/15 focus:border-[#9AFD0D] rounded-lg px-4 py-3 text-sm text-white placeholder:text-white/30 focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-mono uppercase tracking-wider text-white/55 mb-2">
                    Project Details / Goals
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share what you want to launch, fix, or scale..."
                    className="w-full bg-white/[0.04] border border-white/15 focus:border-[#9AFD0D] rounded-lg px-4 py-3 text-sm text-white placeholder:text-white/30 focus:outline-none transition-colors resize-none"
                  />
                </div>

                <TurnstileWidget theme="dark" onToken={setTurnstileToken} />

                {errorMsg && <p className="text-sm text-rose-400">{errorMsg}</p>}

                <button
                  type="submit"
                  disabled={submitting}
                  className="bg-[#9AFD0D] text-black font-semibold text-base px-8 py-4 rounded-full hover:bg-[#8fed00] transition-colors w-full sm:w-auto cursor-pointer disabled:opacity-60"
                >
                  {submitting ? 'Submitting Brief...' : 'Submit Brief & Request Audit'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import {
  FaWhatsapp,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaCalendarAlt,
  FaLinkedinIn,
  FaInstagram,
  FaFacebookF,
  FaPinterestP,
} from "react-icons/fa";
import { Check, ArrowUpRight, ChevronDown } from "lucide-react";
import {
  SITE_CONFIG,
  SERVICE_OPTIONS,
  getWhatsAppUrl,
  getTelUrl,
  getMailtoUrl,
} from "@/lib/site-config";
import { submitLead, trackEvent } from "@/lib/firebase";
import TurnstileWidget from "@/components/TurnstileWidget";
import { openDpdpConsentModal } from "@/components/ConsentBanner";

const InteractiveParticles = dynamic(
  () => import("./ui/interactive-particles"),
  { ssr: false }
);

const directChannels = [
  {
    name: "whatsapp chat",
    href: getWhatsAppUrl("Hi Vine B Digital, I am connecting from your website footer."),
    Icon: FaWhatsapp,
    external: true,
    event: "whatsapp_click",
  },
  {
    name: "google maps",
    href: SITE_CONFIG.googleMapsUrl,
    Icon: FaMapMarkerAlt,
    external: true,
    event: "gmb_map_click",
  },
  {
    name: "book 45m call",
    href: SITE_CONFIG.calBookingUrl,
    Icon: FaCalendarAlt,
    external: true,
    event: "cal_footer_click",
  },
  {
    name: "call +91 97174 66626",
    href: getTelUrl(),
    Icon: FaPhoneAlt,
    external: false,
    event: "phone_click",
  },
  {
    name: "email studio",
    href: getMailtoUrl("Project Inquiry — Vine B Digital"),
    Icon: FaEnvelope,
    external: false,
    event: "email_click",
  },
  {
    name: "linkedin",
    href: "https://in.linkedin.com/company/vinebdigital",
    Icon: FaLinkedinIn,
    external: true,
    event: "linkedin_click",
  },
  {
    name: "instagram",
    href: "https://www.instagram.com/vinebdigital/",
    Icon: FaInstagram,
    external: true,
    event: "instagram_click",
  },
  {
    name: "facebook",
    href: "https://www.facebook.com/people/Vinebdigital",
    Icon: FaFacebookF,
    external: true,
    event: "facebook_click",
  },
  {
    name: "pinterest",
    href: "https://www.pinterest.com/vinebdigital/",
    Icon: FaPinterestP,
    external: true,
    event: "pinterest_click",
  },
] as const;

function ParticlesWhenVisible() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="relative w-full h-[42vh] sm:h-[50vh] mt-[40px] lg:mt-[80px] overflow-hidden bg-[#06080F] border-t border-white/10"
    >
      <div className="absolute inset-0 z-0">
        {visible && (
          <InteractiveParticles
            text="VINE B DIGITAL"
            allowUpload={false}
            color="#e2e8f0"
            background="#06080F"
            maxDimension={320}
            size={1}
          />
        )}
      </div>
    </div>
  );
}

export default function Footer() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState<string>(SERVICE_OPTIONS[0]);
  const [turnstileToken, setTurnstileToken] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleQuickSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      setErrorMsg("Please enter your name and WhatsApp/phone number.");
      return;
    }

    setSubmitting(true);
    setErrorMsg("");
    try {
      await submitLead({
        name,
        phone,
        email,
        service,
        city: "Delhi NCR",
        source: "footer_quick_form",
        turnstileToken,
      });
      setSubmitted(true);
    } catch (err) {
      setErrorMsg(
        err instanceof Error && err.message
          ? err.message
          : "Could not send right now — please tap WhatsApp or Call below."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <footer className="footer-wrapper overflow-hidden relative z-10 pb-[88px] md:pb-0 bg-[#06080F]">
      <section className="social-media-sections pt-[70px] md:pt-[80px] lg:pt-[140px] bg-[#0B0F1A] border-t border-white/[0.06] relative px-0 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-10 h-[340px] mx-auto max-w-4xl opacity-60 blur-3xl"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(37,99,235,0.22) 0%, rgba(34,211,238,0.08) 45%, transparent 72%)",
          }}
        />

        <div className="container mx-auto px-6 sm:px-8 lg:px-12 relative">
          <div className="relative">
            <div className="vineb-heading text-center">
              <div className="block-top">
                <div className="block-title">
                  <span className="bg-white/[0.06] border border-white/10 text-white text-[14px] sm:text-[16px] font-medium leading-[24px] rounded-[40px] px-[16px] py-[8px] inline-flex items-center">
                    <span className="w-[10px] h-[10px] sm:w-[11px] sm:h-[11px] bg-[#22D3EE] rounded-full mr-[10px] inline-flex shadow-[0_0_10px_rgba(34,211,238,0.65)]" />
                    Direct Channels
                  </span>
                </div>
              </div>
              <div className="main-heading mt-[12px]">
                <div className="main-title text-white text-[32px] md:text-[48px] lg:text-[72px] leading-[1.2] md:leading-[1.13] lg:leading-[82px] font-semibold tracking-tight max-sm:w-[82%] max-sm:mx-auto">
                  Connect Directly With Us
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="social-media-wrapper mt-[32px] md:mt-[64px] relative">
          <div className="social-media-content">
            <div className="grid grid-cols-1">
              {directChannels.map(({ name, href, Icon, external, event }) => (
                <div key={name} className="social-media-items">
                  <a
                    href={href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                    onClick={() => void trackEvent(event, { location: "footer_channels" })}
                    className="group flex items-center justify-between gap-[16px] max-w-[88%] sm:max-w-[75%] lg:max-w-[872px] mx-auto lg:hover:max-w-[1192px] h-[52px] md:h-[68px] lg:h-[90px] transition-all duration-300 ease-in-out transform lg:hover:scale-105 lg:hover:h-[140px]"
                    aria-label={name}
                  >
                    <div className="social-media-name text-slate-400 group-hover:text-white text-[15px] md:text-[24px] lg:text-[32px] leading-[1.2] md:leading-[1.13] lg:leading-[42px] capitalize font-normal transition-colors">
                      {name}
                    </div>
                    <div className="social-media-icon relative flex items-center justify-center transition-all duration-300 ease-in-out w-[32px] h-[32px] lg:group-hover:w-[96px] lg:group-hover:h-[96px]">
                      <Icon className="text-slate-400 group-hover:text-[#22D3EE] transition-colors duration-300 w-5 h-5 md:w-7 md:h-7 lg:group-hover:w-[52px] lg:group-hover:h-[52px]" />
                    </div>
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        id="contact-us-form"
        className="px-4 sm:px-8 lg:px-12 bg-gradients-custom py-[56px] sm:py-[80px] lg:py-[120px]"
      >
        <div className="container mx-auto">
          <div className="vineb-heading text-center md:!text-left">
            <div className="block-top">
              <div className="block-title inline-flex">
                <span className="bg-white/[0.06] border border-white/10 text-white text-[14px] sm:text-[16px] font-medium leading-[24px] rounded-[40px] px-[16px] py-[8px] inline-flex items-center">
                  <span className="w-[10px] h-[10px] sm:w-[11px] sm:h-[11px] bg-[#22D3EE] rounded-full mr-[10px] inline-flex shadow-[0_0_10px_rgba(34,211,238,0.65)]" />
                  Let&apos;s Talk
                </span>
              </div>
            </div>
            <div className="main-heading mt-[12px]">
              <div className="main-title text-white text-[34px] md:text-[48px] xl:text-[68px] leading-[1.15] font-semibold mt-[16px]">
                Let&apos;s Talk About Your Growth
              </div>
            </div>
            <p className="text-slate-400 text-[15px] sm:text-[18px] md:text-[22px] mt-3 max-w-2xl leading-relaxed font-normal">
              Serving Ghaziabad, Noida, Gurugram, New Delhi &amp; global brands. Drop your brief or book a 45-minute strategy slot directly.
            </p>
          </div>
        </div>

        <div className="container mx-auto bg-[#0D111C]/95 border border-white/12 rounded-[20px] md:rounded-[28px] p-5 sm:p-8 lg:p-10 relative z-10 mt-[32px] lg:mt-[52px] text-white shadow-[0_24px_60px_-15px_rgba(0,0,0,0.65)] backdrop-blur-sm">
          {submitted ? (
            <div className="py-6 space-y-4">
              <div className="inline-flex items-center gap-2 text-[#22D3EE] font-semibold text-sm">
                <Check className="w-4 h-4" /> Inquiry Saved Successfully
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-white">
                Thanks {name}! Our team will call or message you shortly.
              </h3>
              <p className="text-white/70 max-w-xl">
                Want to lock a dedicated 45-minute meeting time right away? Pick a slot on our calendar or chat on WhatsApp.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={SITE_CONFIG.calBookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white hover:bg-slate-200 text-[#06080F] font-semibold px-6 py-3 rounded-xl transition-colors"
                >
                  Pick 45-Min Cal.id Slot
                </a>
                <a
                  href={getWhatsAppUrl(`Hi Vine B Digital, I just submitted an inquiry as ${name} for ${service}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-white/20 text-white font-medium px-6 py-3 rounded-xl hover:border-[#22D3EE] transition-colors"
                >
                  Message on WhatsApp
                </a>
              </div>
            </div>
          ) : (
            <form onSubmit={handleQuickSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-wider text-white/60 mb-2">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g., Ankit Verma"
                    className="w-full h-[46px] border border-white/15 focus:border-[#22D3EE] rounded-xl px-4 text-sm text-white placeholder:text-white/35 bg-[#06080F] focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-wider text-white/60 mb-2">
                    WhatsApp / Phone *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXXXXXXX"
                    className="w-full h-[46px] border border-white/15 focus:border-[#22D3EE] rounded-xl px-4 text-sm text-white placeholder:text-white/35 bg-[#06080F] focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-wider text-white/60 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full h-[46px] border border-white/15 focus:border-[#22D3EE] rounded-xl px-4 text-sm text-white placeholder:text-white/35 bg-[#06080F] focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-wider text-white/60 mb-2">
                    Service Needed
                  </label>
                  <div className="relative">
                    <select
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      style={{ WebkitAppearance: "none", appearance: "none" }}
                      className="dark-form-select !w-full h-[46px] truncate whitespace-nowrap appearance-none border border-white/15 focus:border-[#22D3EE] rounded-xl px-4 pr-10 text-sm text-white bg-[#06080F] focus:outline-none transition-colors cursor-pointer"
                    >
                      {SERVICE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt} className="bg-[#0D111C] text-white">
                          {opt}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="w-4 h-4 text-white/50 pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2" />
                  </div>
                </div>
              </div>

              {errorMsg && (
                <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <p className="text-sm text-rose-300 font-medium">{errorMsg}</p>
                  <a
                    href={getWhatsAppUrl(`Hi Vine B Digital, I am ${name || 'a business owner'} looking for ${service}.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 text-xs font-semibold bg-[#25D366] text-black px-4 py-2 rounded-full hover:brightness-105 transition-all shrink-0"
                  >
                    Send on WhatsApp →
                  </a>
                </div>
              )}

              <label className="flex items-center gap-2.5 text-xs text-white/65 cursor-pointer select-none">
                <input
                  type="checkbox"
                  required
                  className="h-4 w-4 rounded border-white/25 bg-[#06080F] accent-[#22D3EE] shrink-0 cursor-pointer"
                />
                <span>
                  I agree to the{" "}
                  <a href="/privacy-policy" className="text-white underline underline-offset-2 hover:text-[#22D3EE]">
                    Privacy Policy
                  </a>{" "}
                  and consent to being contacted regarding this inquiry.
                </span>
              </label>

              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 pt-5 border-t border-white/[0.08]">
                <TurnstileWidget theme="dark" onToken={setTurnstileToken} />

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="bg-white hover:bg-slate-200 text-[#06080F] text-sm sm:text-base font-semibold px-6 py-3.5 rounded-xl inline-flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-60 whitespace-nowrap"
                  >
                    <span>{submitting ? "Sending..." : "Get Free Growth Plan"}</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0" />
                  </button>

                  <Link
                    href="/contact-us/call"
                    className="border border-white/20 hover:border-[#38BDF8] bg-white/[0.03] text-white text-sm sm:text-base font-semibold px-5 py-3.5 rounded-xl inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
                  >
                    <span>Book 45-Min Call</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0 text-[#38BDF8]" />
                  </Link>
                </div>
              </div>
            </form>
          )}
        </div>
      </section>

      <div className="footer-inner relative bg-[#06080F] pb-[96px] lg:pb-[40px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-[780px] h-[320px] opacity-30 blur-3xl -z-0"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(37,99,235,0.28) 0%, rgba(34,211,238,0.12) 45%, transparent 72%)",
          }}
        />

        <div className="container px-5 sm:px-8 lg:px-12 mx-auto footer-main-wrap rounded-[20px] md:rounded-[36px] relative z-10 max-w-[94%] md:max-w-[96%] lg:max-w-[100%] max-sm:!pt-[24px]">
          <div className="footer-top-wrapper md:pb-[30px] lg:pb-0 overflow-hidden">
            <div className="grid grid-cols-12 lg:pb-[60px] gap-x-[20px] gap-y-[40px]">
              <div className="col-span-12 lg:col-span-5">
                <p className="text-white text-[17px] leading-[28px] description max-w-md">
                  Vine B Digital is a Delhi NCR website development, e-commerce, SEO, Google Business Profile &amp; digital marketing agency helping ambitious brands convert online attention into measurable revenue.
                </p>

                <div className="mt-6 space-y-2 text-sm text-slate-400">
                  <p>
                    <strong className="text-white">Office:</strong> {SITE_CONFIG.address.full}
                  </p>
                  <p>
                    <strong className="text-white">Sales / WhatsApp:</strong>{" "}
                    <a href={getTelUrl()} className="hover:text-[#22D3EE] transition-colors">
                      {SITE_CONFIG.phoneDisplay}
                    </a>
                  </p>
                  <p>
                    <strong className="text-white">Email:</strong>{" "}
                    <a href={getMailtoUrl()} className="hover:text-[#22D3EE] transition-colors">
                      {SITE_CONFIG.email}
                    </a>
                  </p>
                  <p className="font-mono text-xs text-slate-500 pt-1">
                    {SITE_CONFIG.entityType} · {SITE_CONFIG.udyamNumber}
                  </p>
                  <p className="text-xs text-slate-400 pt-1 flex flex-wrap items-center gap-x-2 gap-y-1">
                    <span className="text-slate-500">Verified on:</span>
                    <a
                      href={SITE_CONFIG.clutchUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#22D3EE] transition-colors underline underline-offset-2"
                    >
                      Clutch
                    </a>
                    <span aria-hidden="true" className="text-slate-600">·</span>
                    <a
                      href={SITE_CONFIG.goodfirmsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#22D3EE] transition-colors underline underline-offset-2"
                    >
                      GoodFirms
                    </a>
                  </p>
                </div>

                <div className="social-media-wrapper mt-[28px] flex flex-wrap gap-[12px]">
                  {directChannels.map(({ name, href, Icon, external }) => (
                    <a
                      key={`footer-${name}`}
                      href={href}
                      target={external ? "_blank" : undefined}
                      rel={external ? "noopener noreferrer" : undefined}
                      className="social-item inline-flex bg-[#0D111C] border border-white/10 w-[42px] h-[42px] rounded-full items-center justify-center transition-all duration-300 ease-in-out hover:bg-gradient-to-br hover:from-[#2563EB] hover:to-[#0891B2] hover:border-transparent hover:text-white text-slate-400"
                      aria-label={name}
                      title={name}
                    >
                      <Icon className="w-4 h-4" />
                    </a>
                  ))}
                </div>
              </div>

              <div className="col-span-12 lg:col-span-7">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-[24px] md:gap-[40px]">
                  <div className="widgets">
                    <div className="text-[14px] font-semibold leading-[20px] mb-[16px] sm:mb-[24px] underline underline-offset-2 text-[#E7E7E7]">
                      Core Services
                    </div>
                    <nav aria-label="Core Services menu">
                      <ul className="main-navigation flex flex-col gap-[4px] sm:gap-[8px]">
                        {[
                          ["Services & Pricing (INR)", "/our-services"],
                          ["Custom CRM (₹25,000+)", "/start/crm-development"],
                          ["Web Apps & System Design", "/start/custom-web-apps"],
                          ["Website Development", "/start/website-development"],
                          ["Shopify & E-Commerce", "/start/shopify-ecommerce"],
                          ["Sales Funnels & Automation", "/start/sales-funnels"],
                          ["SEO & GEO Retainers", "/start/seo"],
                          ["Google Business Profile", "/start/google-business-profile"],
                          ["Google Maps Case Studies", "/case-studies/google-maps-optimization"],
                          ["Meta & Google Ads", "/start/performance-marketing"],
                          ["ROI Calculator Tool", "/tools/roi-calculator"],
                        ].map(([label, href]) => (
                          <li key={href} className="nav-item">
                            <Link
                              className="inline-block px-0 sm:px-[12px] lg:px-[16px] text-[#929292] py-[8px] sm:py-[10px] text-[15px] sm:text-[16px] hover:text-[var(--brand-accent)]"
                              href={href}
                            >
                              {label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </nav>
                  </div>

                  <div className="widgets">
                    <div className="text-[14px] font-semibold leading-[20px] mb-[16px] sm:mb-[24px] underline underline-offset-2 text-[#E7E7E7]">
                      NCR Coverage
                    </div>
                    <nav aria-label="Delhi NCR Service Areas">
                      <ul className="main-navigation flex flex-col gap-[4px] sm:gap-[8px]">
                        {["Ghaziabad", "Noida", "New Delhi", "Gurugram", "Faridabad"].map((city) => (
                          <li key={city} className="nav-item">
                            <Link
                              className="inline-block px-0 sm:px-[12px] lg:px-[16px] text-[#929292] py-[8px] sm:py-[10px] text-[15px] sm:text-[16px] hover:text-[var(--brand-accent)]"
                              href={
                                city === "Ghaziabad"
                                  ? "/locations/ghaziabad"
                                  : city === "Noida"
                                  ? "/locations/noida"
                                  : city === "Gurugram"
                                  ? "/locations/gurugram"
                                  : city === "New Delhi"
                                  ? "/locations/delhi"
                                  : "/locations/faridabad"
                              }
                            >
                              {city}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </nav>
                  </div>

                  <div className="widgets">
                    <div className="text-[14px] font-semibold leading-[20px] mb-[16px] sm:mb-[24px] underline underline-offset-2 text-[#E7E7E7]">
                      Company
                    </div>
                    <nav aria-label="Company menu">
                      <ul className="main-navigation flex flex-col gap-[4px] sm:gap-[8px]">
                        {[
                          ["Our Work", "/projects"],
                          ["About Us", "/about-us"],
                          ["Contact Us", "/contact-us"],
                          ["FAQs", "/#faq"],
                          ["Insights & Blog", "/blog"],
                        ].map(([label, href]) => (
                          <li key={href} className="nav-item">
                            <Link
                              className="inline-block px-0 sm:px-[12px] lg:px-[16px] text-[#929292] py-[8px] sm:py-[10px] text-[15px] sm:text-[16px] hover:text-[var(--brand-accent)]"
                              href={href}
                            >
                              {label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </nav>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="devider bg-[#262525] w-full h-[1px] mt-[32px] md:mt-0" />
          <div className="footer-bottom-wrapper pt-[40px]">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 text-[#929292]">
              <div>
                <p className="text-[14px]">
                  © {new Date().getFullYear()} {SITE_CONFIG.brandName}. All rights reserved. · Ghaziabad, India
                </p>
              </div>
              <div className="lg:text-right">
                <nav aria-label="Footer Bottom menu">
                  <ul className="main-navigation flex flex-wrap gap-x-5 gap-y-2 lg:justify-end">
                    {[
                      ["Privacy Policy", "/privacy-policy"],
                      ["Terms & Conditions", "/terms-and-conditions"],
                      ["Refund & Cancellation", "/refund-and-cancellation"],
                      ["Service Delivery Policy", "/service-delivery-policy"],
                    ].map(([label, href]) => (
                      <li key={href} className="nav-item">
                        <Link
                          className="inline-block text-[#929292] py-[8px] text-[14px] sm:text-[15px] hover:text-[var(--brand-accent)] transition-colors"
                          href={href}
                        >
                          {label}
                        </Link>
                      </li>
                    ))}
                    <li className="nav-item">
                      <button
                        type="button"
                        onClick={openDpdpConsentModal}
                        className="inline-block text-[#929292] py-[8px] text-[14px] sm:text-[15px] hover:text-[var(--brand-accent)] transition-colors cursor-pointer"
                      >
                        Cookie Settings
                      </button>
                    </li>
                  </ul>
                </nav>
              </div>
            </div>
          </div>
        </div>
      </div>

      <ParticlesWhenVisible />
    </footer>
  );
}

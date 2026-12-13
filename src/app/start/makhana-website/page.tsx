import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, CheckCircle2, MessageCircle, Monitor } from 'lucide-react';
import GuidedProjectFunnel from '@/components/GuidedProjectFunnel';
import ContactDirectColumn from '@/components/ContactDirectColumn';
import { BreadcrumbStructuredData, FAQStructuredData } from '@/components/StructuredData';
import { generateSEO } from '@/lib/seo';
import { SITE_CONFIG, getWhatsAppUrl } from '@/lib/site-config';

const PAGE_PATH = '/start/makhana-website';

export const metadata: Metadata = generateSEO({
  title: 'Makhana Website Development Bihar & India',
  description:
    'Launch your makhana brand online in 7 days. Landing page + WhatsApp order funnel + GBP setup at ₹14,999 for sellers in Darbhanga, Madhubani, Patna & India.',
  path: PAGE_PATH,
  keywords: [
    'makhana business website',
    'makhana company website',
    'mithila makhana website',
    'website for makhana selling',
    'makhana website design',
    'makhana website development bihar patna darbhanga',
  ],
});

const MAKHANA_FAQS = [
  {
    question: 'How much does a makhana selling website cost?',
    answer:
      'At Vine B Digital, a Makhana Landing Page with WhatsApp order funnel costs ₹14,999 one-time (7 days). The full Makhana Brand Launch Kit costs ₹24,999 (10 days) and includes domain setup, WhatsApp Business catalog, Google Business Profile optimization, and 3 flavour/product pages.',
  },
  {
    question: 'How long does it take to launch my makhana brand website?',
    answer:
      'The ₹14,999 Makhana Landing Page + WhatsApp Funnel launches in 7 days. The ₹24,999 Makhana Brand Launch Kit with domain, Google Business Profile, and 3 flavour pages ships in 10 days.',
  },
  {
    question: 'Why WhatsApp-first ordering instead of only a traditional cart checkout?',
    answer:
      'Buyers in Bihar and wholesale/D2C traders across India prefer confirming pack size, flavour, COD availability, and bulk pricing directly on WhatsApp. Our funnel pre-fills the exact pack, flavour, and price into your WhatsApp chat while also supporting online checkout.',
  },
  {
    question: 'Who owns the website, domain, and source code after launch?',
    answer:
      'You keep 100% ownership of your domain, hosting account, source code, Google Business Profile, and customer leads from day one with zero monthly lock-in.',
  },
  {
    question: 'Do you support Hinglish/Hindi copy and GST billing?',
    answer:
      'Yes. We write high-converting Hinglish or English product copy tailored to Mithila 6-suta harvest storytelling and provide formal INR invoicing via our MSME-registered agency (UDYAM-UP-29-0208780).',
  },
  {
    question: 'Can you also help us list on Blinkit, Amazon, and Flipkart?',
    answer:
      'Yes. Alongside your website, we help food brands structure FSSAI/GST readiness, Blinkit/Zepto onboarding, and Amazon/Flipkart catalog setup so wholesale and D2C channels run together.',
  },
];

export default function MakhanaWebsitePage() {
  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Makhana Website Development & Brand Launch Kit',
    description:
      'WhatsApp-first makhana selling website, flavour/pack selector, online checkout, and Google Business Profile optimization for Mithila and Indian food brands.',
    url: `${SITE_CONFIG.domain}${PAGE_PATH}`,
    provider: { '@id': `${SITE_CONFIG.domain}/#localbusiness` },
    areaServed: ['Darbhanga', 'Madhubani', 'Patna', 'Bihar', 'Ghaziabad', 'Delhi NCR', 'India'],
    offers: [
      {
        '@type': 'Offer',
        name: 'Makhana Landing Page + WhatsApp Funnel',
        priceCurrency: 'INR',
        price: 14999,
        availability: 'https://schema.org/InStock',
      },
      {
        '@type': 'Offer',
        name: 'Makhana Brand Launch Kit',
        priceCurrency: 'INR',
        price: 24999,
        availability: 'https://schema.org/InStock',
      },
    ],
  };

  return (
    <div className="bg-[#06080F] text-white min-h-screen pt-28 sm:pt-36 pb-28">
      <FAQStructuredData faqs={MAKHANA_FAQS} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(serviceSchema).replace(/</g, '\\u003c'),
        }}
      />
      <BreadcrumbStructuredData
        items={[
          { name: 'Home', url: SITE_CONFIG.domain },
          { name: 'Start a Project', url: `${SITE_CONFIG.domain}/start` },
          { name: 'Makhana Website Development', url: `${SITE_CONFIG.domain}${PAGE_PATH}` },
        ]}
      />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-xs font-mono text-white/50 mb-8"
        >
          <Link href="/" className="hover:text-white transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link href="/start" className="hover:text-white transition-colors">
            Start a Project
          </Link>
          <span>/</span>
          <span className="text-[#38BDF8]">Makhana Website Development</span>
        </nav>

        <header className="max-w-4xl space-y-5 mb-14">
          <div className="inline-flex flex-wrap items-center gap-2.5 text-xs font-mono uppercase tracking-[0.18em] text-[#38BDF8]">
            <span>Makhana Brand Launch Kit · Bihar &amp; Pan-India</span>
            <span className="text-white/30">·</span>
            <span className="text-white/75">7–10 Days Delivery</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight leading-[1.05]">
            Makhana Website Development - Launch Your Brand in 7 Days
          </h1>

          {/* GEO Definition Capsule */}
          <p className="text-base sm:text-xl text-white/80 leading-relaxed max-w-3xl">
            A makhana selling website is a WhatsApp-first landing page where customers browse packs,
            choose flavours, and place orders directly on chat or online checkout. Built for
            Darbhanga, Madhubani, Patna, and D2C food brands across India.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href="/projects/makhana"
              className="inline-flex items-center gap-2 bg-white hover:bg-slate-200 text-[#06080F] font-semibold text-sm px-6 py-3 rounded-xl transition-colors"
            >
              <Monitor className="w-4 h-4" />
              Inspect Live Makhana Demo
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="https://makhana-vineb.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-white/20 hover:border-[#38BDF8] text-white text-sm font-medium px-5 py-3 rounded-xl transition-colors"
            >
              Open Live Template
              <ArrowUpRight className="w-4 h-4 text-[#38BDF8]" />
            </a>
            <a
              href={getWhatsAppUrl(
                'Hi Vine B Digital, I want to launch a Makhana selling website for my brand.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366] hover:brightness-105 text-black font-semibold text-sm px-5 py-3 rounded-xl transition-all"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp Us Directly
            </a>
          </div>
        </header>

        {/* Pricing Tiers vs Custom Agency Anchor */}
        <section className="mb-16 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-2xl bg-[#0B0E14] border border-white/12 p-7 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-xs uppercase tracking-wider text-[#38BDF8]">
                Starter Launch · 7 Days
              </span>
              <span className="text-xs line-through text-white/40 font-mono">₹35,000+</span>
            </div>
            <h2 className="text-2xl font-bold text-white">
              Makhana Landing Page + WhatsApp Funnel
            </h2>
            <p className="text-3xl font-bold text-[#38BDF8] font-mono">
              ₹14,999 <span className="text-xs text-white/55 font-normal">one-time</span>
            </p>
            <ul className="space-y-2.5 text-sm text-white/80">
              {[
                'Mithila GI-tag / 6-suta harvest hero & trust storytelling',
                'Interactive Pack & Flavour selector with sticky order bar',
                'Pre-filled WhatsApp order messages straight to your number',
                'Mobile-first speed, COD & 7-day taste guarantee sections',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl bg-[#0B0E14] border border-[#38BDF8]/40 p-7 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-xs uppercase tracking-wider text-[#38BDF8]">
                Complete Brand Kit · 10 Days
              </span>
              <span className="text-xs line-through text-white/40 font-mono">
                Custom agency ₹60,000+
              </span>
            </div>
            <h2 className="text-2xl font-bold text-white">Makhana Brand Launch Kit</h2>
            <p className="text-3xl font-bold text-[#38BDF8] font-mono">
              ₹24,999 <span className="text-xs text-white/55 font-normal">one-time</span>
            </p>
            <ul className="space-y-2.5 text-sm text-white/80">
              {[
                'Everything in the ₹14,999 WhatsApp Funnel + 3 dedicated flavour/product pages',
                'Custom domain connection, SSL, and Google Search Console + Bing indexing',
                'WhatsApp Business catalog setup + Online Checkout flow',
                'Google Business Profile (Maps) optimization + optional ₹999/mo care plan',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Guided Funnel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start mb-16">
          <ContactDirectColumn />
          <div className="lg:col-span-7 min-w-0 w-full">
            <GuidedProjectFunnel
              initialService="Website Development (Business & Custom Web)"
              initialDemoId="makhana"
            />
          </div>
        </div>

        {/* FAQs */}
        <section className="border-t border-white/12 pt-14 space-y-6">
          <div className="max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8] mb-2">
              Frequently Asked Questions
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Makhana Website Cost, Timeline &amp; Ownership
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {MAKHANA_FAQS.map((faq) => (
              <div
                key={faq.question}
                className="rounded-2xl bg-[#0B0E14] border border-white/10 p-6 space-y-2"
              >
                <h3 className="text-base font-semibold text-white">{faq.question}</h3>
                <p className="text-sm text-white/70 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

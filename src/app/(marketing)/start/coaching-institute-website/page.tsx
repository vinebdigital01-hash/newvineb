import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';
import { TricityNicheSamplePreview } from '@/components/TricityNicheSamplePreview';
import GuidedProjectFunnel from '@/components/GuidedProjectFunnel';
import ContactDirectColumn from '@/components/ContactDirectColumn';
import { generateSEO } from '@/lib/seo';
import { SITE_CONFIG, getWhatsAppUrl } from '@/lib/site-config';

const PAGE_PATH = '/start/coaching-institute-website';

export const metadata: Metadata = generateSEO({
  title: 'Coaching Institute Website Design | Vine B',
  description:
    'Admission-ready websites for coaching institutes in Chandigarh, Mohali, Panchkula and Ghaziabad. Course batches, demo class WhatsApp booking and lead tracking.',
  path: PAGE_PATH,
  skipBrandSuffix: true,
  keywords: [
    'coaching institute website design chandigarh',
    'coaching institute website design ghaziabad',
    'academy website design mohali',
    'neet jee coaching website design',
    'admission enquiry website for coaching',
    'lead tracking software for coaching institute',
  ],
});

const COACHING_FAQS = [
  {
    question: 'What makes a coaching website bring real admission enquiries?',
    answer:
      'Parents want four answers immediately on mobile: which classes or exams you teach, exact batch timings, educator credentials, and how to book a demo class without filling a 12-field form. Clear batch selection plus one-tap WhatsApp demo booking turns visitors into calls.',
  },
  {
    question: 'How much does a coaching institute website cost?',
    answer:
      'A standalone coaching website starts at ₹14,999 (7 to 14 days once course details are ready). Our Admissions Niche Pack starts at ₹24,999 and adds enquiry tracking setup and Google Business Profile optimization guidance. Full multi-counsellor CRM pipelines start at ₹25,000.',
  },
  {
    question: 'Do you add fake topper photos or invented rank statistics?',
    answer:
      'Never. Only your verified, consented student results and real faculty profiles go on your site. Parents check authenticity quickly, and honest schedules plus transparent fee guidance convert better long term.',
  },
  {
    question: 'Can we track follow-ups during peak admission season?',
    answer:
      'Yes. Every website connects straight to WhatsApp and your admissions sheet, and you can upgrade anytime to our Custom CRM (from ₹25,000) with counsellor assignment, automated demo reminders and follow-up tracking.',
  },
  {
    question: 'Do you build coaching sites for both Chandigarh Tricity and Ghaziabad?',
    answer:
      'Yes. We are based in Patel Nagar 2nd, Ghaziabad and serve institutes across Ghaziabad, Delhi NCR, Chandigarh, Mohali and Panchkula. Domain and source code stay 100% in your institute name.',
  },
] as const;

const WHATSAPP_URL = getWhatsAppUrl(
  'Coaching website: my institute is ___ in ___ (batches: ___)'
);

export default function CoachingInstituteWebsitePage() {
  const pageUrl = `${SITE_CONFIG.domain}${PAGE_PATH}`;

  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: 'Coaching Institute Website Design | Vine B',
        isPartOf: { '@id': `${SITE_CONFIG.domain}/#website` },
        breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${pageUrl}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_CONFIG.domain },
          { '@type': 'ListItem', position: 2, name: 'Start', item: `${SITE_CONFIG.domain}/start` },
          { '@type': 'ListItem', position: 3, name: 'Coaching Institute Website', item: pageUrl },
        ],
      },
      {
        '@type': 'Service',
        '@id': `${pageUrl}#service`,
        name: 'Coaching Institute & Academy Website Design',
        serviceType: 'Website Development for Coaching Institutes',
        description:
          'Course batch schedules, faculty and fee pages, demo class WhatsApp booking, and optional admission lead CRM for coaching institutes across Chandigarh Tricity and Ghaziabad.',
        url: pageUrl,
        areaServed: ['Chandigarh', 'Mohali', 'Panchkula', 'Ghaziabad', 'Delhi NCR'],
        provider: { '@id': `${SITE_CONFIG.domain}/#localbusiness` },
        offers: [
          {
            '@type': 'Offer',
            name: 'Standalone Coaching Website',
            price: 14999,
            priceCurrency: 'INR',
          },
          {
            '@type': 'Offer',
            name: 'Admissions Niche Pack (with Lead Tracking & GBP Guidance)',
            price: 24999,
            priceCurrency: 'INR',
          },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        mainEntity: COACHING_FAQS.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: { '@type': 'Answer', text: item.answer },
        })),
      },
    ],
  };

  return (
    <div className="bg-[#06080F] text-white min-h-screen pt-28 sm:pt-36 pb-28">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schemaGraph).replace(/</g, '\\u003c'),
        }}
      />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 space-y-20">
        <section className="max-w-4xl space-y-6">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs font-mono text-white/50"
          >
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <Link href="/start" className="hover:text-white transition-colors">Start</Link>
            <span>/</span>
            <span className="text-[#38BDF8]">Coaching Institute Website</span>
          </nav>

          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8]">
            Chandigarh · Mohali · Panchkula · Ghaziabad &amp; NCR
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-bold tracking-tight leading-[1.08]">
            Coaching websites that collect admission enquiries
          </h1>
          <p className="text-base sm:text-xl text-white/75 leading-relaxed">
            During admission season, parents compare 4 or 5 institutes on their phone in ten
            minutes. We build fast coaching websites with structured course batches, demo class
            selectors, real faculty profiles, and one-tap WhatsApp admission requests so fewer
            enquiries leak away. Domain and code remain 100% yours.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] hover:bg-[#1ebe5b] px-5 py-3 text-sm font-semibold text-[#06080F] transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              Get a Coaching Sample on WhatsApp
            </a>
            <a
              href="#sample-preview"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 hover:border-[#38BDF8]/60 px-5 py-3 text-sm font-semibold text-white transition-colors"
            >
              Test Batch Selector <ArrowRight className="w-4 h-4 text-[#38BDF8]" />
            </a>
          </div>
        </section>

        <section id="sample-preview" className="scroll-mt-24 space-y-5">
          <div className="max-w-2xl space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8]">
              Interactive Preview
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Try selecting a batch and student stage
            </h2>
            <p className="text-sm text-white/70">
              Your real courses (NEET/JEE, Boards, CUET, SSC, Foundation, or Spoken English), fee
              structure, and educator bios replace these placeholders cleanly.
            </p>
          </div>
          <TricityNicheSamplePreview variant="coaching" />
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-2xl bg-[#0B0E14] border border-white/12 p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#38BDF8]">
                  Standalone Website
                </span>
                <span className="text-xs font-mono text-white/60">7 to 14 days</span>
              </div>
              <p className="text-3xl font-bold font-mono tabular-nums">
                ₹14,999 <span className="text-sm font-normal text-white/60">one-time build</span>
              </p>
              <ul className="space-y-2.5 text-sm text-white/80">
                {[
                  'Course & batch timetable pages readable in seconds on mobile',
                  'Demo class enquiry widget sending prefilled course + class to WhatsApp',
                  'Real faculty profile slots & fee inquiry transparency block',
                  'Google Maps pin, call CTA & downloadable brochure PDF link',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#22D3EE] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <a
              href={getWhatsAppUrl('Coaching website (₹14,999 Standalone): institute ___ in ___')}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-white hover:bg-slate-100 px-4 py-3 text-xs font-bold text-[#06080F] transition-colors"
            >
              <MessageCircle className="w-4 h-4" /> Request ₹14,999 Scope
            </a>
          </div>

          <div className="rounded-2xl bg-[#0B0E14] border border-[#22D3EE]/40 p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#22D3EE]">
                  Admissions Niche Pack
                </span>
                <span className="text-xs font-mono text-white/60">10 to 18 days</span>
              </div>
              <p className="text-3xl font-bold font-mono tabular-nums">
                ₹24,999 <span className="text-sm font-normal text-white/60">one-time build</span>
              </p>
              <p className="text-xs text-[#7DD3FC] font-medium inline-flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5" /> Adds enquiry tracking &amp; GBP guidance
              </p>
              <ul className="space-y-2.5 text-sm text-white/80">
                {[
                  'Dedicated landing pages per exam stream or city branch',
                  'Admission enquiry tracking sheet/webhook + instant WhatsApp alert',
                  'Google Business Profile setup guidance & local search schema',
                  'Optional upgrade path to Custom Follow-up CRM (from ₹25,000)',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#22D3EE] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <a
              href={getWhatsAppUrl('Coaching Admissions Pack (₹24,999): institute ___ in ___')}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#0891B2] hover:brightness-105 px-4 py-3 text-xs font-bold text-white transition-all"
            >
              <MessageCircle className="w-4 h-4" /> Book ₹24,999 Admissions Sample
            </a>
          </div>
        </section>

        {/* Cross-link Guide */}
        <section className="rounded-2xl bg-[#0B0E14] border border-white/10 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-wider text-[#38BDF8] inline-flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5" /> Playbook &amp; CRM Upgrade
            </p>
            <h2 className="text-xl font-bold tracking-tight">
              Need automated counsellor follow-ups after demo classes?
            </h2>
            <p className="text-sm text-white/70">
              Read our admissions website SEO playbook or pair your site with a client-owned lead CRM so zero parent enquiries slip through personal WhatsApp chats.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/blog/school-coaching-admissions-website-seo-delhi-ncr"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 hover:border-[#38BDF8] px-4 py-2.5 text-xs font-semibold text-white transition-colors"
            >
              Admissions SEO Guide
            </Link>
            <Link
              href="/start/crm-development"
              className="inline-flex items-center gap-2 rounded-xl bg-white hover:bg-slate-100 px-4 py-2.5 text-xs font-bold text-[#06080F] transition-colors"
            >
              Explore Custom CRM <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </section>

        <section className="space-y-6 border-t border-white/12 pt-14">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
            Frequently Asked Questions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {COACHING_FAQS.map((faq) => (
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

        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start border-t border-white/12 pt-14">
          <ContactDirectColumn className="order-2 lg:order-1" />
          <div className="order-1 lg:order-2 lg:col-span-7 min-w-0 w-full">
            <GuidedProjectFunnel initialService="Website Development (Business & Custom Web)" />
          </div>
        </section>

        <div className="flex flex-wrap gap-3 text-xs pt-4 border-t border-white/10">
          <Link href="/locations/chandigarh" className="text-[#38BDF8] hover:underline">
            Chandigarh &amp; Mohali
          </Link>
          <span className="text-white/30">·</span>
          <Link href="/locations/ghaziabad" className="text-[#38BDF8] hover:underline">
            Ghaziabad HQ
          </Link>
          <span className="text-white/30">·</span>
          <Link href="/start/crm-development" className="text-[#38BDF8] hover:underline">
            Coaching Lead CRM (₹25,000+)
          </Link>
          <span className="text-white/30">·</span>
          <Link href="/blog/school-coaching-admissions-website-seo-delhi-ncr" className="text-[#38BDF8] hover:underline">
            Admissions SEO Playbook
          </Link>
        </div>
      </div>
    </div>
  );
}

import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';
import { TricityNicheSamplePreview } from '@/components/TricityNicheSamplePreview';
import GuidedProjectFunnel from '@/components/GuidedProjectFunnel';
import ContactDirectColumn from '@/components/ContactDirectColumn';
import { generateSEO } from '@/lib/seo';
import { SITE_CONFIG, getWhatsAppUrl } from '@/lib/site-config';

const PAGE_PATH = '/start/immigration-consultant-website';

export const metadata: Metadata = generateSEO({
  title: 'Immigration Consultant Website Design | Vine B',
  description:
    'Licence-first websites for immigration consultants, travel agents and IELTS institutes in Chandigarh, Mohali and Panchkula. From ₹14,999, full ownership.',
  path: PAGE_PATH,
  skipBrandSuffix: true,
  keywords: [
    'immigration consultant website design',
    'immigration website design mohali',
    'visa consultant website chandigarh',
    'ielts institute website design',
    'ielts coaching website mohali',
    'travel agent website design chandigarh',
  ],
});

const IMMIGRATION_FAQS = [
  {
    question: 'Why put licence numbers right at the top of the website?',
    answer:
      'In Punjab and Chandigarh Tricity, students and parents actively verify consultant licences before paying any file fee. Mohali police publish a public list of licensed travel agents, consultancies and IELTS institutes with validity dates, so placing your exact licence details up front builds real credibility faster than generic banners.',
  },
  {
    question: 'Do you write visa approval guarantees or "100% success rate" copy?',
    answer:
      'No. Visa decisions belong solely to the destination country embassy or immigration authority. We build clear, honest pages covering services, licence verification, document checklists, IELTS batches and branch offices.',
  },
  {
    question: 'Can one website handle Mohali, Chandigarh and Panchkula branches separately?',
    answer:
      'Yes. In the Niche Pack (from ₹24,999), each real branch office gets its own clear tab or page with address, timings, counsellor phone/WhatsApp routing, and IELTS batch schedules.',
  },
  {
    question: 'How much does an immigration or IELTS website cost?',
    answer:
      'A standalone business website starts at ₹14,999 (7 to 14 days once content is ready). Our Immigration & IELTS Niche Pack starts at ₹24,999 and adds structured branch sections, enquiry tracking setup and Google Business Profile guidance.',
  },
  {
    question: 'Do we keep ownership of the domain, code and student enquiries?',
    answer:
      'Yes, 100%. Your domain, website source code, ad accounts and incoming enquiries remain strictly in your business name.',
  },
] as const;

const WHATSAPP_URL = getWhatsAppUrl(
  'Immigration/IELTS website: my firm is ___ in ___ (Mohali/Chandigarh/Panchkula)'
);

export default function ImmigrationConsultantWebsitePage() {
  const pageUrl = `${SITE_CONFIG.domain}${PAGE_PATH}`;

  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: 'Immigration Consultant Website Design | Vine B',
        isPartOf: { '@id': `${SITE_CONFIG.domain}/#website` },
        breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${pageUrl}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_CONFIG.domain },
          { '@type': 'ListItem', position: 2, name: 'Start', item: `${SITE_CONFIG.domain}/start` },
          { '@type': 'ListItem', position: 3, name: 'Immigration Consultant Website', item: pageUrl },
        ],
      },
      {
        '@type': 'Service',
        '@id': `${pageUrl}#service`,
        name: 'Immigration Consultant, Travel Agent & IELTS Website Design',
        serviceType: 'Website Development for Immigration Consultants & IELTS Institutes',
        description:
          'Licence-first websites with branch switching, IELTS batch schedules, document checklists, and WhatsApp enquiry routing for licensed immigration consultants and travel agents.',
        url: pageUrl,
        areaServed: ['Chandigarh', 'Mohali', 'Panchkula'],
        provider: { '@id': `${SITE_CONFIG.domain}/#localbusiness` },
        offers: [
          {
            '@type': 'Offer',
            name: 'Standalone Immigration / IELTS Website',
            price: 14999,
            priceCurrency: 'INR',
          },
          {
            '@type': 'Offer',
            name: 'Immigration & IELTS Niche Pack (Multi-Branch + Lead Tracking + GBP Guidance)',
            price: 24999,
            priceCurrency: 'INR',
          },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        mainEntity: IMMIGRATION_FAQS.map((item) => ({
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
            <span className="text-[#38BDF8]">Immigration Consultant Website</span>
          </nav>

          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8]">
            Mohali · Chandigarh · Panchkula · Built for Licensed Firms
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-bold tracking-tight leading-[1.08]">
            Websites for licensed immigration consultants and IELTS institutes
          </h1>
          <p className="text-base sm:text-xl text-white/75 leading-relaxed">
            Students and families in Mohali, Chandigarh and Panchkula check your registration
            before trusting you with a study visa, visitor file or IELTS admission. We design
            clean, licence-first websites for licensed immigration consultants, travel agents and
            IELTS institutes with branch pages, batch schedules and direct WhatsApp enquiry
            routing. Domain and code stay 100% in your name.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] hover:bg-[#1ebe5b] px-5 py-3 text-sm font-semibold text-[#06080F] transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              Request Your Firm Sample on WhatsApp
            </a>
            <a
              href="#sample-preview"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 hover:border-[#38BDF8]/60 px-5 py-3 text-sm font-semibold text-white transition-colors"
            >
              Test Sample Layout <ArrowRight className="w-4 h-4 text-[#38BDF8]" />
            </a>
          </div>

          <div className="rounded-2xl bg-amber-500/10 border border-amber-400/25 px-4 py-3 flex items-start gap-2.5 text-xs text-amber-200 leading-relaxed">
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-300" />
            <span>
              <strong>Trust &amp; Compliance Policy:</strong> We build websites only for licensed
              firms and never publish visa approval guarantees, fake embassy badges, or unverified
              success rates. Publicly verify your district registration validity (for example,
              Mohali district publishes a licensed travel-agent, consultancy and IELTS list). Vine
              B Digital is headquartered in Patel Nagar 2nd, Ghaziabad.
            </span>
          </div>
        </section>

        <section id="sample-preview" className="scroll-mt-24 space-y-5">
          <div className="max-w-2xl space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8]">
              Interactive Preview
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Try switching branches and enquiry categories
            </h2>
            <p className="text-sm text-white/70">
              Your licence number, validity date, real branch addresses, and IELTS batch timings
              drop straight into this structure. Test it before paying anything.
            </p>
          </div>
          <TricityNicheSamplePreview variant="immigration" />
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
                  'Licence verification header with registration number & validity slot',
                  'Services pages for study visa, visitor visa, or IELTS/PTE coaching',
                  'Document checklist page + clear disclaimer (no false guarantees)',
                  'Single-office Google Maps embed & direct WhatsApp enquiry button',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#22D3EE] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <a
              href={getWhatsAppUrl('Immigration website (₹14,999 Standalone): firm name ___ in ___')}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-white hover:bg-slate-100 px-4 py-3 text-xs font-bold text-[#06080F] transition-colors"
            >
              <MessageCircle className="w-4 h-4" /> Ask for ₹14,999 Scope
            </a>
          </div>

          <div className="rounded-2xl bg-[#0B0E14] border border-[#22D3EE]/40 p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#22D3EE]">
                  Immigration &amp; IELTS Niche Pack
                </span>
                <span className="text-xs font-mono text-white/60">10 to 18 days</span>
              </div>
              <p className="text-3xl font-bold font-mono tabular-nums">
                ₹24,999 <span className="text-sm font-normal text-white/60">one-time build</span>
              </p>
              <p className="text-xs text-[#7DD3FC] font-medium inline-flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5" /> Includes lead tracking &amp; GBP setup guidance
              </p>
              <ul className="space-y-2.5 text-sm text-white/80">
                {[
                  'Dedicated branch sections (Mohali / Chandigarh / Panchkula real offices)',
                  'IELTS / PTE batch timetable with open-seat status labels',
                  'Enquiry tracking setup routed to counsellor WhatsApp + lead sheet/CRM hook',
                  'Google Business Profile optimization guidance for verified office listings',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#22D3EE] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <a
              href={getWhatsAppUrl('Immigration Niche Pack (₹24,999): firm name ___ in ___')}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#0891B2] hover:brightness-105 px-4 py-3 text-xs font-bold text-white transition-all"
            >
              <MessageCircle className="w-4 h-4" /> Book ₹24,999 Niche Pack Sample
            </a>
          </div>
        </section>

        <section className="space-y-6 border-t border-white/12 pt-14">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
            Frequently Asked Questions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {IMMIGRATION_FAQS.map((faq) => (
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
            Chandigarh &amp; Mohali Web Development
          </Link>
          <span className="text-white/30">·</span>
          <Link href="/start/crm-development" className="text-[#38BDF8] hover:underline">
            Custom Lead CRM (₹25,000+)
          </Link>
          <span className="text-white/30">·</span>
          <Link href="/start/performance-marketing" className="text-[#38BDF8] hover:underline">
            Google &amp; Meta Ads
          </Link>
          <span className="text-white/30">·</span>
          <Link href="/projects" className="text-[#38BDF8] hover:underline">
            15 Live Interactive Demos
          </Link>
        </div>
      </div>
    </div>
  );
}

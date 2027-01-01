import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  Database,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Users,
} from 'lucide-react';
import GuidedProjectFunnel from '@/components/GuidedProjectFunnel';
import ContactDirectColumn from '@/components/ContactDirectColumn';
import FaqAccordionSection from '@/components/FaqAccordionSection';
import { generateSEO } from '@/lib/seo';
import { SITE_CONFIG, getWhatsAppUrl } from '@/lib/site-config';

const PAGE_PATH = '/solutions/real-estate-crm-tricity';

export const metadata: Metadata = generateSEO({
  title: 'Real Estate WhatsApp CRM for Tricity ₹25,000 | Vine B',
  description:
    'One-time ₹25,000 WhatsApp Lead CRM for Chandigarh, Zirakpur, Panchkula & Kharar builders and brokers. Zero per-user SaaS fee, full code ownership.',
  path: PAGE_PATH,
  skipBrandSuffix: true,
  keywords: [
    'real estate crm tricity',
    'real estate whatsapp crm zirakpur',
    'property lead management software chandigarh',
    'builder crm panchkula kharar',
    'zero seat fee real estate crm india',
    'custom real estate crm 25000',
  ],
});

const CRM_FAQS = [
  {
    question: 'Why pay ₹25,000 one-time instead of a monthly per-user real estate SaaS CRM?',
    answer:
      'Typical Indian real estate SaaS tools charge per executive every month, so costs multiply quickly once you hire 6, 10, or 20 sales reps and channel partners. With our one-time ₹25,000 build, you own the code and database outright with zero per-seat markup to Vine B Digital (paying only actual hosting and optional Meta WhatsApp API usage).',
  },
  {
    question: 'Does the CRM work for Zirakpur, Panchkula, Kharar, and Mohali project teams?',
    answer:
      'Yes. You can tag leads by micro-market (VIP Road, PR-7 Airport Road, MDC Panchkula, Sunny Enclave Kharar, Sector 125, New Chandigarh) and isolate executive pipelines so each broker only sees their assigned prospects.',
  },
  {
    question: 'Can it capture leads from Meta Lead Ads, Google Ads, and website WhatsApp buttons?',
    answer:
      'Yes. We wire webhook capture from your website forms and Click-to-WhatsApp / Meta Lead Ads with UTM campaign attribution so owners see exactly which ad creative actually produced booked site visits rather than raw clicks.',
  },
  {
    question: 'Can we bundle a landing page or project website with the CRM?',
    answer:
      'Yes. Many builders launch a dedicated Next.js property funnel (₹14,999 one-time) paired with the ₹25,000 WhatsApp CRM (₹39,999 total one-time build) delivered in 2 to 4 weeks.',
  },
  {
    question: 'Do you store or own our broker lead database?',
    answer:
      'Never. The database runs inside cloud credentials registered directly to your company so your buyer phone numbers, site-visit notes, and call outcomes remain 100% private and portable.',
  },
] as const;

const MODULES = [
  {
    icon: Users,
    title: 'Role-Isolated Broker Views',
    desc: 'Admins see full team funnel health and revenue forecast; sales executives only access leads explicitly assigned to them, preventing list poaching.',
  },
  {
    icon: MessageCircle,
    title: 'WhatsApp-First Follow-Up Log',
    desc: 'One-tap pre-filled WhatsApp openers for brochure sends, site-visit reminders, and post-visit feedback with timestamped history per buyer.',
  },
  {
    icon: Database,
    title: 'UTM & Project Tagging',
    desc: 'Track VIP Road vs PR-7 vs Sunny Enclave inquiries, budget bands, BHK preference, and exact Meta/Google ad campaign source automatically.',
  },
] as const;

export default function RealEstateCrmTricityPage() {
  const pageUrl = `${SITE_CONFIG.domain}${PAGE_PATH}`;

  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: 'Real Estate WhatsApp CRM for Tricity ₹25,000 | Vine B',
        dateModified: '2027-01-01',
        isPartOf: { '@id': `${SITE_CONFIG.domain}/#website` },
        breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
        about: { '@id': `${SITE_CONFIG.domain}/#localbusiness` },
        speakable: {
          '@type': 'SpeakableSpecification',
          cssSelector: ['h1', '.geo-summary'],
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${pageUrl}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_CONFIG.domain },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'CRM Development',
            item: `${SITE_CONFIG.domain}/start/crm-development`,
          },
          { '@type': 'ListItem', position: 3, name: 'Tricity Real Estate CRM', item: pageUrl },
        ],
      },
      {
        '@type': 'Service',
        '@id': `${pageUrl}#service`,
        name: 'Custom Real Estate WhatsApp CRM Serving Chandigarh Tricity',
        serviceType: 'CRM Software Development',
        provider: { '@id': `${SITE_CONFIG.domain}/#localbusiness` },
        areaServed: [
          { '@type': 'City', name: 'Chandigarh' },
          { '@type': 'City', name: 'Zirakpur' },
          { '@type': 'City', name: 'Panchkula' },
          { '@type': 'City', name: 'Kharar' },
          { '@type': 'City', name: 'Mohali' },
        ],
        url: pageUrl,
        offers: [
          {
            '@type': 'Offer',
            name: 'Custom WhatsApp Real Estate Lead CRM',
            price: '25000.00',
            priceCurrency: 'INR',
            hasMerchantReturnPolicy: {
              '@type': 'MerchantReturnPolicy',
              applicableCountry: 'IN',
              returnPolicyCategory: 'https://schema.org/MerchantReturnFiniteReturnWindow',
              merchantReturnLink: `${SITE_CONFIG.domain}/refund-and-cancellation`,
            },
          },
          {
            '@type': 'Offer',
            name: 'Dual Stack: Property Funnel + WhatsApp CRM',
            price: '39999.00',
            priceCurrency: 'INR',
          },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        mainEntity: CRM_FAQS.map((item) => ({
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
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link href="/start/crm-development" className="hover:text-white transition-colors">
              CRM Development
            </Link>
            <span>/</span>
            <span className="text-[#38BDF8]">Tricity Real Estate CRM</span>
          </nav>

          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8]">
            Zirakpur · Panchkula · Kharar · Mohali · Chandigarh
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-bold tracking-tight leading-[1.08]">
            Real Estate WhatsApp CRM for Tricity Teams (₹25,000 One-Time)
          </h1>
          <p className="geo-summary text-base sm:text-xl text-white/75 leading-relaxed">
            Built for Tricity builders, SCO desks, and channel partner teams losing ad leads in
            spreadsheets. Own a private, role-isolated WhatsApp Lead CRM with Meta/Google UTM
            attribution, site-visit tracking, and zero monthly per-seat SaaS tax.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href={getWhatsAppUrl(
                'Tricity Real Estate CRM demo request: team size ___ executives, area ___'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] hover:bg-[#1ebe5b] px-5 py-3 text-sm font-semibold text-[#06080F] transition-colors"
            >
              <MessageCircle className="w-4 h-4" /> Book Live CRM Walkthrough
            </a>
            <Link
              href="/tools/roi-calculator"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 hover:border-[#38BDF8]/60 px-5 py-3 text-sm font-semibold text-white transition-colors"
            >
              Estimate Lead-Leakage ROI <ArrowRight className="w-4 h-4 text-[#38BDF8]" />
            </Link>
          </div>

          <div className="rounded-2xl bg-[#0B0E14] border border-white/12 px-4 py-3 flex items-start gap-2.5 text-xs text-white/75 leading-relaxed">
            <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-[#38BDF8]" />
            <span>
              <strong className="text-white">Ownership &amp; HQ Note:</strong> Built by Vine B
              Digital (MSME {SITE_CONFIG.udyamNumber}, Patel Nagar 2nd, Ghaziabad HQ). Founder
              available across Chandigarh Tricity by appointment for live broker-team demos.
            </span>
          </div>
        </section>

        {/* Illustrative TCO Table */}
        <section className="space-y-5">
          <div className="max-w-3xl space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8]">
              Illustrative 24-Month Ownership Math
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Owned ₹25,000 CRM vs per-seat SaaS subscriptions
            </h2>
            <p className="text-sm text-white/75 leading-relaxed">
              Example calculation for a 10-executive brokerage desk (exact SaaS quotes vary by
              vendor, GST, and WhatsApp BSP add-ons). Cloud hosting and official Meta WhatsApp
              conversation charges are billed directly at actual cost in both setups.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-white/12 bg-[#0B0E14]">
            <table className="w-full min-w-[600px] text-left text-xs sm:text-sm">
              <thead className="border-b border-white/10 text-white/60 font-mono text-[11px] uppercase">
                <tr>
                  <th className="px-5 py-4">Line Item (10 Executives)</th>
                  <th className="px-5 py-4">Typical Per-Seat SaaS (Illustrative)</th>
                  <th className="px-5 py-4">Vine B Owned CRM</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/8 text-white/85">
                <tr>
                  <td className="px-5 py-4 font-semibold text-white">Upfront Build / Setup</td>
                  <td className="px-5 py-4">Onboarding fee (varies)</td>
                  <td className="px-5 py-4 font-mono tabular-nums text-[#38BDF8]">₹25,000 one-time</td>
                </tr>
                <tr>
                  <td className="px-5 py-4 font-semibold text-white">Monthly Per-Seat Fee</td>
                  <td className="px-5 py-4">₹1,000 to ₹2,000/user/mo x 10 = ₹10k-₹20k/mo</td>
                  <td className="px-5 py-4 font-mono tabular-nums text-[#22D3EE]">₹0 / user</td>
                </tr>
                <tr>
                  <td className="px-5 py-4 font-semibold text-white">24-Month License Spend</td>
                  <td className="px-5 py-4">₹2,40,000 to ₹4,80,000 (stops working if paused)</td>
                  <td className="px-5 py-4 font-mono tabular-nums text-[#22D3EE]">₹25,000 total license</td>
                </tr>
                <tr>
                  <td className="px-5 py-4 font-semibold text-white">Data &amp; Code Ownership</td>
                  <td className="px-5 py-4">Vendor platform lock-in</td>
                  <td className="px-5 py-4">100% Client DB &amp; Git Repo</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {MODULES.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="rounded-2xl bg-[#0B0E14] border border-white/10 p-6 space-y-3"
            >
              <div className="w-10 h-10 rounded-xl bg-[#38BDF8]/12 border border-[#38BDF8]/25 flex items-center justify-center">
                <Icon className="w-5 h-5 text-[#38BDF8]" />
              </div>
              <h3 className="text-lg font-bold text-white">{title}</h3>
              <p className="text-sm text-white/75 leading-relaxed">{desc}</p>
            </div>
          ))}
        </section>

        <section className="space-y-5">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-[#38BDF8]">
            <ShieldCheck className="w-4 h-4" /> Real References &amp; Honest Demo Labels
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <Link
              href="/projects/maakaliproperties"
              className="group rounded-2xl bg-[#0B0E14] border border-white/10 hover:border-[#38BDF8]/60 p-6 space-y-2 transition-colors"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-base font-bold text-white group-hover:text-[#38BDF8] transition-colors">
                  Maa Kali Property Solution (Live Client)
                </h3>
                <ArrowRight className="w-4 h-4 text-[#38BDF8] shrink-0" />
              </div>
              <p className="text-xs text-white/70">
                Real deployed property portal pairing mobile listings with direct WhatsApp lead capture.
              </p>
            </Link>
            <Link
              href="/projects/greenhomes"
              className="group rounded-2xl bg-[#0B0E14] border border-white/10 hover:border-[#38BDF8]/60 p-6 space-y-2 transition-colors"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-base font-bold text-white group-hover:text-[#38BDF8] transition-colors">
                  GreenHomes (Interactive Demo)
                </h3>
                <ArrowRight className="w-4 h-4 text-[#38BDF8] shrink-0" />
              </div>
              <p className="text-xs text-white/70">
                Sample builder landing page demonstrating floor plans &amp; site-visit capture UX. Not a real client.
              </p>
            </Link>
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-white/80">
            {[
              'Dual Bundle: ₹14,999 Landing Page + ₹25,000 CRM',
              'Delivery SLA: 2 to 4 weeks with staging demo',
              'Exportable CSV backups inside your own DB',
            ].map((item) => (
              <li
                key={item}
                className="flex items-center gap-2 rounded-xl bg-[#0B0E14] border border-white/10 px-4 py-3"
              >
                <CheckCircle2 className="w-4 h-4 text-[#22D3EE] shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <FaqAccordionSection
          id="faq"
          eyebrow="CRM FAQs"
          title="Frequently Asked Questions"
          subtitle="Ownership, WhatsApp integration, broker privacy, and pricing clarity."
          faqs={CRM_FAQS}
          className="border-t border-white/12 pt-14"
        />

        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start border-t border-white/12 pt-14">
          <ContactDirectColumn className="order-2 lg:order-1" />
          <div className="order-1 lg:order-2 lg:col-span-7 min-w-0 w-full">
            <GuidedProjectFunnel
              initialService="Custom CRM Development"
              defaultCity="Chandigarh Tricity"
              defaultMarket="Chandigarh Tricity / Punjab"
            />
          </div>
        </section>

        <div className="flex flex-wrap gap-3 text-xs pt-4 border-t border-white/10">
          <Link href="/locations/zirakpur" className="text-[#38BDF8] hover:underline">
            Zirakpur Websites &amp; CRM
          </Link>
          <span className="text-white/30">·</span>
          <Link href="/locations/panchkula" className="text-[#38BDF8] hover:underline">
            Panchkula Websites
          </Link>
          <span className="text-white/30">·</span>
          <Link href="/locations/kharar" className="text-[#38BDF8] hover:underline">
            Kharar &amp; Sunny Enclave
          </Link>
          <span className="text-white/30">·</span>
          <Link href="/start/crm-development" className="text-[#38BDF8] hover:underline">
            Full CRM Service Overview
          </Link>
        </div>
      </div>
    </div>
  );
}

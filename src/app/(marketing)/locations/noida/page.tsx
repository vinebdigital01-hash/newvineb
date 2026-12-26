import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  Calculator,
  CheckCircle2,
  Clock,
  MapPin,
  MessageCircle,
  Monitor,
  ShieldCheck,
} from 'lucide-react';
import { generateSEO } from '@/lib/seo';
import { SHOWCASE_ITEMS } from '@/lib/demos';
import { SITE_CONFIG, getWhatsAppUrl } from '@/lib/site-config';
import DemoShowcaseStage from '@/components/DemoShowcaseStage';

export const metadata: Metadata = generateSEO({
  title: 'Website, CRM & Web App Agency in Noida',
  description:
    'Custom CRM from ₹25,000, Next.js web apps from ₹45,000+, websites from ₹14,999, and Shopify stores from ₹24,999 for businesses in Noida Sector 62, 63, 18, and Expressway.',
  path: '/locations/noida',
});

const NOIDA_FAQS = [
  {
    question: 'How much does custom CRM or website development cost in Noida?',
    answer:
      'At Vine B Digital, single-team custom CRMs with WhatsApp alerts start at ₹25,000, business websites start at ₹14,999, Shopify stores start at ₹24,999, and custom web apps with portals or approvals start at ₹45,000+. You receive a written scope and quote before work starts.',
  },
  {
    question: 'Do you serve Noida Sector 62, Sector 63, and Noida Expressway businesses?',
    answer:
      'Yes. Our registered MSME office (UDYAM-UP-29-0208780) is in Patel Nagar 2nd, Ghaziabad, right off the Delhi-Meerut Expressway (NH-24) near Sector 62 and Sector 63. We work with Noida IT firms, manufacturers, clinics, and real estate teams via video calls, WhatsApp, and scheduled visits.',
  },
  {
    question: 'Why build a Next.js web app or custom CRM instead of a generic template?',
    answer:
      'Noida B2B firms, clinics, and real estate teams often outgrow basic templates and spreadsheets when handling 20 to 30+ daily inquiries, multi-team approvals, or quotation tracking. Custom systems load faster, connect directly to WhatsApp Business API, and keep 100% of code and database ownership in your name.',
  },
  {
    question: 'Can you connect Meta Ads, Google Ads, and property portals into one Noida CRM?',
    answer:
      'Yes. We capture leads from website forms, Meta lead ads, Google Ads, and portals into one pipeline, assign them by project or team, trigger instant WhatsApp alerts, and track source-wise booking ROI.',
  },
  {
    question: 'What decides whether a Noida project costs ₹15,000 or ₹1,50,000+?',
    answer:
      'Budget depends on four concrete factors: number of custom workflows or user roles, third-party integrations (WhatsApp API, payment gateways, accounting, or ERP sync), data migration from Excel or legacy tools, and custom UI/portal requirements.',
  },
  {
    question: 'Do I own the source code, database, and domain?',
    answer:
      'Yes, 100%. All domains, cloud hosting, databases, source code, and ad accounts are set up in your company name from day one.',
  },
] as const;

const NOIDA_HUBS = [
  {
    hub: 'Sector 62 (IT Parks & Institutional Hub)',
    detail:
      'Home to major tech parks, ed-tech teams, and consulting offices along NH-24. Businesses here typically need fast Next.js marketing websites, client onboarding portals, and custom web apps starting at ₹45,000+ with clean system architecture.',
  },
  {
    hub: 'Sector 63 (Manufacturing, Electronics & Exports)',
    detail:
      'Dense with manufacturing units, electronics firms, and B2B exporters. Instead of relying solely on aggregator portals, companies here need structured B2B product catalogs, RFQ inquiry tracking, and quotation version follow-up inside a ₹25,000+ Custom CRM.',
  },
  {
    hub: 'Noida-Greater Noida Expressway (Sectors 125 to 142)',
    detail:
      'A high-growth corridor for commercial leasing, residential real estate projects, and multi-specialty hospitals. Real estate brokerages and developers use our project-wise lead routing, WhatsApp follow-up reminders, and source-wise ROI dashboards.',
  },
  {
    hub: 'Sector 18 & Central Noida (Retail, Clinics & D2C)',
    detail:
      'High-street retail, dental clinics, diagnostic centres, and D2C brands competing for local search and mobile shoppers. We build conversion-focused Shopify stores (UPI/COD optimization) and local appointment booking funnels.',
  },
] as const;

const NOIDA_PROCESS = [
  {
    step: '01',
    title: 'Discovery & Scope Lock',
    timeline: 'Day 1 to 2',
    detail:
      'We map where your leads come from, what breaks in Excel or your current site, and share a written INR scope and milestone plan.',
  },
  {
    step: '02',
    title: 'System Design & Prototype',
    timeline: 'Week 1',
    detail:
      'Database schema, role permissions, page wireframes, and interactive demo alignment so you approve the flow before full build.',
  },
  {
    step: '03',
    title: 'Build, Integrations & Speed QA',
    timeline: 'Weeks 2 to 3',
    detail:
      'Next.js frontend, WhatsApp API / form alerts, payment or CRM integrations, mobile Core Web Vitals optimization, and schema markup.',
  },
  {
    step: '04',
    title: 'Handover & 100% Ownership',
    timeline: 'Launch Week',
    detail:
      'Domain, hosting, source repository, database backups, and credentials document delivered in your name with team walkthrough.',
  },
] as const;

const NOIDA_DEMO_IDS = ['leadgenius', 'realestate', 'neoxagency', 'school', 'ethnicstore', 'leadfind'];

export default function NoidaLocationPage() {
  const noidaDemos = SHOWCASE_ITEMS.filter((item) => NOIDA_DEMO_IDS.includes(item.id));

  const pageUrl = `${SITE_CONFIG.domain}/locations/noida`;

  const noidaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: 'Website, CRM & Web App Agency in Noida',
        description:
          'Custom CRM from ₹25,000, Next.js web apps from ₹45,000+, websites from ₹14,999, and Shopify stores from ₹24,999 for businesses in Noida Sector 62, 63, 18, and Expressway.',
        isPartOf: { '@id': `${SITE_CONFIG.domain}/#website` },
        breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
        about: { '@id': `${pageUrl}#service` },
        speakable: {
          '@type': 'SpeakableSpecification',
          cssSelector: ['h1', 'header .rounded-2xl'],
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${pageUrl}#breadcrumb`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: SITE_CONFIG.domain,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Noida',
            item: pageUrl,
          },
        ],
      },
      {
        '@type': 'Service',
        '@id': `${pageUrl}#service`,
        name: 'Website, CRM & Web App Development in Noida',
        serviceType: 'Website Development, Custom CRM, Custom Web Apps, and Shopify Development',
        url: pageUrl,
        provider: { '@id': `${SITE_CONFIG.domain}/#localbusiness` },
        areaServed: [
          'Noida',
          'Noida Sector 62',
          'Noida Sector 63',
          'Noida Sector 18',
          'Noida Expressway',
          'Greater Noida',
          'Ghaziabad',
          'Delhi NCR',
        ],
        offers: [
          {
            '@type': 'Offer',
            name: 'Website Development in Noida',
            price: '14999',
            priceCurrency: 'INR',
            url: pageUrl,
          },
          {
            '@type': 'Offer',
            name: 'Shopify & E-Commerce Development in Noida',
            price: '24999',
            priceCurrency: 'INR',
            url: pageUrl,
          },
          {
            '@type': 'Offer',
            name: 'Custom CRM Development in Noida',
            price: '25000',
            priceCurrency: 'INR',
            url: pageUrl,
          },
          {
            '@type': 'Offer',
            name: 'Custom Web Apps & System Design in Noida',
            price: '45000',
            priceCurrency: 'INR',
            url: pageUrl,
          },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        mainEntity: NOIDA_FAQS.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <div className="bg-[#06080F] text-white min-h-screen pt-28 sm:pt-36 pb-28">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(noidaGraph).replace(/</g, '\\u003c'),
        }}
      />

      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-xs font-mono text-white/50 mb-8"
        >
          <Link href="/" className="hover:text-white transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link href="/locations/ghaziabad" className="hover:text-white transition-colors">
            Ghaziabad HQ
          </Link>
          <span>/</span>
          <span className="text-[#38BDF8]">Noida</span>
        </nav>

        <header className="max-w-4xl space-y-6 mb-16">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-[#38BDF8]">
            <MapPin className="w-3.5 h-3.5" /> Serving Noida Sector 62, 63, 18 &amp; Expressway (HQ: Ghaziabad)
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.08]">
            Website Development, Custom CRM &amp; Web App Agency in Noida
          </h1>
          <div className="rounded-2xl bg-[#0B0E14] border border-[#38BDF8]/30 p-6 text-base sm:text-lg text-white/85 leading-relaxed">
            Vine B Digital ({SITE_CONFIG.udyamNumber}) builds Custom CRMs from{' '}
            <strong>₹25,000</strong>, Next.js Web Apps &amp; System Design from{' '}
            <strong>₹45,000+</strong>, Business Websites from <strong>₹14,999</strong>, and
            Shopify stores from <strong>₹24,999</strong> for teams across Noida Sector 62, 63, 18,
            and the Noida Expressway. You keep 100% ownership of your code, database, and domain.
          </div>

          <div className="flex flex-wrap gap-3 pt-1">
            <Link
              href="/start/custom-web-apps"
              className="inline-flex items-center gap-2 bg-white hover:bg-slate-200 text-[#06080F] font-semibold text-sm px-6 py-3 rounded-xl transition-colors"
            >
              Start Web App / System Build (₹45k+) <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/tools/roi-calculator"
              className="inline-flex items-center gap-2 border border-white/15 hover:border-[#38BDF8] text-white text-sm font-medium px-5 py-3 rounded-xl transition-colors"
            >
              <Calculator className="w-4 h-4 text-[#38BDF8]" /> Calculate CRM &amp; Web ROI
            </Link>
            <a
              href={getWhatsAppUrl('Hi Vine B Digital, I am looking for a written scope quote in Noida.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-white/15 hover:border-[#25D366] text-white text-sm font-medium px-5 py-3 rounded-xl transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-[#25D366]" /> WhatsApp {SITE_CONFIG.phoneDisplay}
            </a>
          </div>
        </header>

        {/* Pricing & Scope Table */}
        <section className="mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-6">
            Transparent INR Pricing for Noida Teams
          </h2>
          <div className="rounded-2xl border border-white/12 overflow-x-auto bg-[#0B0E14]">
            <table className="w-full text-left text-sm">
              <thead className="bg-white/[0.04] font-mono text-xs uppercase text-white/70">
                <tr>
                  <th className="py-3.5 px-5">Service</th>
                  <th className="py-3.5 px-5">Starting Price</th>
                  <th className="py-3.5 px-5">Timeline</th>
                  <th className="py-3.5 px-5">Best For</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-white/80">
                <tr>
                  <td className="py-4 px-5 font-semibold text-white">
                    <Link href="/start/crm-development" className="hover:text-[#38BDF8] underline underline-offset-4">
                      Custom CRM Development
                    </Link>
                  </td>
                  <td className="py-4 px-5 font-mono text-[#38BDF8]">₹25,000</td>
                  <td className="py-4 px-5">2 to 4 Weeks</td>
                  <td className="py-4 px-5">Sales teams leaving Excel, WhatsApp alerts &amp; source-wise ROI</td>
                </tr>
                <tr>
                  <td className="py-4 px-5 font-semibold text-white">
                    <Link href="/start/custom-web-apps" className="hover:text-[#38BDF8] underline underline-offset-4">
                      Custom Web Apps &amp; System Design
                    </Link>
                  </td>
                  <td className="py-4 px-5 font-mono text-[#38BDF8]">₹45,000+</td>
                  <td className="py-4 px-5">4 to 8 Weeks</td>
                  <td className="py-4 px-5">Client/dealer portals, approvals, billing &amp; inventory tools</td>
                </tr>
                <tr>
                  <td className="py-4 px-5 font-semibold text-white">
                    <Link href="/start/website-development" className="hover:text-[#38BDF8] underline underline-offset-4">
                      Business Website Development
                    </Link>
                  </td>
                  <td className="py-4 px-5 font-mono text-[#38BDF8]">₹14,999</td>
                  <td className="py-4 px-5">7 to 14 Days</td>
                  <td className="py-4 px-5">Fast Next.js corporate sites, clinics &amp; B2B catalogs</td>
                </tr>
                <tr>
                  <td className="py-4 px-5 font-semibold text-white">
                    <Link href="/start/shopify-ecommerce" className="hover:text-[#38BDF8] underline underline-offset-4">
                      Shopify &amp; E-Commerce Stores
                    </Link>
                  </td>
                  <td className="py-4 px-5 font-mono text-[#38BDF8]">₹24,999</td>
                  <td className="py-4 px-5">2 to 4 Weeks</td>
                  <td className="py-4 px-5">Indian D2C brands with UPI, COD verification &amp; shipping</td>
                </tr>
                <tr>
                  <td className="py-4 px-5 font-semibold text-white">
                    <Link href="/start/seo" className="hover:text-[#38BDF8] underline underline-offset-4">
                      SEO &amp; GEO Insights Retainer
                    </Link>
                  </td>
                  <td className="py-4 px-5 font-mono text-[#38BDF8]">₹9,999 / month</td>
                  <td className="py-4 px-5">Monthly</td>
                  <td className="py-4 px-5">Monthly Search Console &amp; GBP insights report with analysis</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-white/55 mt-3">
            Final quote depends on integrations, user roles, and custom workflows. You get a written scope before kickoff.
          </p>
        </section>

        {/* Interactive Demos Grid */}
        <section className="mb-16">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#38BDF8] mb-2">
                Interactive Showcase
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
                Live Demos &amp; Reference Architectures
              </h2>
            </div>
            <Link
              href="/projects"
              className="text-sm font-medium text-[#38BDF8] hover:underline inline-flex items-center gap-1"
            >
              View All 12 Projects <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="mb-10">
            <DemoShowcaseStage initialDemoId="leadgenius" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {noidaDemos.map((demo) => (
              <div
                key={demo.id}
                className="rounded-2xl bg-[#0B0E14] border border-white/10 p-6 flex flex-col justify-between space-y-5 hover:border-[#38BDF8]/40 transition-colors"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 text-xs font-mono text-[#38BDF8]">
                    <span className="inline-flex items-center gap-1.5">
                      <Monitor className="w-3.5 h-3.5" /> {demo.categoryLabel}
                    </span>
                    <span className="text-white/60">{demo.startingPriceInr}</span>
                  </div>
                  <h3 className="text-xl font-semibold text-white">{demo.name}</h3>
                  <p className="text-xs font-mono text-white/50">{demo.industry}</p>
                  <p className="text-sm text-white/70 leading-relaxed">{demo.summary}</p>
                </div>

                <div className="flex items-center justify-between gap-3 pt-4 border-t border-white/10 text-xs font-medium">
                  <Link
                    href={`/projects/${demo.id}`}
                    className="text-white hover:text-[#38BDF8] inline-flex items-center gap-1 transition-colors"
                  >
                    Inspect Live Demo <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link
                    href={`/start/demo/${demo.id}`}
                    className="text-[#38BDF8] hover:underline"
                  >
                    Build Similar
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Noida Corridors */}
        <section className="mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-3">
            Systems Built for Noida Business Corridors
          </h2>
          <p className="text-white/70 mb-8 max-w-3xl">
            A software team in Sector 62, an electronics exporter in Sector 63, and a real estate
            desk on the Noida Expressway face different operational bottlenecks. We scope every
            build around how inquiries enter your business and how your team closes them.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {NOIDA_HUBS.map((item) => (
              <div
                key={item.hub}
                className="rounded-2xl bg-[#0B0E14] border border-white/10 p-6 space-y-2.5"
              >
                <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#38BDF8] shrink-0" />
                  {item.hub}
                </h3>
                <p className="text-sm text-white/70 leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 4-Step Delivery Process */}
        <section className="mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-6">
            How Delivery Works (With 100% Ownership)
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {NOIDA_PROCESS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl bg-[#0B0E14] border border-white/10 p-5 space-y-2.5"
              >
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-[#38BDF8]">STEP {item.step}</span>
                  <span className="text-white/50 inline-flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {item.timeline}
                  </span>
                </div>
                <h3 className="text-base font-semibold text-white">{item.title}</h3>
                <p className="text-xs sm:text-sm text-white/70 leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 rounded-2xl bg-[#0B0E14] border border-emerald-500/25 p-5 flex flex-wrap items-center gap-3 text-sm text-white/80">
            <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
            <span>
              <strong>Zero Vendor Lock-In:</strong> Domains, cloud hosting, source code, database
              backups, and Meta WhatsApp Business API credentials stay in your company name from day
              one. All Noida retainers are run directly from our Patel Nagar office; explore our{' '}
              <Link
                href="/locations/ghaziabad"
                className="text-emerald-300 underline underline-offset-4 hover:text-white transition-colors"
              >
                digital marketing agency in Ghaziabad
              </Link>{' '}
              HQ details.
            </span>
          </div>
        </section>

        {/* FAQs */}
        <section className="mb-14">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-6">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {NOIDA_FAQS.map((faq) => (
              <div
                key={faq.question}
                className="rounded-2xl bg-[#0B0E14] border border-white/10 p-6 space-y-2"
              >
                <h3 className="text-base sm:text-lg font-semibold text-white">{faq.question}</h3>
                <p className="text-sm text-white/70 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

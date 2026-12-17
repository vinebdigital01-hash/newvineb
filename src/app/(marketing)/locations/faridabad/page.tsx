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
  title: 'Website, CRM & Marketplace Agency in Faridabad',
  description:
    'B2B websites from ₹14,999, Custom CRM from ₹25,000, Shopify stores from ₹24,999, and Amazon/Flipkart + Local 3-Pack retainers from ₹9,999/mo across NIT, Sector 15, Mathura Rd & Greater Faridabad.',
  path: '/locations/faridabad',
});

const FARIDABAD_FAQS = [
  {
    question: 'How much does a B2B website or Custom CRM cost in Faridabad?',
    answer:
      'At Vine B Digital, B2B industrial and service websites start at ₹14,999 (7 to 14 days), Custom CRMs with WhatsApp and IndiaMART/ad lead tracking start at ₹25,000 (2 to 4 weeks), Shopify stores start at ₹24,999, and multi-role Web Apps start at ₹45,000+.',
  },
  {
    question: 'Can your Custom CRM organize IndiaMART, website, and trade-fair enquiries for Mathura Road manufacturers?',
    answer:
      'Yes. Manufacturing units along Mathura Road and Faridabad industrial estates use our ₹25,000+ Custom CRM to route RFQ inquiries to sales engineers, send instant WhatsApp follow-ups, track quote status, and prevent lost distributor leads.',
  },
  {
    question: 'Do you manage Amazon India and Flipkart seller accounts alongside Shopify D2C stores?',
    answer:
      'Yes. We offer Amazon & Flipkart seller management starting at ₹9,999/month (keyword optimization, A+ listings, and ACOS ad control) paired with owned D2C/B2B Shopify storefronts starting at ₹24,999.',
  },
  {
    question: 'How do you grow Google Maps Local 3-Pack calls in NIT Faridabad, Sector 15, and Neharpar?',
    answer:
      'We align your primary and secondary Google Business Profile categories, maintain clean weekly map posts and service catalogs, fix local NAP directory parity, and configure compliant WhatsApp review request links for clinics, schools, and local offices.',
  },
  {
    question: 'How quickly can we kick off from Faridabad?',
    answer:
      'We connect the same business day via call or WhatsApp (+91 97174 66626) from our registered Ghaziabad office (UDYAM-UP-29-0208780) along the NCR belt, align on live demos in /projects, and send a written scope within 24 hours.',
  },
  {
    question: 'Do we retain full ownership of all code, domains, and marketplace/ad accounts?',
    answer:
      'Yes, 100%. Every domain, Git repository, database, Shopify admin, Amazon/Flipkart seller login, and Google/Meta ad account remains strictly in your name.',
  },
] as const;

const FARIDABAD_HUBS = [
  {
    hub: 'Mathura Road, Sector 27 & Industrial Estates',
    detail:
      'Auto component, machinery, electrical, and B2B industrial manufacturers upgrading outdated brochure sites to structured SKU catalogs and ₹25,000+ Custom CRMs for RFQ quotation follow-up.',
  },
  {
    hub: 'NIT Faridabad & Nehru Ground',
    detail:
      'Dental and medical clinics, diagnostic labs, and retail showrooms growing Google Maps Local 3-Pack inbound calls and compliant WhatsApp customer reviews.',
  },
  {
    hub: 'Sector 15, Sector 16 & Sector 21',
    detail:
      'Schools, coaching institutes, and consulting offices launching fast Next.js institutional portals with clean admissions/inquiry funnels and automated reminders.',
  },
  {
    hub: 'Greater Faridabad (Neharpar Sectors 75 to 89)',
    detail:
      'Residential real estate advisories, interior firms, and consumer D2C brands converting local Meta Ads clicks with landing pages and WhatsApp lead routing.',
  },
] as const;

const FARIDABAD_PROCESS = [
  {
    step: '01',
    title: 'Scope & Lead-Flow Audit',
    timeline: 'Day 1 to 2',
    detail:
      'Review current B2B RFQs, Amazon/Flipkart margins, or GBP rankings and lock exact written deliverables.',
  },
  {
    step: '02',
    title: 'Prototype & Catalog Map',
    timeline: 'Week 1',
    detail:
      'Align product categories, CRM pipeline fields, or local conversion funnels against testable live demos.',
  },
  {
    step: '03',
    title: 'Engineering & Integrations',
    timeline: 'Weeks 2 to 4',
    detail:
      'Build Next.js web app or Shopify storefront, wire WhatsApp alerts/UPI/COD rules, and verify GA4 tracking.',
  },
  {
    step: '04',
    title: 'Handover & Ongoing Growth',
    timeline: 'Launch Week',
    detail:
      'Transfer full source code, database, and account ownership with team training and optional monthly SEO/ads growth.',
  },
] as const;

const FARIDABAD_DEMO_IDS = ['leadfind', 'school', 'mall', 'realestate', 'leadgenius', 'fashion4rock'];

export default function FaridabadLocationPage() {
  const faridabadDemos = SHOWCASE_ITEMS.filter((item) => FARIDABAD_DEMO_IDS.includes(item.id));

  const pageUrl = `${SITE_CONFIG.domain}/locations/faridabad`;

  const faridabadGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: 'Website, CRM & Marketplace Agency in Faridabad',
        description:
          'B2B websites from ₹14,999, Custom CRM from ₹25,000, Shopify stores from ₹24,999, and Amazon/Flipkart + Local 3-Pack retainers from ₹9,999/mo across NIT, Sector 15, Mathura Rd & Greater Faridabad.',
        isPartOf: { '@id': `${SITE_CONFIG.domain}/#website` },
        breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
        about: { '@id': `${pageUrl}#service` },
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
            name: 'Faridabad',
            item: pageUrl,
          },
        ],
      },
      {
        '@type': 'Service',
        '@id': `${pageUrl}#service`,
        name: 'Website, CRM & Marketplace Development in Faridabad',
        serviceType: 'Website Development, Custom CRM, Shopify & E-Commerce, and Marketplace Seller Management',
        url: pageUrl,
        provider: { '@id': `${SITE_CONFIG.domain}/#localbusiness` },
        areaServed: [
          'Faridabad',
          'Mathura Road Faridabad',
          'NIT Faridabad',
          'Sector 15 Faridabad',
          'Sector 16 Faridabad',
          'Greater Faridabad',
          'Neharpar',
          'Ballabhgarh',
          'Delhi NCR',
        ],
        offers: [
          {
            '@type': 'Offer',
            name: 'Website Development in Faridabad',
            price: '14999',
            priceCurrency: 'INR',
            url: pageUrl,
          },
          {
            '@type': 'Offer',
            name: 'Shopify & E-Commerce Development in Faridabad',
            price: '24999',
            priceCurrency: 'INR',
            url: pageUrl,
          },
          {
            '@type': 'Offer',
            name: 'Custom CRM Development in Faridabad',
            price: '25000',
            priceCurrency: 'INR',
            url: pageUrl,
          },
          {
            '@type': 'Offer',
            name: 'Amazon & Flipkart Seller Management in Faridabad',
            price: '9999',
            priceCurrency: 'INR',
            url: pageUrl,
          },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        mainEntity: FARIDABAD_FAQS.map((faq) => ({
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
          __html: JSON.stringify(faridabadGraph).replace(/</g, '\\u003c'),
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
          <span className="text-[#38BDF8]">Faridabad</span>
        </nav>

        <header className="max-w-4xl space-y-6 mb-16">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-[#38BDF8]">
            <MapPin className="w-3.5 h-3.5" /> Serving Mathura Rd, NIT, Sector 15 &amp; Greater Faridabad (Neharpar)
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.08]">
            Website, Custom CRM &amp; E-Commerce Agency in Faridabad
          </h1>
          <div className="rounded-2xl bg-[#0B0E14] border border-[#38BDF8]/30 p-6 text-base sm:text-lg text-white/85 leading-relaxed">
            Vine B Digital ({SITE_CONFIG.udyamNumber}) helps Faridabad manufacturers, clinics, and D2C brands scale with Business Websites from{' '}
            <strong>₹14,999</strong>, Custom CRMs from <strong>₹25,000</strong>, Shopify stores from{' '}
            <strong>₹24,999</strong>, Web Apps from <strong>₹45,000+</strong>, and Google Business Profile or Amazon/Flipkart retainers from <strong>₹9,999/month</strong>.
          </div>

          <div className="flex flex-wrap gap-3 pt-1">
            <Link
              href="/start/crm-development"
              className="inline-flex items-center gap-2 bg-white hover:bg-slate-200 text-[#06080F] font-semibold text-sm px-6 py-3 rounded-xl transition-colors"
            >
              Start Custom CRM / Web Brief <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/tools/roi-calculator"
              className="inline-flex items-center gap-2 border border-white/15 hover:border-[#38BDF8] text-white text-sm font-medium px-5 py-3 rounded-xl transition-colors"
            >
              <Calculator className="w-4 h-4 text-[#38BDF8]" /> Calculate Lead &amp; COD ROI
            </Link>
            <a
              href={getWhatsAppUrl('Hi Vine B Digital, I want a scope quote for my business in Faridabad.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-white/15 hover:border-[#25D366] text-white text-sm font-medium px-5 py-3 rounded-xl transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-[#25D366]" /> WhatsApp {SITE_CONFIG.phoneDisplay}
            </a>
          </div>
        </header>

        <section className="mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-6">
            Transparent INR Pricing for Faridabad Businesses
          </h2>
          <div className="rounded-2xl border border-white/12 overflow-x-auto bg-[#0B0E14]">
            <table className="w-full text-left text-sm">
              <thead className="bg-white/[0.04] font-mono text-xs uppercase text-white/70">
                <tr>
                  <th className="py-3.5 px-5">Service</th>
                  <th className="py-3.5 px-5">Starting Price</th>
                  <th className="py-3.5 px-5">Timeline</th>
                  <th className="py-3.5 px-5">Built For</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-white/80">
                <tr>
                  <td className="py-4 px-5 font-semibold text-white">
                    <Link href="/start/website-development" className="hover:text-[#38BDF8] underline underline-offset-4">
                      B2B &amp; Business Websites
                    </Link>
                  </td>
                  <td className="py-4 px-5 font-mono text-[#38BDF8]">₹14,999</td>
                  <td className="py-4 px-5">7 to 14 Days</td>
                  <td className="py-4 px-5">Industrial SKU catalogs, schools, clinics &amp; Neharpar offices</td>
                </tr>
                <tr>
                  <td className="py-4 px-5 font-semibold text-white">
                    <Link href="/start/crm-development" className="hover:text-[#38BDF8] underline underline-offset-4">
                      Custom CRM &amp; RFQ Tracking
                    </Link>
                  </td>
                  <td className="py-4 px-5 font-mono text-[#38BDF8]">₹25,000</td>
                  <td className="py-4 px-5">2 to 4 Weeks</td>
                  <td className="py-4 px-5">Mathura Rd B2B inquiry assignment, WhatsApp alerts &amp; ROI</td>
                </tr>
                <tr>
                  <td className="py-4 px-5 font-semibold text-white">
                    <Link href="/start/shopify-ecommerce" className="hover:text-[#38BDF8] underline underline-offset-4">
                      Shopify &amp; D2C E-Commerce
                    </Link>
                  </td>
                  <td className="py-4 px-5 font-mono text-[#38BDF8]">₹24,999</td>
                  <td className="py-4 px-5">2 to 4 Weeks</td>
                  <td className="py-4 px-5">Manufacturers launching owned D2C stores alongside marketplaces</td>
                </tr>
                <tr>
                  <td className="py-4 px-5 font-semibold text-white">
                    <Link href="/start/marketplace-management" className="hover:text-[#38BDF8] underline underline-offset-4">
                      Amazon &amp; Flipkart Management
                    </Link>
                  </td>
                  <td className="py-4 px-5 font-mono text-[#38BDF8]">₹9,999 / month</td>
                  <td className="py-4 px-5">Monthly</td>
                  <td className="py-4 px-5">Catalog optimization, A+ detail pages &amp; profitable ACOS</td>
                </tr>
                <tr>
                  <td className="py-4 px-5 font-semibold text-white">
                    <Link href="/start/google-business-profile" className="hover:text-[#38BDF8] underline underline-offset-4">
                      Google Business Profile (Local 3-Pack)
                    </Link>
                  </td>
                  <td className="py-4 px-5 font-mono text-[#38BDF8]">₹9,999 / month</td>
                  <td className="py-4 px-5">7 Days Setup · Monthly</td>
                  <td className="py-4 px-5">NIT &amp; Sector 15 clinics, diagnostics &amp; local services</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="mb-16">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#38BDF8] mb-2">
                Interactive Showcase
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
                Live Builds &amp; Growth Tool Demos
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
            <DemoShowcaseStage initialDemoId="mall" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {faridabadDemos.map((demo) => (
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
                  <Link href={`/start/demo/${demo.id}`} className="text-[#38BDF8] hover:underline">
                    Build Similar
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-3">
            Systems Built for Faridabad Business Zones
          </h2>
          <p className="text-white/70 mb-8 max-w-3xl">
            Whether you manufacture industrial parts along Mathura Road, run clinics in NIT, or sell into Greater Faridabad housing corridors, every build prioritizes verified inquiries over vanity metrics.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {FARIDABAD_HUBS.map((item) => (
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

        <section className="mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-6">
            How Delivery Works (With 100% Ownership)
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {FARIDABAD_PROCESS.map((item) => (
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
              <strong>100% Ownership Guarantee:</strong> All domains, source code, databases, seller accounts, and ad logins stay registered under your company entity.
            </span>
          </div>
        </section>

        <section className="mb-14">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-6">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {FARIDABAD_FAQS.map((faq) => (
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

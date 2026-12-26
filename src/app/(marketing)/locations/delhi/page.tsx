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
  title: 'Website, Shopify & SEO Agency in New Delhi',
  description:
    'Full-service digital agency serving South Delhi, Connaught Place, Okhla & East Delhi. Websites from ₹14,999, Shopify from ₹24,999, Custom CRM from ₹25,000, Web Apps from ₹45,000+.',
  path: '/locations/delhi',
});

const DELHI_FAQS = [
  {
    question: 'How much does a Shopify store or business website cost in New Delhi?',
    answer:
      'At Vine B Digital, fast responsive websites start at ₹14,999 (7 to 14 business days), Shopify & E-Commerce stores start at ₹24,999 (2 to 4 weeks), Custom CRMs start at ₹25,000, and Custom Web Apps start at ₹45,000+. Written scope and deliverables are finalized before work begins.',
  },
  {
    question: 'Do you work with South Delhi fashion, bridal, and lifestyle D2C brands?',
    answer:
      'Yes. For South Delhi (GK, Hauz Khas, Saket, Defence Colony) D2C labels, we design editorial Shopify storefronts engineered for 4G Meta Reels speed, native one-tap UPI checkout, and WhatsApp Confirm/Cancel COD flows to cut return-to-origin losses.',
  },
  {
    question: 'Can Okhla and Nehru Place B2B suppliers combine Amazon/Flipkart with an owned Shopify store?',
    answer:
      'Yes. Our Marketplace & E-Commerce division manages Amazon India and Flipkart seller growth (starting ₹9,999/month) alongside owned D2C/B2B Shopify storefronts (starting ₹24,999) so manufacturers build direct customer ownership without abandoning marketplace cash flow.',
  },
  {
    question: 'How close is your office to East Delhi and Central Delhi for in-person meetings?',
    answer:
      'Our MSME-registered office (UDYAM-UP-29-0208780) is at Patel Nagar 2nd, Ghaziabad, right off NH-24/Delhi-Meerut Expressway near East Delhi (Preet Vihar, Laxmi Nagar, Mayur Vihar) and 35 to 45 minutes from Connaught Place. We coordinate via calls, WhatsApp, and scheduled visits.',
  },
  {
    question: 'How do you rank multi-location Delhi clinics and institutes without doorway spam?',
    answer:
      'We optimize your verified Google Business Profile categories, build structured schema + local service authority pages tailored to real search demand, and implement compliant post-visit WhatsApp review requests without gatekeeping or incentives.',
  },
  {
    question: 'Do we keep full ownership of domains, source code, and ad accounts?',
    answer:
      'Yes, 100%. Every website repository, PostgreSQL database, Shopify admin, domain registrar, and Google/Meta Ad account stays strictly in your business name.',
  },
] as const;

const DELHI_HUBS = [
  {
    hub: 'South Delhi (GK, Saket, Hauz Khas & Defence Colony)',
    detail:
      'Boutique fashion D2C labels, architecture practices, and specialty clinics needing editorial Shopify stores from ₹24,999, fast 4G landing speeds, and direct WhatsApp booking flows.',
  },
  {
    hub: 'Connaught Place & Central Delhi',
    detail:
      'Advisory firms, corporate offices, and coaching brands upgrading legacy websites to crisp Next.js systems with verified GA4 conversion tracking and structured AI search schema.',
  },
  {
    hub: 'Okhla Industrial Area (Phases I to III) & Nehru Place',
    detail:
      'Manufacturers, electronics distributors, and marketplace sellers pairing Amazon/Flipkart ACOS optimization (₹9,999/mo) with owned B2B/D2C Shopify storefronts and ₹25,000+ Custom CRMs.',
  },
  {
    hub: 'East Delhi (Preet Vihar, Laxmi Nagar & Mayur Vihar)',
    detail:
      'Minutes from our Patel Nagar HQ: educational academies, medical clinics, and chartered firms capturing Google Maps Local 3-Pack calls and automated admission/lead follow-ups.',
  },
] as const;

const DELHI_PROCESS = [
  {
    step: '01',
    title: 'Discovery & Funnel Audit',
    timeline: 'Day 1 to 2',
    detail:
      'We inspect where traffic drops on mobile, where WhatsApp/phone inquiries leak, and share a clear INR proposal.',
  },
  {
    step: '02',
    title: 'Design System & Demo Match',
    timeline: 'Week 1',
    detail:
      'Align layout, typography, and user flows against testable interactive demos in /projects before engineering begins.',
  },
  {
    step: '03',
    title: 'Build, Integrations & SEO QA',
    timeline: 'Weeks 2 to 4',
    detail:
      'Next.js or Shopify engineering, UPI/COD verification flows, JSON-LD schema, and Core Web Vitals speed validation.',
  },
  {
    step: '04',
    title: 'Launch & Full Handover',
    timeline: 'Launch Week',
    detail:
      'Live deployment under your domain and cloud accounts with GA4 Key Events verified and full codebase access.',
  },
] as const;

const DELHI_DEMO_IDS = ['ethnicstore', 'school', 'leadfind', 'realestate', 'fashion4rock', 'neoxagency'];

export default function DelhiLocationPage() {
  const delhiDemos = SHOWCASE_ITEMS.filter((item) => DELHI_DEMO_IDS.includes(item.id));

  const pageUrl = `${SITE_CONFIG.domain}/locations/delhi`;

  const delhiGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: 'Website, Shopify & SEO Agency in New Delhi',
        description:
          'Full-service digital agency serving South Delhi, Connaught Place, Okhla & East Delhi. Websites from ₹14,999, Shopify from ₹24,999, Custom CRM from ₹25,000, Web Apps from ₹45,000+.',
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
            name: 'New Delhi',
            item: pageUrl,
          },
        ],
      },
      {
        '@type': 'Service',
        '@id': `${pageUrl}#service`,
        name: 'Website, Shopify & SEO Development in New Delhi',
        serviceType: 'Website Development, Shopify & E-Commerce, Custom CRM, and Custom Web Apps',
        url: pageUrl,
        provider: { '@id': `${SITE_CONFIG.domain}/#localbusiness` },
        areaServed: [
          'New Delhi',
          'South Delhi',
          'Connaught Place',
          'Okhla Industrial Area',
          'Nehru Place',
          'Preet Vihar',
          'Laxmi Nagar',
          'East Delhi',
          'Delhi NCR',
        ],
        offers: [
          {
            '@type': 'Offer',
            name: 'Website Development in New Delhi',
            price: '14999',
            priceCurrency: 'INR',
            url: pageUrl,
          },
          {
            '@type': 'Offer',
            name: 'Shopify & E-Commerce Development in New Delhi',
            price: '24999',
            priceCurrency: 'INR',
            url: pageUrl,
          },
          {
            '@type': 'Offer',
            name: 'Custom CRM Development in New Delhi',
            price: '25000',
            priceCurrency: 'INR',
            url: pageUrl,
          },
          {
            '@type': 'Offer',
            name: 'Custom Web Apps & System Design in New Delhi',
            price: '45000',
            priceCurrency: 'INR',
            url: pageUrl,
          },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        mainEntity: DELHI_FAQS.map((faq) => ({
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
          __html: JSON.stringify(delhiGraph).replace(/</g, '\\u003c'),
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
          <span className="text-[#38BDF8]">New Delhi</span>
        </nav>

        <header className="max-w-4xl space-y-6 mb-16">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-[#38BDF8]">
            <MapPin className="w-3.5 h-3.5" /> Serving South Delhi, Connaught Place, Okhla &amp; East Delhi
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.08]">
            Website, Shopify D2C &amp; SEO Agency in New Delhi
          </h1>
          <div className="rounded-2xl bg-[#0B0E14] border border-[#38BDF8]/30 p-6 text-base sm:text-lg text-white/85 leading-relaxed">
            Vine B Digital ({SITE_CONFIG.udyamNumber}) builds Business Websites from{' '}
            <strong>₹14,999</strong>, Shopify stores with WhatsApp COD verification from{' '}
            <strong>₹24,999</strong>, Custom CRMs from <strong>₹25,000</strong>, Web Apps from{' '}
            <strong>₹45,000+</strong>, and SEO/Marketplace growth across South, Central, East Delhi, and Okhla.
          </div>

          <div className="flex flex-wrap gap-3 pt-1">
            <Link
              href="/start/shopify-ecommerce"
              className="inline-flex items-center gap-2 bg-white hover:bg-slate-200 text-[#06080F] font-semibold text-sm px-6 py-3 rounded-xl transition-colors"
            >
              Start Website / Shopify Scope <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/tools/roi-calculator"
              className="inline-flex items-center gap-2 border border-white/15 hover:border-[#38BDF8] text-white text-sm font-medium px-5 py-3 rounded-xl transition-colors"
            >
              <Calculator className="w-4 h-4 text-[#38BDF8]" /> Calculate Store &amp; CRM ROI
            </Link>
            <a
              href={getWhatsAppUrl('Hi Vine B Digital, I want a scope quote for my business in New Delhi.')}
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
            Transparent INR Pricing for Delhi Brands &amp; Institutions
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
                    <Link href="/start/shopify-ecommerce" className="hover:text-[#38BDF8] underline underline-offset-4">
                      Shopify &amp; D2C E-Commerce
                    </Link>
                  </td>
                  <td className="py-4 px-5 font-mono text-[#38BDF8]">₹24,999</td>
                  <td className="py-4 px-5">2 to 4 Weeks</td>
                  <td className="py-4 px-5">South Delhi fashion labels &amp; D2C brands reducing COD RTO</td>
                </tr>
                <tr>
                  <td className="py-4 px-5 font-semibold text-white">
                    <Link href="/start/website-development" className="hover:text-[#38BDF8] underline underline-offset-4">
                      Business &amp; Institutional Websites
                    </Link>
                  </td>
                  <td className="py-4 px-5 font-mono text-[#38BDF8]">₹14,999</td>
                  <td className="py-4 px-5">7 to 14 Days</td>
                  <td className="py-4 px-5">CP firms, schools, clinics &amp; B2B export catalogs</td>
                </tr>
                <tr>
                  <td className="py-4 px-5 font-semibold text-white">
                    <Link href="/start/crm-development" className="hover:text-[#38BDF8] underline underline-offset-4">
                      Custom CRM &amp; WhatsApp Pipelines
                    </Link>
                  </td>
                  <td className="py-4 px-5 font-mono text-[#38BDF8]">₹25,000</td>
                  <td className="py-4 px-5">2 to 4 Weeks</td>
                  <td className="py-4 px-5">Automated Meta/Google inquiry tracking &amp; rep assignments</td>
                </tr>
                <tr>
                  <td className="py-4 px-5 font-semibold text-white">
                    <Link href="/start/custom-web-apps" className="hover:text-[#38BDF8] underline underline-offset-4">
                      Custom Web Apps &amp; System Design
                    </Link>
                  </td>
                  <td className="py-4 px-5 font-mono text-[#38BDF8]">₹45,000+</td>
                  <td className="py-4 px-5">4 to 8 Weeks</td>
                  <td className="py-4 px-5">Multi-role portals, dealer pricing &amp; custom billing systems</td>
                </tr>
                <tr>
                  <td className="py-4 px-5 font-semibold text-white">
                    <Link href="/start/marketplace-management" className="hover:text-[#38BDF8] underline underline-offset-4">
                      Amazon &amp; Flipkart Seller Growth
                    </Link>
                  </td>
                  <td className="py-4 px-5 font-mono text-[#38BDF8]">₹9,999 / month</td>
                  <td className="py-4 px-5">Monthly</td>
                  <td className="py-4 px-5">Okhla &amp; Nehru Place sellers scaling organic rank &amp; ACOS</td>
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
                Live Storefronts &amp; Institutional Demos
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
            <DemoShowcaseStage initialDemoId="ethnicstore" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {delhiDemos.map((demo) => (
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
            Systems Built for New Delhi Business Corridors
          </h2>
          <p className="text-white/70 mb-8 max-w-3xl">
            From high-craft South Delhi D2C labels to Okhla manufacturers and East Delhi academies, every build targets faster conversions and clean lead ownership. Need a dedicated{' '}
            <Link
              href="/start/shopify-ecommerce"
              className="text-[#38BDF8] underline underline-offset-4 hover:text-white transition-colors"
            >
              Shopify development agency in Delhi
            </Link>
            ? Start with our fixed-scope D2C storefront checklist, or visit our HQ team via our{' '}
            <Link
              href="/locations/ghaziabad"
              className="text-white underline underline-offset-4 hover:text-[#38BDF8] transition-colors"
            >
              digital marketing agency in Ghaziabad
            </Link>{' '}
            page.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {DELHI_HUBS.map((item) => (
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
            {DELHI_PROCESS.map((item) => (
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
              <strong>100% Ownership Guarantee:</strong> Your domain, Shopify admin, Git code, PostgreSQL database, and ad accounts remain strictly yours.
            </span>
          </div>
        </section>

        <section className="mb-14">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-6">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {DELHI_FAQS.map((faq) => (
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

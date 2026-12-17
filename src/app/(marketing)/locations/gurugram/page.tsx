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
  title: 'Website, Web App & CRM Agency in Gurugram',
  description:
    'Custom Next.js web apps from ₹45,000+, Custom CRM from ₹25,000, Shopify stores from ₹24,999, and SEO retainers for teams in DLF Cyber City, Golf Course Rd & Udyog Vihar, Gurugram.',
  path: '/locations/gurugram',
});

const GURUGRAM_FAQS = [
  {
    question: 'How much does a custom web app or CRM cost in Gurugram?',
    answer:
      'At Vine B Digital, Custom CRM pipelines with WhatsApp alerts start at ₹25,000 (2 to 4 weeks), focused Next.js Web Apps and Client Portals start at ₹45,000+ (4 to 8 weeks), business websites start at ₹14,999, and Shopify stores start at ₹24,999. You receive a written scope and milestone quote before kickoff.',
  },
  {
    question: 'Why choose milestone Next.js engineering over ₹3L to ₹10L+ Cyber City agency retainers?',
    answer:
      'Many Gurugram agencies bundle bloated discovery months and proprietary CMS lock-in. Our Engineering & E-Commerce division scopes a clean Milestone 1 release (role logins, PostgreSQL database, APIs, and core workflow) so you launch in 4 to 8 weeks and own 100% of the repository and hosting.',
  },
  {
    question: 'Do you support D2C brands and warehousing units in Udyog Vihar and Manesar?',
    answer:
      'Yes. For Udyog Vihar and Manesar D2C operators, we build fast Shopify storefronts starting at ₹24,999 integrated with WhatsApp Confirm/Cancel COD verification, pincode risk rules, prepaid UPI nudges, and GA4/CAPI conversion tracking.',
  },
  {
    question: 'Can your CRM restrict lead visibility across Gurugram sales reps and channel partners?',
    answer:
      'Yes. Role-based database permissions ensure sales executives see only their assigned leads without exposing wholesale margins or bulk customer exports, while leadership tracks source-wise ROI across Meta Ads, Google Ads, and portals.',
  },
  {
    question: 'How do you handle meetings and onboarding for Gurugram clients?',
    answer:
      'Our MSME-registered office (UDYAM-UP-29-0208780) is in Ghaziabad with rapid NCR coordination. Daily sprints run smoothly via screen-share, WhatsApp, and staging links, with scheduled in-person architecture workshops across DLF Cyber City and Golf Course Road.',
  },
  {
    question: 'Will our company own 100% of the code, database, and ad accounts?',
    answer:
      'Yes, 100%. Git repositories, PostgreSQL databases, cloud hosting, domains, Meta WhatsApp API credentials, and Google/Meta Ad accounts are provisioned in your entity name from day one.',
  },
] as const;

const GURUGRAM_HUBS = [
  {
    hub: 'DLF Cyber City & Phase I to III',
    detail:
      'Consulting firms, B2B SaaS teams, and recruitment desks replacing multi-tab Google Sheets and expensive per-seat software with fast Next.js client portals starting at ₹45,000+.',
  },
  {
    hub: 'Golf Course Road & Golf Course Extension',
    detail:
      'Luxury real estate brokerages, aesthetic clinics, and wealth advisors needing high-contrast conversion websites, private showing/appointment funnels, and ₹25,000+ WhatsApp CRMs.',
  },
  {
    hub: 'Udyog Vihar (Phases I to V) & Manesar Belt',
    detail:
      'D2C apparel, beauty, and consumer brands scaling Meta Reels traffic with 4G-fast Shopify checkouts, prepaid UPI incentives, and automated COD RTO reduction.',
  },
  {
    hub: 'Sohna Road & Sushant Lok',
    detail:
      'Multi-specialty clinics, diagnostics, and educational institutions upgrading Google Business Profile Local 3-Pack authority and parent/patient inquiry tracking.',
  },
] as const;

const GURUGRAM_PROCESS = [
  {
    step: '01',
    title: 'Architecture & ROI Scope',
    timeline: 'Day 1 to 2',
    detail:
      'We audit your current website, Excel/CRM leaks, or Shopify COD split and lock Milestone 1 scope with clear INR milestones.',
  },
  {
    step: '02',
    title: 'System Design & Prototype',
    timeline: 'Week 1',
    detail:
      'PostgreSQL schema, role permissions, UX wireframes, and interactive demo alignment so stakeholders sign off early.',
  },
  {
    step: '03',
    title: 'Engineering & Integrations',
    timeline: 'Weeks 2 to 4+',
    detail:
      'Production Next.js or Shopify build, Meta WhatsApp API & Razorpay webhooks, Core Web Vitals optimization, and schema QA.',
  },
  {
    step: '04',
    title: 'Zero-Downtime Handover',
    timeline: 'Launch Week',
    detail:
      'Weekend CSV migration if needed, staging validation, and 100% transfer of Git repo, cloud hosting, and PostgreSQL access.',
  },
] as const;

const GURUGRAM_DEMO_IDS = ['realestate', 'ethnicstore', 'fashion4rock', 'leadgenius', 'school', 'tourtravel'];

export default function GurugramLocationPage() {
  const gurugramDemos = SHOWCASE_ITEMS.filter((item) => GURUGRAM_DEMO_IDS.includes(item.id));

  const pageUrl = `${SITE_CONFIG.domain}/locations/gurugram`;

  const gurugramGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: 'Website, Web App & CRM Agency in Gurugram',
        description:
          'Custom Next.js web apps from ₹45,000+, Custom CRM from ₹25,000, Shopify stores from ₹24,999, and SEO retainers for teams in DLF Cyber City, Golf Course Rd & Udyog Vihar, Gurugram.',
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
            name: 'Gurugram',
            item: pageUrl,
          },
        ],
      },
      {
        '@type': 'Service',
        '@id': `${pageUrl}#service`,
        name: 'Website, Web App & CRM Development in Gurugram',
        serviceType: 'Website Development, Custom Web Apps, Custom CRM, and Shopify Development',
        url: pageUrl,
        provider: { '@id': `${SITE_CONFIG.domain}/#localbusiness` },
        areaServed: [
          'Gurugram',
          'DLF Cyber City',
          'Golf Course Road',
          'Golf Course Extension Road',
          'Udyog Vihar',
          'Sohna Road',
          'Sushant Lok',
          'Manesar',
          'Delhi NCR',
        ],
        offers: [
          {
            '@type': 'Offer',
            name: 'Website Development in Gurugram',
            price: '14999',
            priceCurrency: 'INR',
            url: pageUrl,
          },
          {
            '@type': 'Offer',
            name: 'Shopify & E-Commerce Development in Gurugram',
            price: '24999',
            priceCurrency: 'INR',
            url: pageUrl,
          },
          {
            '@type': 'Offer',
            name: 'Custom CRM Development in Gurugram',
            price: '25000',
            priceCurrency: 'INR',
            url: pageUrl,
          },
          {
            '@type': 'Offer',
            name: 'Custom Web Apps & System Design in Gurugram',
            price: '45000',
            priceCurrency: 'INR',
            url: pageUrl,
          },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        mainEntity: GURUGRAM_FAQS.map((faq) => ({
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
          __html: JSON.stringify(gurugramGraph).replace(/</g, '\\u003c'),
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
          <span className="text-[#38BDF8]">Gurugram</span>
        </nav>

        <header className="max-w-4xl space-y-6 mb-16">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-[#38BDF8]">
            <MapPin className="w-3.5 h-3.5" /> Serving DLF Cyber City, Golf Course Rd, Udyog Vihar &amp; Sohna Rd
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.08]">
            Website, Custom Web App &amp; CRM Agency in Gurugram
          </h1>
          <div className="rounded-2xl bg-[#0B0E14] border border-[#38BDF8]/30 p-6 text-base sm:text-lg text-white/85 leading-relaxed">
            Vine B Digital ({SITE_CONFIG.udyamNumber}) builds Custom Web Apps &amp; Client Portals from{' '}
            <strong>₹45,000+</strong>, Custom CRMs with WhatsApp automation from{' '}
            <strong>₹25,000</strong>, Shopify D2C stores from <strong>₹24,999</strong>, and SEO or Paid Ads retainers for Gurugram businesses with 100% code, database, and account ownership.
          </div>

          <div className="flex flex-wrap gap-3 pt-1">
            <Link
              href="/start/custom-web-apps"
              className="inline-flex items-center gap-2 bg-white hover:bg-slate-200 text-[#06080F] font-semibold text-sm px-6 py-3 rounded-xl transition-colors"
            >
              Start Web App / Portal (₹45k+) <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/tools/roi-calculator"
              className="inline-flex items-center gap-2 border border-white/15 hover:border-[#38BDF8] text-white text-sm font-medium px-5 py-3 rounded-xl transition-colors"
            >
              <Calculator className="w-4 h-4 text-[#38BDF8]" /> Calculate CRM &amp; COD ROI
            </Link>
            <a
              href={getWhatsAppUrl('Hi Vine B Digital, I want to scope a web app, CRM, or Shopify build in Gurugram.')}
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
            Transparent INR Packages for Gurugram Companies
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
                    <Link href="/start/custom-web-apps" className="hover:text-[#38BDF8] underline underline-offset-4">
                      Custom Web Apps &amp; System Design
                    </Link>
                  </td>
                  <td className="py-4 px-5 font-mono text-[#38BDF8]">₹45,000+</td>
                  <td className="py-4 px-5">4 to 8 Weeks</td>
                  <td className="py-4 px-5">Cyber City SaaS portals, multi-role approvals &amp; client logins</td>
                </tr>
                <tr>
                  <td className="py-4 px-5 font-semibold text-white">
                    <Link href="/start/crm-development" className="hover:text-[#38BDF8] underline underline-offset-4">
                      Custom CRM Development
                    </Link>
                  </td>
                  <td className="py-4 px-5 font-mono text-[#38BDF8]">₹25,000</td>
                  <td className="py-4 px-5">2 to 4 Weeks</td>
                  <td className="py-4 px-5">Brokerages &amp; sales teams needing strict rep permissions</td>
                </tr>
                <tr>
                  <td className="py-4 px-5 font-semibold text-white">
                    <Link href="/start/shopify-ecommerce" className="hover:text-[#38BDF8] underline underline-offset-4">
                      Shopify &amp; E-Commerce Development
                    </Link>
                  </td>
                  <td className="py-4 px-5 font-mono text-[#38BDF8]">₹24,999</td>
                  <td className="py-4 px-5">2 to 4 Weeks</td>
                  <td className="py-4 px-5">Udyog Vihar &amp; Manesar D2C brands cutting COD RTO losses</td>
                </tr>
                <tr>
                  <td className="py-4 px-5 font-semibold text-white">
                    <Link href="/start/website-development" className="hover:text-[#38BDF8] underline underline-offset-4">
                      Business Website Development
                    </Link>
                  </td>
                  <td className="py-4 px-5 font-mono text-[#38BDF8]">₹14,999</td>
                  <td className="py-4 px-5">7 to 14 Days</td>
                  <td className="py-4 px-5">Fast Next.js corporate, consulting &amp; clinic websites</td>
                </tr>
                <tr>
                  <td className="py-4 px-5 font-semibold text-white">
                    <Link href="/start/seo" className="hover:text-[#38BDF8] underline underline-offset-4">
                      SEO, GEO &amp; Local 3-Pack Retainers
                    </Link>
                  </td>
                  <td className="py-4 px-5 font-mono text-[#38BDF8]">₹9,999 / month</td>
                  <td className="py-4 px-5">Monthly</td>
                  <td className="py-4 px-5">Search Console, GBP Map Pack calls &amp; AI overview visibility</td>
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
                Live Builds &amp; Interactive Prototypes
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
            <DemoShowcaseStage initialDemoId="realestate" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {gurugramDemos.map((demo) => (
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
            Built for Gurugram Commercial &amp; D2C Hubs
          </h2>
          <p className="text-white/70 mb-8 max-w-3xl">
            From enterprise SaaS portals in Cyber City to luxury brokerage funnels on Golf Course Road and D2C dispatch pipelines in Udyog Vihar, every build matches real operational bottlenecks.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {GURUGRAM_HUBS.map((item) => (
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
            {GURUGRAM_PROCESS.map((item) => (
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
              <strong>Zero Agency Lock-In:</strong> Git repositories, cloud hosting, PostgreSQL databases, and Meta/Google ad accounts remain strictly in your company name.
            </span>
          </div>
        </section>

        <section className="mb-14">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-6">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {GURUGRAM_FAQS.map((faq) => (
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

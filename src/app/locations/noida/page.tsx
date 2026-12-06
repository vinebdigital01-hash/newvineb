import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Calculator, CheckCircle2, MapPin, MessageCircle } from 'lucide-react';
import { generateSEO } from '@/lib/seo';
import { SITE_CONFIG, getWhatsAppUrl } from '@/lib/site-config';
import { BreadcrumbStructuredData, FAQStructuredData } from '@/components/StructuredData';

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

export default function NoidaLocationPage() {
  const localSchema = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': `${SITE_CONFIG.domain}/#localbusiness`,
    name: SITE_CONFIG.brandName,
    url: `${SITE_CONFIG.domain}/locations/noida`,
    telephone: SITE_CONFIG.phoneE164,
    email: SITE_CONFIG.email,
    sameAs: [...SITE_CONFIG.sameAs],
    address: {
      '@type': 'PostalAddress',
      streetAddress: SITE_CONFIG.address.street,
      addressLocality: SITE_CONFIG.address.city,
      addressRegion: SITE_CONFIG.address.state,
      postalCode: SITE_CONFIG.address.postalCode,
      addressCountry: SITE_CONFIG.address.country,
    },
    identifier: {
      '@type': 'PropertyValue',
      name: 'Udyam Registration Number',
      value: SITE_CONFIG.udyamNumber,
    },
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
    makesOffer: [
      {
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: 'Custom CRM Development' },
        priceSpecification: { '@type': 'PriceSpecification', minPrice: 25000, priceCurrency: 'INR' },
      },
      {
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: 'Custom Web Apps & System Design' },
        priceSpecification: { '@type': 'PriceSpecification', minPrice: 45000, priceCurrency: 'INR' },
      },
      {
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: 'Website Development' },
        priceSpecification: { '@type': 'PriceSpecification', minPrice: 14999, priceCurrency: 'INR' },
      },
      {
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: 'Shopify & E-Commerce Development' },
        priceSpecification: { '@type': 'PriceSpecification', minPrice: 24999, priceCurrency: 'INR' },
      },
    ],
  };

  return (
    <div className="bg-[#06080F] text-white min-h-screen pt-28 sm:pt-36 pb-28">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(localSchema).replace(/</g, '\\u003c'),
        }}
      />
      <BreadcrumbStructuredData
        items={[
          { name: 'Home', url: SITE_CONFIG.domain },
          { name: 'Noida', url: `${SITE_CONFIG.domain}/locations/noida` },
        ]}
      />
      <FAQStructuredData faqs={[...NOIDA_FAQS]} />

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

        <header className="max-w-4xl space-y-6 mb-14">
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

        {/* Interactive Demo Inspiration */}
        <section className="mb-16 rounded-2xl bg-[#0B0E14] border border-white/12 p-6 sm:p-8 space-y-4">
          <h2 className="text-2xl font-bold tracking-tight">
            Inspect Live Interactive Demos Before You Hire
          </h2>
          <p className="text-sm sm:text-base text-white/70 max-w-3xl">
            Preview working Desktop and Mobile builds on our showcase before requesting a quote,
            including{' '}
            <Link href="/projects/realestate" className="text-[#38BDF8] hover:underline">
              Real Estate
            </Link>
            ,{' '}
            <Link href="/projects/leadgenius" className="text-[#38BDF8] hover:underline">
              LeadGenius Funnel
            </Link>
            ,{' '}
            <Link href="/projects/school" className="text-[#38BDF8] hover:underline">
              Education
            </Link>
            , and{' '}
            <Link href="/projects/ethnicstore" className="text-[#38BDF8] hover:underline">
              D2C Storefront
            </Link>
            .
          </p>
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

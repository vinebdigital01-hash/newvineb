import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  MapPin,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';
import GuidedProjectFunnel from '@/components/GuidedProjectFunnel';
import ContactDirectColumn from '@/components/ContactDirectColumn';
import FaqAccordionSection from '@/components/FaqAccordionSection';
import { generateSEO } from '@/lib/seo';
import { SITE_CONFIG, getWhatsAppUrl } from '@/lib/site-config';

const PAGE_PATH = '/locations/dehradun';

export const metadata: Metadata = generateSEO({
  title: 'Website Development in Dehradun ₹14,999 | Vine B',
  description:
    'Fast Next.js websites from ₹14,999 for Dehradun boarding schools, Selaqui Pharma units & Mussoorie-Doon boutique hotels. 100% code ownership.',
  path: PAGE_PATH,
  skipBrandSuffix: true,
  keywords: [
    'website development company in dehradun',
    'boarding school website design dehradun',
    'boutique hotel website dehradun mussoorie',
    'selaqui pharma website development',
    'nextjs developer dehradun',
    'wellness retreat website uttarakhand',
  ],
});

const DEHRADUN_FAQS = [
  {
    question: 'Do you have an office on Rajpur Road or in Dehradun?',
    answer:
      'No. Vine B Digital operates from our MSME-registered head office in Patel Nagar 2nd, Ghaziabad (UDYAM-UP-29-0208780). We do not use virtual offices or fake Dehradun Maps pins. All Dehradun and Mussoorie builds are delivered smoothly over video scoping, live mobile staging links, and WhatsApp.',
  },
  {
    question: 'How do Dehradun boutique hotels and wellness retreats reduce OTA commission fees?',
    answer:
      'Direct-booking enquiry websites highlight crisp room photography, seasonal tariff ranges, Mussoorie/Doon drive-time clarity, curated experiences, and instant WhatsApp check-availability links. Capturing even a fraction of repeat and Google Maps guests directly saves recurring 15% to 25% OTA commission.',
  },
  {
    question: 'Can you redesign admission websites for Dehradun boarding and CBSE schools?',
    answer:
      'Yes. We build mobile-first school websites showcasing boarding life, fee-brochure download triggers, admission calendar timelines, hostel safety disclosures, and parent WhatsApp/CRM enquiry routing (reference interactive demo: /projects/school).',
  },
  {
    question: 'How does ₹14,999 compare to Dehradun IT agencies?',
    answer:
      'Established Dehradun web agencies commonly price custom builds at ₹15,000 to ₹45,000+. Our ₹14,999 one-time Next.js starter delivers custom mobile engineering, clean SEO/GEO markup, and 100% domain/Git ownership, while Shopify stores start at ₹24,999 and WhatsApp CRMs at ₹25,000.',
  },
  {
    question: 'Do Selaqui Pharma and industrial units get dedicated B2B catalogs?',
    answer:
      'Yes. We create clean formulation/division catalogs, WHO-GMP/ISO compliance document displays (only certificates you supply), and distributor RFQ workflows without heavy WordPress plugins.',
  },
] as const;

const DEHRADUN_VERTICALS = [
  {
    area: 'Rajpur Rd & Sahastradhara Rd Boarding / CBSE Schools',
    detail:
      'Parents researching Dehradun schools from Delhi, Chandigarh, or overseas expect crisp campus pages, clear admission timelines, and fast mobile loading.',
  },
  {
    area: 'Mussoorie, Rishikesh-Road & Doon Boutique Stays',
    detail:
      'Boutique hotels, homestays, and yoga/wellness retreats shifting high-margin weekend and group bookings directly onto WhatsApp & owned booking flows.',
  },
  {
    area: 'Selaqui Pharma City & SIDCUL Industrial Units',
    detail:
      'Third-party pharma manufacturers, cosmetics formulators, and herbal brands publishing searchable molecule/MOQ catalogs for pan-India buyers.',
  },
  {
    area: 'Dehradun D2C Organic, Tea & Wellness Labels',
    detail:
      'Owned ₹24,999 Shopify storefronts with prepaid UPI incentives, GST invoicing readiness, and pan-India shipping integrations.',
  },
] as const;

export default function DehradunLocationPage() {
  const pageUrl = `${SITE_CONFIG.domain}${PAGE_PATH}`;

  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: 'Website Development in Dehradun ₹14,999 | Vine B',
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
          { '@type': 'ListItem', position: 2, name: 'Dehradun', item: pageUrl },
        ],
      },
      {
        '@type': 'Service',
        '@id': `${pageUrl}#service`,
        name: 'Custom Next.js & Shopify Development Serving Dehradun',
        serviceType: 'Website Development',
        provider: { '@id': `${SITE_CONFIG.domain}/#localbusiness` },
        areaServed: [{ '@type': 'City', name: 'Dehradun' }],
        url: pageUrl,
        offers: [
          {
            '@type': 'Offer',
            name: 'Custom Next.js Business Website',
            price: '14999.00',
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
            name: 'Shopify Wellness / Organic D2C Store',
            price: '24999.00',
            priceCurrency: 'INR',
          },
          {
            '@type': 'Offer',
            name: 'Admissions / Bookings WhatsApp CRM',
            price: '25000.00',
            priceCurrency: 'INR',
          },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        mainEntity: DEHRADUN_FAQS.map((item) => ({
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
            <span className="text-[#38BDF8]">Dehradun</span>
          </nav>

          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8]">
            Rajpur Rd · Selaqui · Mussoorie Belt · Updated 01 Jan 2027
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-bold tracking-tight leading-[1.08]">
            High-Speed Websites for Dehradun Schools, Stays &amp; Pharma
          </h1>
          <p className="geo-summary text-base sm:text-xl text-white/75 leading-relaxed">
            Vine B Digital engineers custom Next.js websites from ₹14,999, owned Shopify stores from
            ₹24,999, and admissions/booking CRMs from ₹25,000 for Dehradun boarding schools, Selaqui
            pharma manufacturers, and Doon-Mussoorie boutique hospitality teams.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href={getWhatsAppUrl(
                'Dehradun website inquiry: my business is ___ (school / hotel / Selaqui pharma / D2C)'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] hover:bg-[#1ebe5b] px-5 py-3 text-sm font-semibold text-[#06080F] transition-colors"
            >
              <MessageCircle className="w-4 h-4" /> WhatsApp Project Brief
            </a>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 hover:border-[#38BDF8]/60 px-5 py-3 text-sm font-semibold text-white transition-colors"
            >
              Inspect 15 Live Builds &amp; Demos <ArrowRight className="w-4 h-4 text-[#38BDF8]" />
            </Link>
          </div>

          <div className="rounded-2xl overflow-hidden border border-white/12 bg-[#0B0E14] grid grid-cols-1 lg:grid-cols-12 items-center">
            <div className="relative lg:col-span-6 aspect-[16/10] bg-[#080B12]">
              <Image
                src="/images/services/brand-identity.jpg"
                alt="Visual identity and boutique web presentation preview for Dehradun brands"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="lg:col-span-6 p-6 sm:p-8 space-y-2.5">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#38BDF8]">
                High-Trust Brand Presentation
              </p>
              <h2 className="text-xl sm:text-2xl font-bold text-white">
                Built for parents &amp; guests researching from Delhi NCR
              </h2>
              <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
                Calm editorial layouts showcasing campus life, room tariffs, or Selaqui
                manufacturing specs with direct WhatsApp enquiry buttons.
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-[#0B0E14] border border-white/12 px-4 py-3 flex items-start gap-2.5 text-xs text-white/75 leading-relaxed">
            <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-[#38BDF8]" />
            <span>
              <strong className="text-white">Honest Delivery Disclosure:</strong> MSME-registered
              HQ in Patel Nagar 2nd, Ghaziabad ({SITE_CONFIG.udyamNumber}). Zero fake Rajpur Road
              virtual offices; transparent remote delivery with live staging previews and 100%
              account ownership.
            </span>
          </div>
        </section>

        <section className="space-y-6">
          <div className="max-w-3xl space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8] inline-flex items-center gap-1.5">
              <Compass className="w-4 h-4" /> Core Uttarakhand Verticals
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Designed for high-trust, out-of-city enquiries
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {DEHRADUN_VERTICALS.map((v) => (
              <div
                key={v.area}
                className="rounded-2xl bg-[#0B0E14] border border-white/10 p-6 space-y-2"
              >
                <h3 className="text-lg font-bold text-white">{v.area}</h3>
                <p className="text-sm text-white/75 leading-relaxed">{v.detail}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
            Clear INR pricing with zero hidden renewals
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                title: 'Business / School / Stay Site',
                price: '₹14,999',
                sub: 'One-time · 7-14 days',
                items: [
                  '5 to 8 custom Next.js pages',
                  'Fast image optimization for mobile data',
                  'WhatsApp & enquiry-form routing',
                  '100% Git & domain ownership',
                ],
              },
              {
                title: 'Shopify D2C Storefront',
                price: '₹24,999',
                sub: 'One-time · 2-4 weeks',
                items: [
                  'Herbal, tea, apparel & wellness ready',
                  'Prepaid UPI + COD verification flows',
                  'Courier & GST billing integration',
                  'Zero agency sales commission',
                ],
              },
              {
                title: 'Admissions / Inquiry CRM',
                price: '₹25,000',
                sub: 'One-time · 2-4 weeks',
                items: [
                  'Track parent / guest follow-up stages',
                  'Role-based counselor access',
                  'Zero monthly per-seat SaaS tax',
                  'Full database ownership',
                ],
              },
            ].map((tier) => (
              <div
                key={tier.title}
                className="rounded-2xl bg-[#0B0E14] border border-white/12 p-6 space-y-4"
              >
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#38BDF8]">
                  {tier.title}
                </p>
                <p className="text-3xl font-bold font-mono tabular-nums text-white">{tier.price}</p>
                <p className="text-xs text-white/55">{tier.sub}</p>
                <ul className="space-y-2 text-xs text-white/80">
                  {tier.items.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#22D3EE] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-6">
          <div className="max-w-2xl space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8] inline-flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4" /> Real Builds &amp; Clearly Labeled Demos
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Preview relevant architectures now
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                title: 'Evergreen Academy (Interactive Demo)',
                href: '/projects/school',
                desc: 'School website UX preview covering admissions, academics & parent inquiries. Not a real school client.',
              },
              {
                title: 'Safarnama Journeys (Interactive Demo)',
                href: '/projects/tourtravel',
                desc: 'Hospitality & itinerary showcase illustrating direct WhatsApp trip inquiries. Not a real client.',
              },
              {
                title: 'SK Chevron (Live B2B Client)',
                href: '/projects/skchevron',
                desc: 'Deployed industrial catalog illustrating structured technical specs & RFQ conversion.',
              },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group rounded-2xl bg-[#0B0E14] border border-white/10 hover:border-[#38BDF8]/60 p-6 space-y-2 transition-colors"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-base font-bold text-white group-hover:text-[#38BDF8] transition-colors">
                    {item.title}
                  </h3>
                  <ArrowRight className="w-4 h-4 text-[#38BDF8] shrink-0" />
                </div>
                <p className="text-xs text-white/70 leading-relaxed">{item.desc}</p>
              </Link>
            ))}
          </div>
        </section>

        <FaqAccordionSection
          id="faq"
          eyebrow="Dehradun FAQs"
          title="Frequently Asked Questions"
          subtitle="Direct hotel inquiries, boarding school portals, Selaqui catalogs, and transparent remote delivery."
          faqs={DEHRADUN_FAQS}
          className="border-t border-white/12 pt-14"
        />

        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start border-t border-white/12 pt-14">
          <ContactDirectColumn className="order-2 lg:order-1" />
          <div className="order-1 lg:order-2 lg:col-span-7 min-w-0 w-full">
            <GuidedProjectFunnel
              initialService="Website Development (Business & Custom Web)"
              defaultCity="Dehradun, Uttarakhand"
              defaultMarket="UP / Uttarakhand Corridor"
            />
          </div>
        </section>

        <div className="flex flex-wrap gap-3 text-xs pt-4 border-t border-white/10">
          <Link href="/locations/meerut" className="text-[#38BDF8] hover:underline">
            Meerut Corridor
          </Link>
          <span className="text-white/30">·</span>
          <Link href="/locations/ghaziabad" className="text-[#38BDF8] hover:underline">
            Ghaziabad HQ
          </Link>
          <span className="text-white/30">·</span>
          <Link href="/start/hospital-pharmacy-website" className="text-[#38BDF8] hover:underline">
            Pharma Ledger Portal
          </Link>
          <span className="text-white/30">·</span>
          <Link href="/our-services" className="text-[#38BDF8] hover:underline">
            All Services &amp; Pricing
          </Link>
        </div>
      </div>
    </div>
  );
}

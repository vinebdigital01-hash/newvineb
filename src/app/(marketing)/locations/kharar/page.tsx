import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  MapPin,
  MessageCircle,
  Smartphone,
  Zap,
} from 'lucide-react';
import GuidedProjectFunnel from '@/components/GuidedProjectFunnel';
import ContactDirectColumn from '@/components/ContactDirectColumn';
import FaqAccordionSection from '@/components/FaqAccordionSection';
import { generateSEO } from '@/lib/seo';
import { SITE_CONFIG, getWhatsAppUrl } from '@/lib/site-config';

const PAGE_PATH = '/locations/kharar';

export const metadata: Metadata = generateSEO({
  title: 'Website Development Kharar & Sunny Enclave | Vine B',
  description:
    'Fast mobile-first websites for Kharar, Sunny Enclave & Landran Road builders, coaching institutes & clinics from ₹14,999. 100% domain & code ownership.',
  path: PAGE_PATH,
  skipBrandSuffix: true,
  keywords: [
    'website development company in kharar',
    'web design sunny enclave kharar',
    'landran road builder website',
    'ielts coaching website kharar',
    'sector 125 mohali kharar website developer',
  ],
});

const KHARAR_FAQS = [
  {
    question: 'Do you have an office in Kharar or Sunny Enclave?',
    answer:
      'No. Our MSME-registered office is in Patel Nagar 2nd, Ghaziabad, Uttar Pradesh (UDYAM-UP-29-0208780), and we do not use fake branch pins or virtual addresses. Our founder is available across the Chandigarh Tricity by prior appointment for scheduled meetings in Kharar, Sunny Enclave, and Landran Road.',
  },
  {
    question: 'Why build a custom Next.js website instead of relying only on Instagram or Justdial in Kharar?',
    answer:
      'Property buyers in Sunny Enclave, Sector 125, and Gillco Valley, as well as parents comparing IELTS or coaching institutes near Gharuan and Landran, search Google on prepaid 4G/5G phones before calling. A fast website with clear floor plans, batch timings, fee structures, and direct WhatsApp booking wins higher-trust enquiries you fully own.',
  },
  {
    question: 'What does a business website cost for Kharar builders, institutes, or clinics?',
    answer:
      'Our custom Next.js business website starts at ₹14,999 one-time (7 to 14 business days after content is ready). A custom WhatsApp lead CRM for property brokers and admission teams starts at ₹25,000, Shopify stores at ₹24,999, and custom portals at ₹45,000+. Zero mandatory yearly platform lock-in.',
  },
  {
    question: 'Do you build websites for single-room PG owners in Kharar?',
    answer:
      'Single-house PG listings usually see better ROI on free rental portals and Google Maps. Our ₹14,999+ builds are engineered specifically for multi-property co-living operators (50+ beds), Sunny Enclave builders and RERA brokers, IELTS/college-prep academies, highway clinics, and building-material or industrial traders.',
  },
  {
    question: 'How fast will the website load on mobile data along the CU-Kharar-Landran belt?',
    answer:
      'Every page ships lightweight, pre-rendered Next.js HTML with compressed modern images and clean typography, avoiding bloated page-builder plugins so forms and WhatsApp buttons respond fast even on congested student and commuter cellular networks.',
  },
] as const;

const KHARAR_ZONES = [
  {
    title: 'Sunny Enclave, Sector 125 & Gillco Valley',
    detail:
      'Plotted-township developers, independent-floor builders, and RERA brokers converting Facebook/Google clicks into WhatsApp site-visit bookings without paying per-seat CRM fees.',
  },
  {
    title: 'Gharuan, CU Belt & Landran Road',
    detail:
      'IELTS, PTE, coding, and college-prep institutes plus 50+ bed multi-property co-living operators serving Chandigarh University and CGC students with fast mobile batch/room pages.',
  },
  {
    title: 'Kharar-Mohali Highway Healthcare',
    detail:
      'Private hospitals, IVF centers, diagnostic labs, and dental practices needing clear doctor profiles, OPD timings, and friction-free WhatsApp appointment requests.',
  },
  {
    title: 'Chandigarh-Ludhiana Highway Suppliers',
    detail:
      'Building-material traders, sanitary/tile showrooms, and light industrial suppliers replacing WhatsApp PDF forwards with searchable product catalogs.',
  },
] as const;

export default function KhararLocationPage() {
  const pageUrl = `${SITE_CONFIG.domain}${PAGE_PATH}`;

  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: 'Website Development Kharar & Sunny Enclave | Vine B',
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
            name: 'Chandigarh Tricity',
            item: `${SITE_CONFIG.domain}/locations/chandigarh`,
          },
          { '@type': 'ListItem', position: 3, name: 'Kharar', item: pageUrl },
        ],
      },
      {
        '@type': 'Service',
        '@id': `${pageUrl}#service`,
        name: 'Mobile-First Website Development Serving Kharar & Sunny Enclave',
        serviceType: 'Website Development',
        provider: { '@id': `${SITE_CONFIG.domain}/#localbusiness` },
        areaServed: [{ '@type': 'City', name: 'Kharar' }],
        url: pageUrl,
        offers: [
          {
            '@type': 'Offer',
            name: 'Mobile-First Business Website (Next.js)',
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
            name: 'Real Estate & Admissions WhatsApp CRM',
            price: '25000.00',
            priceCurrency: 'INR',
          },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        mainEntity: KHARAR_FAQS.map((item) => ({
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
        {/* Hero */}
        <section className="max-w-4xl space-y-6">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs font-mono text-white/50"
          >
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link href="/locations/chandigarh" className="hover:text-white transition-colors">
              Chandigarh Tricity
            </Link>
            <span>/</span>
            <span className="text-[#38BDF8]">Kharar</span>
          </nav>

          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8]">
            Sunny Enclave · Sector 125 · Landran Road · Updated 01 Jan 2027
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-bold tracking-tight leading-[1.08]">
            Mobile-First Websites for Kharar &amp; Sunny Enclave Businesses
          </h1>
          <p className="geo-summary text-base sm:text-xl text-white/75 leading-relaxed">
            Built for property developers, RERA brokers, IELTS and coaching institutes, 50+ bed
            co-living operators, and highway clinics across Kharar, Gillco Valley, Landran Road,
            and Gharuan. Custom Next.js websites from ₹14,999 one-time and WhatsApp Lead CRMs from
            ₹25,000, with 100% domain and code ownership.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href={getWhatsAppUrl(
                'Kharar website inquiry: my business is ___ in Sunny Enclave / Kharar'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] hover:bg-[#1ebe5b] px-5 py-3 text-sm font-semibold text-[#06080F] transition-colors"
            >
              <MessageCircle className="w-4 h-4" /> WhatsApp Free Layout Preview
            </a>
            <Link
              href="/projects/maakaliproperties"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 hover:border-[#38BDF8]/60 px-5 py-3 text-sm font-semibold text-white transition-colors"
            >
              View Live Real Estate Build <ArrowRight className="w-4 h-4 text-[#38BDF8]" />
            </Link>
          </div>

          <div className="rounded-2xl overflow-hidden border border-white/12 bg-[#0B0E14] grid grid-cols-1 lg:grid-cols-12 items-center">
            <div className="relative lg:col-span-6 aspect-[16/10] bg-[#080B12]">
              <Image
                src="/images/services/local-seo-google-maps-card.jpg"
                alt="Local SEO and mobile inquiry layout preview for Kharar businesses"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="lg:col-span-6 p-6 sm:p-8 space-y-2.5">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#38BDF8]">
                Mobile-First Local Search Preview
              </p>
              <h2 className="text-xl sm:text-2xl font-bold text-white">
                Lightweight pages built for Sunny Enclave &amp; Sec 125
              </h2>
              <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
                Fast loading on prepaid 4G/5G mobile data with clear fee/locality info and instant
                WhatsApp enquiry routing.
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-[#0B0E14] border border-white/12 px-4 py-3 flex items-start gap-2.5 text-xs text-white/75 leading-relaxed">
            <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-[#38BDF8]" />
            <span>
              <strong className="text-white">Honest Service-Area Note:</strong> MSME-registered HQ
              in Patel Nagar 2nd, Ghaziabad ({SITE_CONFIG.udyamNumber}). Zero fake Kharar office
              pins. Founder available in the Chandigarh Tricity for scheduled scoping meetings.
            </span>
          </div>
        </section>

        {/* Speed & Niche Fit */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-2xl bg-[#0B0E14] border border-white/12 p-6 sm:p-8 space-y-4">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#38BDF8] inline-flex items-center gap-1.5">
              <Zap className="w-4 h-4" /> Built for Mobile Data Reality
            </p>
            <h2 className="text-2xl font-bold tracking-tight">
              Why bloated websites lose Kharar enquiries
            </h2>
            <p className="text-sm text-white/75 leading-relaxed">
              Students, parents, and flat buyers browsing listings along Landran Road and Sunny
              Enclave rarely wait 5 seconds for heavy WordPress sliders on prepaid cellular data.
              Pre-rendered Next.js pages open cleanly so visitors tap Call or WhatsApp right away.
            </p>
            <ul className="space-y-2 text-sm text-white/80">
              {[
                'Lightweight HTML & compressed assets (no bloated themes)',
                'One-tap WhatsApp enquiry with pre-filled project or batch name',
                'Clear INR fees, floor specs, maps & trust credentials above the fold',
                'Full registrar domain access & Git repository in your own name',
              ].map((line) => (
                <li key={line} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#22D3EE] shrink-0 mt-0.5" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl bg-[#0B0E14] border border-white/12 p-6 sm:p-8 space-y-4">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#38BDF8] inline-flex items-center gap-1.5">
              <Smartphone className="w-4 h-4" /> Clear Pricing · Zero Annual Lock-In
            </p>
            <h2 className="text-2xl font-bold tracking-tight">
              One-time INR packages
            </h2>
            <div className="space-y-3 text-sm">
              {[
                { label: 'Business / Institute / Builder Website', price: '₹14,999', sub: '5-8 pages · 7-14 days' },
                { label: 'Shopify D2C / Retail Store', price: '₹24,999', sub: 'UPI + COD RTO checks · 2-4 weeks' },
                { label: 'Real Estate / Admissions WhatsApp CRM', price: '₹25,000', sub: 'Zero per-seat fee · 2-4 weeks' },
                { label: 'Custom Multi-Property Portal', price: '₹45,000+', sub: 'Milestone build · 4-8 weeks' },
              ].map((row) => (
                <div
                  key={row.label}
                  className="flex items-center justify-between gap-3 rounded-xl bg-white/[0.03] border border-white/[0.08] px-4 py-3"
                >
                  <div>
                    <p className="font-semibold text-white">{row.label}</p>
                    <p className="text-[11px] text-white/55">{row.sub}</p>
                  </div>
                  <span className="font-mono font-bold text-[#38BDF8] whitespace-nowrap">
                    {row.price}
                  </span>
                </div>
              ))}
            </div>
            <p className="text-[11px] text-white/55">
              Note: We advise single-house PG landlords to stick with free portals + Google Maps;
              these custom builds target multi-unit operators and growing commercial teams.
            </p>
          </div>
        </section>

        {/* Local Zones */}
        <section className="space-y-6">
          <div className="max-w-2xl space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8]">
              Neighborhood Coverage
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Kharar corridors we build for
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {KHARAR_ZONES.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl bg-[#0B0E14] border border-white/10 p-6 space-y-2"
              >
                <h3 className="text-lg font-bold text-white">{item.title}</h3>
                <p className="text-sm text-white/75 leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Real Proof + Sample Layouts */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            {
              title: 'Live Client: Maa Kali Property Solution',
              href: '/projects/maakaliproperties',
              desc: 'Real estate site structure showing property filters, EMI clarity & direct buyer inquiries.',
            },
            {
              title: 'Coaching Layout (Sample Only)',
              href: '/start/coaching-institute-website',
              desc: 'Demo layout for IELTS/PTE batches, educator profiles & WhatsApp demo-class booking.',
            },
            {
              title: 'Immigration Layout (Sample Only)',
              href: '/start/immigration-consultant-website',
              desc: 'Licence-first layout displaying registration numbers, branch tabs & enquiry routing.',
            },
          ].map((card) => (
            <Link
              key={card.href}
              href={card.href}
              className="group rounded-2xl bg-[#0B0E14] border border-white/10 hover:border-[#38BDF8]/60 p-6 space-y-2 transition-colors"
            >
              <h3 className="text-base font-bold text-white group-hover:text-[#38BDF8] transition-colors flex items-center justify-between gap-2">
                <span>{card.title}</span>
                <ArrowRight className="w-4 h-4 text-[#38BDF8] shrink-0" />
              </h3>
              <p className="text-xs text-white/70 leading-relaxed">{card.desc}</p>
            </Link>
          ))}
        </section>

        <FaqAccordionSection
          id="faq"
          eyebrow="Kharar FAQs"
          title="Frequently Asked Questions"
          subtitle="Pricing, mobile speed, PG fit honesty, and service-area clarity for Kharar businesses."
          faqs={KHARAR_FAQS}
          className="border-t border-white/12 pt-14"
        />

        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start border-t border-white/12 pt-14">
          <ContactDirectColumn className="order-2 lg:order-1" />
          <div className="order-1 lg:order-2 lg:col-span-7 min-w-0 w-full">
            <GuidedProjectFunnel
              initialService="Website Development (Business & Custom Web)"
              defaultCity="Kharar / Sunny Enclave"
              defaultMarket="Chandigarh Tricity / Punjab"
            />
          </div>
        </section>

        <div className="flex flex-wrap gap-3 text-xs pt-4 border-t border-white/10">
          <Link href="/locations/chandigarh" className="text-[#38BDF8] hover:underline">
            Chandigarh &amp; Mohali Hub
          </Link>
          <span className="text-white/30">·</span>
          <Link href="/locations/panchkula" className="text-[#38BDF8] hover:underline">
            Panchkula Websites
          </Link>
          <span className="text-white/30">·</span>
          <Link href="/start/coaching-institute-website" className="text-[#38BDF8] hover:underline">
            Coaching &amp; IELTS Websites
          </Link>
          <span className="text-white/30">·</span>
          <Link href="/start/clinic-website" className="text-[#38BDF8] hover:underline">
            Clinic Websites
          </Link>
          <span className="text-white/30">·</span>
          <Link href="/projects" className="text-[#38BDF8] hover:underline">
            15 Live Demos
          </Link>
          <span className="text-white/30">·</span>
          <Link href="/our-services" className="text-[#38BDF8] hover:underline">
            All Services
          </Link>
        </div>
      </div>
    </div>
  );
}

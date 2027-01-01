import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  MapPin,
  MessageCircle,
  ShieldCheck,
  ShoppingBag,
} from 'lucide-react';
import GuidedProjectFunnel from '@/components/GuidedProjectFunnel';
import ContactDirectColumn from '@/components/ContactDirectColumn';
import FaqAccordionSection from '@/components/FaqAccordionSection';
import { generateSEO } from '@/lib/seo';
import { SITE_CONFIG, getWhatsAppUrl } from '@/lib/site-config';

const PAGE_PATH = '/locations/patiala';

export const metadata: Metadata = generateSEO({
  title: 'Website & Shopify Development in Patiala | Vine B',
  description:
    'Owned Next.js websites from ₹14,999 & Shopify stores from ₹24,999 for Patiala wedding palaces, coaching institutes & Phulkari D2C brands. No lock-in.',
  path: PAGE_PATH,
  skipBrandSuffix: true,
  keywords: [
    'website development company in patiala',
    'shopify store developer patiala',
    'phulkari jutti ecommerce website patiala',
    'wedding palace website patiala',
    'coaching institute website patiala',
    'custom website design patiala',
  ],
});

const PATIALA_FAQS = [
  {
    question: 'Is ₹14,999 or ₹24,999 a one-time payment or an annual rental?',
    answer:
      'Both are one-time build fees. Unlike subscription-mill plans that charge ₹15,000 to ₹20,000 every year just to keep your catalog online, Vine B Digital registers your domain, hosting, and Shopify billing directly in your own name. You keep 100% ownership of your site and source code.',
  },
  {
    question: 'Do you operate a physical branch office in Patiala?',
    answer:
      'No. Our MSME-registered office is in Patel Nagar 2nd, Ghaziabad, Uttar Pradesh (UDYAM-UP-29-0208780). We serve Patiala transparently without virtual-office pins, working via WhatsApp, video demos, and scheduled Tricity/regional meetings when required.',
  },
  {
    question: 'Can you build international-ready Shopify stores for Patiala Phulkari and Punjabi Jutti brands?',
    answer:
      'Yes. Our ₹24,999 Shopify build covers mobile-first size/colour variants, prepaid UPI checkout optimization, COD verification checks for Indian orders, and multi-currency / international shipping readiness so NRIs in Canada, the UK, and Australia can buy directly without marketplace cuts.',
  },
  {
    question: 'How do wedding palaces and resorts on Bhupindra Road or Rajpura Road benefit from a custom website?',
    answer:
      'Direct inquiry sites display lawn/hall capacity, parking count, decor gallery previews, date-availability WhatsApp buttons, and Maps directions cleanly on mobile. Families and NRI hosts can inspect the venue quickly and message your manager directly without middleman commission.',
  },
  {
    question: 'What if I am a coaching institute near Thapar or Punjabi University?',
    answer:
      'We build fast batch-schedule websites displaying faculty credentials, previous fee/syllabus structure, mock-test callouts, and instant WhatsApp demo-class requests, with optional upgrade to a ₹25,000 follow-up CRM.',
  },
] as const;

const PATIALA_SECTORS = [
  {
    sector: 'Wedding Palaces, Lawns & Heritage Resorts',
    locations: 'Bhupindra Rd · Rajpura Rd · Sirhind Rd',
    outcome:
      'Fast gallery sites built for wedding-season mobile browsing, direct banquet capacity charts, and NRI family WhatsApp booking requests.',
  },
  {
    sector: 'Phulkari, Punjabi Jutti & Suit D2C Brands',
    locations: 'Adalat Bazaar · Leela Bhawan · Anardana Chowk',
    outcome:
      'Owned ₹24,999 Shopify storefronts capturing repeat Instagram buyers with prepaid UPI incentives and international shipping readiness.',
  },
  {
    sector: 'Engineering, GATE & IELTS Coaching Academies',
    locations: 'Near Thapar University · Punjabi University Belt',
    outcome:
      'Clear batch calendars, scholarship-test enquiry pages, and fast mobile loading on student prepaid data plans.',
  },
  {
    sector: 'Hospitals, Dental Care & Family Clinics',
    locations: 'Model Town · Urban Estate · Bhupindra Nagar',
    outcome:
      'Structured doctor qualifications, OPD shift tables, and WhatsApp preferred-slot requests linked to your verified physical Google Business Profile.',
  },
] as const;

export default function PatialaLocationPage() {
  const pageUrl = `${SITE_CONFIG.domain}${PAGE_PATH}`;

  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: 'Website & Shopify Development in Patiala | Vine B',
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
          { '@type': 'ListItem', position: 2, name: 'Patiala', item: pageUrl },
        ],
      },
      {
        '@type': 'Service',
        '@id': `${pageUrl}#service`,
        name: 'Website & Shopify E-Commerce Development Serving Patiala',
        serviceType: 'Website and E-Commerce Development',
        provider: { '@id': `${SITE_CONFIG.domain}/#localbusiness` },
        areaServed: [{ '@type': 'City', name: 'Patiala' }],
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
            name: 'Shopify D2C Store (Phulkari, Jutti & Retail)',
            price: '24999.00',
            priceCurrency: 'INR',
          },
          {
            '@type': 'Offer',
            name: 'Custom WhatsApp Follow-Up CRM',
            price: '25000.00',
            priceCurrency: 'INR',
          },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        mainEntity: PATIALA_FAQS.map((item) => ({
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
            <span className="text-[#38BDF8]">Patiala</span>
          </nav>

          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8]">
            Serving Patiala, Rajpura &amp; Nabha · Updated 01 Jan 2027
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-bold tracking-tight leading-[1.08]">
            Owned Websites &amp; Shopify Stores for Patiala Brands
          </h1>
          <p className="geo-summary text-base sm:text-xl text-white/75 leading-relaxed">
            Skip annual website rentals and vendor-locked subdomains. Vine B Digital builds fast,
            owned Next.js websites from ₹14,999 and international-ready Shopify stores from ₹24,999
            for Patiala wedding palaces, Phulkari and Jutti labels, coaching academies, and clinics.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href={getWhatsAppUrl(
                'Patiala website/Shopify inquiry: my business is ___ (wedding palace / D2C / coaching / clinic)'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] hover:bg-[#1ebe5b] px-5 py-3 text-sm font-semibold text-[#06080F] transition-colors"
            >
              <MessageCircle className="w-4 h-4" /> WhatsApp for Fixed Quote
            </a>
            <Link
              href="/projects/dutiheritage"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 hover:border-[#38BDF8]/60 px-5 py-3 text-sm font-semibold text-white transition-colors"
            >
              Inspect Live Ethnic Store Build <ArrowRight className="w-4 h-4 text-[#38BDF8]" />
            </Link>
          </div>

          <div className="rounded-2xl overflow-hidden border border-white/12 bg-[#0B0E14] grid grid-cols-1 lg:grid-cols-12 items-center">
            <div className="relative lg:col-span-6 aspect-[16/10] bg-[#080B12]">
              <Image
                src="/images/services/ecommerce-storefront.jpg"
                alt="Owned Shopify storefront preview for Patiala Phulkari and Jutti D2C brands"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="lg:col-span-6 p-6 sm:p-8 space-y-2.5">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#38BDF8]">
                Direct-to-Buyer Storefront Preview
              </p>
              <h2 className="text-xl sm:text-2xl font-bold text-white">
                Built for Patiala D2C retail &amp; NRI orders
              </h2>
              <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
                Clean variant grids, prepaid UPI checkout, and direct store ownership with zero
                yearly platform rental to Vine B Digital.
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-[#0B0E14] border border-white/12 px-4 py-3 flex items-start gap-2.5 text-xs text-white/75 leading-relaxed">
            <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-[#38BDF8]" />
            <span>
              <strong className="text-white">Remote Service Transparency:</strong> Registered MSME
              head office in Patel Nagar 2nd, Ghaziabad ({SITE_CONFIG.udyamNumber}). No fake Patiala
              branch or virtual office pin; live mobile staging links shared throughout every build.
            </span>
          </div>
        </section>

        {/* Ownership vs Annual Rental */}
        <section className="space-y-5">
          <div className="max-w-3xl space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8] inline-flex items-center gap-1.5">
              <ShoppingBag className="w-4 h-4" /> Ownership Math Over 3 Years
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Why one-time build ownership beats recurring website rentals
            </h2>
            <p className="text-sm text-white/75 leading-relaxed">
              Many Patiala buyers are pitched low initial fees paired with ₹10,000 to ₹19,999/year
              mandatory platform renewals where leaving the vendor shuts the site down. With our
              fixed builds, your domain, source code, and store accounts sit legally under your own
              name from Day 1.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-white/12 bg-[#0B0E14]">
            <table className="w-full min-w-[600px] text-left text-xs sm:text-sm">
              <thead className="border-b border-white/10 text-white/60 font-mono text-[11px] uppercase">
                <tr>
                  <th className="px-5 py-4">Package</th>
                  <th className="px-5 py-4">Build Fee (One-Time)</th>
                  <th className="px-5 py-4">Year-2 / Year-3 Fee to Us</th>
                  <th className="px-5 py-4">Asset Ownership</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/8 text-white/85">
                <tr>
                  <td className="px-5 py-4 font-semibold text-white">Custom Next.js Website</td>
                  <td className="px-5 py-4 font-mono tabular-nums text-[#38BDF8]">₹14,999</td>
                  <td className="px-5 py-4">₹0 forced retainer (actual hosting/domain only)</td>
                  <td className="px-5 py-4">100% Client Git &amp; Domain</td>
                </tr>
                <tr>
                  <td className="px-5 py-4 font-semibold text-white">Shopify D2C Storefront</td>
                  <td className="px-5 py-4 font-mono tabular-nums text-[#38BDF8]">₹24,999</td>
                  <td className="px-5 py-4">₹0 commission (pay Shopify directly)</td>
                  <td className="px-5 py-4">100% Store Owner Account</td>
                </tr>
                <tr>
                  <td className="px-5 py-4 font-semibold text-white">WhatsApp Lead CRM</td>
                  <td className="px-5 py-4 font-mono tabular-nums text-[#38BDF8]">₹25,000</td>
                  <td className="px-5 py-4">₹0 per-seat user tax</td>
                  <td className="px-5 py-4">100% Client DB &amp; Code</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
            Built for Patiala&apos;s strongest commercial categories
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {PATIALA_SECTORS.map((item) => (
              <div
                key={item.sector}
                className="rounded-2xl bg-[#0B0E14] border border-white/10 p-6 space-y-2.5"
              >
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#38BDF8]">
                  {item.locations}
                </p>
                <h3 className="text-lg font-bold text-white">{item.sector}</h3>
                <p className="text-sm text-white/75 leading-relaxed">{item.outcome}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-6">
          <div className="max-w-2xl space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8] inline-flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4" /> Real References &amp; Honest Samples
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Test live work before committing
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                label: 'Duti Heritage (Live Retail Client)',
                href: '/projects/dutiheritage',
                desc: 'Mobile-first ethnic apparel storefront illustrating clean product discovery and WhatsApp orders.',
              },
              {
                label: 'EthnicStore (Interactive Demo)',
                href: '/projects/ethnicstore',
                desc: 'Sample Indian D2C fashion storefront preview with size/colour UX. Not a real client.',
              },
              {
                label: 'Coaching Layout (Sample Preview)',
                href: '/start/coaching-institute-website',
                desc: 'Batch timetable, faculty trust block, and demo-class WhatsApp booking flow.',
              },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group rounded-2xl bg-[#0B0E14] border border-white/10 hover:border-[#38BDF8]/60 p-6 space-y-2 transition-colors"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-base font-bold text-white group-hover:text-[#38BDF8] transition-colors">
                    {item.label}
                  </h3>
                  <ArrowRight className="w-4 h-4 text-[#38BDF8] shrink-0" />
                </div>
                <p className="text-xs text-white/70 leading-relaxed">{item.desc}</p>
              </Link>
            ))}
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-white/80">
            {[
              'Prepaid UPI + COD RTO controls on Shopify',
              'Written INR milestone billing (50% / 50%)',
              'Zero forced yearly subscription lock-ins',
            ].map((point) => (
              <li
                key={point}
                className="flex items-center gap-2 rounded-xl bg-[#0B0E14] border border-white/10 px-4 py-3"
              >
                <CheckCircle2 className="w-4 h-4 text-[#22D3EE] shrink-0" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </section>

        <FaqAccordionSection
          id="faq"
          eyebrow="Patiala FAQs"
          title="Frequently Asked Questions"
          subtitle="Clear ownership, one-time build pricing, Shopify international readiness, and remote delivery details."
          faqs={PATIALA_FAQS}
          className="border-t border-white/12 pt-14"
        />

        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start border-t border-white/12 pt-14">
          <ContactDirectColumn className="order-2 lg:order-1" />
          <div className="order-1 lg:order-2 lg:col-span-7 min-w-0 w-full">
            <GuidedProjectFunnel
              initialService="Shopify & E-Commerce Development"
              defaultCity="Patiala, Punjab"
              defaultMarket="Chandigarh Tricity / Punjab"
            />
          </div>
        </section>

        <div className="flex flex-wrap gap-3 text-xs pt-4 border-t border-white/10">
          <Link href="/locations/chandigarh" className="text-[#38BDF8] hover:underline">
            Chandigarh Tricity Hub
          </Link>
          <span className="text-white/30">·</span>
          <Link href="/start/shopify-ecommerce" className="text-[#38BDF8] hover:underline">
            Shopify E-Commerce Service
          </Link>
          <span className="text-white/30">·</span>
          <Link href="/tools/amazon-india-fee-calculator" className="text-[#38BDF8] hover:underline">
            Amazon India Fee Calculator
          </Link>
          <span className="text-white/30">·</span>
          <Link href="/projects" className="text-[#38BDF8] hover:underline">
            All 15 Live Builds &amp; Demos
          </Link>
        </div>
      </div>
    </div>
  );
}

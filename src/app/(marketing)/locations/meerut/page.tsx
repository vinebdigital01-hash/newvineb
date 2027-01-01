import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  Factory,
  Globe,
  MapPin,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';
import GuidedProjectFunnel from '@/components/GuidedProjectFunnel';
import ContactDirectColumn from '@/components/ContactDirectColumn';
import FaqAccordionSection from '@/components/FaqAccordionSection';
import { generateSEO } from '@/lib/seo';
import { SITE_CONFIG, getWhatsAppUrl } from '@/lib/site-config';

const PAGE_PATH = '/locations/meerut';

export const metadata: Metadata = generateSEO({
  title: 'Website Development in Meerut & Export Sites | Vine B',
  description:
    'Custom Next.js & export websites from ₹14,999 for Meerut sports goods exporters, Partapur MSMEs & Garh Rd hospitals. 1 hr via Delhi-Meerut Expressway.',
  path: PAGE_PATH,
  skipBrandSuffix: true,
  keywords: [
    'website development company in meerut',
    'sports goods exporter website meerut',
    'partapur industrial estate website design',
    'garh road hospital website meerut',
    'b2b catalog website meerut',
    'custom web portal meerut',
  ],
});

const MEERUT_FAQS = [
  {
    question: 'How close is Vine B Digital to Meerut for in-person meetings?',
    answer:
      'Our MSME-registered office is in Patel Nagar 2nd, Ghaziabad (UDYAM-UP-29-0208780), roughly one hour from Meerut via the Delhi-Meerut Expressway (NE-3). We have no separate virtual office pin inside Meerut and gladly visit Partapur, Suraj Kund, or Garh Road factories/hospitals by prior appointment for qualified B2B scopes.',
  },
  {
    question: 'Why focus on ₹14,999+ B2B and export sites instead of ₹3,000 brochure templates in Meerut?',
    answer:
      'When overseas importers from the UK, EU, Australia, or the Gulf inspect a Meerut sports goods manufacturer, a slow ₹3,000 template destroys credibility before the first RFQ arrives. Our ₹14,999 Next.js build loads rapidly internationally, organizes MOQ/HSN/material specs cleanly, and routes export buyers directly to WhatsApp and email.',
  },
  {
    question: 'Do you support Meerut hospital pharmacies needing UP FSDA public stock websites?',
    answer:
      'Yes. Garh Road and Shastri Nagar hospital pharmacies and retail chemists can review our transparent PTR/PTC/MRP ledger portal at /start/hospital-pharmacy-website or our free counter QR standee tool at /tools/pharmacy-counter-qr-standee. Vine B Digital is not an official government-approved vendor.',
  },
  {
    question: 'Can Partapur manufacturers upgrade from PDF WhatsApp catalogs to dealer login portals?',
    answer:
      'Yes. Start with a ₹14,999 fast public B2B catalog site today, or step up to a ₹45,000+ custom Next.js + PostgreSQL dealer portal with tiered distributor pricing, bulk RFQ baskets, and full source-code ownership.',
  },
  {
    question: 'Do I own the domain, hosting, and product catalog data?',
    answer:
      'Yes, 100%. Every domain, cloud account, Git repository, and database credential sits strictly in your company name with zero vendor lock-in.',
  },
] as const;

const MEERUT_INDUSTRIAL_CLUSTERS = [
  {
    cluster: 'Suraj Kund & Victoria Park Sports Goods Exporters',
    fit: 'Cricket bats, protective gear, footballs, and fitness hardware exporters moving past static PDFs into international RFQ-ready Next.js catalogs.',
  },
  {
    cluster: 'Partapur Industrial Estate & Mohkampur MSMEs',
    fit: 'Electrical panels, transformers, scissors, printing/packaging, and machinery manufacturers targeting pan-India B2B distributors and Indiamart spillover.',
  },
  {
    cluster: 'Garh Road, Pallavpuram & Shastri Nagar Healthcare',
    fit: 'Multi-specialty hospitals, diagnostic labs, and hospital-attached pharmacies needing clear department timings, doctor pages, and transparent drug-stock portals.',
  },
  {
    cluster: 'NH-58 Schools, Engineering Colleges & Real Estate',
    fit: 'Admission-funnel sites with transparent fee/course clarity and role-isolated WhatsApp follow-up CRMs (₹25,000 one-time).',
  },
] as const;

export default function MeerutLocationPage() {
  const pageUrl = `${SITE_CONFIG.domain}${PAGE_PATH}`;

  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: 'Website Development in Meerut & Export Sites | Vine B',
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
          { '@type': 'ListItem', position: 2, name: 'Meerut', item: pageUrl },
        ],
      },
      {
        '@type': 'Service',
        '@id': `${pageUrl}#service`,
        name: 'B2B, Export & Hospital Website Development Serving Meerut',
        serviceType: 'Website Development',
        provider: { '@id': `${SITE_CONFIG.domain}/#localbusiness` },
        areaServed: [{ '@type': 'City', name: 'Meerut' }],
        url: pageUrl,
        offers: [
          {
            '@type': 'Offer',
            name: 'Export & B2B Next.js Website',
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
            name: 'Custom WhatsApp B2B Lead CRM',
            price: '25000.00',
            priceCurrency: 'INR',
          },
          {
            '@type': 'Offer',
            name: 'Custom Dealer / RFQ Web Portal',
            price: '45000.00',
            priceCurrency: 'INR',
          },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        mainEntity: MEERUT_FAQS.map((item) => ({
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
            <span className="text-[#38BDF8]">Meerut</span>
          </nav>

          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8]">
            Delhi-Meerut Expressway Corridor · Updated 01 Jan 2027
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-bold tracking-tight leading-[1.08]">
            B2B &amp; Export Website Development for Meerut
          </h1>
          <p className="geo-summary text-base sm:text-xl text-white/75 leading-relaxed">
            Built directly up the Delhi-Meerut Expressway from our Ghaziabad HQ, Vine B Digital
            designs international-grade Next.js websites from ₹14,999 for Meerut sports goods
            exporters, Partapur Industrial Estate MSMEs, and Garh Road hospitals with 100% client
            ownership.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href={getWhatsAppUrl(
                'Meerut B2B/export website inquiry: company ___ in Partapur / Suraj Kund / Garh Road'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] hover:bg-[#1ebe5b] px-5 py-3 text-sm font-semibold text-[#06080F] transition-colors"
            >
              <MessageCircle className="w-4 h-4" /> Request B2B Quote on WhatsApp
            </a>
            <Link
              href="/solutions/sports-goods-export-website-india"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 hover:border-[#38BDF8]/60 px-5 py-3 text-sm font-semibold text-white transition-colors"
            >
              Sports Export Blueprint <ArrowRight className="w-4 h-4 text-[#38BDF8]" />
            </Link>
          </div>

          <div className="rounded-2xl overflow-hidden border border-white/12 bg-[#0B0E14] grid grid-cols-1 lg:grid-cols-12 items-center">
            <div className="lg:col-span-5 p-6 sm:p-8 space-y-2.5 order-2 lg:order-1">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#38BDF8]">
                B2B Systems &amp; Catalog Architecture
              </p>
              <h2 className="text-xl sm:text-2xl font-bold text-white">
                Built for overseas buyer checks &amp; Partapur distributors
              </h2>
              <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
                Fast global loading, MOQ/HSN inquiry forms, and upgrade paths into gated dealer
                ordering portals without bloated plugins.
              </p>
            </div>
            <div className="relative lg:col-span-7 aspect-[16/10] bg-[#080B12] order-1 lg:order-2">
              <Image
                src="/images/services/system-design.jpg"
                alt="B2B export portal and system design preview for Meerut manufacturers"
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="rounded-2xl bg-[#0B0E14] border border-white/12 px-4 py-3 flex items-start gap-2.5 text-xs text-white/75 leading-relaxed">
            <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-[#38BDF8]" />
            <span>
              <strong className="text-white">HQ &amp; Travel Transparency:</strong> MSME-registered
              HQ in Patel Nagar 2nd, Ghaziabad ({SITE_CONFIG.udyamNumber}), ~1 hr via NE-3
              Expressway. Zero fake Meerut branch pins; on-site discovery meetings available by
              appointment for Partapur, Suraj Kund, and Garh Road teams.
            </span>
          </div>
        </section>

        <section className="space-y-6">
          <div className="max-w-3xl space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8] inline-flex items-center gap-1.5">
              <Factory className="w-4 h-4" /> Industrial &amp; Healthcare Belts
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Tailored for Meerut&apos;s export and manufacturing buyers
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {MEERUT_INDUSTRIAL_CLUSTERS.map((c) => (
              <div
                key={c.cluster}
                className="rounded-2xl bg-[#0B0E14] border border-white/10 p-6 space-y-2"
              >
                <h3 className="text-lg font-bold text-white">{c.cluster}</h3>
                <p className="text-sm text-white/75 leading-relaxed">{c.fit}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-6">
          <div className="max-w-3xl space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8] inline-flex items-center gap-1.5">
              <Globe className="w-4 h-4" /> Clear Fixed Pricing
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Built to win overseas RFQs and pan-India dealers
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                name: 'Export / B2B Website',
                price: '₹14,999',
                sub: 'One-time · 7-14 days',
                items: [
                  'Fast global loading (Next.js static HTML)',
                  'Structured SKU, MOQ & HSN inquiry forms',
                  'Direct buyer WhatsApp & email routing',
                  '100% domain & code ownership',
                ],
              },
              {
                name: 'WhatsApp Distributor CRM',
                price: '₹25,000',
                sub: 'One-time · 2-4 weeks',
                items: [
                  'Track domestic + export buyer quotes',
                  'Assign leads across sales staff',
                  'Zero monthly per-seat SaaS tax',
                  'Full database ownership',
                ],
              },
              {
                name: 'Custom Dealer Portal',
                price: '₹45,000+',
                sub: 'Milestone · 4-8 weeks',
                items: [
                  'Wholesale login & tiered price lists',
                  'Bulk RFQ basket & PDF quote export',
                  'ERP / Tally stock-sync workflow',
                  'Full Git repo handover',
                ],
              },
            ].map((tier) => (
              <div
                key={tier.name}
                className="rounded-2xl bg-[#0B0E14] border border-white/12 p-6 space-y-4"
              >
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#38BDF8]">
                  {tier.name}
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
              <ShieldCheck className="w-4 h-4" /> Real B2B &amp; Healthcare References
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Inspect deployed industrial and export work
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                title: 'SK Chevron (Live B2B Export Client)',
                href: '/projects/skchevron',
                desc: 'Industrial architectural glass catalog with structured B2B RFQ inquiries.',
              },
              {
                title: 'Cuberro (Live UK Client Build)',
                href: '/projects/cuberro',
                desc: 'International commercial build demonstrating global-grade speed and polish.',
              },
              {
                title: 'Hospital Pharmacy Portal (UP)',
                href: '/start/hospital-pharmacy-website',
                desc: 'PTR/PTC/MRP public ledger + 24x7 roster built for UP healthcare operators.',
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
          eyebrow="Meerut FAQs"
          title="Frequently Asked Questions"
          subtitle="Expressway access, export catalog architecture, hospital portals, and ownership rules."
          faqs={MEERUT_FAQS}
          className="border-t border-white/12 pt-14"
        />

        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start border-t border-white/12 pt-14">
          <ContactDirectColumn className="order-2 lg:order-1" />
          <div className="order-1 lg:order-2 lg:col-span-7 min-w-0 w-full">
            <GuidedProjectFunnel
              initialService="Website Development (Business & Custom Web)"
              defaultCity="Meerut, UP"
              defaultMarket="UP / Uttarakhand Corridor"
            />
          </div>
        </section>

        <div className="flex flex-wrap gap-3 text-xs pt-4 border-t border-white/10">
          <Link href="/locations/ghaziabad" className="text-[#38BDF8] hover:underline">
            Ghaziabad HQ (NE-3)
          </Link>
          <span className="text-white/30">·</span>
          <Link
            href="/solutions/sports-goods-export-website-india"
            className="text-[#38BDF8] hover:underline"
          >
            Sports Goods Export Websites
          </Link>
          <span className="text-white/30">·</span>
          <Link href="/start/hospital-pharmacy-website" className="text-[#38BDF8] hover:underline">
            UP Hospital Pharmacy Portal
          </Link>
          <span className="text-white/30">·</span>
          <Link href="/tools/pharmacy-counter-qr-standee" className="text-[#38BDF8] hover:underline">
            Free Counter QR Standee Tool
          </Link>
        </div>
      </div>
    </div>
  );
}

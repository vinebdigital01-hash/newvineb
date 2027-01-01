import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  Globe,
  MessageCircle,
  Package,
  ShieldCheck,
} from 'lucide-react';
import GuidedProjectFunnel from '@/components/GuidedProjectFunnel';
import ContactDirectColumn from '@/components/ContactDirectColumn';
import FaqAccordionSection from '@/components/FaqAccordionSection';
import { generateSEO } from '@/lib/seo';
import { SITE_CONFIG, getWhatsAppUrl } from '@/lib/site-config';

const PAGE_PATH = '/solutions/sports-goods-export-website-india';

export const metadata: Metadata = generateSEO({
  title: 'Sports Goods Export Website India ₹14,999 | Vine B',
  description:
    'International B2B export catalog websites from ₹14,999 for Meerut & Jalandhar sports goods manufacturers. RFQ flows, MOQ specs & 100% ownership.',
  path: PAGE_PATH,
  skipBrandSuffix: true,
  keywords: [
    'sports goods export website india',
    'meerut sports goods exporter website',
    'jalandhar sports goods b2b catalog',
    'cricket bat exporter website design',
    'b2b rfq export website india',
    'custom dealer portal sports manufacturer',
  ],
});

const EXPORT_FAQS = [
  {
    question: 'Why do Meerut and Jalandhar sports exporters need a dedicated export website instead of only PDF catalogs?',
    answer:
      'Overseas buyers in the UK, Europe, Australia, South Africa, and the Gulf verify suppliers online before wiring sample or container deposits. Heavy WhatsApp PDFs fail search indexing and slow down mobile checks, while a fast Next.js catalog surfaces MOQ, grade specs, HSN codes, and OEM branding readiness clearly in Google and AI answers.',
  },
  {
    question: 'Can buyers request bulk quotes for custom OEM/private-label cricket or football orders?',
    answer:
      'Yes. We build structured RFQ forms capturing destination port, Incoterms (FOB / CIF / Ex-Works), target MOQ, custom logo requirements, and preferred shipping timeline, routing qualified inquiries directly to your export desk email and WhatsApp.',
  },
  {
    question: 'What is included in ₹14,999 vs the ₹45,000+ B2B Dealer Portal?',
    answer:
      '₹14,999 covers a fast public export catalog website (5 to 8 core sections/categories, specs, certifications you supply, RFQ form, technical SEO, 100% ownership). Upgrading to ₹45,000+ adds approved buyer logins, gated wholesale price tiers, multi-SKU RFQ baskets, and downloadable proforma drafts.',
  },
  {
    question: 'Do you help display ISO, SGMEA, or export compliance certificates honestly?',
    answer:
      'Yes. We display only genuine certificates, HS codes, factory photos, and testing standards supplied directly by your company, never inventing fake export badges, turnover numbers, or buyer logos.',
  },
  {
    question: 'Is there any yearly platform rental fee on our export website?',
    answer:
      'No. Your domain, cloud hosting, and Next.js source code remain legally in your company name with zero recurring license lock-in to Vine B Digital.',
  },
] as const;

const EXPORT_FEATURES = [
  {
    icon: Package,
    title: 'MOQ, Grade & HSN Spec Architecture',
    desc: 'Organize English Willow vs Kashmir Willow grades, stitching specs, weight ranges, box-pack counts, and HSN codes cleanly for importer evaluation.',
  },
  {
    icon: Globe,
    title: 'Built for Overseas Speed & AI Search',
    desc: 'Pre-rendered Next.js static HTML loads rapidly across UK, EU, US, and Australia while structuring product specs cleanly for Google and AI answer engines.',
  },
  {
    icon: ShieldCheck,
    title: 'Export Trust & OEM Readiness Blocks',
    desc: 'Showcase genuine factory floor photos, custom private-label process, sample lead times, and verifiable compliance certificates supplied by your unit.',
  },
] as const;

export default function SportsGoodsExportWebsitePage() {
  const pageUrl = `${SITE_CONFIG.domain}${PAGE_PATH}`;

  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: 'Sports Goods Export Website India ₹14,999 | Vine B',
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
            name: 'Website Development',
            item: `${SITE_CONFIG.domain}/start/website-development`,
          },
          { '@type': 'ListItem', position: 3, name: 'Sports Goods Export Website', item: pageUrl },
        ],
      },
      {
        '@type': 'Service',
        '@id': `${pageUrl}#service`,
        name: 'B2B Sports Goods Export Website Development (India)',
        serviceType: 'B2B Export Website Development',
        provider: { '@id': `${SITE_CONFIG.domain}/#localbusiness` },
        areaServed: [
          { '@type': 'City', name: 'Meerut' },
          { '@type': 'City', name: 'Jalandhar' },
          { '@type': 'Country', name: 'India' },
        ],
        url: pageUrl,
        offers: [
          {
            '@type': 'Offer',
            name: 'Export Catalog Website (Next.js)',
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
            name: 'Export Inquiry WhatsApp CRM',
            price: '25000.00',
            priceCurrency: 'INR',
          },
          {
            '@type': 'Offer',
            name: 'Gated Wholesale / Distributor Portal',
            price: '45000.00',
            priceCurrency: 'INR',
          },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        mainEntity: EXPORT_FAQS.map((item) => ({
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
            <Link href="/start/website-development" className="hover:text-white transition-colors">
              Website Development
            </Link>
            <span>/</span>
            <span className="text-[#38BDF8]">Sports Goods Export Website</span>
          </nav>

          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8]">
            Meerut (Suraj Kund / Partapur) · Jalandhar (Basti Nau / Focal Point)
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-bold tracking-tight leading-[1.08]">
            Export-Ready B2B Websites for Indian Sports Goods Manufacturers
          </h1>
          <p className="geo-summary text-base sm:text-xl text-white/75 leading-relaxed">
            Built for Meerut and Jalandhar cricket, football, protective-gear, and fitness
            exporters winning UK, EU, Australia, and Gulf distributors. Replace slow brochure sites
            with a fast Next.js RFQ catalog starting at ₹14,999 one-time and 100% ownership.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href={getWhatsAppUrl(
                'Sports goods export website inquiry: factory in Meerut / Jalandhar, products ___'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] hover:bg-[#1ebe5b] px-5 py-3 text-sm font-semibold text-[#06080F] transition-colors"
            >
              <MessageCircle className="w-4 h-4" /> WhatsApp Export Desk Quote
            </a>
            <Link
              href="/projects/skchevron"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 hover:border-[#38BDF8]/60 px-5 py-3 text-sm font-semibold text-white transition-colors"
            >
              See Live B2B Export Build <ArrowRight className="w-4 h-4 text-[#38BDF8]" />
            </Link>
          </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {EXPORT_FEATURES.map(({ icon: Icon, title, desc }) => (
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
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
            Fixed-scope tiers from catalog to gated distributor portal
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                tier: 'Export Catalog Website',
                price: '₹14,999',
                sub: 'One-time · 7-14 business days',
                items: [
                  'Category pages, MOQ & HSN spec tables',
                  'RFQ form (FOB/CIF, port, logo branding)',
                  'Global CDN speed + SEO schema baseline',
                  '100% domain & code ownership',
                ],
              },
              {
                tier: 'Export Inquiry CRM',
                price: '₹25,000',
                sub: 'One-time · 2-4 weeks',
                items: [
                  'Country & distributor stage pipeline',
                  'Sample-dispatch follow-up reminders',
                  'Zero monthly per-user SaaS charges',
                  'Private company database',
                ],
              },
              {
                tier: 'Wholesale Dealer Portal',
                price: '₹45,000+',
                sub: 'Milestone · 4-8 weeks',
                items: [
                  'Approved distributor logins only',
                  'Tiered USD/GBP/INR price lists',
                  'Bulk SKU cart & PDF proforma export',
                  'Full Next.js + PostgreSQL handover',
                ],
              },
            ].map((p) => (
              <div
                key={p.tier}
                className="rounded-2xl bg-[#0B0E14] border border-white/12 p-6 space-y-4"
              >
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#38BDF8]">
                  {p.tier}
                </p>
                <p className="text-3xl font-bold font-mono tabular-nums text-white">{p.price}</p>
                <p className="text-xs text-white/55">{p.sub}</p>
                <ul className="space-y-2 text-xs text-white/80">
                  {p.items.map((item) => (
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

        <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <Link
            href="/projects/skchevron"
            className="group rounded-2xl bg-[#0B0E14] border border-white/10 hover:border-[#38BDF8]/60 p-6 space-y-2 transition-colors"
          >
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-base font-bold text-white group-hover:text-[#38BDF8] transition-colors">
                SK Chevron (Live B2B Industrial Client)
              </h3>
              <ArrowRight className="w-4 h-4 text-[#38BDF8] shrink-0" />
            </div>
            <p className="text-xs text-white/70">
              Clean technical product showcase built for domestic and international B2B enquiries.
            </p>
          </Link>
          <Link
            href="/projects/cuberro"
            className="group rounded-2xl bg-[#0B0E14] border border-white/10 hover:border-[#38BDF8]/60 p-6 space-y-2 transition-colors"
          >
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-base font-bold text-white group-hover:text-[#38BDF8] transition-colors">
                Cuberro (Live UK Client Build)
              </h3>
              <ArrowRight className="w-4 h-4 text-[#38BDF8] shrink-0" />
            </div>
            <p className="text-xs text-white/70">
              International commercial site demonstrating polish expected by overseas buyers.
            </p>
          </Link>
        </section>

        <FaqAccordionSection
          id="faq"
          eyebrow="Export Website FAQs"
          title="Frequently Asked Questions"
          subtitle="MOQ catalogs, OEM RFQs, wholesale dealer gating, and full asset ownership."
          faqs={EXPORT_FAQS}
          className="border-t border-white/12 pt-14"
        />

        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start border-t border-white/12 pt-14">
          <ContactDirectColumn className="order-2 lg:order-1" />
          <div className="order-1 lg:order-2 lg:col-span-7 min-w-0 w-full">
            <GuidedProjectFunnel
              initialService="Website Development (Business & Custom Web)"
              defaultCity="Meerut / Jalandhar"
              defaultMarket="UP / Uttarakhand Corridor"
            />
          </div>
        </section>

        <div className="flex flex-wrap gap-3 text-xs pt-4 border-t border-white/10">
          <Link href="/locations/meerut" className="text-[#38BDF8] hover:underline">
            Meerut B2B &amp; Export Hub
          </Link>
          <span className="text-white/30">·</span>
          <Link href="/start/custom-web-apps" className="text-[#38BDF8] hover:underline">
            Custom Web Apps &amp; Portals
          </Link>
          <span className="text-white/30">·</span>
          <Link href="/our-services" className="text-[#38BDF8] hover:underline">
            All Services &amp; INR Pricing
          </Link>
        </div>
      </div>
    </div>
  );
}

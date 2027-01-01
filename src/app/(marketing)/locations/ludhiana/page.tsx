import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  Factory,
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

const PAGE_PATH = '/locations/ludhiana';

export const metadata: Metadata = generateSEO({
  title: 'Shopify & B2B Portals in Ludhiana ₹24,999 | Vine B',
  description:
    'Owned Shopify D2C stores from ₹24,999 & B2B dealer portals from ₹45,000+ for Ludhiana hosiery, knitwear, bicycle & auto-parts manufacturers.',
  path: PAGE_PATH,
  skipBrandSuffix: true,
  keywords: [
    'shopify developer ludhiana',
    'b2b dealer portal ludhiana',
    'hosiery knitwear ecommerce website ludhiana',
    'auto parts bicycle b2b catalog ludhiana',
    'custom web application ludhiana',
    'tally integrated dealer portal punjab',
  ],
});

const LUDHIANA_FAQS = [
  {
    question: 'Why focus on Shopify D2C and B2B portals in Ludhiana instead of basic brochure sites?',
    answer:
      'Ludhiana knitwear, hosiery, bicycle, fastener, and auto-parts firms rarely lose deals because they lack a generic 5-page brochure. Real revenue leaks happen when winterwear brands depend only on marketplace commissions, or when wholesale dealers still order via WhatsApp PDFs and phone spreadsheets. We build owned Shopify storefronts (₹24,999) and B2B dealer portals (₹45,000+) designed to capture direct margin.',
  },
  {
    question: 'Can a Ludhiana hosiery or woollens brand sell both retail D2C and wholesale dealers?',
    answer:
      'Yes. You can launch an owned ₹24,999 Shopify D2C storefront for pan-India prepaid UPI buyers (with COD verification controls) alongside a gated ₹45,000+ B2B wholesale portal with MOQ packs, GST invoicing fields, and tiered distributor rates.',
  },
  {
    question: 'Do you have an office in Ludhiana?',
    answer:
      'No. Vine B Digital is MSME-registered at Patel Nagar 2nd, Ghaziabad, Uttar Pradesh (UDYAM-UP-29-0208780). We maintain zero fake Ludhiana pins or virtual offices. Founder is available across Punjab/Tricity by prior appointment for qualified Shopify D2C and B2B portal scoping.',
  },
  {
    question: 'Do we keep full ownership of our Shopify store, catalog, and custom portal code?',
    answer:
      'Yes, 100%. Shopify plans are billed directly on your company card with zero agency sales commission. Custom Next.js + PostgreSQL dealer portals transfer full Git repository and database credentials directly into your company account.',
  },
  {
    question: 'Can existing ERP or Tally stock spreadsheets connect to a wholesale portal?',
    answer:
      'Yes. For ₹45,000+ B2B builds, we structure CSV/API inventory sync workflows, credit-limit holds, and GST/HSN invoice line-item capture matched to your actual warehouse operations.',
  },
] as const;

const LUDHIANA_CLUSTERS = [
  {
    zone: 'Hosiery, Knitwear & Apparel Labels',
    belt: 'Madhopuri · Sundar Nagar · Rahon Rd · Model Town',
    focus:
      'Owned ₹24,999 Shopify storefronts with size/colour variant grids, bundle packs, prepaid UPI checkout optimization, and COD RTO checks so repeat buyers stop costing marketplace commissions.',
  },
  {
    zone: 'Bicycle, E-Bike & Spare Parts Manufacturers',
    belt: 'Focal Point · Industrial Area A & B',
    focus:
      'Fast technical SKU catalogs and ₹45,000+ gated dealer ordering portals with bulk MOQ packs, part-number search, and dispatch status tracking.',
  },
  {
    zone: 'Auto Components, Fasteners & Hand Tools',
    belt: 'Giaspura · Dhandari Kalan · GT Road Belt',
    focus:
      'International RFQ-ready Next.js export websites (₹14,999+) and custom distributor CRMs (₹25,000) built for domestic OEM and overseas importer inquiries.',
  },
  {
    zone: 'Boutique D2C & Wholesale Fabric Houses',
    belt: 'Chaura Bazaar · Ghumar Mandi · Sarabha Nagar',
    focus:
      'Direct WhatsApp-assisted lookbooks paired with Shopify checkout to turn Instagram/Reels traffic into direct prepaid orders.',
  },
] as const;

export default function LudhianaLocationPage() {
  const pageUrl = `${SITE_CONFIG.domain}${PAGE_PATH}`;

  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: 'Shopify & B2B Portals in Ludhiana ₹24,999 | Vine B',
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
          { '@type': 'ListItem', position: 2, name: 'Ludhiana', item: pageUrl },
        ],
      },
      {
        '@type': 'Service',
        '@id': `${pageUrl}#service`,
        name: 'Shopify D2C & B2B Dealer Portal Development Serving Ludhiana',
        serviceType: 'E-Commerce and B2B Portal Development',
        provider: { '@id': `${SITE_CONFIG.domain}/#localbusiness` },
        areaServed: [{ '@type': 'City', name: 'Ludhiana' }],
        url: pageUrl,
        offers: [
          {
            '@type': 'Offer',
            name: 'Shopify D2C Storefront',
            price: '24999.00',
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
            name: 'Custom B2B Dealer & Wholesale Portal',
            price: '45000.00',
            priceCurrency: 'INR',
          },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        mainEntity: LUDHIANA_FAQS.map((item) => ({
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
            <span className="text-[#38BDF8]">Ludhiana</span>
          </nav>

          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8]">
            Focal Point · Dhandari Kalan · Madhopuri · Updated 01 Jan 2027
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-bold tracking-tight leading-[1.08]">
            Shopify D2C &amp; B2B Dealer Portals for Ludhiana Manufacturers
          </h1>
          <p className="geo-summary text-base sm:text-xl text-white/75 leading-relaxed">
            Built for Ludhiana knitwear, hosiery, bicycle, fastener, and auto-parts units ready to
            move beyond marketplace commissions and WhatsApp PDFs. Launch owned Shopify D2C stores
            from ₹24,999 or custom B2B dealer portals from ₹45,000+ with 100% code and data
            ownership.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href={getWhatsAppUrl(
                'Ludhiana Shopify/B2B portal inquiry: unit/brand ___, focus (knitwear / cycles / auto-parts)'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] hover:bg-[#1ebe5b] px-5 py-3 text-sm font-semibold text-[#06080F] transition-colors"
            >
              <MessageCircle className="w-4 h-4" /> WhatsApp Architecture Scope
            </a>
            <Link
              href="/tools/amazon-india-fee-calculator"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 hover:border-[#38BDF8]/60 px-5 py-3 text-sm font-semibold text-white transition-colors"
            >
              Check Marketplace Margin Loss <ArrowRight className="w-4 h-4 text-[#38BDF8]" />
            </Link>
          </div>

          <div className="rounded-2xl overflow-hidden border border-white/12 bg-[#0B0E14] grid grid-cols-1 lg:grid-cols-12 items-center">
            <div className="lg:col-span-5 p-6 sm:p-8 space-y-2.5 order-2 lg:order-1">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#38BDF8]">
                Direct Checkout &amp; Wholesale Flow
              </p>
              <h2 className="text-xl sm:text-2xl font-bold text-white">
                Keep repeat D2C margin inside your own bank account
              </h2>
              <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
                Prepaid UPI checkout optimization paired with optional ₹45,000+ gated dealer
                ordering portals for knitwear, cycle, and auto-parts units.
              </p>
            </div>
            <div className="relative lg:col-span-7 aspect-[16/10] bg-[#080B12] order-1 lg:order-2">
              <Image
                src="/images/services/instant-upi-checkout.jpg"
                alt="Prepaid UPI Shopify checkout preview for Ludhiana D2C manufacturers"
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="rounded-2xl bg-[#0B0E14] border border-white/12 px-4 py-3 flex items-start gap-2.5 text-xs text-white/75 leading-relaxed">
            <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-[#38BDF8]" />
            <span>
              <strong className="text-white">HQ &amp; Transparency Note:</strong> MSME-registered
              HQ in Patel Nagar 2nd, Ghaziabad ({SITE_CONFIG.udyamNumber}). Zero virtual Ludhiana
              offices or fake pins; remote-first engineering with scheduled Punjab/Tricity meetings
              by appointment for B2B builds.
            </span>
          </div>
        </section>

        <section className="space-y-6">
          <div className="max-w-3xl space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8] inline-flex items-center gap-1.5">
              <Factory className="w-4 h-4" /> Industrial &amp; Apparel Clusters
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Built for Ludhiana&apos;s high-volume manufacturing &amp; D2C engines
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {LUDHIANA_CLUSTERS.map((c) => (
              <div
                key={c.zone}
                className="rounded-2xl bg-[#0B0E14] border border-white/10 p-6 space-y-2.5"
              >
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#38BDF8]">
                  {c.belt}
                </p>
                <h3 className="text-lg font-bold text-white">{c.zone}</h3>
                <p className="text-sm text-white/75 leading-relaxed">{c.focus}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-6">
          <div className="max-w-3xl space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8] inline-flex items-center gap-1.5">
              <ShoppingBag className="w-4 h-4" /> Fixed-Scope INR Tiers
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              One-time engineering fees, zero commission cuts
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                name: 'Shopify D2C Storefront',
                price: '₹24,999',
                sub: 'One-time · 2-4 weeks',
                items: [
                  'Variant/pack UX for knitwear & apparel',
                  'Prepaid UPI & COD RTO checks',
                  'Shiprocket / Delhivery integration',
                  '0% agency sales commission',
                ],
              },
              {
                name: 'Wholesale Lead CRM',
                price: '₹25,000',
                sub: 'One-time · 2-4 weeks',
                items: [
                  'Track dealer inquiries & reorders',
                  'City/state sales-rep isolation',
                  'Zero monthly per-seat SaaS tax',
                  'Full private database ownership',
                ],
              },
              {
                name: 'B2B Dealer & ERP Portal',
                price: '₹45,000+',
                sub: 'Milestone · 4-8 weeks',
                items: [
                  'Gated dealer login & MOQ pack pricing',
                  'GST/HSN capture & credit-hold rules',
                  'CSV/API Tally & warehouse stock sync',
                  'Full Next.js + PostgreSQL handover',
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
              <ShieldCheck className="w-4 h-4" /> Real Builds &amp; Interactive Demos
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Inspect verified retail and B2B references
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                title: 'Duti Heritage (Live Retail Client)',
                href: '/projects/dutiheritage',
                desc: 'Mobile-first ethnic apparel storefront built for direct customer orders.',
              },
              {
                title: 'SK Chevron (Live B2B Industrial Client)',
                href: '/projects/skchevron',
                desc: 'Structured product catalog and RFQ workflow for industrial buyers.',
              },
              {
                title: 'Cuberro (Live UK Client Build)',
                href: '/projects/cuberro',
                desc: 'International commercial site demonstrating speed and UX polish.',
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
          eyebrow="Ludhiana FAQs"
          title="Frequently Asked Questions"
          subtitle="D2C Shopify ownership, gated dealer portals, Tally sync, and remote delivery clarity."
          faqs={LUDHIANA_FAQS}
          className="border-t border-white/12 pt-14"
        />

        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start border-t border-white/12 pt-14">
          <ContactDirectColumn className="order-2 lg:order-1" />
          <div className="order-1 lg:order-2 lg:col-span-7 min-w-0 w-full">
            <GuidedProjectFunnel
              initialService="Shopify & E-Commerce Store Development"
              defaultCity="Ludhiana, Punjab"
              defaultMarket="Chandigarh Tricity / Punjab"
            />
          </div>
        </section>

        <div className="flex flex-wrap gap-3 text-xs pt-4 border-t border-white/10">
          <Link href="/start/shopify-ecommerce" className="text-[#38BDF8] hover:underline">
            Shopify E-Commerce Service
          </Link>
          <span className="text-white/30">·</span>
          <Link href="/start/custom-web-apps" className="text-[#38BDF8] hover:underline">
            Custom B2B Portals &amp; Web Apps
          </Link>
          <span className="text-white/30">·</span>
          <Link href="/tools/meesho-profit-calculator" className="text-[#38BDF8] hover:underline">
            Meesho Profit Calculator
          </Link>
          <span className="text-white/30">·</span>
          <Link href="/tools/flipkart-settlement-calculator" className="text-[#38BDF8] hover:underline">
            Flipkart Settlement Calculator
          </Link>
          <span className="text-white/30">·</span>
          <Link href="/locations/patiala" className="text-[#38BDF8] hover:underline">
            Patiala Shopify Hub
          </Link>
        </div>
      </div>
    </div>
  );
}

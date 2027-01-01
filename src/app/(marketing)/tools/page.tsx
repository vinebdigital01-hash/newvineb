import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  Calculator,
  Clock,
  MessageCircle,
  Package,
  QrCode,
  ShoppingCart,
  TrendingUp,
} from 'lucide-react';
import { generateSEO } from '@/lib/seo';
import { SITE_CONFIG, getWhatsAppUrl } from '@/lib/site-config';

const PAGE_PATH = '/tools';

export const metadata: Metadata = generateSEO({
  title: 'Free Seller & ROI Calculators (India 2027) | Vine B',
  description:
    'Free no-login Indian seller and business calculators by Vine B Digital: Flipkart net settlement, Meesho profit pricing, and CRM / Shopify COD ROI calculator.',
  path: PAGE_PATH,
  skipBrandSuffix: true,
  keywords: [
    'flipkart settlement calculator',
    'meesho profit calculator',
    'amazon flipkart meesho profit calculator',
    'crm roi calculator india',
    'free seller tools india',
    'vine b digital tools',
  ],
});

const LIVE_TOOLS = [
  {
    href: '/tools/flipkart-settlement-calculator',
    badge: 'Marketplace · Updated 26 Dec 2026',
    title: 'Flipkart Net Settlement Calculator',
    description:
      'Exact payout slip in Hinglish: 0% commission below ₹1,000 & Fashion, fixed/closing fee by seller tier, Customer Logistics Fee, 18% GST ITC, TCS/TDS, returns/RTO, break-even price & A4 PDF export.',
    highlights: ['Break-even solver', '₹999 vs ₹1,049 jump test', 'WhatsApp & PDF export'],
    cta: 'Open Flipkart Calculator',
    Icon: Package,
  },
  {
    href: '/tools/meesho-profit-calculator',
    badge: 'Marketplace · Updated 27 Dec 2026',
    title: 'Meesho Profit Calculator',
    description:
      'Find your safe Meesho selling price with 0% commission, packing, ads, shipping, return buffer estimator, cost-markup vs true-margin switch, 100-order return simulator & clean PDF slip.',
    highlights: ['Return cost estimator', '100-order simulator', 'Hinglish & PDF slip'],
    cta: 'Open Meesho Calculator',
    Icon: Calculator,
  },
  {
    href: '/tools/roi-calculator',
    badge: 'CRM & D2C · Free Estimator',
    title: 'CRM, Website & Shopify COD ROI Calculator',
    description:
      'Estimate monthly lead leakage from missed WhatsApp/call follow-ups, payback months for a custom CRM or website, and Shopify COD return-to-origin (RTO) savings using your own numbers.',
    highlights: ['Lead leakage math', 'Payback month range', 'COD RTO estimator'],
    cta: 'Open ROI Calculator',
    Icon: TrendingUp,
  },
  {
    href: '/tools/pharmacy-counter-qr-standee',
    badge: 'Pharmacy · Updated 30 Dec 2026',
    title: 'UP Pharmacy Counter QR & PvPI Standee',
    description:
      'Generate a printable A4 or A5 English/Hindi billing-counter poster with your store website QR code and a visually separated upload slot for the official CDSCO PvPI 1800-180-3024 graphic.',
    highlights: ['A4 / A5 print ready', 'EN + Hindi toggle', 'Local-only (no upload)'],
    cta: 'Open Standee Generator',
    Icon: QrCode,
  },
  {
    href: '/tools/amazon-india-fee-calculator',
    badge: 'Marketplace · Updated 01 Jan 2027',
    title: 'Amazon India Fee & Profit Calculator',
    description:
      'Editable browser-only calculator testing 0% referral fee under ₹1,000, closing fee, Easy Ship/FBA weight handling, 18% GST ITC, TCS 0.5%, TDS 0.1%, return buffer & ₹999 vs ₹1,049 jump alert.',
    highlights: ['0% referral toggle', '₹999 vs ₹1,049 check', 'Zero server upload'],
    cta: 'Open Amazon Calculator',
    Icon: ShoppingCart,
  },
] as const;

const PLANNED_TOOLS = [
  {
    title: 'Meesho & Flipkart Shipping Label Cropper',
    note: 'Browser-only PDF cropping sorted by SKU with zero file upload to our server.',
  },
] as const;

export default function FreeToolsIndexPage() {
  const pageUrl = `${SITE_CONFIG.domain}${PAGE_PATH}`;

  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: 'Free Seller & ROI Calculators (India 2027) | Vine B',
        description:
          'Free no-login Indian marketplace profit and business ROI calculators built by Vine B Digital, Ghaziabad.',
        isPartOf: { '@id': `${SITE_CONFIG.domain}/#website` },
        breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
        mainEntity: { '@id': `${pageUrl}#itemlist` },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${pageUrl}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_CONFIG.domain },
          { '@type': 'ListItem', position: 2, name: 'Free Tools', item: pageUrl },
        ],
      },
      {
        '@type': 'ItemList',
        '@id': `${pageUrl}#itemlist`,
        itemListElement: LIVE_TOOLS.map((tool, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: tool.title,
          url: `${SITE_CONFIG.domain}${tool.href}`,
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

      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 space-y-16">
        <header className="max-w-3xl space-y-5">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs font-mono text-white/50"
          >
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-[#38BDF8]">Free Tools</span>
          </nav>

          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8]">
            No Login · No Signup Wall · Instant Results
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight leading-[1.08]">
            Free seller &amp; business ROI calculators
          </h1>
          <p className="text-base sm:text-lg text-white/75 leading-relaxed">
            Built by Vine B Digital (Patel Nagar 2nd, Ghaziabad) for Indian marketplace sellers,
            D2C brands and growing sales teams. Enter your own costs and verify fee deductions
            before pricing SKUs or investing in software.
          </p>
        </header>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {LIVE_TOOLS.map(({ href, badge, title, description, highlights, cta, Icon }) => (
            <Link
              key={href}
              href={href}
              className="group rounded-2xl bg-[#0B0E14] border border-white/10 hover:border-[#38BDF8]/60 p-6 flex flex-col justify-between gap-6 transition-colors"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="w-10 h-10 rounded-xl bg-white/[0.05] border border-white/10 flex items-center justify-center text-[#38BDF8]">
                    <Icon className="w-5 h-5" />
                  </span>
                  <span className="font-mono text-[10px] text-white/55 text-right">{badge}</span>
                </div>
                <div className="space-y-2">
                  <h2 className="text-xl font-bold text-white group-hover:text-[#38BDF8] transition-colors leading-snug">
                    {title}
                  </h2>
                  <p className="text-sm text-white/70 leading-relaxed">{description}</p>
                </div>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {highlights.map((h) => (
                    <span
                      key={h}
                      className="rounded-full bg-white/[0.04] border border-white/10 px-2.5 py-0.5 text-[11px] font-mono text-white/75"
                    >
                      {h}
                    </span>
                  ))}
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#38BDF8] group-hover:translate-x-0.5 transition-transform">
                {cta} <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </Link>
          ))}
        </section>

        {/* Planned Next (Transparent Status, Zero Broken Links) */}
        <section className="space-y-5 border-t border-white/10 pt-12">
          <div className="max-w-2xl space-y-1.5">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-white/50 flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" /> Planned Next (In Queue)
            </p>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
              Upcoming free seller utilities
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {PLANNED_TOOLS.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl bg-[#0B0E14]/60 border border-dashed border-white/15 p-5 space-y-1.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-base font-semibold text-white/85">{item.title}</h3>
                  <span className="rounded-full bg-white/[0.06] px-2.5 py-0.5 text-[10px] font-mono text-white/60">
                    Planned
                  </span>
                </div>
                <p className="text-xs text-white/60 leading-relaxed">{item.note}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Services Bridge */}
        <section className="rounded-2xl bg-[#0B0E14] border border-white/12 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#38BDF8]">
              Need Hands-On Help?
            </p>
            <h2 className="text-2xl font-bold tracking-tight">
              Send your SKU sheet for a free margin check
            </h2>
            <p className="text-sm text-white/70 leading-relaxed">
              Vine B Digital manages Amazon, Flipkart and Meesho accounts from ₹9,999/month
              (founding client pricing), and builds owned websites from ₹14,999 or Shopify stores
              from ₹24,999 with zero commission and 100% ownership.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href={getWhatsAppUrl('Hi Vine B Digital, I want a free SKU margin check on WhatsApp.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] hover:bg-[#1ebe5b] px-5 py-3 text-xs font-bold text-[#06080F] transition-colors"
            >
              <MessageCircle className="w-4 h-4" /> WhatsApp SKU Check
            </a>
            <Link
              href="/start/marketplace-management"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 hover:border-[#38BDF8] px-5 py-3 text-xs font-semibold text-white transition-colors"
            >
              Marketplace Services <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}

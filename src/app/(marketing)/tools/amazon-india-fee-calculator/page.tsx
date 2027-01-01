import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, MessageCircle } from 'lucide-react';
import { AmazonFeeCalculatorClient } from '@/components/AmazonFeeCalculatorClient';
import FaqAccordionSection from '@/components/FaqAccordionSection';
import { generateSEO } from '@/lib/seo';
import { SITE_CONFIG, getWhatsAppUrl } from '@/lib/site-config';

const PAGE_PATH = '/tools/amazon-india-fee-calculator';

export const metadata: Metadata = generateSEO({
  title: 'Amazon India Fee & Profit Calculator | Vine B',
  description:
    'Free no-login Amazon India calculator: test 0% referral under ₹1,000, closing & Easy Ship fees, 18% GST ITC, TCS/TDS, return buffer & ₹999 vs ₹1,049 profit.',
  path: PAGE_PATH,
  skipBrandSuffix: true,
  keywords: [
    'amazon india fee calculator',
    'amazon seller profit calculator india',
    'amazon 0 percent referral fee under 1000',
    'amazon easy ship weight handling calculator',
    'amazon 999 vs 1049 pricing calculator',
  ],
});

const AMAZON_FAQS = [
  {
    question: 'Does Amazon India charge 0% referral fee on products under ₹1,000?',
    answer:
      'Yes, Amazon India expanded 0% referral fee coverage to products priced under ₹1,000 across more than 1,800 eligible categories. Because eligibility depends on exact sub-category classification, always verify each ASIN inside Seller Central under Manage Inventory before repricing.',
  },
  {
    question: 'Why test ₹999 versus ₹1,049 before finalizing a price?',
    answer:
      'Crossing ₹1,000 can trigger standard percentage referral fees on eligible items, wiping out the extra ₹50 price bump. The calculator compares estimated net profit at ₹999 and ₹1,049 side by side so you do not accidentally lose money by raising price.',
  },
  {
    question: 'Does GST apply on Amazon seller fees in India?',
    answer:
      'Yes. 18% GST applies on Amazon referral, closing, and weight-handling service fees. GST-registered sellers can typically claim this as Input Tax Credit (ITC), so you can toggle ITC on or off inside the calculator.',
  },
  {
    question: 'Are these default fee slabs guaranteed for my category?',
    answer:
      'No. Default numbers are illustrative planning values only (Easy Ship base tiers start around ₹37 for lightweight local slabs and closing fees vary by price band and fulfillment mode). Override every fee with your exact ASIN estimate from Seller Central Revenue Calculator.',
  },
] as const;

export default function AmazonIndiaFeeCalculatorPage() {
  const pageUrl = `${SITE_CONFIG.domain}${PAGE_PATH}`;

  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        '@id': `${pageUrl}#app`,
        name: 'Amazon India Fee & Profit Calculator',
        url: pageUrl,
        description:
          'Free browser-only Amazon India profit calculator testing 0% referral under ₹1,000, closing fee, Easy Ship/FBA weight handling, 18% GST ITC, TCS/TDS, and return buffer.',
        applicationCategory: 'FinanceApplication',
        operatingSystem: 'Web Browser',
        inLanguage: 'en-IN',
        isAccessibleForFree: true,
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'INR',
        },
        author: { '@id': `${SITE_CONFIG.domain}/#localbusiness` },
        publisher: { '@id': `${SITE_CONFIG.domain}/#localbusiness` },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${pageUrl}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_CONFIG.domain },
          { '@type': 'ListItem', position: 2, name: 'Free Tools', item: `${SITE_CONFIG.domain}/tools` },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'Amazon India Fee Calculator',
            item: pageUrl,
          },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        mainEntity: AMAZON_FAQS.map((item) => ({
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

      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 space-y-16">
        <header className="max-w-4xl space-y-5">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs font-mono text-white/50"
          >
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link href="/tools" className="hover:text-white transition-colors">
              Free Tools
            </Link>
            <span>/</span>
            <span className="text-[#38BDF8]">Amazon India Fee Calculator</span>
          </nav>

          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8]">
            Free Utility · No Login · Checked 01 Jan 2027
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight leading-[1.08]">
            Amazon India Fee &amp; Net Profit Calculator
          </h1>
          <p className="geo-summary text-base sm:text-lg text-white/75 leading-relaxed">
            Estimate real bank settlement and unit profit on Amazon India after referral fees
            (including the 0% slab on eligible items under ₹1,000), closing fees, Easy Ship or FBA
            weight handling, 18% GST ITC, TCS/TDS, ads, and return losses.
          </p>
        </header>

        <AmazonFeeCalculatorClient />

        {/* Clean Shopify Bridge (Focused, Zero Clutter) */}
        <section className="rounded-2xl bg-[#0B0E14] border border-white/12 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#38BDF8]">
              Keep More Margin Per Repeat Order
            </p>
            <h2 className="text-2xl font-bold tracking-tight">
              Pair Amazon discovery with your own 0%-commission Shopify store
            </h2>
            <ul className="flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-white/75 pt-1">
              {[
                'Prepaid UPI checkout discounts',
                'COD RTO WhatsApp confirmation',
                '₹24,999 one-time build · 100% yours',
              ].map((line) => (
                <li key={line} className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#22D3EE]" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href={getWhatsAppUrl(
                'Hi Vine B Digital, I used the Amazon India calculator and want to explore a ₹24,999 Shopify D2C store.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] hover:bg-[#1ebe5b] px-4 py-2.5 text-xs font-bold text-[#06080F] transition-colors"
            >
              <MessageCircle className="w-4 h-4" /> WhatsApp Shopify Quote
            </a>
            <Link
              href="/start/shopify-ecommerce"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 hover:border-[#38BDF8] px-4 py-2.5 text-xs font-semibold text-white transition-colors"
            >
              Shopify Scope <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </section>

        <FaqAccordionSection
          id="faq"
          eyebrow="Amazon Fee FAQs"
          title="Frequently Asked Questions"
          subtitle="Zero referral fee eligibility, ₹999 vs ₹1,049 pricing math, GST ITC, and rate verification."
          faqs={AMAZON_FAQS}
          className="border-t border-white/12 pt-14"
        />

        <div className="flex flex-wrap gap-3 text-xs pt-4 border-t border-white/10">
          <Link href="/tools/flipkart-settlement-calculator" className="text-[#38BDF8] hover:underline">
            Flipkart Settlement Calculator
          </Link>
          <span className="text-white/30">·</span>
          <Link href="/tools/meesho-profit-calculator" className="text-[#38BDF8] hover:underline">
            Meesho Profit Calculator
          </Link>
          <span className="text-white/30">·</span>
          <Link href="/tools/roi-calculator" className="text-[#38BDF8] hover:underline">
            CRM &amp; COD ROI Calculator
          </Link>
          <span className="text-white/30">·</span>
          <Link href="/start/marketplace-management" className="text-[#38BDF8] hover:underline">
            Marketplace Management
          </Link>
        </div>
      </div>
    </div>
  );
}

import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { AiWebsiteCostCalculatorClient } from '@/components/AiWebsiteCostCalculatorClient';
import { RescueBlufBox } from '@/components/rescue/RescueBlufBox';
import FaqAccordionSection from '@/components/FaqAccordionSection';
import { AI_PRICING_META } from '@/data/ai-builder-pricing-2027';
import { generateSEO } from '@/lib/seo';
import { SITE_CONFIG } from '@/lib/site-config';

const PAGE_PATH = '/tools/ai-website-cost-calculator';

export const metadata: Metadata = generateSEO({
  title: 'AI Website Credits & 3-Yr INR Cost Calc | Vine B',
  description:
    'Free 2027 INR + 18% GST calculator comparing 3-year costs of Lovable, v0+Vercel Pro, Google AI Studio, Antigravity, Wix, Durable, Framer & owned Next.js.',
  path: PAGE_PATH,
  skipBrandSuffix: true,
  keywords: [
    'AI website builder cost calculator India',
    'Lovable price in India INR GST',
    'v0 Vercel Pro cost India 2027',
    'Google AI Studio Cloud Run cost India',
    'Wix vs Next.js 3 year cost India',
    'Hostinger renewal price 3.2x calculator',
  ],
});

const COST_CALC_FAQS = [
  {
    question: 'Why does Lovable Pro cost ₹85,305 over 3 years when starter plans look cheap?',
    answer:
      'Lovable global Pro ($250/year, ~₹27,435/year with 18% GST at ₹93/USD) plus annual .in domain renewals (~₹1,000/year) totals roughly ₹85,305 over 36 months, excluding $15/50-credit debugging top-ups or Supabase overages. (Some India checkouts also showed a $5/20-credit Pro entry tier for lighter builds.)',
  },
  {
    question: 'Can I host a commercial business website on Vercel Hobby for ₹0?',
    answer:
      'No. Vercel Terms of Service (Section 4, updated October 19, 2026) restrict Hobby strictly to personal, non-commercial use. Commercial sites on Hobby risk 503 DEPLOYMENT_PAUSED takedowns and require either Vercel Pro ($20/seat/mo, ~₹26,338/yr w/ GST) or migration to a commercial-permitted host like Cloudflare Pages.',
  },
  {
    question: 'How is Owned Next.js (₹17,999 over 3 years) calculated?',
    answer:
      '₹14,999 one-time build (5 to 8 custom Next.js pages, 100% client GitHub & domain ownership) plus 3 years of client-owned .in domain renewals at ~₹1,000/year on commercial-permitted static edge hosting (₹0 on Cloudflare Pages). Toggle "Add Backend VPS" inside the calculator if your site later needs dynamic backend hosting (+₹3,600/year).',
  },
  {
    question: 'Does this calculator store my data or require login?',
    answer:
      'No. Every calculation runs 100% inside your browser with zero signup. Numbers are sent only if you voluntarily click Share on WhatsApp or submit the optional review form.',
  },
] as const;

export default function AiWebsiteCostCalculatorPage() {
  const pageUrl = `${SITE_CONFIG.domain}${PAGE_PATH}`;

  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        '@id': `${pageUrl}#app`,
        name: 'AI Website Credits & 3-Year INR Cost Calculator (2027)',
        url: pageUrl,
        description:
          'Free browser-only INR + 18% GST calculator comparing 3-year total cost of ownership across Lovable, v0+Vercel Pro, Google AI Studio, Antigravity, Wix, Durable, Hostinger AI, Framer, WordPress.com, and owned Next.js builds.',
        applicationCategory: 'FinanceApplication',
        operatingSystem: 'Web Browser',
        inLanguage: 'en-IN',
        isAccessibleForFree: true,
        offers: { '@type': 'Offer', price: 0, priceCurrency: 'INR' },
        provider: { '@id': `${SITE_CONFIG.domain}/#localbusiness` },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${pageUrl}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_CONFIG.domain },
          { '@type': 'ListItem', position: 2, name: 'Tools', item: `${SITE_CONFIG.domain}/tools` },
          { '@type': 'ListItem', position: 3, name: 'AI Website Cost Calculator', item: pageUrl },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        mainEntity: COST_CALC_FAQS.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: { '@type': 'Answer', text: f.answer },
        })),
      },
    ],
  };

  return (
    <main className="bg-[#06080F] text-white min-h-screen pt-28 sm:pt-36 pb-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schemaGraph).replace(/</g, '\\u003c'),
        }}
      />

      <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-12">
        <header className="space-y-5 max-w-4xl">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs font-mono text-white/50"
          >
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link href="/tools" className="hover:text-white transition-colors">
              Tools
            </Link>
            <span>/</span>
            <span className="text-[#38BDF8]">AI Website Cost Calculator</span>
          </nav>

          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.12] text-white">
            AI Website Credits &amp; 3-Year Rupee Cost Calculator (India 2027)
          </h1>

          <RescueBlufBox
            label="Quick Answer · 3-Year TCO Reality (INR)"
            summary="Modeled over 36 months at ₹93/USD plus 18% GST, Lovable Pro (100 cr) reaches ~₹85,305, Durable Launch reaches ~₹86,914, and commercial v0 + Vercel Pro reaches ~₹82,013 (before extra top-up packs). A client-owned ₹14,999 Next.js site plus ₹1,000/yr .in domain on ₹0 static edge hosting totals ~₹17,999 over 3 years."
            lastVerified={AI_PRICING_META.lastVerifiedLabel}
            note="Browser-only, zero login. Already hit a billing wall? Explore our ₹6,999 Finishing Sprint on /start/ai-website-rescue."
          />
        </header>

        <AiWebsiteCostCalculatorClient />

        <div className="rounded-xl border border-white/12 bg-[#0B0E14] p-5 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="font-mono text-[11px] uppercase tracking-wider text-[#38BDF8]">
              Next Step · Rescue or Migrate
            </p>
            <p className="text-base sm:text-lg font-semibold text-white">
              Blocked by custom-domain billing, Vercel Hobby pause, or credit burn?
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/start/ai-website-rescue"
              className="inline-flex items-center gap-1.5 rounded-xl bg-white hover:bg-slate-200 text-[#06080F] text-sm font-semibold px-5 py-3 transition-colors"
            >
              AI Website Rescue Hub <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/blog/domain-developer-ke-naam-par-hai-wapas-kaise-lein"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 hover:border-white/35 text-white text-sm px-4 py-3 transition-colors"
            >
              Domain Lockout Guide
            </Link>
          </div>
        </div>

        <section className="border-t border-white/10 pt-10">
          <FaqAccordionSection
            eyebrow="Calculator FAQs"
            title="AI Builder Pricing & GST Questions"
            faqs={COST_CALC_FAQS}
          />
        </section>
      </div>
    </main>
  );
}

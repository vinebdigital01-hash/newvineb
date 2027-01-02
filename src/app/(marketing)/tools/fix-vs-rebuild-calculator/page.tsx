import type { Metadata } from 'next';
import Link from 'next/link';
import { FixVsRebuildCalculatorClient } from '@/components/FixVsRebuildCalculatorClient';
import { RescueBlufBox } from '@/components/rescue/RescueBlufBox';
import FaqAccordionSection from '@/components/FaqAccordionSection';
import { AI_PRICING_META } from '@/data/ai-builder-pricing-2027';
import { generateSEO } from '@/lib/seo';
import { SITE_CONFIG } from '@/lib/site-config';

const PAGE_PATH = '/tools/fix-vs-rebuild-calculator';

export const metadata: Metadata = generateSEO({
  title: 'Fix vs Rebuild Website Calculator (Hinglish) | Vine B',
  description:
    'Free 8-question Hinglish triage calculator: check if your AI/old site fits a ₹6,999 Finishing Sprint, ₹9,999 Starter, ₹14,999 Rebuild, or 301 Migration.',
  path: PAGE_PATH,
  skipBrandSuffix: true,
  keywords: [
    'fix vs rebuild website calculator India',
    'AI website fix karwaye ya rebuild',
    '6999 vs 14999 website rescue calculator',
    'Wix migration cost triage India',
  ],
});

const TRIAGE_FAQS = [
  {
    question: 'Kya har AI website ₹6,999 mein fix ho jati hai?',
    answer:
      'Nahi. ₹6,999 Finishing Sprint (5-hour cap) sirf clean exported frontends ke liye hai jahan domain, SSL, WhatsApp/form, Razorpay 6 pages, ya Search Console wiring bachi hai. Spaghetti code, broken mobile DOM, ya missing repo par clean ₹9,999 Starter ya ₹14,999 Next.js rebuild zyada sasta aur reliable hota hai.',
  },
  {
    question: 'Is calculator ke liye login ya website URL dena padega?',
    answer:
      'Nahi. 8 simple multiple-choice sawal 100% browser mein score hote hain. URL sirf tab share karo jab aap khud WhatsApp par free 5-min triage check mangwao.',
  },
  {
    question: 'Kya migration mein meri Google ranking aur business email safe rehte hain?',
    answer:
      'Tier 4 Migration Pack mein pre-move URL crawl, 1-to-1 301/308 redirect rules, wixstatic/Framer media extraction, aur MX record preservation included hota hai taaki emails band na hon aur SEO equity cleanly transfer ho.',
  },
] as const;

export default function FixVsRebuildCalculatorPage() {
  const pageUrl = `${SITE_CONFIG.domain}${PAGE_PATH}`;

  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        '@id': `${pageUrl}#app`,
        name: 'Fix vs Rebuild Website Decision Calculator (Hinglish)',
        url: pageUrl,
        description:
          'Free 8-question Hinglish triage calculator helping Indian SMBs choose between a ₹6,999 AI Website Finishing Sprint, ₹9,999 3-page Starter, ₹14,999 Next.js Rebuild, or 301 Platform Migration.',
        applicationCategory: 'BusinessApplication',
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
          { '@type': 'ListItem', position: 3, name: 'Fix vs Rebuild Calculator', item: pageUrl },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        mainEntity: TRIAGE_FAQS.map((f) => ({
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
            <span className="text-[#38BDF8]">Fix vs Rebuild Calculator</span>
          </nav>

          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.12] text-white">
            Fix Karwayein Ya Rebuild? 8-Question Hinglish Website Triage (2027)
          </h1>

          <RescueBlufBox
            label="Quick Verdict · Don't Overpay for a Patch"
            summary="In 60 seconds, score your AI-built or existing website across platform, domain ownership, blocker, code state, pages, Razorpay KYC, business email, and urgency to see whether ₹6,999 Finishing Sprint, ₹9,999 3-page Starter, ₹14,999 Full Next.js Rebuild, or 301 Migration fits best."
            lastVerified={AI_PRICING_META.lastVerifiedLabel}
          />
        </header>

        <FixVsRebuildCalculatorClient />

        <section className="border-t border-white/10 pt-10">
          <FaqAccordionSection
            eyebrow="Triage FAQs"
            title="Common Fix vs Rebuild Questions"
            faqs={TRIAGE_FAQS}
          />
        </section>
      </div>
    </main>
  );
}

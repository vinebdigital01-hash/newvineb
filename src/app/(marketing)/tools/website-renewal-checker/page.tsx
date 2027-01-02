import type { Metadata } from 'next';
import Link from 'next/link';
import { WebsiteRenewalCheckerClient } from '@/components/WebsiteRenewalCheckerClient';
import { RescueBlufBox } from '@/components/rescue/RescueBlufBox';
import FaqAccordionSection from '@/components/FaqAccordionSection';
import { AI_PRICING_META } from '@/data/ai-builder-pricing-2027';
import { generateSEO } from '@/lib/seo';
import { SITE_CONFIG } from '@/lib/site-config';

const PAGE_PATH = '/tools/website-renewal-checker';

export const metadata: Metadata = generateSEO({
  title: 'Website Renewal Bill Checker India (₹899 .in) | Vine B',
  description:
    'Check if your developer is overcharging for website renewal: compare quoted fees against ₹899 .in domain, ₹1,499 .com & ₹0 SSL benchmarks. Printable slip.',
  path: PAGE_PATH,
  skipBrandSuffix: true,
  keywords: [
    'website renewal bill checker India',
    'developer renewal jyada paise maang raha hai',
    'SSL certificate free vs paid India',
    '.in domain renewal actual price 2027',
  ],
});

const RENEWAL_FAQS = [
  {
    question: 'Kya standard website SSL certificate ke ₹1,500 se ₹4,500/year dene padte hain?',
    answer:
      'Nahi. Standard DV SSL (Let\'s Encrypt, Cloudflare Free SSL, ya Vercel auto-SSL) business websites aur Razorpay checkout ke liye completely ₹0 hota hai. Paid EV/OV certificates sirf specific banking/enterprise compliance needs ke liye hote hain.',
  },
  {
    question: '.in aur .com domain renewal ka asli Indian retail rate kya hai?',
    answer:
      '.IN Registry wholesale floor lagbhag ₹500 hai aur typical retail registrars ~₹899/year charge karte hain. .com typical Indian retail renewal ~₹1,499/year (registrar aur promo terms ke hisaab se slightly vary karta hai).',
  },
  {
    question: 'Agar agency ₹12,000/year maang rahi hai toh kya woh hamesha galat hai?',
    answer:
      'Nahi. Agar quote mein active monthly content edits, managed VPS backups, dedicated database hosting, ya security patching written SLA ke saath included hai toh ₹10,000 to ₹20,000/year AMC genuine ho sakti hai. Overcharge sirf tab hai jab bina maintenance ke sirf domain + free SSL ke ₹10k+ maange jayein.',
  },
] as const;

export default function WebsiteRenewalCheckerPage() {
  const pageUrl = `${SITE_CONFIG.domain}${PAGE_PATH}`;

  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        '@id': `${pageUrl}#app`,
        name: 'Website Renewal Bill Reality Checker (India 2027)',
        url: pageUrl,
        description:
          'Free browser-only tool comparing developer annual website renewal quotes against published Indian benchmarks for .in domains (₹899), .com domains (₹1,499), and standard DV SSL (₹0).',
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
          { '@type': 'ListItem', position: 3, name: 'Website Renewal Checker', item: pageUrl },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        mainEntity: RENEWAL_FAQS.map((f) => ({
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
            className="flex flex-wrap items-center gap-2 text-xs font-mono text-white/50 print:hidden"
          >
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link href="/tools" className="hover:text-white transition-colors">
              Tools
            </Link>
            <span>/</span>
            <span className="text-[#38BDF8]">Website Renewal Checker</span>
          </nav>

          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.12] text-white">
            Developer ₹12,000 Renewal Maang Raha Hai? Asli Hisaab Check Karo (2027)
          </h1>

          <RescueBlufBox
            label="Quick Verdict · Published India Benchmarks"
            summary="Typical Indian retail renewals run ~₹899/yr for .in domains (₹500 .IN Registry floor), ~₹1,499/yr for .com, and ₹0 for standard DV SSL (Let's Encrypt / Cloudflare). Paste your developer's quote below to calculate potential annual overcharge and print or share a clean breakdown slip."
            lastVerified={AI_PRICING_META.lastVerifiedLabel}
          />
        </header>

        <WebsiteRenewalCheckerClient />

        <section className="border-t border-white/10 pt-10 print:hidden">
          <FaqAccordionSection
            eyebrow="Renewal FAQs"
            title="Common Domain, SSL & AMC Questions"
            faqs={RENEWAL_FAQS}
          />
        </section>
      </div>
    </main>
  );
}

import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ChevronDown, Info } from 'lucide-react';
import { generateSEO } from '@/lib/seo';
import { SITE_CONFIG } from '@/lib/site-config';
import { MeeshoCalculatorClient } from '@/components/MeeshoCalculatorClient';

const PAGE_PATH = '/tools/meesho-profit-calculator';

export const metadata: Metadata = generateSEO({
  title: 'Meesho Profit Calculator: Selling Price | Vine B',
  description:
    'Free Hinglish Meesho profit calculator. 0% commission, shipping, GST, return buffer, RTO impact & 100-order simulator. Export PDF, zero signup.',
  path: PAGE_PATH,
  skipBrandSuffix: true,
  keywords: [
    'meesho profit calculator',
    'meesho selling price calculator',
    'amazon flipkart meesho profit calculator',
    'meesho margin calculator india',
    'meesho return cost calculator',
    'meesho selling price kaise nikale',
    'meesho calculator hinglish',
  ],
});

const MEESHO_TOOL_FAQS = [
  {
    question: 'Meesho par commission kitna lagta hai?',
    answer:
      '27 Dec 2026 tak Meesho sabhi categories par 0% commission policy follow karta hai aur koi registration, listing ya COD collection fee nahi leta. Lekin forward shipping, customer return shipping, 18% GST on services, ads aur TCS/TDS aapke payout se adjust hote hain.',
  },
  {
    question: 'Meesho selling price aur profit kaise nikale?',
    answer:
      'Formula: Pre-GST Selling Price = (Product Cost + Packing + Misc Kharche + Return Buffer + Ad Cost + Shipping + Target Profit) / (1 - Commission %). Phir HSN code ke hisaab se Product GST (5%, 12%, 18%) add karke final selling price nikalta hai.',
  },
  {
    question: 'Meesho RTO aur Customer Return me kya fark hai?',
    answer:
      'RTO (Return to Origin) tab hota hai jab parcel deliver nahi hota aur 3 attempt ke baad wapas aata hai; Meesho policy me RTO par ₹0 return shipping lagti hai par packing aur time block hota hai. Customer Return me buyer delivery ke baad return karta hai aur weight-based reverse shipping seller ke payout se kat-ti hai.',
  },
  {
    question: 'Return buffer per order kitna rakhna chahiye?',
    answer:
      'Apna 30-day customer return rate % aur ek return par kul nuksaan (reverse shipping + repacking + damaged stock allowance) multiply karo. Jaise 30% return rate aur ₹400 loss par ₹120 per order buffer zaroori hai.',
  },
  {
    question: 'TCS aur TDS loss hai kya?',
    answer:
      'Nahi. GST-registered sellers ke payout se 0.5% GST TCS aur 0.1% Income-Tax TDS deduct hota hai. Ye cash-flow deductions hain jo GST electronic cash ledger aur Form 26AS / AIS ke through wapas adjust ya claim ho jate hain.',
  },
  {
    question: 'Kya Flipkart aur Amazon par bhi same pricing chalegi?',
    answer:
      'Nahi. Flipkart par ₹1,000 se upar non-fashion categories me commission aur closing/fixed fee slab jump karte hain, aur Amazon me category referral fee rules alag hote hain. Flipkart ka exact payout check karne ke liye humara free Flipkart Net Settlement Calculator use karein.',
  },
] as const;

export default function MeeshoProfitCalculatorPage() {
  const pageUrl = `${SITE_CONFIG.domain}${PAGE_PATH}`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: 'Meesho Profit Calculator: Selling Price | Vine B',
        description:
          'Free Hinglish Meesho profit and selling price calculator with shipping, GST, return buffer, 100-order simulator and PDF export.',
        inLanguage: 'hi-IN',
        datePublished: '2026-12-27',
        dateModified: '2026-12-27',
        isPartOf: { '@id': `${SITE_CONFIG.domain}/#website` },
        breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
        mainEntity: { '@id': `${pageUrl}#webapp` },
        speakable: {
          '@type': 'SpeakableSpecification',
          cssSelector: ['h1', '.geo-summary'],
        },
        author: {
          '@type': 'Person',
          name: SITE_CONFIG.founderName,
          url: `${SITE_CONFIG.domain}/about-us`,
          sameAs: [SITE_CONFIG.founderLinkedIn],
        },
        publisher: { '@id': `${SITE_CONFIG.domain}/#organization` },
      },
      {
        '@type': 'WebApplication',
        '@id': `${pageUrl}#webapp`,
        name: 'Meesho Profit Calculator',
        url: pageUrl,
        description:
          'Free Hinglish Meesho profit and selling price calculator for Indian suppliers with cost markup vs selling-price margin mode, return buffer estimator, 100-order simulator, WhatsApp summary copy, and PDF print slip.',
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'All',
        browserRequirements:
          'Requires JavaScript for live calculation; static worked examples and FAQs work without JavaScript.',
        inLanguage: 'hi-IN',
        datePublished: '2026-12-27',
        dateModified: '2026-12-27',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'INR',
          availability: 'https://schema.org/InStock',
          url: pageUrl,
        },
        publisher: { '@id': `${SITE_CONFIG.domain}/#organization` },
        provider: { '@id': `${SITE_CONFIG.domain}/#organization` },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${pageUrl}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_CONFIG.domain },
          { '@type': 'ListItem', position: 2, name: 'Free Tools', item: `${SITE_CONFIG.domain}/tools` },
          { '@type': 'ListItem', position: 3, name: 'Meesho Profit Calculator', item: pageUrl },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        mainEntity: MEESHO_TOOL_FAQS.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: { '@type': 'Answer', text: faq.answer },
        })),
      },
    ],
  };

  return (
    <div className="bg-[#0B0C0F] text-[#F5F5F2] min-h-screen pt-24 sm:pt-28 pb-28">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
        }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-8 lg:px-10 space-y-12">
        <nav
          aria-label="Breadcrumb"
          className="print:hidden flex flex-wrap items-center gap-2 text-xs font-mono text-[#8E95A2]"
        >
          <Link href="/" className="hover:text-white transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link href="/tools" className="hover:text-white transition-colors">
            Free Tools
          </Link>
          <span>/</span>
          <span className="text-[#F5F5F2]">Meesho Profit Calculator</span>
        </nav>

        <header className="print:hidden space-y-4 max-w-4xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#38BDF8]">
            Hinglish Seller Tool · Rates Checked 27 Dec 2026 · Zero Login
          </p>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.08] text-white">
            Meesho profit calculator
          </h1>
          <p className="geo-summary text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
            Meesho par 0% commission ke baad bhi shipping, packing, ads aur customer returns aapke
            margin ko khaa sakte hain. Direct formula:{' '}
            <strong className="text-white">
              Pre-GST Selling Price = (Product Cost + Packing + Misc + Return Buffer + Ads +
              Shipping + Target Profit) / (1 - Commission %)
            </strong>
            . Is par apne product ke HSN code ka GST (5%, 12%, ya 18%) jodo. Neeche live numbers
            daalo aur turant dekho 100 orders par asli profit ya loss kitna bachta hai.
          </p>
          <p className="text-xs font-mono text-[#8E95A2]">
            Author: {SITE_CONFIG.founderName}, Vine B Digital, Ghaziabad · Free Seller Utility
          </p>
        </header>

        {/* Live Calculator + Embedded Conversion Bridge + 100-Order Simulator + A4 PDF Slip */}
        <MeeshoCalculatorClient />

        {/* Source & Verification Note */}
        <div className="print:hidden rounded-2xl border border-white/[0.1] bg-[#101218] p-4 sm:p-5 flex items-start gap-3 text-xs text-[#9DA4B2] leading-relaxed">
          <Info className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" />
          <p>
            <strong className="text-[#F5F5F2]">Source Note (Checked 27 Dec 2026):</strong> Meesho
            Supplier Panel par apna exact weight slab shipping, reverse return charge, aur HSN GST
            verify karke inputs me daalo. Platform rules aur shipping slabs badal sakte hain. Ye
            tool business planning ke liye hai; GST / TCS / TDS compliance ke liye apne CA se
            confirm karo.
          </p>
        </div>

        {/* Worked Example Table (Extractable GEO Block) */}
        <section className="print:hidden space-y-5 border-t border-white/[0.08] pt-12">
          <div className="max-w-3xl space-y-2">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#38BDF8]">
              Worked Example · Indicative Planning Math
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              ₹300 product par low return vs high return ka asli farq
            </h2>
            <p className="text-sm text-[#9DA4B2]">
              ₹50 shipping ek illustrative assumption hai. Actual slab apne Supplier Panel me check
              karo.
            </p>
          </div>
          <div className="rounded-2xl border border-white/[0.1] bg-[#101218] overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-white/[0.04] font-mono text-[11px] uppercase text-[#9DA4B2]">
                <tr>
                  <th className="py-3 px-4">Component</th>
                  <th className="py-3 px-4">Low-Return (5% GST)</th>
                  <th className="py-3 px-4">Fashion High-Return (5% GST)</th>
                  <th className="py-3 px-4">High-Return (18% GST)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.08] text-[#CBD5E1]">
                <tr>
                  <td className="py-3 px-4 font-medium text-white">Product Cost</td>
                  <td className="py-3 px-4 font-mono">₹300</td>
                  <td className="py-3 px-4 font-mono">₹300</td>
                  <td className="py-3 px-4 font-mono">₹300</td>
                </tr>
                <tr>
                  <td className="py-3 px-4">Packing + Misc + Ads + Shipping</td>
                  <td className="py-3 px-4 font-mono">₹80</td>
                  <td className="py-3 px-4 font-mono">₹80</td>
                  <td className="py-3 px-4 font-mono">₹80</td>
                </tr>
                <tr>
                  <td className="py-3 px-4">Return Buffer / Order</td>
                  <td className="py-3 px-4 font-mono">₹40</td>
                  <td className="py-3 px-4 font-mono">₹120</td>
                  <td className="py-3 px-4 font-mono">₹120</td>
                </tr>
                <tr>
                  <td className="py-3 px-4">Target Profit (25% on Cost)</td>
                  <td className="py-3 px-4 font-mono text-emerald-400">₹75</td>
                  <td className="py-3 px-4 font-mono text-emerald-400">₹75</td>
                  <td className="py-3 px-4 font-mono text-emerald-400">₹75</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold text-white">Pre-GST Selling Price</td>
                  <td className="py-3 px-4 font-mono font-semibold text-white">₹495</td>
                  <td className="py-3 px-4 font-mono font-semibold text-white">₹575</td>
                  <td className="py-3 px-4 font-mono font-semibold text-white">₹575</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-bold text-white">Final Price (Incl. GST)</td>
                  <td className="py-3 px-4 font-mono font-bold text-[#38BDF8]">₹520</td>
                  <td className="py-3 px-4 font-mono font-bold text-[#38BDF8]">₹604</td>
                  <td className="py-3 px-4 font-mono font-bold text-[#38BDF8]">₹679</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Simple Hinglish Explainer */}
        <section className="print:hidden grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="rounded-2xl border border-white/[0.1] bg-[#101218] p-6 space-y-2.5">
            <h2 className="text-lg font-bold text-white">Markup vs True Margin me farq</h2>
            <p className="text-sm text-[#9DA4B2] leading-relaxed">
              ₹300 product cost par ₹75 profit lagane se 25% markup dikhta hai, par ₹575 pre-GST
              selling price par aapka asli margin sirf 13.0% hota hai. Upar calculator me dono modes
              switch karke check karo.
            </p>
          </div>
          <div className="rounded-2xl border border-white/[0.1] bg-[#101218] p-6 space-y-2.5">
            <h2 className="text-lg font-bold text-white">Zero-commission trap se kaise bachein?</h2>
            <p className="text-sm text-[#9DA4B2] leading-relaxed">
              Sirf 0% commission dekh kar sasta list mat karo. Compact box use karo (500g volumetric
              slab ke andar), size chart accurate rakho aur winning SKUs ko combo (pack of 2) bana
              kar shipping divide karo.
            </p>
          </div>
        </section>

        {/* Dropdown FAQs (Matches FAQPage Schema) */}
        <section className="print:hidden space-y-5 border-t border-white/[0.08] pt-12">
          <div className="max-w-2xl space-y-1.5">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#38BDF8]">
              FAQ · Hinglish Answers
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Aksar pooche jaane wale sawaal
            </h2>
          </div>
          <div className="space-y-3">
            {MEESHO_TOOL_FAQS.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-2xl border border-white/[0.1] bg-[#101218] overflow-hidden"
              >
                <summary className="list-none cursor-pointer px-5 sm:px-6 py-4 flex items-center justify-between gap-4 text-sm sm:text-base font-semibold text-white hover:bg-white/[0.03] transition-colors">
                  <span>{faq.question}</span>
                  <ChevronDown className="w-4 h-4 text-[#8E95A2] shrink-0 transition-transform duration-200 group-open:rotate-180" />
                </summary>
                <div className="px-5 sm:px-6 pb-5 pt-1 text-sm text-[#CBD5E1] leading-relaxed border-t border-white/[0.06]">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </section>

        {/* Cross-links */}
        <section className="print:hidden border-t border-white/[0.08] pt-8 flex flex-wrap gap-3 text-xs">
          <Link
            href="/tools"
            className="inline-flex items-center gap-1 rounded-full border border-white/[0.14] px-4 py-2 text-[#F5F5F2] hover:border-[#38BDF8] transition-colors"
          >
            All Free Tools <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <Link
            href="/tools/flipkart-settlement-calculator"
            className="inline-flex items-center gap-1 rounded-full border border-white/[0.14] px-4 py-2 text-[#F5F5F2] hover:border-[#38BDF8] transition-colors"
          >
            Flipkart Settlement Calculator
          </Link>
          <Link
            href="/tools/roi-calculator"
            className="inline-flex items-center gap-1 rounded-full border border-white/[0.14] px-4 py-2 text-[#F5F5F2] hover:border-[#38BDF8] transition-colors"
          >
            CRM &amp; COD ROI Calculator
          </Link>
          <Link
            href="/blog/meesho-seller-account-kaise-banaye"
            className="inline-flex items-center gap-1 rounded-full border border-white/[0.14] px-4 py-2 text-[#CBD5E1] hover:text-white transition-colors"
          >
            Meesho Seller Account Guide
          </Link>
          <Link
            href="/blog/meesho-selling-price-kaise-nikale"
            className="inline-flex items-center gap-1 rounded-full border border-white/[0.14] px-4 py-2 text-[#CBD5E1] hover:text-white transition-colors"
          >
            Meesho Pricing Complete Guide
          </Link>
          <Link
            href="/start/marketplace-management"
            className="inline-flex items-center gap-1 rounded-full border border-[#38BDF8]/40 px-4 py-2 text-[#38BDF8] hover:bg-[#38BDF8]/10 transition-colors"
          >
            Marketplace Management (₹9,999/mo)
          </Link>
        </section>
      </div>
    </div>
  );
}

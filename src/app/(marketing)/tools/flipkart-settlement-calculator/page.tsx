import type { Metadata } from 'next';
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';
import { generateSEO } from '@/lib/seo';
import { SITE_CONFIG } from '@/lib/site-config';
import FlipkartSettlementCalculatorClient from '@/components/FlipkartSettlementCalculatorClient';

export const metadata: Metadata = generateSEO({
  title: 'Flipkart Settlement Calculator (2027): Bank Payout & Profit',
  description:
    'Free Flipkart calculator: commission (0% under ₹1,000), fixed fee, shipping, GST, TCS/TDS, RTO & break-even price. Export PDF, no login.',
  path: '/tools/flipkart-settlement-calculator',
  skipBrandSuffix: true,
  keywords: [
    'flipkart settlement calculator',
    'flipkart seller calculator',
    'flipkart profit calculator',
    'flipkart commission calculator',
    'flipkart fees calculator',
    'flipkart par bechne par kitna katega',
    'flipkart seller charges',
    'flipkart net settlement kaise nikale',
    'flipkart par price kaise rakhe',
    'flipkart return charges seller',
  ],
});

const FLIPKART_FAQS = [
  {
    question: 'Flipkart kitna commission leta hai?',
    answer:
      '26 Dec 2026 tak ke official Flipkart Seller Hub rules ke hisaab se Fashion category par kisi bhi price par 0% commission hai. Baaki categories me Rs 1,000 se neeche 0% commission hai, aur Rs 1,000 ya usse upar category rate card lagta hai (exact rate Seller Hub login ke baad dikhta hai).',
  },
  {
    question: '1000 se neeche commission hai kya?',
    answer:
      'Nahi. Flipkart par kisi bhi category me Rs 1,000 se neeche listed products par 0% commission hai. Lekin Fixed Fee (closing fee), Collection Fee, Customer Logistics Fee, aur 18% GST on fees fir bhi lagta hai.',
  },
  {
    question: 'Flipkart settlement kitne din me aata hai?',
    answer:
      'Aam taur par payment dispatch se lagbhag 7 din ke andar seller ke registered bank account me transfer ho jata hai. Exact date aapke Seller Tier aur Seller Hub Payments tab me dikhti hai.',
  },
  {
    question: 'Customer return par seller ka kitna kat-ta hai?',
    answer:
      'Customer return hone par sale aur commission reverse ho jata hai aur fixed fee nahi lagta, lekin reverse shipping fee + 18% GST seller se kat-ta hai. Market reports ke hisaab se reverse shipping Rs 160 se Rs 217 (median lagbhag Rs 182) tak jaati hai. Saath me packaging aur agar product damage ho to uska loss bhi jodo.',
  },
  {
    question: 'TCS aur TDS wapas milta hai kya?',
    answer:
      'Haan. TCS (taxable value ka 0.5%) aapke GST cash ledger me credit hota hai aur TDS (0.1% Section 194-O) aapke income tax (Form 26AS / AIS) me credit hota hai. Dono payout se kat-te hain, lekin ye aapka permanent loss nahi hain, return file karke adjust ya claim kar sakte ho.',
  },
  {
    question: 'Flipkart par price kitna rakhu ki profit ho?',
    answer:
      'Price aisa rakho ki customer returns aur RTO ke baad bhi per shipped order positive margin bache. Non-fashion products me Rs 999 aur Rs 1,049 ke beech dhyan rakho kyunki Rs 1,000 cross karte hi commission start hota hai. Upar diya Reverse Pricing Mode use karke exact price nikal sakte ho.',
  },
  {
    question: 'Logistics fee itni zyada kyun hai?',
    answer:
      'Flipkart Customer Logistics Fee chargeable weight (actual ya volumetric weight, jo zyada ho, 500g slab me round karke) aur shipping zone (Local, Zonal, National) ke hisaab se charge karta hai. Chhote price products (jaise Rs 80) par fixed shipping slab price ka 50% se 66% tak kha jati hai, isliye combo pack banao ya selling price badhao.',
  },
] as const;

export default function FlipkartSettlementCalculatorPage() {
  const pageUrl = `${SITE_CONFIG.domain}/tools/flipkart-settlement-calculator`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: 'Flipkart Net Settlement Calculator (2027) | Vine B Digital',
        description:
          'Free Hinglish Flipkart settlement and profit calculator. Commission, fixed fee, Customer Logistics Fee, 18% GST, TCS 0.5%, TDS 0.1%, returns aur break-even hisaab.',
        inLanguage: 'hi-IN',
        datePublished: '2026-12-26',
        dateModified: '2026-12-26',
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
          jobTitle: 'Founder',
          url: `${SITE_CONFIG.domain}/about-us`,
          sameAs: [SITE_CONFIG.founderLinkedIn],
        },
        publisher: { '@id': `${SITE_CONFIG.domain}/#organization` },
      },
      {
        '@type': 'WebApplication',
        '@id': `${pageUrl}#webapp`,
        name: 'Flipkart Net Settlement Calculator',
        url: pageUrl,
        description:
          'Free Hinglish calculator for Indian Flipkart sellers to compute bank settlement, Marketplace Fee, Customer Logistics Fee, 18% GST on fees, TCS 0.5%, TDS 0.1%, return and RTO losses, break-even price, and reverse pricing.',
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'All',
        browserRequirements: 'Requires JavaScript for live calculation; static tables and FAQs work without JavaScript.',
        inLanguage: 'hi-IN',
        datePublished: '2026-12-26',
        dateModified: '2026-12-26',
        featureList: [
          'Flipkart Bank Settlement per Delivered Order',
          'Editable Commission (auto 0% Fashion and below Rs 1,000)',
          'Fixed / Closing Fee by Seller Tier (Bronze, Silver, Gold, Platinum) and FBF vs Self-Ship',
          'Customer Logistics Fee by Chargeable Weight (Actual vs Volumetric 500g slab) and Zone',
          'GST 18% ITC toggle, TCS 0.5% and TDS 0.1% recoverable tax tracking',
          'Customer Return, RTO, Damage and Ad Spend Profit per 100 Orders',
          'Break-Even Solver respecting Rs 1,000 Commission Jump',
          'Reverse Pricing Mode for Target Profit or Target Margin',
          'Return and Price Sensitivity Matrix',
          'WhatsApp Summary Copy and PDF Print Statement',
        ],
        author: {
          '@type': 'Person',
          name: SITE_CONFIG.founderName,
          url: `${SITE_CONFIG.domain}/about-us`,
          sameAs: [SITE_CONFIG.founderLinkedIn],
        },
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
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: SITE_CONFIG.domain,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Flipkart Net Settlement Calculator',
            item: pageUrl,
          },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        mainEntity: FLIPKART_FAQS.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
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

      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 space-y-12 sm:space-y-14">
        {/* Compact High-Impact Masthead so Calculator & Payout Slip Fit Above the Fold */}
        <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-7 border-b border-white/[0.08]">
          <div className="space-y-3 max-w-2xl">
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-2 text-[11px] font-mono text-[#7C8391]"
            >
              <Link href="/" className="hover:text-[#F5F5F2] transition-colors">
                Home
              </Link>
              <span>/</span>
              <span className="text-[#D8DCE3]">Flipkart Net Settlement Calculator</span>
            </nav>

            <h1 className="text-3xl sm:text-5xl font-bold tracking-[-0.035em] leading-[1.04] text-[#F5F5F2]">
              Flipkart Net Settlement Calculator
            </h1>

            <p className="text-sm text-[#A3ABB9] leading-relaxed">
              Is free Flipkart settlement calculator aur profit calculator se jaano ki Flipkart net settlement kaise nikale: selling price minus commission, fixed fee, collection fee, Customer Logistics Fee, 18% GST on fees, TCS 0.5%, aur TDS 0.1%. Rs 1,000 se neeche aur puri Fashion category par 0% commission hai. Return par reverse logistics seller bharta hai.
            </p>
          </div>

          <div className="shrink-0 lg:text-right space-y-1.5">
            <p className="inline-block rounded-lg bg-[#14161D] border border-white/[0.08] px-3 py-1.5 text-[11px] font-mono text-[#D8DCE3]">
              Checked 26 Dec 2026 · Free, No Login
            </p>
            <p className="text-[11px] font-mono text-[#7C8391]">
              By{' '}
              <Link href="/about-us" className="text-[#B8BEC9] underline underline-offset-2 hover:text-white">
                {SITE_CONFIG.founderName}
              </Link>{' '}
              · Vine B Digital, Ghaziabad ({SITE_CONFIG.udyamNumber})
            </p>
          </div>
        </header>

        {/* Interactive Client Calculator Workbench + Immediate Conversion Bridge */}
        <FlipkartSettlementCalculatorClient />

        {/* Static SEO & GEO Editorial Content (Works 100% Without JavaScript) */}
        <div className="space-y-16 pt-10 border-t border-white/[0.08]">
          {/* Charges & Rules Reference Table */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
            <div className="lg:col-span-4 space-y-2">
              <p className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#8B929E]">
                Checked 26 Dec 2026
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-[#F4F6F8] leading-tight">
                Flipkart par bechne par kitna katega?
              </h2>
              <p className="text-sm text-[#9DA4B2] leading-relaxed">
                Flipkart seller charges aur fees calculator summary: Platinum base minus ₹15 to ₹30, Gold aur Silver base rate, Bronze base plus ₹10. Exact category rate Flipkart Seller Hub login ke baad dikhta hai.
              </p>
            </div>

            <div className="lg:col-span-8 overflow-x-auto rounded-2xl border border-white/[0.08] bg-[#101218]">
              <table className="w-full text-left text-xs sm:text-sm border-collapse">
                <thead>
                  <tr className="border-b border-white/[0.08] text-[11px] font-mono uppercase tracking-[0.08em] text-[#8B929E]">
                    <th className="py-3.5 px-4 sm:px-5 font-medium">Charge (Seller Hub Term)</th>
                    <th className="py-3.5 px-4 font-medium">Indicative Rate / Rule</th>
                    <th className="py-3.5 px-4 sm:px-5 font-medium">Wapas Milega?</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.06] text-[#C8CED8]">
                  <tr>
                    <td className="py-3 px-4 sm:px-5 font-medium text-[#F4F6F8]">Commission (Marketplace Fee)</td>
                    <td className="py-3 px-4">0% below Rs 1,000 &amp; all Fashion; category rate from Rs 1,000+</td>
                    <td className="py-3 px-4 sm:px-5 font-mono text-[#8B929E]">Return par reversed</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 sm:px-5 font-medium text-[#F4F6F8]">Fixed / Closing Fee (Marketplace Fee)</td>
                    <td className="py-3 px-4">Self-ship: ₹11, ₹18, ₹30, ₹65, ₹90 | FBF: ₹9, ₹14, ₹24, ₹50, ₹70 (base)</td>
                    <td className="py-3 px-4 sm:px-5 font-mono text-[#8B929E]">Return par nahi lagta</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 sm:px-5 font-medium text-[#F4F6F8]">Collection Fee (Marketplace Fee)</td>
                    <td className="py-3 px-4">Prepaid 0% to 1.5%, COD 2% to 2.5% (Seller Hub check karo)</td>
                    <td className="py-3 px-4 sm:px-5 font-mono text-[#8B929E]">Nahi</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 sm:px-5 font-medium text-[#F4F6F8]">Customer Logistics Fee (Shipping)</td>
                    <td className="py-3 px-4">Actual vs Volumetric (500g slab) &amp; Zone. Local/Zonal &lt;500g aksar free; National ₹16 to ₹40</td>
                    <td className="py-3 px-4 sm:px-5 font-mono text-[#8B929E]">Nahi</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 sm:px-5 font-medium text-[#F4F6F8]">GST on Fees</td>
                    <td className="py-3 px-4">18% on Marketplace Fee + Logistics Fee</td>
                    <td className="py-3 px-4 sm:px-5 font-mono text-emerald-300">Haan (ITC, GSTIN par)</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 sm:px-5 font-medium text-[#F4F6F8]">TCS</td>
                    <td className="py-3 px-4">0.5% of net taxable value</td>
                    <td className="py-3 px-4 sm:px-5 font-mono text-emerald-300">Haan (GST cash ledger)</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 sm:px-5 font-medium text-[#F4F6F8]">TDS (Sec 194-O)</td>
                    <td className="py-3 px-4">0.1% of net taxable value</td>
                    <td className="py-3 px-4 sm:px-5 font-mono text-emerald-300">Haan (Income tax credit)</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 sm:px-5 font-medium text-[#F4F6F8]">Reverse Logistics (Customer Return)</td>
                    <td className="py-3 px-4">Reported range ₹160 to ₹217 (median ₹182) + 18% GST</td>
                    <td className="py-3 px-4 sm:px-5 font-mono text-red-300">Nahi (loss)</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 sm:px-5 font-medium text-[#F4F6F8]">RTO Fee</td>
                    <td className="py-3 px-4">Recent payout files me ₹0 fee; packaging + ad spend loss rehta hai</td>
                    <td className="py-3 px-4 sm:px-5 font-mono text-[#8B929E]">Editable ₹0 default</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* Worked Examples (Rs 499 & Rs 80 Screenshot Evidence) */}
          <section className="space-y-5">
            <div className="space-y-1">
              <p className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#8B929E]">
                Real Payout Comparison
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-[#F4F6F8]">
                ₹499 product vs ₹80 low-price trap
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              <div className="rounded-2xl bg-[#FAFAF7] text-[#111318] border border-black/[0.08] p-6 sm:p-7 space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#646B78]">
                    Example 01 · ₹499 Non-Fashion (Prepaid, Silver)
                  </p>
                  <span className="rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-[11px] font-mono font-semibold text-emerald-800">
                    ~88% payout
                  </span>
                </div>
                <ul className="space-y-2 text-xs sm:text-[13px] font-mono tabular-nums text-[#373D47]">
                  <li className="flex justify-between"><span>Listing Price (5% GST incl.)</span><span className="font-semibold text-[#111318]">₹499.00</span></li>
                  <li className="flex justify-between"><span>Commission (below ₹1,000)</span><span>-₹0.00</span></li>
                  <li className="flex justify-between"><span>Fixed Fee (251–500 slab)</span><span>-₹18.00</span></li>
                  <li className="flex justify-between"><span>Collection Fee (Prepaid 0%)</span><span>-₹0.00</span></li>
                  <li className="flex justify-between"><span>Customer Logistics (National &lt;500g)</span><span>-₹30.00</span></li>
                  <li className="flex justify-between"><span>GST 18% on ₹48 fees</span><span>-₹8.64</span></li>
                  <li className="flex justify-between"><span>TCS 0.5% + TDS 0.1% (wapas milega)</span><span className="text-amber-800">-₹2.85</span></li>
                  <li className="flex justify-between pt-2.5 border-t-2 border-[#111318] font-bold text-[#111318]">
                    <span>Bank Settlement</span><span>₹439.51</span>
                  </li>
                </ul>
                <p className="text-xs text-[#525866] leading-relaxed">
                  Agar product cost ₹200 + packaging ₹15 ho, to delivered profit ₹212.24 (ITC wapas jod kar) bachta hai. 15% return add karne par asli margin pata chalta hai.
                </p>
              </div>

              <div className="rounded-2xl bg-[#101218] border border-red-400/25 p-6 sm:p-7 space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-[11px] font-mono uppercase tracking-[0.12em] text-red-300">
                    Example 02 · ₹80 Low-Price Trap (Seller Hub)
                  </p>
                  <span className="rounded-full bg-red-500/10 border border-red-400/30 px-2.5 py-0.5 text-[11px] font-mono font-semibold text-red-300">
                    ~19% payout
                  </span>
                </div>
                <ul className="space-y-2 text-xs sm:text-[13px] font-mono tabular-nums text-[#C8CED8]">
                  <li className="flex justify-between"><span>Listing Price</span><span className="font-semibold text-[#F4F6F8]">₹80.00</span></li>
                  <li className="flex justify-between"><span>Fees &amp; Taxes (Mkt Fee ₹10 + Tax ₹1, round)</span><span>-₹12.00</span></li>
                  <li className="flex justify-between text-red-300"><span>Customer Logistics Fee (66% of price)</span><span>-₹53.00</span></li>
                  <li className="flex justify-between pt-2.5 border-t border-white/[0.12] font-bold text-red-300">
                    <span>Estimated Net Settlement</span><span>₹15.00</span>
                  </li>
                </ul>
                <p className="text-xs text-[#A5ACB8] leading-relaxed">
                  Saste products par <strong className="text-[#F4F6F8]">Customer Logistics Fee</strong> sabse bada killer hai. ₹80 me se ₹53 (66%) sirf shipping le gaya aur product cost se pehle hi bank me sirf ₹15 aaya. Single piece ki jagah 2–3 ka combo banao.
                </p>
              </div>
            </div>
          </section>

          {/* Structured 2x2 Hinglish Payout Guide (Replaces boring text wall!) */}
          <section className="space-y-5">
            <div className="space-y-1">
              <p className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#8B929E]">
                Quick Breakdown
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-[#F4F6F8]">
                Flipkart payout ke 4 zaroori rules (price kaise rakhe)
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* 01 */}
              <div className="rounded-2xl bg-[#101218] border border-white/[0.08] p-6 space-y-4">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="text-base font-bold text-[#F4F6F8]">
                    Har charge kya hai?
                  </h3>
                  <span className="font-mono text-xs text-[#6E7583]">01</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="rounded-xl bg-[#15181F] border border-white/[0.06] p-3.5 space-y-1">
                    <p className="font-semibold text-[#F4F6F8]">Marketplace Fee</p>
                    <p className="text-[#9DA4B2] leading-relaxed">
                      Commission + Fixed (Closing) Fee + Collection Fee ek saath is head me aate hain.
                    </p>
                  </div>
                  <div className="rounded-xl bg-[#15181F] border border-white/[0.06] p-3.5 space-y-1">
                    <p className="font-semibold text-[#F4F6F8]">Customer Logistics Fee</p>
                    <p className="text-[#9DA4B2] leading-relaxed">
                      Forward shipping charge: max(actual, L×B×H/5000 kg) aur delivery zone ke hisaab se.
                    </p>
                  </div>
                </div>
              </div>

              {/* 02 */}
              <div className="rounded-2xl bg-[#101218] border border-white/[0.08] p-6 space-y-4">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="text-base font-bold text-[#F4F6F8]">
                    0% commission kab lagta hai?
                  </h3>
                  <span className="font-mono text-xs text-[#6E7583]">02</span>
                </div>
                <ul className="space-y-2.5 text-xs sm:text-[13px] text-[#C8CED8]">
                  <li className="flex items-center justify-between gap-3 rounded-xl bg-[#15181F] border border-white/[0.06] px-3.5 py-2.5">
                    <span>Puri Fashion category (any price)</span>
                    <span className="font-mono font-semibold text-emerald-300">0%</span>
                  </li>
                  <li className="flex items-center justify-between gap-3 rounded-xl bg-[#15181F] border border-white/[0.06] px-3.5 py-2.5">
                    <span>Baaki sab categories below ₹1,000</span>
                    <span className="font-mono font-semibold text-emerald-300">0%</span>
                  </li>
                </ul>
                  <p className="text-xs text-[#9DA4B2]">
                    Flipkart commission calculator rule: non-fashion me ₹999 se ₹1,049 jaate hi commission aur fixed slab dono jump karte hain. Upar <strong className="text-[#F4F6F8]">₹1,049 Jump</strong> preset try karo.
                  </p>
              </div>

              {/* 03 */}
              <div className="rounded-2xl bg-[#101218] border border-white/[0.08] p-6 space-y-4">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="text-base font-bold text-[#F4F6F8]">
                    Return aur RTO me kya kat-ta hai?
                  </h3>
                  <span className="font-mono text-xs text-[#6E7583]">03</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="rounded-xl bg-[#15181F] border border-white/[0.06] p-3.5 space-y-1">
                    <p className="font-semibold text-red-300">Customer Return</p>
                    <p className="text-[#9DA4B2] leading-relaxed">
                      Sale aur commission reverse, fixed fee ₹0. Par Flipkart return charges seller ko <strong className="text-[#E2E6ED]">₹160–₹217 + 18% GST</strong> reverse shipping aur packaging ke roop me kat-te hain.
                    </p>
                  </div>
                  <div className="rounded-xl bg-[#15181F] border border-white/[0.06] p-3.5 space-y-1">
                    <p className="font-semibold text-[#F4F6F8]">RTO (Undelivered)</p>
                    <p className="text-[#9DA4B2] leading-relaxed">
                      Recent payout files me <strong className="text-[#E2E6ED]">₹0 RTO fee</strong> dikhi hai, par packaging aur ad spend loss rehta hai.
                    </p>
                  </div>
                </div>
              </div>

              {/* 04 */}
              <div className="rounded-2xl bg-[#101218] border border-white/[0.08] p-6 space-y-4">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="text-base font-bold text-[#F4F6F8]">
                    TCS aur TDS wapas kaise milta hai?
                  </h3>
                  <span className="font-mono text-xs text-[#6E7583]">04</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="rounded-xl bg-[#15181F] border border-white/[0.06] p-3.5 space-y-1">
                    <p className="font-mono font-semibold text-emerald-300">TCS 0.5%</p>
                    <p className="text-[#9DA4B2] leading-relaxed">
                      GST return file karne par electronic cash ledger me credit hota hai.
                    </p>
                  </div>
                  <div className="rounded-xl bg-[#15181F] border border-white/[0.06] p-3.5 space-y-1">
                    <p className="font-mono font-semibold text-emerald-300">TDS 0.1% (194-O)</p>
                    <p className="text-[#9DA4B2] leading-relaxed">
                      Income Tax (ITR) me Form 26AS / AIS ke through adjust ya refund milta hai.
                    </p>
                  </div>
                </div>
                <p className="text-xs text-[#9DA4B2]">
                  Dono cash payout se minus hote hain, lekin <strong className="text-[#F4F6F8]">true profit me loss nahi hain.</strong>
                </p>
              </div>
            </div>
          </section>

          {/* Visible Accessible FAQ Accordion Dropdowns matching FAQPage JSON-LD (Works 100% Without JS) */}
          <section id="faq" className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
            <div className="lg:col-span-4 space-y-2">
              <p className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#8B929E]">
                Aksar Pooche Jaane Wale Sawal
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-[#F4F6F8] leading-tight">
                Flipkart Seller FAQs
              </h2>
              <p className="text-sm text-[#9DA4B2] leading-relaxed">
                Flipkart seller calculator aur settlement rules par aksar pooche jaane wale sawal. Ye sab rules 26 Dec 2026 tak ke updates par based hain.
              </p>
            </div>
            <div className="lg:col-span-8 rounded-2xl bg-[#101218] border border-white/[0.08] divide-y divide-white/[0.08] overflow-hidden">
              {FLIPKART_FAQS.map((faq, idx) => (
                <details
                  key={faq.question}
                  open={idx === 0}
                  className="group"
                >
                  <summary className="flex items-center justify-between gap-4 px-5 sm:px-6 py-4 sm:py-5 cursor-pointer list-none select-none text-sm sm:text-base font-semibold text-[#F5F5F2] hover:bg-white/[0.025] transition-colors [&::-webkit-details-marker]:hidden">
                    <span>{faq.question}</span>
                    <span className="shrink-0 w-7 h-7 rounded-full border border-white/[0.12] flex items-center justify-center text-[#A3ABB9] group-open:bg-[#F5F5F2] group-open:text-[#0E1015] group-open:border-[#F5F5F2] transition-all duration-200">
                      <ChevronDown className="w-4 h-4 transition-transform duration-200 group-open:rotate-180" strokeWidth={1.75} />
                    </span>
                  </summary>
                  <div className="px-5 sm:px-6 pb-5 pt-0 text-sm text-[#A5ACB8] leading-relaxed border-t border-white/[0.04]">
                    <p className="pt-3 max-w-[68ch]">{faq.answer}</p>
                  </div>
                </details>
              ))}
            </div>
          </section>

          {/* Internal Links */}
          <nav aria-label="Related Seller Guides" className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <Link
              href="/blog/meesho-seller-account-kaise-banaye"
              className="rounded-xl bg-[#101217] border border-white/[0.08] hover:border-white/25 p-4 transition-colors space-y-1"
            >
              <span className="block font-mono text-[10px] uppercase tracking-wider text-[#8B929E]">
                Seller Guide
              </span>
              <span className="block font-semibold text-[#F4F6F8]">
                Meesho Seller Account Kaise Banaye (2027)
              </span>
            </Link>
            <Link
              href="/blog/meesho-selling-price-kaise-nikale"
              className="rounded-xl bg-[#101217] border border-white/[0.08] hover:border-white/25 p-4 transition-colors space-y-1"
            >
              <span className="block font-mono text-[10px] uppercase tracking-wider text-[#8B929E]">
                Pricing Guide
              </span>
              <span className="block font-semibold text-[#F4F6F8]">
                Meesho Selling Price Kaise Nikale
              </span>
            </Link>
            <Link
              href="/start/marketplace-management"
              className="rounded-xl bg-[#101217] border border-white/[0.08] hover:border-white/25 p-4 transition-colors space-y-1"
            >
              <span className="block font-mono text-[10px] uppercase tracking-wider text-[#8B929E]">
                Service
              </span>
              <span className="block font-semibold text-[#F4F6F8]">
                Amazon, Flipkart &amp; Meesho Management
              </span>
            </Link>
          </nav>
        </div>
      </div>
    </div>
  );
}

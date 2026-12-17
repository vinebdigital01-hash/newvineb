import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  MessageCircle,
  Monitor,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import GuidedProjectFunnel from '@/components/GuidedProjectFunnel';
import ContactDirectColumn from '@/components/ContactDirectColumn';
import { BreadcrumbStructuredData, FAQStructuredData } from '@/components/StructuredData';
import { generateSEO } from '@/lib/seo';
import { SITE_CONFIG, getWhatsAppUrl } from '@/lib/site-config';

const PAGE_PATH = '/start/makhana-website';

export const metadata: Metadata = generateSEO({
  title: 'Website for Makhana Business: Cost & Demo',
  description:
    'Website, Amazon, Flipkart, Meesho and Blinkit-readiness plus Google Business Profile for makhana brands. Free 5-minute audit on WhatsApp.',
  path: PAGE_PATH,
  keywords: [
    'makhana business website',
    'makhana company website',
    'mithila makhana website',
    'website for makhana selling',
    'makhana website design',
    'sell makhana online website',
  ],
});

const MAKHANA_FAQS = [
  {
    question: 'Do I need FSSAI to sell makhana online?',
    answer:
      'Yes, for packed food sold under your brand. Marketplaces ask for your FSSAI number and your label must show it. If you do not have it yet, fix that before spending on a website or ads.',
  },
  {
    question: 'Can you guarantee my makhana will be listed on Blinkit?',
    answer:
      'No. Blinkit approves sellers and products itself. We prepare your documents, listing details and packaging so your application is strong, and we help you apply.',
  },
  {
    question: 'How long does it take?',
    answer:
      'Your website timeline is fixed in the quote. Marketplace and Blinkit approvals depend on the platforms and on how quickly your documents are ready, so we do not promise a date for those.',
  },
  {
    question: 'Who owns the website?',
    answer: 'You do. Domain, source code and ad accounts stay in your name.',
  },
  {
    question: 'Can I sell only on my own website?',
    answer: 'Yes. The website can be bought alone, starting at ₹14,999.',
  },
  {
    question: 'What does the free audit include?',
    answer:
      'A quick check of your website (if you have one), marketplace listings, Google profile, and label and packaging risks. You get the 3 biggest gaps and what to fix first. No charge.',
  },
];

const WHATSAPP_AUDIT_URL = getWhatsAppUrl(
  'MAKHANA - Hi Vine B Digital, I want a free 5-minute audit for my makhana brand.'
);

export default function MakhanaWebsitePage() {
  const pageUrl = `${SITE_CONFIG.domain}${PAGE_PATH}`;
  const makhanaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: 'Website for Makhana Business: Cost & Demo | Vine B Digital',
        isPartOf: { '@id': `${SITE_CONFIG.domain}/#website` },
        breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${pageUrl}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_CONFIG.domain },
          { '@type': 'ListItem', position: 2, name: 'Start', item: `${SITE_CONFIG.domain}/start` },
          { '@type': 'ListItem', position: 3, name: 'Website for Makhana Business', item: pageUrl },
        ],
      },
      {
        '@type': 'Service',
        '@id': `${pageUrl}#service`,
        name: 'Makhana Online Launch Pack (Website, Marketplaces & Google Business Profile)',
        serviceType: 'Makhana Website Development & Marketplace Onboarding',
        description:
          'Custom website with WhatsApp ordering, Amazon/Flipkart/Meesho setup, quick-commerce readiness, and Google Business Profile optimization for packed makhana brands.',
        url: pageUrl,
        provider: { '@id': `${SITE_CONFIG.domain}/#localbusiness` },
        areaServed: ['Ghaziabad', 'Noida', 'Gurugram', 'Delhi NCR', 'India'],
        offers: [
          {
            '@type': 'Offer',
            name: 'Website for a makhana brand',
            priceCurrency: 'INR',
            price: 14999,
            availability: 'https://schema.org/InStock',
          },
          {
            '@type': 'Offer',
            name: 'Makhana Online Launch Pack (website + marketplaces + Google Profile)',
            priceCurrency: 'INR',
            price: 24999,
            availability: 'https://schema.org/InStock',
          },
          {
            '@type': 'Offer',
            name: 'Monthly marketplace and Google Profile management',
            priceCurrency: 'INR',
            price: 9999,
            availability: 'https://schema.org/InStock',
          },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        mainEntity: MAKHANA_FAQS.map((item) => ({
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
          __html: JSON.stringify(makhanaGraph).replace(/</g, '\\u003c'),
        }}
      />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-xs font-mono text-white/50 mb-8"
        >
          <Link href="/" className="hover:text-white transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link href="/start" className="hover:text-white transition-colors">
            Start a Project
          </Link>
          <span>/</span>
          <span className="text-[#38BDF8]">Website for Makhana Business</span>
        </nav>

        {/* Hero */}
        <header className="max-w-4xl space-y-5 mb-14">
          <div className="inline-flex flex-wrap items-center gap-2.5 text-xs font-mono uppercase tracking-[0.18em] text-[#38BDF8]">
            <span>Makhana Online Launch Pack</span>
            <span className="text-white/30">·</span>
            <span className="text-white/75">MSME registered · UDYAM-UP-29-0208780 · Ghaziabad, Delhi NCR</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.06]">
            Sell Your Makhana Online: Website, Marketplaces and Google Profile in One Launch Pack
          </h1>

          <p className="text-base sm:text-xl text-white/80 leading-relaxed max-w-3xl">
            For makhana brands that already have a packed product, FSSAI and GST, and want orders
            from their own website, Amazon, Flipkart, Meesho and quick commerce.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href={WHATSAPP_AUDIT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366] hover:brightness-105 text-black font-semibold text-sm px-6 py-3.5 rounded-xl transition-all"
            >
              <MessageCircle className="w-4 h-4" />
              Get my free audit on WhatsApp
            </a>
            <Link
              href="/projects/makhana"
              className="inline-flex items-center gap-2 bg-white hover:bg-slate-200 text-[#06080F] font-semibold text-sm px-6 py-3.5 rounded-xl transition-colors"
            >
              <Monitor className="w-4 h-4" />
              See the demo store
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </header>

        {/* Is this for you? */}
        <section className="mb-14 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-2xl bg-[#0B0E14] border border-emerald-500/25 p-7 space-y-4">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              A good fit if:
            </h2>
            <ul className="space-y-3 text-sm text-white/80 leading-relaxed">
              {[
                'You sell packed makhana under your own brand (50g to 1kg packs)',
                'You have an FSSAI registration or licence, and GST',
                'You can supply stock regularly',
                'You want repeat customers, not only one-time marketplace orders',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl bg-[#0B0E14] border border-white/12 p-7 space-y-4">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <XCircle className="w-5 h-5 text-amber-400" />
              Not a fit yet if:
            </h2>
            <ul className="space-y-3 text-sm text-white/75 leading-relaxed">
              <li className="flex items-start gap-2.5">
                <XCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>
                  You do not have FSSAI. Start with our free checklist:{' '}
                  <Link
                    href="/blog/makhana-business-ideas-hindi"
                    className="text-[#38BDF8] underline underline-offset-4 hover:text-white"
                  >
                    FSSAI, GST &amp; packing checklist
                  </Link>
                  .
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <XCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>You sell only loose or bulk makhana and do not plan to build a brand</span>
              </li>
              <li className="flex items-start gap-2.5">
                <XCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>
                  You want a ₹5,000 template website. Ours start at ₹14,999 because you get a
                  custom-built site that you fully own.
                </span>
              </li>
            </ul>
          </div>
        </section>

        {/* Where makhana sellers usually lose sales */}
        <section className="mb-14 rounded-2xl bg-[#0B0E14] border border-white/10 p-7 sm:p-9 space-y-5">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-[#38BDF8]">
            <AlertTriangle className="w-4 h-4" />
            <span>Common Revenue Leaks</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
            Where makhana sellers usually lose sales
          </h2>
          <ol className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-white/80 leading-relaxed">
            {[
              {
                title: '1. Invisible on Google',
                desc: 'Every order depends on a marketplace, so you pay their fees and never own the customer.',
              },
              {
                title: '2. Listed in one place only',
                desc: 'Buyers on other marketplaces never see you.',
              },
              {
                title: '3. Weak packing',
                desc: 'Makhana is fragile. Marketplace reviews often mention crushed pieces, which hurts ratings and raises returns.',
              },
              {
                title: '4. Label and document gaps',
                desc: 'Missing FSSAI details or wrong label information can block a listing.',
              },
              {
                title: '5. Quick commerce needs its own setup',
                desc: 'Platforms like Blinkit have their own approvals, documents and pricing rules.',
              },
            ].map((item) => (
              <li
                key={item.title}
                className="rounded-xl border border-white/10 bg-[#06080F] p-5 space-y-1.5"
              >
                <p className="font-semibold text-white">{item.title}</p>
                <p className="text-white/70">{item.desc}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* What's inside the Makhana Online Launch Pack */}
        <section className="mb-14 space-y-6">
          <div className="max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8] mb-2">
              Deliverables
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              What&apos;s inside the Makhana Online Launch Pack
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                num: '01',
                title: 'Brand website with WhatsApp ordering',
                desc: 'Product pages for each pack size and flavour, FSSAI number and shelf life on every product, a WhatsApp order button, COD and online checkout options, and fast mobile pages. You own the domain and the code.',
              },
              {
                num: '02',
                title: 'Amazon, Flipkart and Meesho setup',
                desc: 'Registration support, listing text, an image brief, and a pricing sheet that accounts for platform fees.',
              },
              {
                num: '03',
                title: 'Quick-commerce readiness (Blinkit, Zepto, Instamart)',
                desc: 'Document checklist, listing sheet, label and packaging review, and help with your application. The platform decides approval, not us.',
              },
              {
                num: '04',
                title: 'Google Business Profile',
                desc: 'Set up or cleaned up so local buyers and B2B customers can find you: right categories, products, photos and a review link.',
              },
            ].map((card) => (
              <div
                key={card.num}
                className="rounded-2xl bg-[#0B0E14] border border-white/12 p-7 space-y-3"
              >
                <span className="font-mono text-xs text-[#38BDF8]">{card.num}</span>
                <h3 className="text-xl font-bold text-white">{card.title}</h3>
                <p className="text-sm text-white/75 leading-relaxed">{card.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* How it works + What we don't promise */}
        <section className="mb-14 grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="rounded-2xl bg-[#0B0E14] border border-white/12 p-7 space-y-4">
            <h2 className="text-2xl font-bold text-white">How it works</h2>
            <ol className="space-y-3.5 text-sm text-white/80 leading-relaxed">
              <li>
                <strong className="text-white">1. Free audit (5 minutes).</strong> Send your brand
                name and any website or marketplace links on WhatsApp. We reply with the 3 biggest
                gaps we see.
              </li>
              <li>
                <strong className="text-white">2. Plan and quote.</strong> Fixed scope, price and
                timeline in writing.
              </li>
              <li>
                <strong className="text-white">3. Build and set up.</strong> Website first, then
                marketplaces and Google Profile.
              </li>
              <li>
                <strong className="text-white">4. Handover.</strong> You get the logins, domain and
                code. Monthly management is optional.
              </li>
            </ol>
          </div>

          <div className="rounded-2xl bg-[#0B0E14] border border-white/12 p-7 space-y-4">
            <h2 className="text-2xl font-bold text-white flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-[#38BDF8]" />
              What we don&apos;t promise
            </h2>
            <ul className="space-y-3 text-sm text-white/80 leading-relaxed">
              {[
                'We do not guarantee Blinkit or marketplace approval. The platforms decide.',
                'We do not guarantee sales or a Google ranking.',
                'We never buy fake reviews.',
                'You pay ad spend directly to the platforms, and you keep ownership of your domain, source code and ad accounts.',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Pricing Table */}
        <section className="mb-14 rounded-2xl bg-[#0B0E14] border border-[#38BDF8]/30 p-7 sm:p-9 space-y-5">
          <div className="max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8] mb-2">
              Transparent INR Pricing
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">Pricing</h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-white/15 text-white/60 font-mono text-xs uppercase">
                  <th className="py-3 pr-4">What</th>
                  <th className="py-3">Price</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-white/85">
                <tr>
                  <td className="py-4 pr-4 font-medium">Website for a makhana brand</td>
                  <td className="py-4 font-mono font-bold text-[#38BDF8]">Starts at ₹14,999</td>
                </tr>
                <tr>
                  <td className="py-4 pr-4 font-medium">
                    Makhana Online Launch Pack (website + marketplaces + Google Profile)
                  </td>
                  <td className="py-4 font-mono font-bold text-[#38BDF8]">
                    ₹24,999 one-time setup
                  </td>
                </tr>
                <tr>
                  <td className="py-4 pr-4 font-medium">
                    Monthly marketplace and Google Profile management
                  </td>
                  <td className="py-4 font-mono font-bold text-[#38BDF8]">
                    Starts at ₹9,999 per month
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="text-xs text-white/60">
            Final quote after the audit. Marketplace fees, ad spend, and FSSAI/GST costs are
            separate.
          </p>
        </section>

        {/* Proof */}
        <section className="mb-16 rounded-2xl bg-[#0B0E14] border border-white/10 p-7 space-y-3">
          <h2 className="text-xl font-bold text-white">Proof</h2>
          <ul className="space-y-2 text-sm text-white/80">
            <li>
              Demo store:{' '}
              <Link href="/projects/makhana" className="text-[#38BDF8] underline underline-offset-4">
                /projects/makhana
              </Link>
            </li>
            <li>
              Google Maps optimisation work for Ghaziabad businesses:{' '}
              <Link
                href="/case-studies/google-maps-optimization"
                className="text-[#38BDF8] underline underline-offset-4"
              >
                /case-studies/google-maps-optimization
              </Link>
            </li>
            <li>
              Blinkit onboarding guide:{' '}
              <Link
                href="/blog/how-to-sell-makhana-on-blinkit"
                className="text-[#38BDF8] underline underline-offset-4"
              >
                /blog/how-to-sell-makhana-on-blinkit
              </Link>
            </li>
          </ul>
        </section>

        {/* Guided Funnel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start mb-16">
          <ContactDirectColumn />
          <div className="lg:col-span-7 min-w-0 w-full">
            <GuidedProjectFunnel
              initialService="Website Development (Business & Custom Web)"
              initialDemoId="makhana"
            />
          </div>
        </div>

        {/* FAQs */}
        <section className="border-t border-white/12 pt-14 space-y-6 mb-14">
          <div className="max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8] mb-2">
              Frequently Asked Questions
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              FSSAI, Blinkit Readiness, Timeline &amp; Ownership
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {MAKHANA_FAQS.map((faq) => (
              <div
                key={faq.question}
                className="rounded-2xl bg-[#0B0E14] border border-white/10 p-6 space-y-2"
              >
                <h3 className="text-base font-semibold text-white">{faq.question}</h3>
                <p className="text-sm text-white/70 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Final Call to Action */}
        <section className="rounded-2xl bg-[#0B0E14] border border-[#25D366]/35 p-8 text-center space-y-4">
          <h2 className="text-2xl sm:text-3xl font-bold text-white">
            Send &ldquo;MAKHANA&rdquo; on WhatsApp for your free audit.
          </h2>
          <p className="text-sm text-white/70 max-w-xl mx-auto">
            Share your brand name and any website or marketplace links. We reply with the 3 biggest
            gaps and what to fix first.
          </p>
          <a
            href={WHATSAPP_AUDIT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#25D366] hover:brightness-105 text-black font-semibold text-sm px-7 py-3.5 rounded-xl transition-all"
          >
            <MessageCircle className="w-4 h-4" />
            WhatsApp &ldquo;MAKHANA&rdquo; Now
          </a>
        </section>
      </div>
    </div>
  );
}

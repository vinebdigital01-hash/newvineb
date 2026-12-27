import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  MessageCircle,
  QrCode,
  ShieldCheck,
} from 'lucide-react';
import { ChemistSampleStorePreview } from '@/components/ChemistSampleStorePreview';
import GuidedProjectFunnel from '@/components/GuidedProjectFunnel';
import ContactDirectColumn from '@/components/ContactDirectColumn';
import { generateSEO } from '@/lib/seo';
import { SITE_CONFIG, getWhatsAppUrl } from '@/lib/site-config';

const PAGE_PATH = '/start/medical-store-website';

export const metadata: Metadata = generateSEO({
  title: 'Medical Store Website for UP Chemists | Vine B',
  description:
    'Website and counter QR for UP medical stores under the FSDA order. Domain in your name. See a sample of your own store before you pay.',
  path: PAGE_PATH,
  skipBrandSuffix: true,
  keywords: [
    'up medical store website fsda',
    'medical store qr code website',
    'medical store website price',
    'medical store website banane ka kharcha',
    'pharmacy website design uttar pradesh',
    'medical store website ghaziabad',
    'pharmacy website with stock list',
  ],
});

const CHEMIST_FAQS = [
  {
    question: 'Kya UP me medical store ki website lazmi hai?',
    answer:
      'Reports cite an FSDA Uttar Pradesh Commissioner order dated 1 October 2026, effective from 1 November 2026, asking retail and hospital pharmacies to maintain a public website and counter QR code. Please confirm the official circular and exact local expectations with your drug inspector; this page is not legal advice.',
  },
  {
    question: 'Medical store website me kya-kya dikhana hota hai?',
    answer:
      'Store name exactly as on your licence, Form 20 and Form 21 licence numbers, licensee name, licensed shop address, registered pharmacist name, Pharmacy Council registration number and consent photo, plus a weekly-updated medicine stock list visible without login or OTP.',
  },
  {
    question: 'Hospital pharmacy ka rule alag hai kya?',
    answer:
      'Yes. Reported rules specify that hospital pharmacies must also publish medicine prices showing both purchase price and price charged to patients.',
  },
  {
    question: 'Kitna kharcha aayega aur domain kiske naam hoga?',
    answer:
      'Our ready Compliance Starter Template starts at ₹4,999 (optional ₹499/month for weekly stock updates) and our Custom Medical Store Website with Google Business Profile setup is ₹14,999. In both plans, the domain and source code stay in your store name.',
  },
  {
    question: 'Kya aapko online dawa bechna padega?',
    answer:
      'No. This requirement is for publicly displaying store, licence, pharmacist, and weekly stock information. Online medicine sales are not required.',
  },
  {
    question: 'Kitne din me website live hogi?',
    answer:
      'Once you share your licence copy, pharmacist details with photo consent, and first stock export, the ready template goes live in 3 to 5 days and custom builds in 7 to 14 days.',
  },
];

const WHATSAPP_CHEMIST_URL = getWhatsAppUrl(
  'Chemist website: my store is ___ in ___'
);

export default function MedicalStoreWebsitePage() {
  const pageUrl = `${SITE_CONFIG.domain}${PAGE_PATH}`;
  const chemistGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: 'Medical Store Website for UP Chemists | Vine B',
        isPartOf: { '@id': `${SITE_CONFIG.domain}/#website` },
        breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${pageUrl}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_CONFIG.domain },
          { '@type': 'ListItem', position: 2, name: 'Start', item: `${SITE_CONFIG.domain}/start` },
          { '@type': 'ListItem', position: 3, name: 'Medical Store Website for UP Chemists', item: pageUrl },
        ],
      },
      {
        '@type': 'Service',
        '@id': `${pageUrl}#service`,
        name: 'UP Medical Store Website & Counter QR Setup',
        serviceType: 'Pharmacy & Medical Store Website Development',
        description:
          'Public retail medical store website displaying drug licence, pharmacist registration, and weekly stock availability with printable billing-counter QR poster. Domain and code owned by the chemist.',
        url: pageUrl,
        areaServed: ['Ghaziabad', 'Uttar Pradesh'],
        provider: { '@id': `${SITE_CONFIG.domain}/#localbusiness` },
        offers: [
          {
            '@type': 'Offer',
            name: 'Chemist Starter Template (Setup)',
            price: 4999,
            priceCurrency: 'INR',
          },
          {
            '@type': 'Offer',
            name: 'Custom Medical Store Website + GBP',
            price: 14999,
            priceCurrency: 'INR',
          },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        mainEntity: CHEMIST_FAQS.map((item) => ({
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
          __html: JSON.stringify(chemistGraph).replace(/</g, '\\u003c'),
        }}
      />
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 space-y-20">
        {/* Hero */}
        <section className="max-w-4xl space-y-6">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs font-mono text-white/50"
          >
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <Link href="/start" className="hover:text-white transition-colors">Start</Link>
            <span>/</span>
            <span className="text-[#38BDF8]">Medical Store Website</span>
          </nav>

          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8]">
            Uttar Pradesh Retail &amp; Hospital Pharmacies · Checked 27 Dec 2026
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-bold tracking-tight leading-[1.08]">
            Website and QR code for Uttar Pradesh medical stores
          </h1>
          <p className="text-base sm:text-xl text-white/75 leading-relaxed">
            From 1 November 2026, UP medical stores need a public website showing their licence,
            pharmacist and weekly stock, with a QR code at the shop. We build it with the domain
            in your name, show you a sample first, and can update your stock list every week. We
            are not FSDA, so ask your drug inspector to confirm your site meets the order.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href={WHATSAPP_CHEMIST_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] hover:bg-[#1ebe5b] px-5 py-3 text-sm font-semibold text-[#06080F] transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              Get a Free Store Sample on WhatsApp
            </a>
            <a
              href="#sample-store"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 hover:border-[#38BDF8]/60 px-5 py-3 text-sm font-semibold text-white transition-colors"
            >
              Inspect Sample Store <ArrowRight className="w-4 h-4 text-[#38BDF8]" />
            </a>
          </div>

          <div className="rounded-2xl bg-amber-500/10 border border-amber-400/25 px-4 py-3 flex items-start gap-2.5 text-xs text-amber-200 leading-relaxed">
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-300" />
            <span>
              <strong>Important Note:</strong> Vine B Digital is a web development agency in Patel Nagar 2nd, Ghaziabad, not a government body. We never claim official &ldquo;approved&rdquo; status. Order details cited from public news reporting (FSDA UP order dated 1 Oct 2026, effective 1 Nov 2026; reported by Amar Ujala, 28 Nov 2026; checked 27 Dec 2026). Always verify exact requirements with your local drug inspector.
            </span>
          </div>
        </section>

        {/* Interactive Sample Store Preview */}
        <section id="sample-store" className="scroll-mt-24 space-y-5">
          <div className="max-w-2xl space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8]">
              Test Before You Pay
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Interactive sample store layout
            </h2>
            <p className="text-sm text-white/70">
              Try searching the weekly stock list below. Before asking for payment, we prepare a
              preview using your store name and licence structure.
            </p>
          </div>
          <ChemistSampleStorePreview />
        </section>

        {/* Reported Order Checklist */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6 rounded-2xl bg-[#0B0E14] border border-white/10 p-6 sm:p-8 space-y-5">
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight">
              What the reported order asks you to display
            </h2>
            <ul className="space-y-3 text-sm text-white/80">
              {[
                'Medical store name spelled identically to your drug licence',
                'Form 20 and Form 21 licence numbers and licensee name',
                'Full shop address matching the licence record',
                'Registered pharmacist name, Pharmacy Council registration number, and photo (with consent)',
                'Medicine stock availability list updated at least once a week with update date',
                'Open public page with zero login wall, OTP, or app download needed',
                'Visible billing-counter poster carrying the QR code and full website URL',
                'Hospital pharmacies only: medicine purchase price and patient price list',
              ].map((line) => (
                <li key={line} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#22D3EE] shrink-0 mt-0.5" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6 rounded-2xl bg-[#0B0E14] border border-white/10 p-6 sm:p-8 space-y-5">
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight">
              Common mistakes to avoid
            </h2>
            <ul className="space-y-3 text-sm text-white/75">
              {[
                'Treating a Facebook page, Google Maps listing, or WhatsApp catalog as a public website',
                'Booking the domain in the vendor name instead of your own store name (lock-in risk)',
                'Publishing a pharmacist photo without written consent',
                'Spelling the shop name differently from Form 20 / Form 21 licence records',
                'Leaving an old stock file online without a visible weekly update date',
                'Printing a tiny QR code only on the receipt instead of displaying a poster at the billing counter',
              ].map((line) => (
                <li key={line} className="flex items-start gap-2.5">
                  <QrCode className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
            <p className="text-xs text-white/60 pt-2 border-t border-white/10">
              Read the full Hinglish breakdown:{' '}
              <Link
                href="/blog/up-medical-store-website-fsda-order"
                className="text-[#38BDF8] hover:underline"
              >
                UP Medical Store Website &amp; FSDA Order Guide (2027)
              </Link>
            </p>
          </div>
        </section>

        {/* Transparent Pricing */}
        <section className="space-y-6">
          <div className="max-w-2xl space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8]">
              Transparent INR Pricing · 100% Ownership
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Choose starter template or custom website + GBP
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl bg-[#0B0E14] border border-white/12 p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#38BDF8]">
                    Starter Template (Test Pack)
                  </span>
                  <span className="text-xs font-mono text-white/60">3 to 5 days</span>
                </div>
                <p className="text-3xl font-bold font-mono tabular-nums">
                  ₹4,999 <span className="text-sm font-normal text-white/60">one-time setup</span>
                </p>
                <p className="text-xs text-emerald-300 font-medium">
                  Optional weekly stock updates: ₹499 / month (cancel anytime)
                </p>
                <ul className="space-y-2 text-sm text-white/80">
                  {[
                    'Ready public layout: Licence, Pharmacist & Stock pages',
                    'Searchable weekly stock list with visible update date',
                    'Printable billing-counter QR poster design (PDF/PNG)',
                    'Domain in your store name (domain renewal ~₹1,000/yr at actuals)',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#22D3EE] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <a
                href={getWhatsAppUrl('Chemist website (₹4,999 Starter): my store is ___ in ___')}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-white hover:bg-slate-100 px-4 py-3 text-xs font-bold text-[#06080F] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Request ₹4,999 Sample on WhatsApp
              </a>
            </div>

            <div className="rounded-2xl bg-[#0B0E14] border border-[#22D3EE]/40 p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#22D3EE]">
                    Full Custom Website + Maps
                  </span>
                  <span className="text-xs font-mono text-white/60">7 to 14 days</span>
                </div>
                <p className="text-3xl font-bold font-mono tabular-nums">
                  ₹14,999 <span className="text-sm font-normal text-white/60">one-time build</span>
                </p>
                <p className="text-xs text-[#7DD3FC] font-medium inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5" /> Domain, source code &amp; GBP 100% yours
                </p>
                <ul className="space-y-2 text-sm text-white/80">
                  {[
                    'Custom branded Next.js site (Home, Licence, Pharmacist, Stock, Timing, Map)',
                    'WhatsApp enquiry button & mobile-first store showcase',
                    'Google Business Profile setup & local Ghaziabad/UP SEO structure',
                    'Printable counter QR poster + hospital price-list option if applicable',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#22D3EE] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <a
                href={getWhatsAppUrl('Chemist website (₹14,999 Custom): my store is ___ in ___')}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#0891B2] hover:brightness-105 px-4 py-3 text-xs font-bold text-white transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                Request ₹14,999 Custom Quote
              </a>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="space-y-6 border-t border-white/12 pt-14">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8] mb-2">
              Common Questions
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Frequently Asked Questions
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {CHEMIST_FAQS.map((faq) => (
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

        {/* Lead Capture & Internal Links */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start border-t border-white/12 pt-14">
          <ContactDirectColumn className="order-2 lg:order-1" />
          <div className="order-1 lg:order-2 lg:col-span-7 min-w-0 w-full">
            <GuidedProjectFunnel initialService="Website Development (Business & Custom Web)" />
          </div>
        </section>

        <div className="flex flex-wrap gap-3 text-xs pt-4 border-t border-white/10">
          <Link href="/locations/ghaziabad" className="text-[#38BDF8] hover:underline">
            Ghaziabad Web Development
          </Link>
          <span className="text-white/30">·</span>
          <Link href="/projects" className="text-[#38BDF8] hover:underline">
            15 Live Interactive Demos
          </Link>
          <span className="text-white/30">·</span>
          <Link href="/our-services" className="text-[#38BDF8] hover:underline">
            All Services &amp; INR Pricing
          </Link>
          <span className="text-white/30">·</span>
          <Link href="/contact-us/call" className="text-[#38BDF8] hover:underline">
            Book 45-Min Call
          </Link>
        </div>
      </div>
    </div>
  );
}

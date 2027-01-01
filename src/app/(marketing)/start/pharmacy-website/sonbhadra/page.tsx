import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, MessageCircle, ShieldCheck } from 'lucide-react';
import FaqAccordionSection from '@/components/FaqAccordionSection';
import GuidedProjectFunnel from '@/components/GuidedProjectFunnel';
import ContactDirectColumn from '@/components/ContactDirectColumn';
import { generateSEO } from '@/lib/seo';
import { SITE_CONFIG, getWhatsAppUrl } from '@/lib/site-config';

const PAGE_PATH = '/start/pharmacy-website/sonbhadra';

export const metadata: Metadata = generateSEO({
  title: 'Hospital Pharmacy Website Sonbhadra | Vine B',
  description:
    'Rapid 24-48h own-domain .in hospital pharmacy websites for Sonbhadra, Robertsganj & Renukoot: PTR/PTC/MRP ledger & counter QR. From ₹4,999.',
  path: PAGE_PATH,
  skipBrandSuffix: true,
  keywords: [
    'hospital pharmacy website sonbhadra',
    'medical store website robertsganj',
    'pharmacy qr website renukoot obra',
    'up fsda website sonbhadra',
  ],
});

const SONBHADRA_FAQS = [
  {
    question: 'Why are Sonbhadra hospital stores looking for fast 24-48 hour deployment?',
    answer:
      'Press reports from Amar Ujala (7 Dec 2026) cited directives giving Sonbhadra hospital medical stores a three-day window to launch public websites and billing-counter QR codes. When documents and a clean CSV stock sheet are shared upfront, we stage and deploy your own `.in` portal in 24 to 48 hours.',
  },
  {
    question: 'What if our Robertsganj, Renukoot, or Obra store does not have an IT team?',
    answer:
      'No in-house IT is needed. Simply send your billing software export (Marg, Vyapar, Busy, or Excel), Form 20/21 display text, and pharmacist shift roster on WhatsApp. We handle domain registration in your name, hosting setup, and ready-to-print A4/A5 QR poster.',
  },
  {
    question: 'Can we preview how our hospital name looks before paying?',
    answer:
      'Yes. Open /start/hospital-pharmacy-website?name=Your+Hospital+Name&city=Sonbhadra to see your hospital heading live inside the searchable PTR/PTC/MRP ledger layout before committing.',
  },
  {
    question: 'Are you physically inside Sonbhadra or FSDA-approved?',
    answer:
      'No. Vine B Digital operates remotely from our MSME HQ in Patel Nagar 2nd, Ghaziabad (UDYAM-UP-29-0208780) and is NOT affiliated with or endorsed by UP FSDA.',
  },
] as const;

export default function SonbhadraPharmacyWebsitePage() {
  const pageUrl = `${SITE_CONFIG.domain}${PAGE_PATH}`;

  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: 'Hospital Pharmacy Website Sonbhadra | Vine B',
        dateModified: '2027-01-01',
        isPartOf: { '@id': `${SITE_CONFIG.domain}/#website` },
        breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
        about: { '@id': `${SITE_CONFIG.domain}/#localbusiness` },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${pageUrl}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_CONFIG.domain },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Hospital Pharmacy Website',
            item: `${SITE_CONFIG.domain}/start/hospital-pharmacy-website`,
          },
          { '@type': 'ListItem', position: 3, name: 'Sonbhadra', item: pageUrl },
        ],
      },
      {
        '@type': 'Service',
        '@id': `${pageUrl}#service`,
        name: 'Rapid Hospital & Retail Pharmacy Website Setup Serving Sonbhadra',
        serviceType: 'Pharmacy Website Development',
        provider: { '@id': `${SITE_CONFIG.domain}/#localbusiness` },
        areaServed: [{ '@type': 'City', name: 'Sonbhadra' }],
        url: pageUrl,
        offers: [
          {
            '@type': 'Offer',
            name: 'Retail Medical Store Website (Sonbhadra)',
            price: '4999.00',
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
            name: 'Hospital Pharmacy Portal (Robertsganj / Renukoot / Obra)',
            price: '9999.00',
            priceCurrency: 'INR',
          },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        mainEntity: SONBHADRA_FAQS.map((item) => ({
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

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 space-y-16">
        <section className="max-w-4xl space-y-5">
          <nav className="flex flex-wrap items-center gap-2 text-xs font-mono text-white/50">
            <Link href="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <Link href="/start/hospital-pharmacy-website" className="hover:text-white">Pharmacy Websites</Link>
            <span>/</span>
            <span className="text-[#38BDF8]">Sonbhadra</span>
          </nav>

          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8]">
            Robertsganj · Renukoot · Obra · Shaktinagar · Updated 01 Jan 2027
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight leading-[1.08]">
            24-48h Hospital &amp; Pharmacy Websites for Sonbhadra
          </h1>
          <p className="geo-summary text-base sm:text-lg text-white/75 leading-relaxed">
            Built for tight turnaround deadlines across Robertsganj, Renukoot, Obra, and Anpara
            hospital pharmacies and retail medical stores. Zero login walls for patients, own `.in`
            domain ownership, searchable PTR/PTC/MRP ledger, and instant counter QR standee export.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href={getWhatsAppUrl('Urgent Sonbhadra hospital/pharmacy website setup: ___')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] hover:bg-[#1ebe5b] px-5 py-3 text-sm font-semibold text-[#06080F]"
            >
              <MessageCircle className="w-4 h-4" /> WhatsApp Urgent Setup
            </a>
            <Link
              href="/start/hospital-pharmacy-website?name=Sonbhadra+Hospital+Pharmacy&city=Robertsganj%2C+Sonbhadra"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 hover:border-[#38BDF8]/60 px-5 py-3 text-sm font-semibold text-white"
            >
              Preview Live Hospital Demo <ArrowRight className="w-4 h-4 text-[#38BDF8]" />
            </Link>
          </div>

          <div className="rounded-xl bg-[#0B0E14] border border-white/12 px-4 py-3 flex items-start gap-2.5 text-xs text-white/70">
            <ShieldCheck className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" />
            <span>
              <strong className="text-white">Honest Notice:</strong> Independent MSME web agency in
              Ghaziabad ({SITE_CONFIG.udyamNumber}), zero virtual offices in Sonbhadra, and NOT
              affiliated with UP FSDA or CDSCO. Confirm exact requirements with your District Drug
              Inspector.
            </span>
          </div>
        </section>

        <section className="rounded-2xl bg-[#0B0E14] border border-white/12 p-6 sm:p-8 space-y-4">
          <h2 className="text-2xl font-bold text-white">What Ships Inside the 24-48h Turnaround</h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-white/80">
            {[
              'Own .in domain registered in hospital/store name (zero lock-in)',
              'No-login public stock list or PTR/PTC/MRP hospital ledger',
              '24x7 Morning / Evening / Night pharmacist roster layout',
              'Lightweight mobile loading for rural/industrial UP networks',
              'Printable A4/A5 English-Hindi QR standee + official PvPI box',
              'Free browser-only Marg / Vyapar CSV checker before upload',
            ].map((item) => (
              <li key={item} className="flex items-start gap-2 rounded-xl bg-white/[0.03] border border-white/10 p-3.5">
                <CheckCircle2 className="w-4 h-4 text-[#22D3EE] shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-3 pt-2 text-xs">
            <Link href="/tools/pharmacy-stock-csv-validator" className="text-[#38BDF8] hover:underline">Free CSV Validator</Link>
            <span className="text-white/30">·</span>
            <Link href="/tools/pharmacy-counter-qr-standee" className="text-[#38BDF8] hover:underline">Free QR Standee Tool</Link>
            <span className="text-white/30">·</span>
            <Link href="/partners/pharmacy-website-referral" className="text-[#38BDF8] hover:underline">Local Dealer Referral (15% UPI)</Link>
          </div>
        </section>

        <FaqAccordionSection
          id="faq"
          eyebrow="Sonbhadra Pharmacy FAQs"
          title="Frequently Asked Questions"
          subtitle="Fast onboarding without IT staff, transparent INR scope, and own-domain durability."
          faqs={SONBHADRA_FAQS}
          className="border-t border-white/12 pt-14"
        />

        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start border-t border-white/12 pt-14">
          <ContactDirectColumn className="order-2 lg:order-1" />
          <div className="order-1 lg:order-2 lg:col-span-7 min-w-0 w-full">
            <GuidedProjectFunnel
              initialService="Website Development (Business & Custom Web)"
              defaultCity="Sonbhadra / Robertsganj, UP"
              defaultMarket="UP / Uttarakhand Corridor"
            />
          </div>
        </section>
      </div>
    </div>
  );
}

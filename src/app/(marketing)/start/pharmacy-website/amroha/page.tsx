import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, MessageCircle, ShieldCheck } from 'lucide-react';
import FaqAccordionSection from '@/components/FaqAccordionSection';
import GuidedProjectFunnel from '@/components/GuidedProjectFunnel';
import ContactDirectColumn from '@/components/ContactDirectColumn';
import { generateSEO } from '@/lib/seo';
import { SITE_CONFIG, getWhatsAppUrl } from '@/lib/site-config';

const PAGE_PATH = '/start/pharmacy-website/amroha';

export const metadata: Metadata = generateSEO({
  title: 'Pharmacy & Medical Store Website Amroha | Vine B',
  description:
    'Own-domain .in websites & printable counter QR standees for Amroha private hospitals & retail chemists. From ₹4,999. Not FSDA-affiliated.',
  path: PAGE_PATH,
  skipBrandSuffix: true,
  keywords: [
    'medical store website amroha',
    'hospital pharmacy website amroha',
    'counter qr code pharmacy amroha',
    'up fsda website notice amroha',
    'chemist website gajraula amroha',
  ],
});

const AMROHA_FAQS = [
  {
    question: 'Why did Amroha hospitals and chemists start asking for counter QR websites?',
    answer:
      'Press reports from Amar Ujala in December 2026 cited 7-day counter QR notices to 34 private hospitals in Amroha (2 Dec 2026) and a follow-up check across 52 medical outlets (11 Dec 2026) where 7 complied and 45 faced warning or follow-up action. Our setups help Amroha pharmacies move swiftly onto permanent domains they actually own.',
  },
  {
    question: 'Can small Amroha or Gajraula medical stores launch without expensive ERP plugins?',
    answer:
      'Yes. Retail stores using Marg, Vyapar, Busy, or even a clean Excel sheet can validate their weekly stock export free inside /tools/pharmacy-stock-csv-validator and display it on a public no-login webpage from ₹4,999.',
  },
  {
    question: 'What happens to our laminated counter QR code if we ever switch agencies?',
    answer:
      'Because we register the `.in` domain strictly in your store or hospital name (never a forced agency subdomain), your laminated counter QR keeps working permanently even if you switch developers later.',
  },
  {
    question: 'Are you located in Amroha or affiliated with UP FSDA?',
    answer:
      'No. Our MSME head office is in Patel Nagar 2nd, Ghaziabad (UDYAM-UP-29-0208780). We are an independent web studio, not affiliated with or approved by UP FSDA or CDSCO.',
  },
] as const;

export default function AmrohaPharmacyWebsitePage() {
  const pageUrl = `${SITE_CONFIG.domain}${PAGE_PATH}`;

  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: 'Pharmacy & Medical Store Website Amroha | Vine B',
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
            name: 'Medical Store Website',
            item: `${SITE_CONFIG.domain}/start/medical-store-website`,
          },
          { '@type': 'ListItem', position: 3, name: 'Amroha', item: pageUrl },
        ],
      },
      {
        '@type': 'Service',
        '@id': `${pageUrl}#service`,
        name: 'Pharmacy & Counter QR Website Setup Serving Amroha',
        serviceType: 'Pharmacy Website Development',
        provider: { '@id': `${SITE_CONFIG.domain}/#localbusiness` },
        areaServed: [{ '@type': 'City', name: 'Amroha' }],
        url: pageUrl,
        offers: [
          {
            '@type': 'Offer',
            name: 'Retail Chemist Website (Amroha / Gajraula)',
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
            name: 'Hospital Pharmacy PTR/PTC/MRP Portal (Amroha)',
            price: '9999.00',
            priceCurrency: 'INR',
          },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        mainEntity: AMROHA_FAQS.map((item) => ({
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
            <Link href="/start/medical-store-website" className="hover:text-white">Pharmacy Websites</Link>
            <span>/</span>
            <span className="text-[#38BDF8]">Amroha</span>
          </nav>

          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8]">
            Amroha · Gajraula · Hasanpur · Dhanaura · Updated 01 Jan 2027
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight leading-[1.08]">
            Own-Domain Medical Store &amp; Hospital QR Websites for Amroha
          </h1>
          <p className="geo-summary text-base sm:text-lg text-white/75 leading-relaxed">
            Built directly up NH-9 from our Ghaziabad HQ for Amroha, Gajraula, and Hasanpur private
            hospitals and retail medical stores. Skip fragile vendor subdomains and deploy a clean
            public stock webpage plus bilingual counter QR standee on a `.in` domain registered in
            your own name.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href={getWhatsAppUrl('Amroha/Gajraula pharmacy website inquiry: store/hospital ___')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] hover:bg-[#1ebe5b] px-5 py-3 text-sm font-semibold text-[#06080F]"
            >
              <MessageCircle className="w-4 h-4" /> WhatsApp Quick Setup
            </a>
            <Link
              href="/tools/pharmacy-counter-qr-standee"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 hover:border-[#38BDF8]/60 px-5 py-3 text-sm font-semibold text-white"
            >
              Free Counter QR Standee Tool <ArrowRight className="w-4 h-4 text-[#38BDF8]" />
            </Link>
          </div>

          <div className="rounded-xl bg-[#0B0E14] border border-white/12 px-4 py-3 flex items-start gap-2.5 text-xs text-white/70">
            <ShieldCheck className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" />
            <span>
              <strong className="text-white">Independent Provider Notice:</strong> Vine B Digital
              ({SITE_CONFIG.udyamNumber}, Ghaziabad HQ) is not affiliated with UP FSDA or CDSCO.
              Public signage and display fields should always be verified with your Amroha District
              Drug Inspector.
            </span>
          </div>
        </section>

        <section className="rounded-2xl bg-[#0B0E14] border border-white/12 p-6 sm:p-8 space-y-4">
          <h2 className="text-2xl font-bold text-white">
            Fast Setup Checklist for Amroha Hospitals &amp; Retail Chemists
          </h2>
          <p className="text-sm text-white/75 leading-relaxed max-w-3xl">
            Whether responding to a 7-day counter QR notice at a private hospital or proactively
            setting up a clean public stock page for a retail medical store along NH-9, four steps
            get your link live inside 24 to 48 hours without touching your Marg, Vyapar, or Busy
            billing PC:
          </p>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-white/80">
            {[
              'Share store/hospital name matching Form 20/21 licence',
              'Register custom .in domain in your own email/mobile',
              'Validate weekly stock CSV locally (zero server upload)',
              'Print A4/A5 English-Hindi QR standee + official PvPI box',
            ].map((step) => (
              <li key={step} className="flex items-start gap-2 rounded-xl bg-white/[0.03] border border-white/10 p-3.5">
                <CheckCircle2 className="w-4 h-4 text-[#22D3EE] shrink-0 mt-0.5" />
                <span>{step}</span>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-3 pt-2 text-xs">
            <Link href="/start/medical-store-website" className="text-[#38BDF8] hover:underline">Retail Store (₹4,999+)</Link>
            <span className="text-white/30">·</span>
            <Link href="/start/hospital-pharmacy-website?name=Amroha+Hospital+Pharmacy&city=Amroha" className="text-[#38BDF8] hover:underline">Hospital PTR/PTC Demo (₹9,999+)</Link>
            <span className="text-white/30">·</span>
            <Link href="/tools/pharmacy-stock-csv-validator" className="text-[#38BDF8] hover:underline">Free CSV Validator</Link>
            <span className="text-white/30">·</span>
            <Link href="/blog/own-domain-vs-1999-subdomain-pharmacy-website" className="text-[#38BDF8] hover:underline">Own Domain vs Subdomain Guide</Link>
          </div>
        </section>

        <FaqAccordionSection
          id="faq"
          eyebrow="Amroha Pharmacy FAQs"
          title="Frequently Asked Questions"
          subtitle="Counter QR requirements, own-domain safety, CSV cleanup, and transparent INR pricing."
          faqs={AMROHA_FAQS}
          className="border-t border-white/12 pt-14"
        />

        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start border-t border-white/12 pt-14">
          <ContactDirectColumn className="order-2 lg:order-1" />
          <div className="order-1 lg:order-2 lg:col-span-7 min-w-0 w-full">
            <GuidedProjectFunnel
              initialService="Website Development (Business & Custom Web)"
              defaultCity="Amroha / Gajraula, UP"
              defaultMarket="UP / Uttarakhand Corridor"
            />
          </div>
        </section>
      </div>
    </div>
  );
}

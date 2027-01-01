import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, MapPin, MessageCircle, ShieldCheck } from 'lucide-react';
import FaqAccordionSection from '@/components/FaqAccordionSection';
import GuidedProjectFunnel from '@/components/GuidedProjectFunnel';
import ContactDirectColumn from '@/components/ContactDirectColumn';
import { generateSEO } from '@/lib/seo';
import { SITE_CONFIG, getWhatsAppUrl } from '@/lib/site-config';

const PAGE_PATH = '/start/pharmacy-website/lucknow';

export const metadata: Metadata = generateSEO({
  title: 'Hospital & Pharmacy Website Lucknow | Vine B',
  description:
    'Own-domain .in hospital & medical store websites for Lucknow: PTR/PTC/MRP ledger, 24x7 roster, QR standee & CSV tools. From ₹4,999. Not FSDA-affiliated.',
  path: PAGE_PATH,
  skipBrandSuffix: true,
  keywords: [
    'hospital pharmacy website lucknow',
    'medical store website lucknow',
    'up fsda pharmacy website lucknow',
    'ptr ptc mrp website lucknow',
    'counter qr standee lucknow chemist',
  ],
});

const LUCKNOW_FAQS = [
  {
    question: 'Why are Lucknow hospitals prioritizing own-domain pharmacy websites?',
    answer:
      'Following press-reported late-November 2026 UP FSDA inspections in Lucknow (where UNI reported temporary licence suspensions for nine hospital indoor pharmacies), hospital administrators across Gomti Nagar, Aliganj, Indira Nagar, and Chowk have moved quickly to publish transparent stock/price ledgers, 24x7 pharmacist rosters, and scannable counter QR codes on domains owned strictly by the hospital.',
  },
  {
    question: 'What is the difference between ₹4,999 retail and ₹9,999 hospital setups?',
    answer:
      'Standalone retail medical stores in Lucknow (Form 20/21) typically launch on /start/medical-store-website (₹4,999+ with weekly stock list, pharmacist info, and counter QR). Hospital and nursing-home indoor pharmacies choose /start/hospital-pharmacy-website (₹9,999 setup / ₹14,999 with Local SEO & GEO) adding searchable PTR/PTC/MRP ledgers, 24x7 shift rosters, and onboarding-configured 7-module Compliance Vault.',
  },
  {
    question: 'Do you have a physical branch in Lucknow?',
    answer:
      'No. Vine B Digital is MSME-registered at Patel Nagar 2nd, Ghaziabad (UDYAM-UP-29-0208780). We maintain zero fake Lucknow office pins and deliver 100% remotely within 24 to 48 hours of receiving your verified licence and stock CSV export.',
  },
  {
    question: 'Is Vine B Digital an official UP FSDA approved vendor?',
    answer:
      'No. UP FSDA endorses zero private web vendors. We build configurable, transparent website infrastructure on your own domain. Always confirm exact public display requirements with your Lucknow District Drug Inspector.',
  },
] as const;

export default function LucknowPharmacyWebsitePage() {
  const pageUrl = `${SITE_CONFIG.domain}${PAGE_PATH}`;

  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: 'Hospital & Pharmacy Website Lucknow | Vine B',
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
          { '@type': 'ListItem', position: 3, name: 'Lucknow', item: pageUrl },
        ],
      },
      {
        '@type': 'Service',
        '@id': `${pageUrl}#service`,
        name: 'Hospital & Retail Pharmacy Website Setup Serving Lucknow',
        serviceType: 'Pharmacy Website Development',
        provider: { '@id': `${SITE_CONFIG.domain}/#localbusiness` },
        areaServed: [{ '@type': 'City', name: 'Lucknow' }],
        url: pageUrl,
        offers: [
          {
            '@type': 'Offer',
            name: 'Retail Medical Store Website (Lucknow)',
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
            name: 'Hospital Indoor Pharmacy Portal (Lucknow)',
            price: '9999.00',
            priceCurrency: 'INR',
          },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        mainEntity: LUCKNOW_FAQS.map((item) => ({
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
            <span className="text-[#38BDF8]">Lucknow</span>
          </nav>

          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8]">
            Gomti Nagar · Aliganj · Indira Nagar · Chowk · Updated 01 Jan 2027
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight leading-[1.08]">
            Own-Domain Hospital &amp; Medical Store Websites for Lucknow
          </h1>
          <p className="geo-summary text-base sm:text-lg text-white/75 leading-relaxed">
            Built for Lucknow private hospitals, nursing homes, and standalone chemists responding to
            recent counter-QR and stock transparency drives. Launch on your own `.in` domain with a
            no-login public stock/PTR/PTC/MRP ledger, 24x7 pharmacist roster, and printable counter
            QR standee in 24 to 48 hours after documents are ready.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href={getWhatsAppUrl('Lucknow hospital/medical store website inquiry: name ___')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] hover:bg-[#1ebe5b] px-5 py-3 text-sm font-semibold text-[#06080F]"
            >
              <MessageCircle className="w-4 h-4" /> Get Personalized Lucknow Sample
            </a>
            <Link
              href="/start/hospital-pharmacy-website?name=Lucknow+Hospital+Pharmacy&city=Lucknow"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 hover:border-[#38BDF8]/60 px-5 py-3 text-sm font-semibold text-white"
            >
              Open Live Demo Preview <ArrowRight className="w-4 h-4 text-[#38BDF8]" />
            </Link>
          </div>

          <div className="rounded-xl bg-[#0B0E14] border border-white/12 px-4 py-3 flex items-start gap-2.5 text-xs text-white/70">
            <ShieldCheck className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" />
            <span>
              <strong className="text-white">Honest Legal &amp; HQ Notice:</strong> Independent
              MSME agency in Ghaziabad ({SITE_CONFIG.udyamNumber}), zero fake Lucknow office pins,
              and NOT affiliated with or approved by UP FSDA or CDSCO. Confirm exact display terms
              with your District Drug Inspector.
            </span>
          </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-2xl bg-[#0B0E14] border border-white/12 p-6 space-y-4">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#38BDF8]">
              Standalone Retail Chemists · Form 20 / 21
            </p>
            <h2 className="text-2xl font-bold text-white">From ₹4,999 Retail Setup</h2>
            <p className="text-sm text-white/75 leading-relaxed">
              Ideal for neighborhood medical stores across Aminabad, Hazratganj, Alambagh, Jankipuram,
              and Mahanagar wanting their own permanent domain instead of vendor subdomains that break
              laminated counter QR standees.
            </p>
            <ul className="space-y-2 text-xs text-white/80">
              <li className="flex items-start gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-[#22D3EE] mt-0.5 shrink-0" /> Own `.in` domain registered in store owner name</li>
              <li className="flex items-start gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-[#22D3EE] mt-0.5 shrink-0" /> Public weekly medicine list (no login / no OTP)</li>
              <li className="flex items-start gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-[#22D3EE] mt-0.5 shrink-0" /> Pharmacist details + printable A4/A5 counter QR poster</li>
            </ul>
            <Link href="/start/medical-store-website" className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#38BDF8] hover:underline">
              Explore Retail Medical Store Page <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="rounded-2xl bg-[#0B0E14] border border-[#22D3EE]/35 p-6 space-y-4">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#38BDF8]">
              Private Hospitals &amp; Nursing Homes (Urgent)
            </p>
            <h2 className="text-2xl font-bold text-white">₹9,999 / ₹14,999 Hospital Portal</h2>
            <p className="text-sm text-white/75 leading-relaxed">
              Designed for Lucknow hospital-attached indoor pharmacies following late-2026 press
              coverage (UNI reported nine Lucknow hospital pharmacy licence suspensions on 27 Nov
              2026 during special FSDA inspections). Cleanly separates public price transparency from
              internal records.
            </p>
            <ul className="space-y-2 text-xs text-white/80">
              <li className="flex items-start gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-[#22D3EE] mt-0.5 shrink-0" /> Searchable PTR / PTC / MRP medicine ledger (brand &amp; salt)</li>
              <li className="flex items-start gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-[#22D3EE] mt-0.5 shrink-0" /> 24x7 Morning / Evening / Night pharmacist roster</li>
              <li className="flex items-start gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-[#22D3EE] mt-0.5 shrink-0" /> Onboarding-configured 7-module internal Compliance Vault</li>
            </ul>
            <Link href="/start/hospital-pharmacy-website" className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#38BDF8] hover:underline">
              Explore Hospital Pharmacy Portal <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </section>

        <section className="rounded-2xl bg-[#0B0E14] border border-white/10 p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-[#38BDF8]">
            <MapPin className="w-4 h-4" /> Free Tools Before You Spend ₹1
          </div>
          <p className="text-sm text-white/75 leading-relaxed max-w-3xl">
            Prepare your billing counter QR poster and verify your Marg, Vyapar, or Busy stock export
            right inside your browser before hiring any developer:
          </p>
          <div className="flex flex-wrap gap-3 text-xs">
            <Link href="/tools/pharmacy-counter-qr-standee" className="rounded-xl border border-white/15 hover:border-[#38BDF8]/60 px-4 py-2.5 font-semibold text-white">
              Free Counter QR &amp; PvPI Standee Tool
            </Link>
            <Link href="/tools/pharmacy-stock-csv-validator" className="rounded-xl border border-white/15 hover:border-[#38BDF8]/60 px-4 py-2.5 font-semibold text-white">
              Free Marg / Vyapar CSV Validator
            </Link>
            <Link href="/blog/how-to-verify-medical-store-licence-pvpi-up" className="rounded-xl border border-white/15 hover:border-[#38BDF8]/60 px-4 py-2.5 font-semibold text-white">
              Patient Verification &amp; PvPI Guide
            </Link>
          </div>
        </section>

        <FaqAccordionSection
          id="faq"
          eyebrow="Lucknow Pharmacy FAQs"
          title="Frequently Asked Questions"
          subtitle="Inspection readiness, pricing, own-domain ownership, and honest remote delivery for Lucknow."
          faqs={LUCKNOW_FAQS}
          className="border-t border-white/12 pt-14"
        />

        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start border-t border-white/12 pt-14">
          <ContactDirectColumn className="order-2 lg:order-1" />
          <div className="order-1 lg:order-2 lg:col-span-7 min-w-0 w-full">
            <GuidedProjectFunnel
              initialService="Website Development (Business & Custom Web)"
              defaultCity="Lucknow, Uttar Pradesh"
              defaultMarket="UP / Uttarakhand Corridor"
            />
          </div>
        </section>
      </div>
    </div>
  );
}

import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, MessageCircle, ShieldCheck } from 'lucide-react';
import FaqAccordionSection from '@/components/FaqAccordionSection';
import GuidedProjectFunnel from '@/components/GuidedProjectFunnel';
import ContactDirectColumn from '@/components/ContactDirectColumn';
import { generateSEO } from '@/lib/seo';
import { SITE_CONFIG, getWhatsAppUrl } from '@/lib/site-config';

const PAGE_PATH = '/start/pharmacy-website/kanpur';

export const metadata: Metadata = generateSEO({
  title: 'Hospital & Retail Pharmacy Website Kanpur | Vine B',
  description:
    'Custom own-domain .in websites for Kanpur hospital pharmacies, nursing homes & medical stores: PTR/PTC/MRP ledger, Local SEO & QR standee. From ₹4,999.',
  path: PAGE_PATH,
  skipBrandSuffix: true,
  keywords: [
    'hospital pharmacy website kanpur',
    'medical store website kanpur',
    'up fsda pharmacy website kanpur',
    'chemist website swaroop nagar kakadeo kanpur',
    'pharma formulation website kanpur',
  ],
});

const KANPUR_FAQS = [
  {
    question: 'Which Kanpur medical belts do these pharmacy websites serve?',
    answer:
      'We serve hospital indoor pharmacies, diagnostic-center chemists, and retail medical stores across Swaroop Nagar, Kakadeo, Kidwai Nagar, Civil Lines, Rawatpur, Panki, and Govind Nagar, plus Kanpur formulation and wholesale pharma distributors needing B2B catalogs.',
  },
  {
    question: 'Why choose ₹9,999 / ₹14,999 own-domain over recurring ₹10,000/yr SaaS rentals?',
    answer:
      'High-volume Kanpur hospitals and chemist chains lose ownership control when locked inside vendor subdomains or steep annual SaaS fees. Our build puts the `.in` domain, hosting, and source code directly in your name with optional transparent AMC only if you want ongoing updates.',
  },
  {
    question: 'Can Marg ERP and Vyapar dealers in Kanpur partner with Vine B Digital?',
    answer:
      'Yes. Local billing-software dealers, Drug Licence consultants, and CAs earn a flat 15% same-day UPI referral payout (₹750 to ₹2,250 per live launch) without touching the pharmacy billing software. Full details at /partners/pharmacy-website-referral.',
  },
  {
    question: 'Do you have a branch office in Kanpur or UP FSDA endorsement?',
    answer:
      'No. Vine B Digital is MSME-registered at Patel Nagar 2nd, Ghaziabad (UDYAM-UP-29-0208780) with zero fake Kanpur virtual offices, and UP FSDA endorses zero private web vendors.',
  },
] as const;

export default function KanpurPharmacyWebsitePage() {
  const pageUrl = `${SITE_CONFIG.domain}${PAGE_PATH}`;

  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: 'Hospital & Retail Pharmacy Website Kanpur | Vine B',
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
          { '@type': 'ListItem', position: 3, name: 'Kanpur', item: pageUrl },
        ],
      },
      {
        '@type': 'Service',
        '@id': `${pageUrl}#service`,
        name: 'Hospital & Retail Pharmacy Website Development Serving Kanpur',
        serviceType: 'Pharmacy Website Development',
        provider: { '@id': `${SITE_CONFIG.domain}/#localbusiness` },
        areaServed: [{ '@type': 'City', name: 'Kanpur' }],
        url: pageUrl,
        offers: [
          {
            '@type': 'Offer',
            name: 'Retail Medical Store Website (Kanpur)',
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
            name: 'Hospital Pharmacy Portal (Kanpur)',
            price: '9999.00',
            priceCurrency: 'INR',
          },
          {
            '@type': 'Offer',
            name: 'Flagship Hospital Portal + Local SEO & GEO',
            price: '14999.00',
            priceCurrency: 'INR',
          },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        mainEntity: KANPUR_FAQS.map((item) => ({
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
            <span className="text-[#38BDF8]">Kanpur</span>
          </nav>

          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8]">
            Swaroop Nagar · Kakadeo · Civil Lines · Kidwai Nagar · Updated 01 Jan 2027
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight leading-[1.08]">
            Pharmacy &amp; Formulation Hub Websites for Kanpur
          </h1>
          <p className="geo-summary text-base sm:text-lg text-white/75 leading-relaxed">
            Built for Kanpur&apos;s hospital pharmacies, nursing homes, retail chemists, and pharma
            formulation distributors. Own your `.in` domain outright, publish clean PTR/PTC/MRP or
            weekly stock sheets with zero login friction, and pair optional Local SEO + Google Maps
            visibility for real premises.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href={getWhatsAppUrl('Kanpur pharmacy/hospital website inquiry: ___')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] hover:bg-[#1ebe5b] px-5 py-3 text-sm font-semibold text-[#06080F]"
            >
              <MessageCircle className="w-4 h-4" /> WhatsApp Kanpur Quote
            </a>
            <Link
              href="/start/hospital-pharmacy-website?name=Kanpur+Hospital+Pharmacy&city=Kanpur"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 hover:border-[#38BDF8]/60 px-5 py-3 text-sm font-semibold text-white"
            >
              Open Live Demo Preview <ArrowRight className="w-4 h-4 text-[#38BDF8]" />
            </Link>
          </div>

          <div className="rounded-xl bg-[#0B0E14] border border-white/12 px-4 py-3 flex items-start gap-2.5 text-xs text-white/70">
            <ShieldCheck className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" />
            <span>
              <strong className="text-white">Honest Notice:</strong> Independent MSME studio in
              Ghaziabad ({SITE_CONFIG.udyamNumber}), zero fake Kanpur office pins, and NOT
              affiliated with UP FSDA or CDSCO. Confirm exact public display obligations with your
              District Drug Inspector.
            </span>
          </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            {
              tier: 'Retail Medical Store',
              price: '₹4,999',
              desc: 'Own .in domain, Form 20/21 licence & pharmacist block, no-login weekly stock list, printable counter QR standee.',
            },
            {
              tier: 'Hospital Indoor Pharmacy',
              price: '₹9,999',
              desc: 'Searchable PTR/PTC/MRP ledger, 24x7 shift roster, onboarding-configured 7-module Compliance Vault, RBAC login.',
            },
            {
              tier: 'Flagship + Local SEO & GEO',
              price: '₹14,999',
              desc: 'Everything in ₹9,999 plus static HTML schema graph, Google Business Profile overhaul, and trilingual patient FAQs.',
            },
          ].map((card) => (
            <div key={card.tier} className="rounded-2xl bg-[#0B0E14] border border-white/12 p-6 space-y-3">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#38BDF8]">{card.tier}</p>
              <p className="text-3xl font-bold font-mono tabular-nums text-white">{card.price}</p>
              <p className="text-xs text-white/75 leading-relaxed">{card.desc}</p>
              <div className="pt-1 flex items-center gap-1.5 text-[11px] text-emerald-300">
                <CheckCircle2 className="w-3.5 h-3.5 shrink-0" /> 100% client domain ownership
              </div>
            </div>
          ))}
        </section>

        <div className="flex flex-wrap gap-3 text-xs">
          <Link href="/tools/pharmacy-stock-csv-validator" className="text-[#38BDF8] hover:underline">Free Marg/Vyapar CSV Validator</Link>
          <span className="text-white/30">·</span>
          <Link href="/tools/pharmacy-counter-qr-standee" className="text-[#38BDF8] hover:underline">Free QR &amp; PvPI Standee Tool</Link>
          <span className="text-white/30">·</span>
          <Link href="/partners/pharmacy-website-referral" className="text-[#38BDF8] hover:underline">Kanpur ERP Dealer Referral (15% UPI)</Link>
          <span className="text-white/30">·</span>
          <Link href="/blog/how-to-verify-medical-store-licence-pvpi-up" className="text-[#38BDF8] hover:underline">Patient Verification Guide</Link>
        </div>

        <FaqAccordionSection
          id="faq"
          eyebrow="Kanpur Pharmacy FAQs"
          title="Frequently Asked Questions"
          subtitle="Formulation hubs, hospital portals, ERP dealer referrals, and domain ownership."
          faqs={KANPUR_FAQS}
          className="border-t border-white/12 pt-14"
        />

        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start border-t border-white/12 pt-14">
          <ContactDirectColumn className="order-2 lg:order-1" />
          <div className="order-1 lg:order-2 lg:col-span-7 min-w-0 w-full">
            <GuidedProjectFunnel
              initialService="Website Development (Business & Custom Web)"
              defaultCity="Kanpur, Uttar Pradesh"
              defaultMarket="UP / Uttarakhand Corridor"
            />
          </div>
        </section>
      </div>
    </div>
  );
}

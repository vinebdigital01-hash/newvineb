import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';
import { HospitalPharmacySamplePreview } from '@/components/HospitalPharmacySamplePreview';
import GuidedProjectFunnel from '@/components/GuidedProjectFunnel';
import ContactDirectColumn from '@/components/ContactDirectColumn';
import FaqAccordionSection from '@/components/FaqAccordionSection';
import { generateSEO } from '@/lib/seo';
import { SITE_CONFIG, getWhatsAppUrl } from '@/lib/site-config';

const PAGE_PATH = '/start/hospital-pharmacy-website';

export const metadata: Metadata = generateSEO({
  title: 'Hospital Pharmacy PTR/PTC Website UP | Vine B',
  description:
    'Public hospital indoor pharmacy websites in UP with PTR, PTC, MRP disclosure ledger, 24x7 pharmacist roster, Marg CSV sync & counter QR. From ₹9,999.',
  path: PAGE_PATH,
  skipBrandSuffix: true,
  keywords: [
    'hospital pharmacy ptr ptc website up',
    'up fsda hospital pharmacy website',
    'hospital indoor pharmacy price list website',
    '24x7 pharmacist roster website up',
    'hospital pharmacy qr code standee',
    'ptr ptc mrp disclosure portal uttar pradesh',
  ],
});

const HOSPITAL_FAQS = [
  {
    question: 'What is the difference between a hospital pharmacy and a retail medical store under UP FSDA?',
    answer:
      'Both retail chemists (Form 20/21) and hospital-attached indoor pharmacies are reported to require their licensed firm name, licence numbers, premises address, pharmacist credentials, weekly stock list, and counter QR code. Hospital pharmacies are additionally reported to publish each medicine brand, generic salt, manufacturer, PTR (purchase price), and PTC (price charged to patients), plus 24x7 multi-shift pharmacist rosters where operating round the clock.',
  },
  {
    question: 'What do PTR, PTC, and MRP mean on a hospital pharmacy website?',
    answer:
      'PTR (Price to Retailer) is the procurement rate at which the hospital pharmacy buys the medicine from a distributor or supplier. PTC (Price to Consumer) is the actual selling price billed to the patient. MRP is the Maximum Retail Price printed on the pack.',
  },
  {
    question: 'How quickly can a UP hospital or nursing home pharmacy go live?',
    answer:
      'Once you share your Form 20/21 licence copy, pharmacist details with signed photo consent, and one sample billing stock export (Marg ERP, Busy, Vyapar, or Excel), our team delivers the public website and printable counter QR poster in 24 to 48 hours for the ₹9,999 package (3 to 5 working days for full Tier 4 Local SEO, GBP, and GEO setup).',
  },
  {
    question: 'Is the 7-module Compliance Vault instant SaaS or configured during onboarding?',
    answer:
      'All 7 internal modules (public stock audit log, Rule 65 Schedule H1 register, Schedule X log, 2-8C cold-chain tracker, Draft CCTV G.S.R. 791(E) 90-day readiness tracker labelled Proposed, Schedule H2 9-field batch check, and FSSAI 2026 / Rule 63 / DPDP log) are configured specifically for your hospital during our 24 to 48 hour onboarding. Exports are clearly marked as printable inspection-ready digital records rather than claiming to replace bound physical registers.',
  },
  {
    question: 'Is Vine B Digital approved or certified by UP FSDA or CDSCO?',
    answer:
      'No. UP FSDA does not endorse or certify any approved website vendor list. Vine B Digital is an independent MSME-registered private web agency (UDYAM-UP-29-0208780) in Ghaziabad building configurable public disclosure portals aligned with public news and regulatory reporting. Confirm exact premises-level obligations directly with your District Drug Inspector.',
  },
  {
    question: 'Who owns the hospital pharmacy domain name and source data?',
    answer:
      'Your hospital or pharmacy entity retains 100% ownership of the custom .in domain (registered in your legal name with mandatory NIXI e-KYC) and your stock data. Printed counter QR standees stay permanently valid even if you change software vendors later.',
  },
] as const;

const VAULT_MODULES = [
  {
    title: '1. Public FSDA Ledger & Shift Audit',
    detail: 'Weekly stock upload log (source ERP, SKU count, date stamp) + Day-6 freshness reminder.',
  },
  {
    title: '2. Rule 65 Schedule H1 Register',
    detail: 'Prescriber, patient, drug, batch, quantity & bill log structured for 3-year retention.',
  },
  {
    title: '3. Schedule X & Signed Orders',
    detail: '2-year digital tracking structure for duplicate prescriptions and locked-cabinet checks.',
  },
  {
    title: '4. Cold-Chain Monitor (2C - 8C)',
    detail: 'Shift temperature logs flagging excursions below 2.0C or above 8.0C for Form 21 stock.',
  },
  {
    title: '5. Draft CCTV 90-Day Readiness',
    detail: 'Clearly labelled Proposed / Readiness (Draft Drug Rules 2026, G.S.R. 791(E)).',
  },
  {
    title: '6. Schedule H2 9-Field Batch Check',
    detail: 'Checklist verifying strip/carton QR particulars under Rule 96(6)-(7).',
  },
  {
    title: '7. FSSAI 2026, Rule 63 & DPDP Log',
    detail: 'Renewal alert dates (60-day Rule 63 reminder) + explicit patient WhatsApp consent log.',
  },
] as const;

export default function HospitalPharmacyWebsitePage() {
  const pageUrl = `${SITE_CONFIG.domain}${PAGE_PATH}`;

  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: 'Hospital Pharmacy PTR/PTC Website UP | Vine B',
        dateModified: '2026-12-30',
        isPartOf: { '@id': `${SITE_CONFIG.domain}/#website` },
        breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${pageUrl}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_CONFIG.domain },
          { '@type': 'ListItem', position: 2, name: 'Start', item: `${SITE_CONFIG.domain}/start` },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'Hospital Pharmacy PTR/PTC Website',
            item: pageUrl,
          },
        ],
      },
      {
        '@type': 'Service',
        '@id': `${pageUrl}#service`,
        name: 'Hospital Pharmacy PTR/PTC/MRP Website & Compliance Vault (UP)',
        serviceType: 'Hospital Pharmacy Web Development & Price Disclosure Portal',
        description:
          'Public indoor hospital pharmacy website displaying drug licence, 24x7 pharmacist roster, searchable PTR/PTC/MRP medicine ledger, Marg/Vyapar CSV stock sync, and printable Dual-QR standee. Domain owned by the hospital.',
        url: pageUrl,
        areaServed: {
          '@type': 'State',
          name: 'Uttar Pradesh',
        },
        provider: { '@id': `${SITE_CONFIG.domain}/#localbusiness` },
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Hospital Pharmacy Compliance Website Packages',
          itemListElement: [
            {
              '@type': 'Offer',
              name: 'Hospital Compliance Package + Auth Vault (Year 1)',
              price: '9999.00',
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
              name: 'Flagship Hospital Portal + Local SEO & GEO (Year 1)',
              price: '14999.00',
              priceCurrency: 'INR',
              hasMerchantReturnPolicy: {
                '@type': 'MerchantReturnPolicy',
                applicableCountry: 'IN',
                returnPolicyCategory: 'https://schema.org/MerchantReturnFiniteReturnWindow',
                merchantReturnLink: `${SITE_CONFIG.domain}/refund-and-cancellation`,
              },
            },
          ],
        },
      },
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        mainEntity: HOSPITAL_FAQS.map((item) => ({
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

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 space-y-20">
        {/* Hero */}
        <section className="max-w-4xl space-y-6">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs font-mono text-white/50"
          >
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link href="/start" className="hover:text-white transition-colors">
              Start
            </Link>
            <span>/</span>
            <span className="text-[#38BDF8]">Hospital Pharmacy Website</span>
          </nav>

          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8]">
            Private Hospitals &amp; Nursing Homes · Uttar Pradesh · Checked 30 Dec 2026
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-bold tracking-tight leading-[1.08]">
            Hospital Pharmacy PTR, PTC &amp; MRP Website Portal (UP)
          </h1>
          <p className="geo-summary text-base sm:text-xl text-white/75 leading-relaxed">
            Built specifically for hospital-attached and inpatient pharmacies in Uttar Pradesh facing
            inspection deadlines. Publish your drug licence, 24x7 multi-shift pharmacist roster,
            searchable PTR/PTC/MRP medicine ledger, and weekly Marg/Vyapar stock updates on your
            own custom <span className="font-mono text-white">.in</span> domain in 24 to 48 hours.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href={getWhatsAppUrl(
                'Hospital pharmacy website (PTR/PTC): our hospital is ___ in ___'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] hover:bg-[#1ebe5b] px-5 py-3 text-sm font-semibold text-[#06080F] transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              Request Live Hospital Preview on WhatsApp
            </a>
            <Link
              href="/tools/pharmacy-counter-qr-standee"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 hover:border-[#38BDF8]/60 px-5 py-3 text-sm font-semibold text-white transition-colors"
            >
              Free Counter QR Standee Tool <ArrowRight className="w-4 h-4 text-[#38BDF8]" />
            </Link>
          </div>

          <div className="rounded-2xl bg-amber-500/10 border border-amber-400/25 px-4 py-3 flex items-start gap-2.5 text-xs text-amber-200 leading-relaxed">
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-300" />
            <span>
              <strong>Legal &amp; Compliance Disclaimer:</strong> Vine B Digital is an independent
              MSME-registered private web agency ({SITE_CONFIG.udyamNumber}) in Ghaziabad. We are
              not affiliated with, endorsed by, or certified by UP FSDA or CDSCO. Confirm exact
              premises-specific PTR/PTC and QR obligations directly with your District Drug
              Inspector.
            </span>
          </div>
        </section>

        {/* Interactive Hospital Preview (Supports ?name=&city=) */}
        <section id="sample-portal" className="scroll-mt-24 space-y-5">
          <div className="max-w-3xl space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8]">
              Test Before Paying · Supports Instant Preview Links
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Interactive hospital indoor pharmacy preview
            </h2>
            <p className="text-sm text-white/70">
              Switch tabs to inspect the searchable PTR/PTC/MRP ledger, 24x7 pharmacist shift
              roster, and licence summary. Running a standalone retail chemist shop instead? View
              our{' '}
              <Link href="/start/medical-store-website" className="text-[#38BDF8] hover:underline">
                retail medical store website packages
              </Link>
              .
            </p>
          </div>

          <Suspense
            fallback={
              <div className="rounded-3xl bg-[#0B0E14] border border-white/10 p-10 text-center text-sm text-white/60">
                Loading interactive hospital pharmacy preview...
              </div>
            }
          >
            <HospitalPharmacySamplePreview />
          </Suspense>
        </section>

        {/* Retail vs Hospital Comparison Table */}
        <section className="space-y-5">
          <div className="max-w-2xl space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8]">
              Scope Clarity
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Hospital Pharmacy vs. Standalone Retail Store
            </h2>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#0B0E14]">
            <table className="w-full text-left text-sm min-w-[600px]">
              <thead className="bg-white/[0.04] font-mono text-[11px] uppercase tracking-wider text-white/65">
                <tr>
                  <th className="px-5 py-3.5">Disclosure Requirement</th>
                  <th className="px-5 py-3.5">Hospital Indoor Pharmacy</th>
                  <th className="px-5 py-3.5">Standalone Retail Chemist</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.08] text-white/80">
                <tr>
                  <td className="px-5 py-3.5 font-medium text-white">
                    Form 20 / 21 licence, entity name &amp; address
                  </td>
                  <td className="px-5 py-3.5 text-emerald-300">Required (zero login)</td>
                  <td className="px-5 py-3.5 text-emerald-300">Required (zero login)</td>
                </tr>
                <tr>
                  <td className="px-5 py-3.5 font-medium text-white">
                    Pharmacist name, UPPC Reg. &amp; consent photo
                  </td>
                  <td className="px-5 py-3.5">24x7 multi-shift roster</td>
                  <td className="px-5 py-3.5">Appointed pharmacist(s)</td>
                </tr>
                <tr>
                  <td className="px-5 py-3.5 font-medium text-white">
                    Medicine PTR, PTC &amp; MRP price list
                  </td>
                  <td className="px-5 py-3.5 text-amber-300 font-medium">
                    Reported required (show prominently)
                  </td>
                  <td className="px-5 py-3.5 text-white/65">
                    Disputed across summaries; hidden by default with optional toggle
                  </td>
                </tr>
                <tr>
                  <td className="px-5 py-3.5 font-medium text-white">
                    Weekly stock update + date stamp
                  </td>
                  <td className="px-5 py-3.5">Marg / Busy / Vyapar / Excel CSV</td>
                  <td className="px-5 py-3.5">Marg / Busy / Vyapar / Excel CSV</td>
                </tr>
                <tr>
                  <td className="px-5 py-3.5 font-medium text-white">
                    Online Rx checkout / medicine cart
                  </td>
                  <td className="px-5 py-3.5 text-white/65">No (disclosure only)</td>
                  <td className="px-5 py-3.5 text-white/65">No (disclosure only)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* 7-Module Vault (Honest Onboarding Framing) */}
        <section className="space-y-6">
          <div className="max-w-3xl space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8] inline-flex items-center gap-1.5">
              <ClipboardCheck className="w-4 h-4" /> Configured During 24-48h Onboarding
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Optional 7-module internal Compliance Vault (Tier 3 &amp; Tier 4)
            </h2>
            <p className="text-sm text-white/70 leading-relaxed">
              Protected behind role-based Owner and Pharmacist logins (no SMS OTP charges). Every
              export is labelled clearly as a printable inspection-ready digital record; keep bound
              physical registers wherever your District Drug Inspector mandates paper books.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {VAULT_MODULES.map((mod) => (
              <div
                key={mod.title}
                className="rounded-2xl bg-[#0B0E14] border border-white/10 p-5 space-y-2"
              >
                <h3 className="text-sm font-bold text-white">{mod.title}</h3>
                <p className="text-xs text-white/70 leading-relaxed">{mod.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Pricing */}
        <section className="space-y-6">
          <div className="max-w-2xl space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8]">
              Transparent INR Pricing · Zero SaaS Lock-In
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Hospital pharmacy website packages
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl bg-[#0B0E14] border border-white/15 p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#38BDF8]">
                    Hospital Compliance + Auth Vault
                  </span>
                  <span className="text-xs font-mono text-white/60">24-48 hours</span>
                </div>
                <p className="text-3xl font-bold font-mono tabular-nums">
                  ₹9,999 <span className="text-sm font-normal text-white/60">Year 1 setup</span>
                </p>
                <p className="text-xs text-emerald-300 font-medium">
                  Optional Year-2 AMC: ₹3,999 / year (hosting, backups &amp; sync support)
                </p>
                <ul className="space-y-2 text-sm text-white/80">
                  {[
                    'Year-1 .in domain registered in your hospital name (NIXI e-KYC guided)',
                    'Public zero-login PTR / PTC / MRP medicine ledger + salt search',
                    '24x7 multi-shift pharmacist roster with consent-photo slots',
                    'Marg / Busy / Vyapar / Excel CSV mapper + WhatsApp fallback',
                    'Role-based Owner & Pharmacist login + 7-module Vault configured on onboarding',
                    'Printable A4/A5 Dual-QR + official PvPI placeholder standee PDF',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#22D3EE] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <a
                href={getWhatsAppUrl(
                  'Hospital pharmacy website (₹9,999 Tier 3): our hospital is ___ in ___'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-white hover:bg-slate-100 px-4 py-3 text-xs font-bold text-[#06080F] transition-colors"
              >
                <MessageCircle className="w-4 h-4" /> Request ₹9,999 Hospital Setup
              </a>
            </div>

            <div className="rounded-2xl bg-[#0B0E14] border border-[#22D3EE]/40 p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#22D3EE]">
                    Flagship Portal + Local SEO &amp; GEO
                  </span>
                  <span className="text-xs font-mono text-white/60">3-5 working days</span>
                </div>
                <p className="text-3xl font-bold font-mono tabular-nums">
                  ₹14,999 <span className="text-sm font-normal text-white/60">Year 1 setup</span>
                </p>
                <p className="text-xs text-[#7DD3FC] font-medium inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5" /> Optional Year-2 AMC: ₹5,999 / year
                </p>
                <ul className="space-y-2 text-sm text-white/80">
                  {[
                    'Everything in the ₹9,999 Hospital Compliance + Auth Vault package',
                    'Pre-rendered static HTML for instant crawling by Google, Bing & AI engines',
                    'Interconnected Pharmacy, Pharmacist & Offer JSON-LD schema graph',
                    'Google Business Profile overhaul + WhatsApp link + 15 real photo checklist',
                    '15 consistent Indian local citations + trilingual patient FAQs',
                    'GSC, Bing Webmaster & IndexNow submission setup',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#22D3EE] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <a
                href={getWhatsAppUrl(
                  'Hospital pharmacy website (₹14,999 Flagship SEO/GEO): our hospital is ___ in ___'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#0891B2] hover:brightness-105 px-4 py-3 text-xs font-bold text-white transition-all"
              >
                <MessageCircle className="w-4 h-4" /> Request ₹14,999 Flagship Quote
              </a>
            </div>
          </div>

          <p className="text-xs text-white/55">
            Direct Business UPI / NEFT invoicing at 0% payment surcharge. Refund and pre-kickoff
            cancellation rules:{' '}
            <Link href="/refund-and-cancellation" className="text-[#38BDF8] hover:underline">
              Refund &amp; Cancellation Policy
            </Link>
            .
          </p>
        </section>

        <FaqAccordionSection
          id="faq"
          eyebrow="Hospital Compliance FAQs"
          title="Frequently Asked Questions"
          subtitle="PTR/PTC disclosure, 24x7 rosters, onboarding Vault scope, and ownership clarity."
          faqs={HOSPITAL_FAQS}
          className="border-t border-white/12 pt-14"
        />

        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start border-t border-white/12 pt-14">
          <ContactDirectColumn className="order-2 lg:order-1" />
          <div className="order-1 lg:order-2 lg:col-span-7 min-w-0 w-full">
            <GuidedProjectFunnel initialService="Website Development (Business & Custom Web)" />
          </div>
        </section>

        <div className="flex flex-wrap gap-3 text-xs pt-4 border-t border-white/10">
          <Link href="/start/medical-store-website" className="text-[#38BDF8] hover:underline">
            Standalone Retail Medical Store Website
          </Link>
          <span className="text-white/30">·</span>
          <Link href="/tools/pharmacy-counter-qr-standee" className="text-[#38BDF8] hover:underline">
            Free Dual-QR Standee Generator
          </Link>
          <span className="text-white/30">·</span>
          <Link href="/partners/pharmacy-website-referral" className="text-[#38BDF8] hover:underline">
            Partner Referral Program (15%)
          </Link>
          <span className="text-white/30">·</span>
          <Link href="/locations/ghaziabad" className="text-[#38BDF8] hover:underline">
            Ghaziabad Web Development
          </Link>
          <span className="text-white/30">·</span>
          <Link href="/locations/noida" className="text-[#38BDF8] hover:underline">
            Noida
          </Link>
          <span className="text-white/30">·</span>
          <Link href="/our-services" className="text-[#38BDF8] hover:underline">
            All Services
          </Link>
        </div>
      </div>
    </div>
  );
}

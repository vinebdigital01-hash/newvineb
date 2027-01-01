import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import PharmacyCsvValidatorClient from '@/components/PharmacyCsvValidatorClient';
import FaqAccordionSection from '@/components/FaqAccordionSection';
import { generateSEO } from '@/lib/seo';
import { SITE_CONFIG } from '@/lib/site-config';

const PAGE_PATH = '/tools/pharmacy-stock-csv-validator';

export const metadata: Metadata = generateSEO({
  title: 'Free Pharmacy Stock CSV Validator (Marg/Vyapar) | Vine B',
  description:
    'Browser-only Marg, Vyapar & Busy pharmacy stock CSV validator. Auto-map columns, merge duplicate batches, flag expired stock & PTR > MRP errors free.',
  path: PAGE_PATH,
  skipBrandSuffix: true,
  keywords: [
    'pharmacy stock csv validator',
    'marg erp csv converter website',
    'vyapar medical store stock csv',
    'up fsda pharmacy stock list format',
    'ptr ptc mrp csv cleaner',
    'busy pharmacy stock export cleaner',
  ],
});

const VALIDATOR_FAQS = [
  {
    question: 'Is my pharmacy stock CSV uploaded to Vine B Digital servers?',
    answer:
      'No. All CSV/TSV parsing, duplicate batch merging, expiry checks, and clean JSON/CSV exports execute strictly inside your own web browser. Zero stock files, rates, or supplier data leave your computer or phone.',
  },
  {
    question: 'Which billing software exports work with this validator?',
    answer:
      'Any comma-separated (CSV), tab-separated (TSV), or semicolon-separated export from Marg ERP, Vyapar, Busy, Medeil, or Excel works. The auto-mapper detects common column labels and lets you adjust mappings manually with dropdowns.',
  },
  {
    question: 'What errors does the tool catch before I publish a public stock list?',
    answer:
      'It flags expired batches, near-expiry items within 90 days, missing MRP fields, PTR or PTC greater than MRP anomalies, duplicate Item + Batch rows (with optional quantity summing), and MRP mismatches across duplicate batches.',
  },
  {
    question: 'Does validating a CSV guarantee UP FSDA compliance?',
    answer:
      'No. Vine B Digital is an independent MSME-registered web agency (UDYAM-UP-29-0208780), not affiliated with UP FSDA or CDSCO. Confirm exact public display fields and retention obligations directly with your District Drug Inspector.',
  },
] as const;

export default function PharmacyStockCsvValidatorPage() {
  const pageUrl = `${SITE_CONFIG.domain}${PAGE_PATH}`;

  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        '@id': `${pageUrl}#app`,
        name: 'Pharmacy Stock CSV Validator (Marg / Vyapar / Busy)',
        url: pageUrl,
        applicationCategory: 'UtilitiesApplication',
        operatingSystem: 'Any (Browser-based)',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'INR',
        },
        publisher: { '@id': `${SITE_CONFIG.domain}/#organization` },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${pageUrl}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_CONFIG.domain },
          { '@type': 'ListItem', position: 2, name: 'Free Tools', item: `${SITE_CONFIG.domain}/tools` },
          { '@type': 'ListItem', position: 3, name: 'Pharmacy CSV Validator', item: pageUrl },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        mainEntity: VALIDATOR_FAQS.map((item) => ({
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

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 space-y-14">
        <header className="max-w-3xl space-y-4">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs font-mono text-white/50"
          >
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link href="/tools" className="hover:text-white transition-colors">
              Free Tools
            </Link>
            <span>/</span>
            <span className="text-[#38BDF8]">Pharmacy Stock CSV Validator</span>
          </nav>

          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8]">
            Free Utility · No Login · Browser-Only
          </p>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.1]">
            Pharmacy Stock CSV Validator (Marg, Vyapar &amp; Busy)
          </h1>
          <p className="geo-summary text-sm sm:text-lg text-white/75 leading-relaxed">
            Clean your medical store or hospital pharmacy billing export right inside your browser.
            Auto-map columns, combine duplicate batches, flag expired stock or PTR &gt; MRP typos,
            and download website-ready CSV or JSON with zero server upload.
          </p>

          <div className="rounded-xl bg-[#0B0E14] border border-white/12 px-4 py-3 flex items-start gap-2.5 text-xs text-white/70">
            <ShieldCheck className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" />
            <span>
              <strong className="text-white">Independent Tool Disclaimer:</strong> Vine B Digital
              ({SITE_CONFIG.udyamNumber}) is an independent web agency, not affiliated with UP FSDA,
              CDSCO, Marg ERP, Vyapar, or Busy. Confirm required public fields with your District
              Drug Inspector.
            </span>
          </div>
        </header>

        <PharmacyCsvValidatorClient />

        <FaqAccordionSection
          id="faq"
          eyebrow="CSV Validator FAQs"
          title="Frequently Asked Questions"
          subtitle="Privacy, ERP compatibility, anomaly detection, and clean web export rules."
          faqs={VALIDATOR_FAQS}
          className="border-t border-white/12 pt-14"
        />

        <div className="flex flex-wrap items-center gap-4 text-xs border-t border-white/10 pt-6">
          <Link href="/tools/pharmacy-counter-qr-standee" className="text-[#38BDF8] hover:underline inline-flex items-center gap-1">
            Counter QR &amp; PvPI Standee <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <Link href="/start/medical-store-website" className="text-[#38BDF8] hover:underline">
            Retail Medical Store Websites
          </Link>
          <Link href="/start/hospital-pharmacy-website" className="text-[#38BDF8] hover:underline">
            Hospital Pharmacy PTR/PTC Portal
          </Link>
          <Link href="/blog/marg-erp-pharmacy-stock-export-website" className="text-[#38BDF8] hover:underline">
            Marg ERP Export Guide
          </Link>
          <Link href="/blog/how-to-verify-medical-store-licence-pvpi-up" className="text-[#38BDF8] hover:underline">
            Patient Licence &amp; PvPI Guide
          </Link>
        </div>
      </div>
    </div>
  );
}

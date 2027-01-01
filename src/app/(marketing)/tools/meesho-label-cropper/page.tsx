import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import LabelCropperClient from '@/components/LabelCropperClient';
import FaqAccordionSection from '@/components/FaqAccordionSection';
import { generateSEO } from '@/lib/seo';
import { SITE_CONFIG } from '@/lib/site-config';

const PAGE_PATH = '/tools/meesho-label-cropper';

export const metadata: Metadata = generateSEO({
  title: 'Free Meesho & Flipkart Label Cropper (PDF) | Vine B',
  description:
    'Crop Meesho & Flipkart A4 shipping label PDFs into 4x6 thermal labels right in your browser. Batch pages, split tax invoice, zero server upload.',
  path: PAGE_PATH,
  skipBrandSuffix: true,
  keywords: [
    'meesho label cropper free',
    'flipkart shipping label cropper pdf',
    'a4 to 4x6 thermal label cropper india',
    'meesho thermal printer label tool',
    'browser only pdf label cropper',
  ],
});

const CROPPER_FAQS = [
  {
    question: 'Are my customer shipping labels or invoices uploaded to any server?',
    answer:
      'No. All PDF reading, crop-box trimming, invoice splitting, and file export run strictly inside your browser memory using pdf-lib. Zero customer addresses, phone numbers, or invoices leave your computer.',
  },
  {
    question: 'Does this support multi-page batch PDFs from Meesho and Flipkart?',
    answer:
      'Yes. Upload a 10, 50, or 200-page label PDF exported from Meesho Supplier Panel or Flipkart Seller Hub; every page gets trimmed cleanly in a single output PDF download.',
  },
  {
    question: 'What if my marketplace changes label margins slightly?',
    answer:
      'Use the four Trim Margin sliders (Top, Bottom, Left, Right) and live A4 preview box to match any updated template layout before printing a bulk batch.',
  },
  {
    question: 'Can I keep the tax invoice too when printing thermal labels?',
    answer:
      'Yes. Tick "Also append bottom tax invoice as separate pages" to keep cropped shipping labels paired with invoice halves inside the same PDF.',
  },
] as const;

export default function MeeshoLabelCropperPage() {
  const pageUrl = `${SITE_CONFIG.domain}${PAGE_PATH}`;

  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        '@id': `${pageUrl}#app`,
        name: 'Meesho & Flipkart Shipping Label Cropper',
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
          { '@type': 'ListItem', position: 3, name: 'Shipping Label Cropper', item: pageUrl },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        mainEntity: CROPPER_FAQS.map((item) => ({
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
            <Link href="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <Link href="/tools" className="hover:text-white">Free Tools</Link>
            <span>/</span>
            <span className="text-[#38BDF8]">Shipping Label Cropper</span>
          </nav>

          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8]">
            Free Tool · No Login · Zero Server Upload
          </p>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.1]">
            Free Meesho &amp; Flipkart Shipping Label Cropper
          </h1>
          <p className="geo-summary text-sm sm:text-lg text-white/75 leading-relaxed">
            Trim A4 seller shipping label PDFs into clean 4x6 thermal labels right inside your
            browser. Supports multi-page batch PDFs, optional invoice splitting, and custom trim
            sliders with zero file uploads.
          </p>
        </header>

        <LabelCropperClient />

        <FaqAccordionSection
          id="faq"
          eyebrow="Label Cropper FAQs"
          title="Frequently Asked Questions"
          subtitle="Privacy, batch PDFs, custom margins, and thermal printer tips."
          faqs={CROPPER_FAQS}
          className="border-t border-white/12 pt-14"
        />

        <div className="flex flex-wrap items-center gap-4 text-xs border-t border-white/10 pt-6">
          <Link href="/tools/meesho-profit-calculator" className="text-[#38BDF8] hover:underline inline-flex items-center gap-1">
            Meesho Profit Calculator <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <Link href="/tools/flipkart-settlement-calculator" className="text-[#38BDF8] hover:underline">
            Flipkart Settlement Calculator
          </Link>
          <Link href="/tools/amazon-india-fee-calculator" className="text-[#38BDF8] hover:underline">
            Amazon India Fee Calculator
          </Link>
          <Link href="/start/marketplace-management" className="text-[#38BDF8] hover:underline">
            Marketplace Management
          </Link>
        </div>
      </div>
    </div>
  );
}

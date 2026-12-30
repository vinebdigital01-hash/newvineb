import type { Metadata } from 'next';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';
import { PharmacyStandeeGenerator } from '@/components/PharmacyStandeeGenerator';
import FaqAccordionSection from '@/components/FaqAccordionSection';
import { generateSEO } from '@/lib/seo';
import { SITE_CONFIG, getWhatsAppUrl } from '@/lib/site-config';

const PAGE_PATH = '/tools/pharmacy-counter-qr-standee';

export const metadata: Metadata = generateSEO({
  title: 'Free UP Pharmacy Counter QR & PvPI Standee | Vine B',
  description:
    'Free no-login generator for printable A4/A5 English & Hindi medical store counter QR posters with a separate official CDSCO PvPI 1800-180-3024 panel.',
  path: PAGE_PATH,
  skipBrandSuffix: true,
  keywords: [
    'medical store qr code poster generator',
    'pharmacy counter qr standee up fsda',
    'cdsco pvpi qr poster 1800-180-3024',
    'hospital pharmacy qr standee format',
    'free pharmacy qr code printable a4 a5',
  ],
});

const STANDEE_FAQS = [
  {
    question: 'Is this UP medical store counter QR standee generator really free?',
    answer:
      'Yes. This utility is 100% free with zero login, zero OTP, and zero watermarks required (you can even uncheck the tiny footer credit line). Everything runs locally inside your browser so your store details and images never upload to our servers.',
  },
  {
    question: 'Why does the CDSCO PvPI panel ask me to upload the official image instead of generating a QR?',
    answer:
      'The national Pharmacovigilance Programme of India (PvPI) Adverse Drug Reaction QR code (toll-free 1800-180-3024) must always remain the authentic graphic issued by IPC/CDSCO. To avoid broken or altered government QR codes, this tool never redraws it; you can upload the official graphic locally or paste the official sticker onto the reserved panel after printing.',
  },
  {
    question: 'Is the UP FSDA website QR code the same as the CDSCO PvPI QR code?',
    answer:
      'No. Your store website QR opens your own public page showing Form 20/21 drug licences, registered pharmacist details, and weekly updated stock (plus PTR/PTC/MRP for hospital pharmacies). The CDSCO PvPI QR is a separate central mandate (referenced in CDSCO circular dated November 20, 2025) strictly for reporting suspected medicine side effects via toll-free 1800-180-3024.',
  },
  {
    question: 'Should I print the QR code on bills or display it as a counter standee?',
    answer:
      'Reported inspection checks expect a clearly visible poster or acrylic standee at the billing counter showing both the large scannable QR code and your full website address underneath in readable text. Printing a tiny QR only on paper receipts is risky; confirm exact placement with your District Drug Inspector.',
  },
  {
    question: 'What if I do not have my own pharmacy website URL yet?',
    answer:
      'Do not laminate a WhatsApp catalog or Facebook link as a substitute for a public website, and avoid shared vendor subdomains that break your laminated QR if you switch providers. Use a custom .in domain registered in your own store name. You can inspect our retail and hospital website options starting from ₹4,999.',
  },
] as const;

export default function PharmacyCounterQrStandeePage() {
  const pageUrl = `${SITE_CONFIG.domain}${PAGE_PATH}`;

  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        '@id': `${pageUrl}#app`,
        name: 'Free UP Pharmacy Counter QR & PvPI Standee Generator',
        url: pageUrl,
        description:
          'Browser-only printable A4 and A5 English/Hindi counter QR poster generator for UP medical stores and hospital pharmacies, featuring a visually separated official CDSCO PvPI (1800-180-3024) graphic slot.',
        applicationCategory: 'UtilitiesApplication',
        operatingSystem: 'Web Browser',
        inLanguage: ['en-IN', 'hi-IN'],
        isAccessibleForFree: true,
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'INR',
        },
        author: { '@id': `${SITE_CONFIG.domain}/#localbusiness` },
        publisher: { '@id': `${SITE_CONFIG.domain}/#localbusiness` },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${pageUrl}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_CONFIG.domain },
          { '@type': 'ListItem', position: 2, name: 'Free Tools', item: `${SITE_CONFIG.domain}/tools` },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'Pharmacy Counter QR Standee',
            item: pageUrl,
          },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        mainEntity: STANDEE_FAQS.map((item) => ({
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
        <header className="max-w-4xl space-y-5 print:hidden">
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
            <span className="text-[#38BDF8]">Pharmacy Counter QR Standee</span>
          </nav>

          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8]">
            Free Utility · No Login · Browser-Only · Checked 30 Dec 2026
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight leading-[1.08]">
            Printable UP Pharmacy Counter QR &amp; PvPI Standee Generator
          </h1>
          <p className="geo-summary text-base sm:text-lg text-white/75 leading-relaxed">
            Create a clean, high-contrast A4 or A5 billing-counter poster for your retail medical
            store or hospital pharmacy in under 30 seconds. Generates your own store website QR
            code in English, Hindi, or bilingual layout alongside a clearly separated panel for the
            official CDSCO PvPI 1800-180-3024 graphic.
          </p>

          <div className="rounded-2xl bg-amber-500/10 border border-amber-400/25 px-4 py-3 flex items-start gap-2.5 text-xs text-amber-200 leading-relaxed">
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-300" />
            <span>
              <strong>Disclaimer:</strong> Vine B Digital is an independent MSME-registered private
              technology agency ({SITE_CONFIG.udyamNumber}) and is not affiliated with, endorsed
              by, or certified by UP FSDA, CDSCO, or any government department. Confirm
              premises-specific counter signage rules directly with your District Drug Inspector.
            </span>
          </div>
        </header>

        <PharmacyStandeeGenerator />

        {/* Pre-Lamination Checklist */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6 print:hidden">
          <div className="rounded-2xl bg-[#0B0E14] border border-white/10 p-6 space-y-4">
            <h2 className="text-xl font-bold tracking-tight">Before you laminate &amp; display</h2>
            <ul className="space-y-2.5 text-sm text-white/80">
              {[
                'Verify your store name matches your Form 20 / Form 21 licence spelling character-by-character',
                'Point the QR to your own custom domain (never a temporary vendor subdomain or WhatsApp link)',
                'Keep the official IPC/CDSCO PvPI QR in its separate panel alongside 1800-180-3024',
                'Test-scan the printed sheet on at least 2 smartphones over mobile data (4G/5G), not shop Wi-Fi',
                'Place the standee at eye level on the billing desk where patients can scan without asking',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#22D3EE] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl bg-[#0B0E14] border border-[#22D3EE]/30 p-6 flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#22D3EE] inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4" /> Need a Custom Domain Website?
              </p>
              <h2 className="text-xl font-bold tracking-tight">
                Launch your own UP medical store or hospital pharmacy portal
              </h2>
              <p className="text-sm text-white/75 leading-relaxed">
                Our Ghaziabad team builds public, zero-login retail chemist sites (from ₹4,999) and
                hospital pharmacy PTR/PTC/MRP portals (from ₹9,999) with Marg/Vyapar CSV stock
                updates and 100% domain ownership in your name.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={getWhatsAppUrl(
                  'Hi Vine B Digital, I used the free Pharmacy Counter QR Standee tool and need a website for my store: ___ in ___'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] hover:bg-[#1ebe5b] px-4 py-2.5 text-xs font-bold text-[#06080F] transition-colors"
              >
                <MessageCircle className="w-4 h-4" /> WhatsApp Free Sample
              </a>
              <Link
                href="/start/medical-store-website"
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 hover:border-[#38BDF8] px-4 py-2.5 text-xs font-semibold text-white transition-colors"
              >
                Retail Packages <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/start/hospital-pharmacy-website"
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 hover:border-[#38BDF8] px-4 py-2.5 text-xs font-semibold text-white transition-colors"
              >
                Hospital PTR/PTC <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </section>

        <div className="print:hidden">
          <FaqAccordionSection
            id="faq"
            eyebrow="Counter Signage FAQs"
            title="Frequently Asked Questions"
            subtitle="Honest clarity on counter QR posters, official CDSCO PvPI graphics, and printing."
            faqs={STANDEE_FAQS}
            className="border-t border-white/12 pt-14"
          />
        </div>

        <div className="flex flex-wrap gap-3 text-xs pt-4 border-t border-white/10 print:hidden">
          <Link href="/start/medical-store-website" className="text-[#38BDF8] hover:underline">
            UP Medical Store Website
          </Link>
          <span className="text-white/30">·</span>
          <Link href="/start/hospital-pharmacy-website" className="text-[#38BDF8] hover:underline">
            Hospital Pharmacy PTR/PTC Website
          </Link>
          <span className="text-white/30">·</span>
          <Link
            href="/blog/up-medical-store-website-fsda-order"
            className="text-[#38BDF8] hover:underline"
          >
            UP FSDA Order Guide (Hinglish)
          </Link>
          <span className="text-white/30">·</span>
          <Link href="/partners/pharmacy-website-referral" className="text-[#38BDF8] hover:underline">
            Partner Program (15% Referral)
          </Link>
          <span className="text-white/30">·</span>
          <Link href="/locations/ghaziabad" className="text-[#38BDF8] hover:underline">
            Ghaziabad HQ
          </Link>
        </div>
      </div>
    </div>
  );
}
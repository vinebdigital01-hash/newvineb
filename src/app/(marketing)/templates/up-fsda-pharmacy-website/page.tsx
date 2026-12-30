import type { Metadata } from 'next';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Code2,
  Layers,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';
import FaqAccordionSection from '@/components/FaqAccordionSection';
import { generateSEO } from '@/lib/seo';
import { SITE_CONFIG, getWhatsAppUrl } from '@/lib/site-config';

const PAGE_PATH = '/templates/up-fsda-pharmacy-website';

export const metadata: Metadata = generateSEO({
  title: 'UP FSDA Pharmacy Website Template (Dev) | Vine B',
  description:
    'Early-access self-hosted Quiet-Luxury UP pharmacy website template specs for agencies, freelance devs & DIY chemists. Request preview or partner options.',
  path: PAGE_PATH,
  skipBrandSuffix: true,
  keywords: [
    'up fsda pharmacy website template react',
    'medical store website source code india',
    'white label pharmacy website template',
    'wcag aaa pharmacy website template',
    'nextjs pharmacy website template up',
  ],
});

const TEMPLATE_FAQS = [
  {
    question: 'Is the ₹1,999 downloadable template ZIP available for instant checkout right now?',
    answer:
      'Not yet. We are finishing documentation, clean sample data, and checkout packaging so buyers receive a reliable developer build. Right now this page is Early Access / On Request via WhatsApp: we do not accept payment for an unpackaged ZIP.',
  },
  {
    question: 'Can agencies or freelancers request done-for-you fulfilment while the template finalizes?',
    answer:
      'Yes. You can refer UP retail medical stores or hospital pharmacies directly through our 15% same-day UPI referral partner program (/partners/pharmacy-website-referral), or message our dev desk on WhatsApp for white-label project scoping.',
  },
  {
    question: 'Will buyers own the domain and host sites on commercial-friendly infrastructure?',
    answer:
      'Yes. The self-hosted template architecture targets static-first edge deployment (for example Cloudflare Pages, which permits commercial client sites) with zero forced vendor subdomains, so every pharmacy client owns its own .in domain.',
  },
  {
    question: 'What happens if a DIY template buyer hits setup friction later?',
    answer:
      'Once launched, planned licensing includes a 7-day upgrade credit so buyers who prefer hands-on setup can apply the ₹1,999 template fee toward our managed retail or hospital onboarding package and pay strictly the difference.',
  },
  {
    question: 'Does the template include official CDSCO PvPI QR generation or government endorsement?',
    answer:
      'No. We never claim UP FSDA approval or redraw official IPC/CDSCO PvPI QR codes. Every layout reserves a visually separated slot for the official PvPI graphic alongside toll-free 1800-180-3024 and includes clear legal disclaimers.',
  },
] as const;

export default function PharmacyTemplateEarlyAccessPage() {
  const pageUrl = `${SITE_CONFIG.domain}${PAGE_PATH}`;

  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: 'UP FSDA Pharmacy Website Template (Dev) | Vine B',
        dateModified: '2026-12-30',
        isPartOf: { '@id': `${SITE_CONFIG.domain}/#website` },
        breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${pageUrl}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_CONFIG.domain },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'UP Pharmacy Website Template',
            item: pageUrl,
          },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        mainEntity: TEMPLATE_FAQS.map((item) => ({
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

      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 space-y-16">
        <header className="max-w-4xl space-y-5">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs font-mono text-white/50"
          >
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-[#38BDF8]">Pharmacy Website Template (Early Access)</span>
          </nav>

          <p className="inline-flex items-center gap-2 rounded-full bg-amber-500/15 border border-amber-400/30 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-amber-200">
            Early Access · On Request · Planned ₹1,999 Licence
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight leading-[1.08]">
            Quiet-Luxury UP Pharmacy Website Template for Developers &amp; Agencies
          </h1>
          <p className="geo-summary text-base sm:text-lg text-white/75 leading-relaxed">
            Built for freelance web developers, small agencies, and DIY tech-savvy medical store
            owners who want a clean, bilingual, high-contrast UP FSDA-ready public disclosure
            layout with zero shared-subdomain lock-in. Currently in final packaging: request early
            access on WhatsApp or inspect our live interactive retail and hospital previews today.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href={getWhatsAppUrl(
                'Early access request: ₹1,999 UP pharmacy website template (Agency / Dev / DIY)'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] hover:bg-[#1ebe5b] px-5 py-3 text-sm font-semibold text-[#06080F] transition-colors"
            >
              <MessageCircle className="w-4 h-4" /> Join Early Access on WhatsApp
            </a>
            <Link
              href="/start/hospital-pharmacy-website#sample-portal"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 hover:border-[#38BDF8]/60 px-5 py-3 text-sm font-semibold text-white transition-colors"
            >
              Inspect Live Hospital Sample <ArrowRight className="w-4 h-4 text-[#38BDF8]" />
            </Link>
          </div>

          <div className="rounded-2xl bg-amber-500/10 border border-amber-400/25 px-4 py-3 flex items-start gap-2.5 text-xs text-amber-200 leading-relaxed">
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-300" />
            <span>
              <strong>Honest Status Notice:</strong> Instant ZIP checkout is not live yet. We only
              collect payment once the packaged code, README, and deploy guide are ready to
              deliver. Vine B Digital ({SITE_CONFIG.udyamNumber}) is an independent private web
              agency, never claiming UP FSDA or CDSCO approval.
            </span>
          </div>
        </header>

        {/* Architecture & Included Specs */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              Icon: Code2,
              title: 'Clean Static-First Stack',
              items: [
                'React + Vite / Tailwind CSS frontend source',
                'Static deploy guide (Cloudflare Pages friendly)',
                'Fast mobile rendering budget for 4G/5G scans',
                'Zero backend server required for basic static stock JSON',
              ],
            },
            {
              Icon: Layers,
              title: 'Pharmacy Disclosure Layouts',
              items: [
                'Retail Form 20/21 licence & pharmacist profile view',
                'Hospital PTR / PTC / MRP ledger + 24x7 shift roster UI',
                'English & Hindi (Devanagari) language switcher',
                'High-contrast senior-friendly apothecary styling',
              ],
            },
            {
              Icon: ShieldCheck,
              title: 'Compliance Guardrails Built In',
              items: [
                'Retail PTR/PTC off by default with config toggle',
                'Zero unlicensed online Rx checkout or cart',
                'Separate slot for official CDSCO PvPI 1800-180-3024 graphic',
                'Sample CSV schema compatible with Marg / Busy / Vyapar',
              ],
            },
          ].map(({ Icon, title, items }) => (
            <div
              key={title}
              className="rounded-2xl bg-[#0B0E14] border border-white/10 p-6 space-y-4"
            >
              <span className="w-10 h-10 rounded-xl bg-white/[0.05] border border-white/10 flex items-center justify-center text-[#38BDF8]">
                <Icon className="w-5 h-5" />
              </span>
              <h2 className="text-lg font-bold text-white">{title}</h2>
              <ul className="space-y-2 text-xs text-white/75 leading-relaxed">
                {items.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#22D3EE] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        {/* Planned Tier Comparison Bridge */}
        <section className="rounded-2xl bg-[#0B0E14] border border-white/12 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#38BDF8]">
              Need It Live Today Without Coding?
            </p>
            <h2 className="text-2xl font-bold tracking-tight">
              Use our free QR tool or done-for-you packages right now
            </h2>
            <p className="text-sm text-white/75 leading-relaxed">
              Generate printable A4/A5 counter standees free today, download our synthetic Marg ERP
              sample CSV, or let our Ghaziabad engineering team launch your client site in 24 to 48
              hours with 15% referral payouts.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/tools/pharmacy-counter-qr-standee"
              className="inline-flex items-center gap-1.5 rounded-xl bg-white hover:bg-slate-100 px-4 py-2.5 text-xs font-bold text-[#06080F] transition-colors"
            >
              Free QR Standee Tool <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="/partners/pharmacy-website-referral"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 hover:border-[#38BDF8] px-4 py-2.5 text-xs font-semibold text-white transition-colors"
            >
              15% Partner Program <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <a
              href="/downloads/sample-pharmacy-stock-marg.csv"
              download
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 hover:border-[#38BDF8] px-4 py-2.5 text-xs font-semibold text-white transition-colors"
            >
              Sample Marg CSV
            </a>
          </div>
        </section>

        <FaqAccordionSection
          id="faq"
          eyebrow="Template FAQs"
          title="Frequently Asked Questions"
          subtitle="Early-access status, commercial hosting rules, planned upgrade credit, and compliance boundaries."
          faqs={TEMPLATE_FAQS}
          className="border-t border-white/12 pt-14"
        />

        <div className="flex flex-wrap gap-3 text-xs pt-4 border-t border-white/10">
          <Link href="/start/medical-store-website" className="text-[#38BDF8] hover:underline">
            Retail Medical Store Packages
          </Link>
          <span className="text-white/30">·</span>
          <Link href="/start/hospital-pharmacy-website" className="text-[#38BDF8] hover:underline">
            Hospital Pharmacy PTR/PTC Portal
          </Link>
          <span className="text-white/30">·</span>
          <Link
            href="/blog/marg-erp-pharmacy-stock-export-website"
            className="text-[#38BDF8] hover:underline"
          >
            Marg ERP CSV Guide
          </Link>
          <span className="text-white/30">·</span>
          <Link
            href="/blog/own-domain-vs-1999-subdomain-pharmacy-website"
            className="text-[#38BDF8] hover:underline"
          >
            Own Domain vs Subdomain Guide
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

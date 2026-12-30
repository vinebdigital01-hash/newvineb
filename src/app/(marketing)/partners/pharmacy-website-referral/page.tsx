import type { Metadata } from 'next';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Handshake,
  MessageCircle,
  Users,
  Wallet,
} from 'lucide-react';
import FaqAccordionSection from '@/components/FaqAccordionSection';
import { generateSEO } from '@/lib/seo';
import { SITE_CONFIG, getWhatsAppUrl } from '@/lib/site-config';

const PAGE_PATH = '/partners/pharmacy-website-referral';

export const metadata: Metadata = generateSEO({
  title: 'Pharmacy Website Referral Partner (15%) | Vine B',
  description:
    'Marg ERP, Vyapar, Busy dealers, Drug Licence consultants & agencies earn flat 15% same-day UPI referral payout on UP medical store & hospital websites.',
  path: PAGE_PATH,
  skipBrandSuffix: true,
  keywords: [
    'marg erp pharmacy website partner',
    'drug licence consultant referral commission up',
    'vyapar busy dealer pharmacy website program',
    'white label medical store website india',
    'up fsda website referral partner',
  ],
});

const PARTNER_TIERS = [
  {
    packageName: 'Retail Starter Template Setup',
    clientPrice: '₹4,999',
    commission: '₹750',
    bestFor: 'Small standalone Form 20/21 medical stores',
  },
  {
    packageName: 'Retail Basic Setup + Stock DB',
    clientPrice: '₹5,999',
    commission: '₹900',
    bestFor: 'Retail chemists wanting Marg/Vyapar CSV sync',
  },
  {
    packageName: 'Hospital Compliance + Auth Vault',
    clientPrice: '₹9,999',
    commission: '₹1,500',
    bestFor: 'Hospital indoor pharmacies (PTR/PTC/MRP + 24x7 roster)',
  },
  {
    packageName: 'Flagship Portal + Local SEO & GEO',
    clientPrice: '₹14,999',
    commission: '₹2,250',
    bestFor: 'High-volume pharmacies, nursing homes & chains',
  },
] as const;

const PARTNER_FAQS = [
  {
    question: 'Do we have to change or disturb our client billing software (Marg ERP, Busy, Vyapar)?',
    answer:
      'Never. We stay 100% ERP-neutral. Your client keeps billing inside your existing Marg ERP, Busy, Vyapar, or Tally setup and simply exports a weekly Excel/CSV stock file to publish on their website.',
  },
  {
    question: 'When and how is the 15% referral commission paid?',
    answer:
      'Once your referred client pays their project fee and receives their confirmed onboarding message, Vine B Digital transfers the flat 15% referral payout directly to your UPI ID or bank account on the same business day.',
  },
  {
    question: 'Who can join the pharmacy website referral program?',
    answer:
      'Marg ERP, Busy, Vyapar, and Tally dealers, Drug Licence consultants, local Chartered Accountants, hospital IT vendors, and freelance web designers or marketing agencies across Uttar Pradesh.',
  },
  {
    question: 'Can agencies or freelance developers buy a self-hosted template instead?',
    answer:
      'Yes. We are preparing a self-hosted Quiet-Luxury bilingual template licence for agencies and developers (early-access / on-request via WhatsApp right now). Message us to inspect the sample layout or discuss white-label fulfilment.',
  },
  {
    question: 'Can partners promise "UP FSDA government approval" to close clients?',
    answer:
      'No. All partners must represent Vine B Digital honestly as an independent MSME-registered private web agency (UDYAM-UP-29-0208780) with zero government affiliation or approved-vendor claim. Clients should always confirm premises-specific rules with their District Drug Inspector.',
  },
] as const;

export default function PharmacyPartnerReferralPage() {
  const pageUrl = `${SITE_CONFIG.domain}${PAGE_PATH}`;

  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: 'Pharmacy Website Referral Partner (15%) | Vine B',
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
            name: 'Pharmacy Referral Partners',
            item: pageUrl,
          },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        mainEntity: PARTNER_FAQS.map((item) => ({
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
            <span className="text-[#38BDF8]">Pharmacy Website Partner Program</span>
          </nav>

          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8]">
            For Marg / Vyapar / Busy Dealers, Drug Licence Consultants, CAs &amp; Agencies
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight leading-[1.08]">
            Earn flat 15% same-day UPI on every UP pharmacy website referral
          </h1>
          <p className="geo-summary text-base sm:text-lg text-white/75 leading-relaxed">
            Your medical store and hospital clients already ask how to publish their Form 20/21
            licence, pharmacist details, PTR/PTC prices, and weekly stock online. We fulfill
            everything remotely in 24 to 48 hours on the client&apos;s own <span className="font-mono text-white">.in</span> domain without ever touching your billing software.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href={getWhatsAppUrl(
                'Partner program (15% UP pharmacy referral): I am a ___ (Marg dealer / consultant / agency) in ___'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] hover:bg-[#1ebe5b] px-5 py-3 text-sm font-semibold text-[#06080F] transition-colors"
            >
              <MessageCircle className="w-4 h-4" /> Join Partner Program on WhatsApp
            </a>
            <Link
              href="/tools/pharmacy-counter-qr-standee"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 hover:border-[#38BDF8]/60 px-5 py-3 text-sm font-semibold text-white transition-colors"
            >
              Share Free QR Standee Tool <ArrowRight className="w-4 h-4 text-[#38BDF8]" />
            </Link>
          </div>
        </header>

        {/* 3-Step Flow */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              Icon: Users,
              step: 'STEP 01',
              title: 'Send 1 WhatsApp Intro',
              body: 'Share the chemist or hospital name + city. We send back a personalized preview link within minutes so you look sharp immediately.',
            },
            {
              Icon: Handshake,
              step: 'STEP 02',
              title: 'We Handle Setup & QR Poster',
              body: 'Zero tech work for you. Our Ghaziabad team maps their Marg/Vyapar/Busy CSV, connects their own domain, and sends their printable counter QR.',
            },
            {
              Icon: Wallet,
              step: 'STEP 03',
              title: 'Same-Day 15% UPI Payout',
              body: 'As soon as the client completes setup payment, we transfer flat 15% (₹750 to ₹2,250 per store) directly to your UPI ID with a clean summary.',
            },
          ].map(({ Icon, step, title, body }) => (
            <div
              key={step}
              className="rounded-2xl bg-[#0B0E14] border border-white/10 p-6 space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="w-10 h-10 rounded-xl bg-white/[0.05] border border-white/10 flex items-center justify-center text-[#38BDF8]">
                  <Icon className="w-5 h-5" />
                </span>
                <span className="font-mono text-[10px] text-white/50">{step}</span>
              </div>
              <h2 className="text-lg font-bold text-white">{title}</h2>
              <p className="text-sm text-white/70 leading-relaxed">{body}</p>
            </div>
          ))}
        </section>

        {/* Payout Table */}
        <section className="space-y-4">
          <div className="space-y-1.5">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8]">
              Transparent Commission Table
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Exact payout per closed client (Year 1 setup)
            </h2>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#0B0E14]">
            <table className="w-full text-left text-sm min-w-[580px]">
              <thead className="bg-white/[0.04] font-mono text-[11px] uppercase tracking-wider text-white/65">
                <tr>
                  <th className="px-5 py-3.5">Package</th>
                  <th className="px-5 py-3.5">Client Price</th>
                  <th className="px-5 py-3.5">Your 15% Payout</th>
                  <th className="px-5 py-3.5">Best Fit Client</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.08] text-white/80">
                {PARTNER_TIERS.map((row) => (
                  <tr key={row.packageName}>
                    <td className="px-5 py-3.5 font-semibold text-white">{row.packageName}</td>
                    <td className="px-5 py-3.5 font-mono tabular-nums">{row.clientPrice}</td>
                    <td className="px-5 py-3.5 font-mono tabular-nums font-bold text-emerald-300">
                      {row.commission}
                    </td>
                    <td className="px-5 py-3.5 text-white/70">{row.bestFor}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-white/55">
            Note: 100% ERP-neutral. Zero billing-software switching, zero client lock-in on shared
            subdomains, and optional white-label/agency template early access available on request.
          </p>
        </section>

        {/* Ethical Partner Code */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-2xl bg-[#0B0E14] border border-white/10 p-6 space-y-3">
            <h2 className="text-xl font-bold tracking-tight">Why partners prefer Vine B Digital</h2>
            <ul className="space-y-2.5 text-sm text-white/80">
              {[
                'Your Marg / Vyapar / Busy billing relationship stays 100% untouched',
                'Domains registered in your client name so printed counter QRs never break',
                'Honest legal positioning protects your reputation with cautious hospital directors',
                'Free printable Dual-QR standee tool you can share directly with every chemist',
              ].map((line) => (
                <li key={line} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#22D3EE] shrink-0 mt-0.5" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl bg-amber-500/10 border border-amber-400/25 p-6 space-y-3">
            <div className="flex items-start gap-2.5">
              <AlertTriangle className="w-5 h-5 text-amber-300 shrink-0 mt-0.5" />
              <div className="space-y-2">
                <h2 className="text-lg font-bold text-amber-100">Partner Representation Rule</h2>
                <p className="text-sm text-amber-100/85 leading-relaxed">
                  Never tell clients that any website vendor is &ldquo;UP FSDA approved&rdquo; or
                  &ldquo;government certified.&rdquo; Vine B Digital is an independent MSME-registered
                  private agency ({SITE_CONFIG.udyamNumber}) based in Patel Nagar 2nd, Ghaziabad.
                  Every pharmacy should confirm premises-level obligations directly with its
                  District Drug Inspector.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Agency / Dev Callout */}
        <section className="rounded-2xl bg-[#0B0E14] border border-[#22D3EE]/30 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#38BDF8]">
              For Web Agencies &amp; Freelance Developers
            </p>
            <h2 className="text-2xl font-bold tracking-tight">
              Need a developer-ready pharmacy template or fulfilment backup?
            </h2>
            <p className="text-sm text-white/75 leading-relaxed">
              Send us your requirement on WhatsApp to request early access to our self-hosted
              template (on request while packaging finalizes) or outsource UP hospital PTR/PTC
              builds directly to our Ghaziabad engineering team.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href={getWhatsAppUrl(
                'Agency / Developer inquiry: UP pharmacy template or white-label fulfilment'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-white hover:bg-slate-100 px-5 py-3 text-xs font-bold text-[#06080F] transition-colors"
            >
              <MessageCircle className="w-4 h-4" /> Message Dev Desk
            </a>
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 hover:border-[#38BDF8] px-5 py-3 text-xs font-semibold text-white transition-colors"
            >
              15 Live Demos <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </section>

        <FaqAccordionSection
          id="faq"
          eyebrow="Partner Program FAQs"
          title="Frequently Asked Questions"
          subtitle="Commission timing, ERP neutrality, template early access, and honest compliance rules."
          faqs={PARTNER_FAQS}
          className="border-t border-white/12 pt-14"
        />

        <div className="flex flex-wrap gap-3 text-xs pt-4 border-t border-white/10">
          <Link href="/start/medical-store-website" className="text-[#38BDF8] hover:underline">
            UP Medical Store Website
          </Link>
          <span className="text-white/30">·</span>
          <Link href="/start/hospital-pharmacy-website" className="text-[#38BDF8] hover:underline">
            Hospital Pharmacy PTR/PTC Website
          </Link>
          <span className="text-white/30">·</span>
          <Link href="/tools/pharmacy-counter-qr-standee" className="text-[#38BDF8] hover:underline">
            Free Dual-QR Standee Generator
          </Link>
          <span className="text-white/30">·</span>
          <Link href="/locations/ghaziabad" className="text-[#38BDF8] hover:underline">
            Ghaziabad HQ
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

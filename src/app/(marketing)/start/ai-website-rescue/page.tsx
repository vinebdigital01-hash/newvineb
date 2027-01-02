import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  KeyRound,
  Layers,
  Lock,
  SearchCheck,
  ShieldCheck,
  Wrench,
  XCircle,
} from 'lucide-react';
import FaqAccordionSection from '@/components/FaqAccordionSection';
import { RescueBlufBox } from '@/components/rescue/RescueBlufBox';
import { WhatsAppRescueCta } from '@/components/rescue/WhatsAppRescueCta';
import { HonestProofStrip } from '@/components/rescue/HonestProofStrip';
import { RESCUE_TIERS, AI_PRICING_META } from '@/data/ai-builder-pricing-2027';
import { generateSEO } from '@/lib/seo';
import { SITE_CONFIG } from '@/lib/site-config';

const PAGE_PATH = '/start/ai-website-rescue';

export const metadata: Metadata = generateSEO({
  title: 'AI Website Fix & Custom Domain Rescue (₹6,999) | Vine B',
  description:
    'Fix Lovable, v0, Google AI Studio, Antigravity custom domains, Razorpay rejections, Vercel Hobby 503 pauses & developer domain lockouts. Written INR scope.',
  path: PAGE_PATH,
  skipBrandSuffix: true,
  keywords: [
    'AI website fix India',
    'Lovable custom domain setup India',
    'Google AI Studio custom domain fix',
    'Antigravity website live service',
    'Razorpay website verification fix India',
    'domain developer lockout rescue India',
    'Vercel Hobby commercial pause fix',
  ],
});

const RESCUE_PROBLEMS = [
  {
    icon: Layers,
    title: 'AI Builder Custom Domains',
    detail:
      'Lovable, v0, Google AI Studio, and Antigravity builds stuck on .ai.studio, .cloud.run, or lovable.app subdomains or billing walls. Clean GitHub export to your own .in/.com + free SSL.',
    href: '/start/website-development',
    hrefLabel: 'View Website Scope',
  },
  {
    icon: AlertTriangle,
    title: 'Vercel Hobby 503 Pauses',
    detail:
      'Commercial business websites deployed on Vercel Hobby face 503 DEPLOYMENT_PAUSED risk under commercial ToS. Move safely to commercial-permitted hosting or Vercel Pro.',
    href: '/our-services',
    hrefLabel: 'See Hosting Options',
  },
  {
    icon: ShieldCheck,
    title: 'Razorpay Live-Key Rejections',
    detail:
      'Signup completed without policies, then live API keys stayed locked. We wire all 6 mandatory live pages (About, Contact matching KYC, INR Pricing, Terms, Privacy + DPDP, Refund) and test checkout.',
    href: '/start/shopify-ecommerce',
    hrefLabel: 'E-Commerce Setup',
  },
  {
    icon: KeyRound,
    title: 'Developer Domain Lockouts',
    detail:
      'Domain registered in a former developer account, missing EPP auth code, or inflated ₹10,000+ renewal bills. Honest WHOIS triage, written notice kit, or clean fresh-domain rebuild.',
    href: '/blog/domain-developer-ke-naam-par-hai-wapas-kaise-lein',
    hrefLabel: 'Read 5-Step Recovery Guide',
  },
  {
    icon: Wrench,
    title: 'Wix, Framer & Hostinger Exits',
    detail:
      'Escaping ₹449/mo Hostinger renewal cliffs, Wix lock-in, or Framer runtime fees with 1-to-1 301/308 redirect mapping, image extraction, and MX email protection.',
    href: '/blog/wordpress-to-nextjs-migration-delhi-ncr',
    hrefLabel: 'Migration Checklist',
  },
  {
    icon: SearchCheck,
    title: 'Dead .business.site & Indexing',
    detail:
      'Google retired .business.site pages in 2024, leaving broken GBP links, ads, and print QR codes. Replace with a fast, indexable own-domain starter website in 5 to 7 business days.',
    href: '/start/google-business-profile',
    hrefLabel: 'GBP & Maps Setup',
  },
] as const;

const SPRINT_INCLUDES = [
  'Deploy already clean exported code (Lovable / v0 / AI Studio / Antigravity) to your custom domain + SSL',
  'Wire direct WhatsApp CTA + working contact form email alert',
  'Add up to 6 standard Razorpay verification policy pages (content reviewed by you)',
  'Verify Google Search Console + submit sitemap.xml + basic canonical check',
  'Written 5-hour delivery cap, 3 to 5 business days, 100% ownership in your accounts',
] as const;

const SPRINT_EXCLUDES = [
  'No visual redesigns or rewriting messy/broken AI spaghetti components',
  'No complex Supabase auth, multi-role DB debugging, or custom SaaS features',
  'No copywriting from scratch or legal INDRP/UDRP filings',
  'No guarantee of Razorpay KYC approval or Google #1 rankings',
] as const;

const RESCUE_FAQS = [
  {
    question: 'Kya meri Lovable ya Google AI Studio site ₹6,999 mein live ho jayegi?',
    answer:
      'Agar aapka exported code clean hai aur sirf custom domain, SSL, WhatsApp/form alert, Razorpay 6 policy pages, ya Search Console setup bacha hai, toh ₹6,999 Finishing Sprint (5-hour cap, 3 to 5 business days) fit karta hai. Agar layout broken hai, database/auth errors hain, ya spaghetti code rewrite chahiye, toh honest 5-min check mein hi ₹9,999 Starter ya ₹14,999 clean Next.js rebuild suggest kar dete hain.',
  },
  {
    question: 'Fix karwayein ya naya Next.js website banwayein, kaise pata chalega?',
    answer:
      'Tier 0 Free 5-Minute Check mein hum aapka live URL ya GitHub export dekhte hain (View-Source HTML, mobile load, SSL/DNS, site: index). Uske baad 4 working hours mein 3-bullet WhatsApp verdict milta hai: clean code ho toh Tier 1 (₹6,999), broken/lock-in ho toh Tier 2 (₹9,999 3-page) ya Tier 3 (₹14,999 5 to 8 page).',
  },
  {
    question: 'Domain aur source code kiske naam par rahega?',
    answer:
      '100% aapke naam par. Domain aapke apne GoDaddy/Hostinger/BigRock account mein, hosting/Cloudflare aapke email par, aur GitHub source code aapke ownership mein deliver hota hai. Zero agency lock-in.',
  },
  {
    question: 'Kya aap Ghaziabad ke bahar Chandigarh aur pan-India mein kaam karte hain?',
    answer:
      'Haan. Hamara registered HQ Patel Nagar 2nd, Ghaziabad (MSME: UDYAM-UP-29-0208780) hai. Hum Delhi NCR mein in-person meetings karte hain, Chandigarh Tricity ko remotely serve karte hain with planned in-person visits, aur pan-India clients ke liye 100% digital onboarding + Git handover karte hain.',
  },
  {
    question: 'Delivery kitne din mein milti hai aur payment kaise hoti hai?',
    answer:
      'Tier 1 Finishing Sprint 3 to 5 business days, Tier 2 Starter Rebuild 5 to 7 business days, aur Tier 3 Full Business Website 7 to 14 business days. Formal INR digital invoice ke saath UPI/Bank/Card payment accepted (50% advance, 50% on delivery for custom builds; approved pre-kickoff cancellations refunded in 5 to 7 working days).',
  },
] as const;

export default function AiWebsiteRescuePage() {
  const pageUrl = `${SITE_CONFIG.domain}${PAGE_PATH}`;

  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: 'AI Website Fix & Custom Domain Rescue (₹6,999) | Vine B',
        dateModified: AI_PRICING_META.lastVerified,
        isPartOf: { '@id': `${SITE_CONFIG.domain}/#website` },
        breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
        speakable: {
          '@type': 'SpeakableSpecification',
          cssSelector: ['h1', '.geo-summary'],
        },
      },
      {
        '@type': 'Service',
        '@id': `${pageUrl}#service`,
        name: 'AI Website Fix, Custom Domain Setup & Migration Rescue',
        provider: { '@id': `${SITE_CONFIG.domain}/#localbusiness` },
        areaServed: ['Ghaziabad', 'Delhi NCR', 'Chandigarh Tricity', 'India'],
        url: pageUrl,
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Website Rescue & Rebuild Packages (INR)',
          itemListElement: [
            {
              '@type': 'Offer',
              name: 'AI Website Finishing Sprint (5-hr cap)',
              price: 6999,
              priceCurrency: 'INR',
              url: pageUrl,
            },
            {
              '@type': 'Offer',
              name: 'Local / Rescue Starter Site (3-page Next.js, 7-hr cap)',
              price: 9999,
              priceCurrency: 'INR',
              url: pageUrl,
            },
            {
              '@type': 'Offer',
              name: 'Full Business Next.js Website (5 to 8 pages, 12-hr cap)',
              price: 14999,
              priceCurrency: 'INR',
              url: pageUrl,
            },
          ],
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${pageUrl}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_CONFIG.domain },
          { '@type': 'ListItem', position: 2, name: 'Start', item: `${SITE_CONFIG.domain}/start` },
          { '@type': 'ListItem', position: 3, name: 'AI Website Rescue', item: pageUrl },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        mainEntity: RESCUE_FAQS.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: { '@type': 'Answer', text: f.answer },
        })),
      },
    ],
  };

  return (
    <main className="bg-[#06080F] text-white min-h-screen pt-28 sm:pt-36 pb-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schemaGraph).replace(/</g, '\\u003c'),
        }}
      />

      <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-16">
        {/* Breadcrumb + Hero */}
        <section className="space-y-7 max-w-4xl">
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
            <span className="text-[#38BDF8]">AI Website Rescue</span>
          </nav>

          <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono">
            <span className="px-3 py-1 rounded-full bg-[#38BDF8]/12 border border-[#38BDF8]/30 text-[#38BDF8]">
              Fixed INR Scope · Written Hour Caps
            </span>
            <span className="px-3 py-1 rounded-full bg-white/5 border border-white/12 text-white/75">
              100% Client Domain &amp; Code Ownership
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.12] text-white">
            AI Website Bani Hai Par Live, Rank Ya Convert Nahi Ho Rahi? Fixed-Price Rescue (₹6,999 Se)
          </h1>

          <RescueBlufBox
            label="Direct Answer · How Rescue Pricing Works"
            summary="Clean AI-built websites (Lovable, v0, Google AI Studio, Antigravity) blocked at custom domain, SSL, WhatsApp/form alerts, or Razorpay live-key pages qualify for our ₹6,999 Finishing Sprint (5-hr cap, 3 to 5 days). Broken layouts, developer lockouts, or dead .business.site links route cleanly to a ₹9,999 3-page Next.js starter or ₹14,999 full 5 to 8 page rebuild, with 100% ownership in your accounts."
            lastVerified={AI_PRICING_META.lastVerifiedLabel}
            note="Based in Patel Nagar 2nd, Ghaziabad (MSME: UDYAM-UP-29-0208780). Serving Delhi NCR, Chandigarh Tricity remotely with planned in-person visits, and pan-India."
          />

          <WhatsAppRescueCta
            refTag="RESCUE-HUB"
            tierHint="₹6,999 Finishing Sprint / ₹9,999 Starter / ₹14,999 Full Rebuild"
            heading="Start With a Free 5-Minute Fix vs Rebuild Check"
            description="Send your URL, AI builder name, or Razorpay/domain error screenshot (hide PAN, bank & passwords). Receive a crisp 3-bullet verdict on WhatsApp within 4 working hours."
            buttonLabel="Request Free 5-Min Check on WhatsApp"
          />
        </section>

        {/* 7-Tier Offer Ladder */}
        <section className="space-y-5 border-t border-white/10 pt-12">
          <div className="space-y-2 max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#38BDF8]">
              Complete 7-Tier Rescue &amp; Growth Ladder
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Transparent INR Pricing With Hard Delivery Caps
            </h2>
            <p className="text-sm sm:text-base text-slate-400">
              Clear boundaries protect your timeline and keep quality sharp. Every project starts with Tier 0 triage so you never overpay for a fix or under-scope a rebuild.
            </p>
          </div>

          <div className="overflow-x-auto rounded-xl border border-white/12 bg-[#0B0E14]">
            <table className="w-full text-left border-collapse text-sm min-w-[700px]">
              <thead>
                <tr className="border-b border-white/12 bg-[#0F141F]">
                  <th className="py-3.5 px-4 font-mono text-[11px] uppercase tracking-wider text-[#38BDF8]">Tier</th>
                  <th className="py-3.5 px-4 font-mono text-[11px] uppercase tracking-wider text-[#38BDF8]">Price (INR)</th>
                  <th className="py-3.5 px-4 font-mono text-[11px] uppercase tracking-wider text-[#38BDF8]">Cap</th>
                  <th className="py-3.5 px-4 font-mono text-[11px] uppercase tracking-wider text-[#38BDF8]">Included Scope</th>
                  <th className="py-3.5 px-4 font-mono text-[11px] uppercase tracking-wider text-[#38BDF8]">Excluded</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {RESCUE_TIERS.map((t) => (
                  <tr key={t.tier} className="hover:bg-white/[0.02] transition-colors align-top">
                    <td className="py-3.5 px-4">
                      <span className="font-mono text-[10px] uppercase text-[#38BDF8] block">{t.tier}</span>
                      <span className="font-semibold text-white">{t.name}</span>
                    </td>
                    <td className="py-3.5 px-4 font-mono font-semibold text-emerald-400 whitespace-nowrap">
                      {t.priceInr}
                    </td>
                    <td className="py-3.5 px-4 text-xs text-slate-300 whitespace-nowrap">{t.cap}</td>
                    <td className="py-3.5 px-4 text-xs sm:text-sm text-slate-300 leading-relaxed">{t.summary}</td>
                    <td className="py-3.5 px-4 text-xs text-slate-400 leading-relaxed">{t.excludes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-[11px] text-white/50">
            Pricing verified {AI_PRICING_META.lastVerifiedLabel}. GST invoicing and optional backend VPS/managed hosting billed transparently where required.
          </p>
        </section>

        {/* 6 Weekly Rescue Problems */}
        <section className="space-y-6 border-t border-white/10 pt-12">
          <div className="space-y-2 max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#38BDF8]">
              Common Emergency Blockers
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              6 Problems We Rescue Every Week
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {RESCUE_PROBLEMS.map((p) => {
              const Icon = p.icon;
              return (
                <div
                  key={p.title}
                  className="rounded-xl border border-white/12 bg-[#0B0E14] p-5 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2.5">
                    <span className="w-9 h-9 rounded-lg bg-[#38BDF8]/12 border border-[#38BDF8]/25 inline-flex items-center justify-center text-[#38BDF8]">
                      <Icon className="w-4 h-4" />
                    </span>
                    <h3 className="text-base font-bold text-white">{p.title}</h3>
                    <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">{p.detail}</p>
                  </div>
                  <Link
                    href={p.href}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#38BDF8] hover:text-white transition-colors"
                  >
                    {p.hrefLabel} <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              );
            })}
          </div>
        </section>

        {/* Written Scope Boundaries for ₹6,999 Sprint */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-5 border-t border-white/10 pt-12">
          <div className="rounded-xl border border-emerald-500/25 bg-[#0B1214] p-6 space-y-4">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              ₹6,999 Finishing Sprint Includes
            </h2>
            <ul className="space-y-2.5 text-sm text-slate-300 leading-relaxed">
              {SPRINT_INCLUDES.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-rose-500/25 bg-[#120C0E] p-6 space-y-4">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <XCircle className="w-5 h-5 text-rose-400" />
              Excluded (Routes to ₹9,999 / ₹14,999)
            </h2>
            <ul className="space-y-2.5 text-sm text-slate-300 leading-relaxed">
              {SPRINT_EXCLUDES.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <XCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Honest Proof Strip */}
        <section className="space-y-5 border-t border-white/10 pt-12">
          <div className="space-y-2 max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#38BDF8]">
              Strict Honest Proof Protocol
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              4 Live Client Builds, Separate From GBP Clients &amp; Demos
            </h2>
          </div>
          <HonestProofStrip />
        </section>

        {/* 3-Step Workflow */}
        <section className="space-y-6 border-t border-white/10 pt-12">
          <div className="space-y-2 max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#38BDF8]">
              Zero-Friction Delivery
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              3-Step Rescue Workflow
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              {
                step: '01',
                title: 'Free 5-Min Check (₹0)',
                desc: 'Share URL, platform, or error screenshot on WhatsApp with [REF:RESCUE-HUB]. We run a quick HTML, DNS, SSL, and index glance.',
              },
              {
                step: '02',
                title: 'Written INR Scope & Cap',
                desc: 'Within 4 working hours, get a crisp 3-bullet verdict assigning Tier 1 (₹6,999), Tier 2 (₹9,999), Tier 3 (₹14,999), or Tier 4 Migration.',
              },
              {
                step: '03',
                title: '100% Ownership Handover',
                desc: 'Domain stays in your registrar, code in your GitHub, Search Console & Razorpay under your primary email. Zero agency lock-in.',
              },
            ].map((s) => (
              <div key={s.step} className="rounded-xl border border-white/12 bg-[#0B0E14] p-5 space-y-2">
                <span className="font-mono text-xs text-[#38BDF8] font-bold">STEP {s.step}</span>
                <h3 className="text-base font-bold text-white">{s.title}</h3>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* FAQs (Single-column site-standard accordion) */}
        <section className="border-t border-white/10 pt-12">
          <FaqAccordionSection
            eyebrow="Questions & Answers"
            title="AI Website Rescue FAQs"
            faqs={RESCUE_FAQS}
          />
        </section>

        {/* Legal / Nominative Fair Use + Final Internal Links */}
        <section className="rounded-xl border border-white/12 bg-[#0B0E14] p-6 sm:p-8 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="font-mono text-[11px] uppercase tracking-wider text-white/55 flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-[#38BDF8]" /> Registered Agency · Zero Lock-In
              </p>
              <h3 className="text-xl font-bold text-white">Ready to rescue or launch cleanly?</h3>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/locations/ghaziabad"
                className="px-4 py-2.5 rounded-xl border border-white/15 hover:border-white/35 text-xs sm:text-sm text-white transition-colors"
              >
                Ghaziabad HQ
              </Link>
              <Link
                href="/locations/chandigarh"
                className="px-4 py-2.5 rounded-xl border border-white/15 hover:border-white/35 text-xs sm:text-sm text-white transition-colors"
              >
                Chandigarh (Remote)
              </Link>
              <Link
                href="/contact-us/call"
                className="px-4 py-2.5 rounded-xl bg-white hover:bg-slate-200 text-[#06080F] text-xs sm:text-sm font-semibold transition-colors"
              >
                Book 45-Min Call
              </Link>
            </div>
          </div>
          <p className="text-[11px] text-white/45 leading-relaxed border-t border-white/10 pt-4">
            Nominative Fair Use Disclaimer: References to third-party platforms (Lovable, v0, Vercel, Google AI Studio, Antigravity, Firebase Studio, Wix, Framer, Hostinger, WordPress, Razorpay) are purely descriptive for technical migration, pricing comparison, and troubleshooting. Vine B Digital is an independent agency not affiliated with, endorsed by, or authorized by any third-party platform. Final payment gateway KYC approvals and search rankings remain solely with those platforms.
          </p>
        </section>
      </div>
    </main>
  );
}

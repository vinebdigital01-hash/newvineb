import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  Layers,
  MapPin,
  Palette,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import { BreadcrumbStructuredData, FAQStructuredData } from '@/components/StructuredData';
import { generateSEO } from '@/lib/seo';
import { SITE_CONFIG } from '@/lib/site-config';

const PAGE_PATH = '/case-studies/real-estate-website-ghaziabad';
const LAST_UPDATED = '2026-12-08';

export const metadata: Metadata = generateSEO({
  title: 'Real Estate Website Case Study Ghaziabad: Maa Kali Property Solution',
  description:
    'How Vine B Digital engineered a responsive Crossings Republik & NH-24 Ghaziabad real estate platform (Maa Kali Property Solution) with 3-unit comparison, UP Stamp Duty calculator, RERA legal checklists, and conversion-focused UI.',
  path: PAGE_PATH,
  keywords: [
    'real estate website development ghaziabad',
    'property dealer website crossings republik ghaziabad',
    'real estate web design ghaziabad',
    'maa kali property solution case study',
    'real estate conversion optimization india',
    'vine b digital ghaziabad',
  ],
});

const COMPARISON_ROWS = [
  {
    capability: 'Listing Authenticity',
    localBroker: 'Outdated or sold listings stay live',
    bigPortals: 'Duplicate listings and low-price clickbait',
    maaKali: 'Curated single-source inventory with Reference Code & UP RERA ID',
  },
  {
    capability: 'Lead Privacy',
    localBroker: 'Basic contact form with no unit context',
    bigPortals: 'One click sells buyer phone number to 20+ brokers',
    maaKali: 'Direct inquiry routed to Panchsheel Square / Ajnara Arcade desk with zero spam',
  },
  {
    capability: 'Property Comparison',
    localBroker: 'Not possible (buyers take screenshots)',
    bigPortals: 'Buried inside complex or paid filters',
    maaKali: 'Built-in 3-unit side-by-side spec & rate/sq.ft. comparison matrix',
  },
  {
    capability: 'UP / Ghaziabad Stamp Duty',
    localBroker: 'Not available',
    bigPortals: 'Generic all-India EMI tool only',
    maaKali: 'Built-in UP Stamp Duty Calculator with Female (6%), Joint (6.5%), Male (7%) tiers',
  },
  {
    capability: 'Per-Unit Mortgage Tool',
    localBroker: 'Not available',
    bigPortals: 'Redirects to external loan aggregators',
    maaKali: 'Live EMI slider on every property page pre-loaded with that flat price',
  },
  {
    capability: 'Room Dimensions & Legal Check',
    localBroker: 'Requires phone call for every detail',
    bigPortals: 'Missing or broker dependent',
    maaKali: 'Dedicated Room Schedule table + 12-Yr Title/NOC checklist per unit',
  },
  {
    capability: 'Printable / Shareable Dossier',
    localBroker: 'Not available',
    bigPortals: 'Prints cluttered ads and sidebars',
    maaKali: 'Clean Print Dossier mode removing chrome for pure property fact-sheets',
  },
  {
    capability: 'Society Benchmarking',
    localBroker: 'Not available',
    bigPortals: 'Scattered unverified reviews',
    maaKali: 'Crossings Republik 5-Society Benchmark (avg rate/sq.ft. + rental yield + 1-click filter)',
  },
  {
    capability: 'Client Proof & Reviews',
    localBroker: 'Static unverified 5-star text',
    bigPortals: 'Anonymous unverified reviews',
    maaKali: 'Context -> Action -> Verified Deal Metric format + live client review submission',
  },
  {
    capability: 'Seller & Tenant Onboarding',
    localBroker: 'Only a generic "Call us" link',
    bigPortals: 'Paid listing upsells',
    maaKali: 'Dedicated List Property tab with sell/rent details and verification workflow',
  },
];

const REAL_ESTATE_FAQS = [
  {
    question: 'What makes a high-converting real estate website in Ghaziabad and Crossings Republik?',
    answer:
      'A high-converting Ghaziabad real estate website replaces vague "3 BHK for Sale" cards with unit-level due diligence: Reference Code, UP RERA ID, Super vs. Carpet area efficiency, room-by-room dimensions, 12-year non-encumbrance checks, approved banks (SBI, HDFC, ICICI, Axis), and Ghaziabad-specific UP Stamp Duty math before the buyer books a site visit.',
  },
  {
    question: 'How does user behavior and color psychology impact real estate website conversions?',
    answer:
      'Homebuyers and NRI landlords compare high-ticket assets over multiple sessions on mobile. High-contrast editorial typography, trust-anchored dark/slate and gold/cyan accents, zero-spam direct desk routing, and persistent localStorage shortlists reduce decision anxiety and keep buyers on your own domain instead of returning to 99acres or Magicbricks.',
  },
  {
    question: 'Does the Maa Kali Property website work smoothly on mobile phones and tablets?',
    answer:
      'Yes. The platform is engineered as a responsive multi-device web application across smartphones, foldables, tablets, and desktops so families, IT professionals along NH-24, and NRI owners can filter, compare 3 units side-by-side, calculate EMIs, and book site visits 24/7.',
  },
  {
    question: 'How much does a custom real estate website or property portal cost in Ghaziabad?',
    answer:
      'At Vine B Digital (Patel Nagar 2nd, Ghaziabad), custom business websites start at Rs 14,999, custom property & CRM portals with unit-level filtering, comparison matrices, and WhatsApp lead routing start from Rs 25,000, and full-scale web applications start from Rs 45,000+.',
  },
];

export default function RealEstateGhaziabadCaseStudyPage() {
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Real Estate Website Case Study in Ghaziabad: Maa Kali Property Solution (Crossings Republik & NH-24)',
    datePublished: LAST_UPDATED,
    dateModified: LAST_UPDATED,
    author: {
      '@type': 'Person',
      name: SITE_CONFIG.founderName,
      jobTitle: 'Founder',
      worksFor: { '@type': 'Organization', name: SITE_CONFIG.brandName },
    },
    publisher: {
      '@type': 'Organization',
      name: SITE_CONFIG.brandName,
      url: SITE_CONFIG.domain,
    },
    mainEntityOfPage: `${SITE_CONFIG.domain}${PAGE_PATH}`,
    about: {
      '@type': 'WebSite',
      name: 'Maa Kali Property Solution',
      url: 'https://maakaliproperties-vineb.vercel.app',
    },
  };

  return (
    <div className="bg-[#06080F] text-white min-h-screen pt-28 sm:pt-36 pb-28">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleSchema).replace(/</g, '\\u003c'),
        }}
      />
      <BreadcrumbStructuredData
        items={[
          { name: 'Home', url: SITE_CONFIG.domain },
          { name: 'Selected Work', url: `${SITE_CONFIG.domain}/projects` },
          { name: 'Real Estate Website Case Study (Ghaziabad)', url: `${SITE_CONFIG.domain}${PAGE_PATH}` },
        ]}
      />
      <FAQStructuredData faqs={REAL_ESTATE_FAQS} />

      <div className="max-w-5xl mx-auto px-6 sm:px-8 lg:px-12">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-xs font-mono text-white/50 mb-8"
        >
          <Link href="/" className="hover:text-white transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link href="/locations/ghaziabad" className="hover:text-white transition-colors">
            Ghaziabad
          </Link>
          <span>/</span>
          <span className="text-[#38BDF8]">Real Estate Case Study</span>
        </nav>

        {/* Header */}
        <header className="space-y-5 mb-14">
          <div className="flex flex-wrap items-center gap-3 text-xs font-mono uppercase tracking-[0.18em] text-[#38BDF8]">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5" /> Crossings Republik &amp; NH-24, Ghaziabad
            </span>
            <span className="text-white/30">·</span>
            <span className="text-white/60">Last updated: {LAST_UPDATED}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-bold tracking-tight leading-[1.08]">
            Real Estate Website Case Study in Ghaziabad: Maa Kali Property Solution
          </h1>

          <p className="text-sm font-mono text-white/60">
            By {SITE_CONFIG.founderName}, Founder, {SITE_CONFIG.brandName} · Built for Maa Kali Property Solution (maakaliproperty.in)
          </p>

          <div className="rounded-2xl bg-[#0B0E14] border border-[#38BDF8]/30 p-6 text-base sm:text-lg text-white/85 leading-relaxed">
            Vine B Digital engineered a responsive real estate decision platform for{' '}
            <strong>Maa Kali Property Solution</strong> across Crossings Republik and the NH-24
            corridor in Ghaziabad (Panchsheel Square Mall &amp; Ajnara Arcade Market). Instead of
            forcing buyers through spammy aggregator portals, every property page delivers unit-level
            RERA IDs, room dimensions, 12-year legal pre-checks, a 3-unit comparison matrix, and a
            built-in UP Stamp Duty + EMI calculator.
          </div>

          <div className="flex flex-wrap gap-3 pt-1">
            <Link
              href="/projects/maakaliproperties"
              className="inline-flex items-center gap-2 bg-white hover:bg-slate-200 text-[#06080F] font-semibold text-sm px-6 py-3 rounded-xl transition-colors"
            >
              Inspect Interactive Desktop &amp; Mobile Demo
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="https://maakaliproperties-vineb.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-white/20 hover:border-[#38BDF8] text-white text-sm font-medium px-5 py-3 rounded-xl transition-colors"
            >
              Visit Live Build
              <ArrowUpRight className="w-4 h-4 text-[#38BDF8]" />
            </a>
            <Link
              href="/start/demo/maakaliproperties"
              className="inline-flex items-center gap-2 border border-[#38BDF8]/40 bg-[#38BDF8]/10 hover:bg-[#38BDF8]/20 text-[#38BDF8] text-sm font-medium px-5 py-3 rounded-xl transition-colors"
            >
              Build Similar Real Estate Platform
            </Link>
          </div>
        </header>

        {/* Client & Problem Statement */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          <div className="rounded-2xl bg-[#0B0E14] border border-white/10 p-7 space-y-4">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Building2 className="w-5 h-5 text-[#38BDF8]" />
              Client &amp; Inventory Scope
            </h2>
            <ul className="space-y-2.5 text-sm text-white/75 leading-relaxed">
              <li>
                <strong className="text-white">Client:</strong> Maa Kali Property Solution (maakaliproperty.in)
              </li>
              <li>
                <strong className="text-white">Operating Zone:</strong> Crossings Republik &amp; NH-24 Corridor, Ghaziabad (Panchsheel Square Mall &amp; Ajnara Arcade Market)
              </li>
              <li>
                <strong className="text-white">Inventory:</strong> Resale Apartments (2/3/4 BHK), Courtyard Duplexes, Managed Family/Corporate Rentals, and Commercial Retail/Office Spaces across Prateek The Royal Cliff, Gaur Global Village, Paramount Symphony, Bulland Heights, Ajnara Gen X, and Panchsheel Wellington.
              </li>
            </ul>
          </div>

          <div className="rounded-2xl bg-[#0B0E14] border border-white/10 p-7 space-y-4">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-[#38BDF8]" />
              Problem Statement (Buyer &amp; Broker Friction)
            </h2>
            <ul className="space-y-2.5 text-sm text-white/75 leading-relaxed">
              <li>
                <strong className="text-white">Wasted Site Visits:</strong> Buyers booked physical visits without knowing carpet area, floor level, facing, monthly maintenance, or loan eligibility, lowering visit-to-closure conversion.
              </li>
              <li>
                <strong className="text-white">Aggregator Dependency:</strong> Listing on third-party portals meant competing side-by-side with unverified brokers while losing direct brand trust.
              </li>
              <li>
                <strong className="text-white">Repetitive Financial &amp; Legal Calls:</strong> Advisors repeatedly answered the same questions on registry status, SBI/HDFC loan approval, female stamp duty rebates, and distance to Noida Sec 62 Metro.
              </li>
            </ul>
          </div>
        </section>

        {/* User Behavior, Color Psychology & Responsiveness */}
        <section className="mb-16 rounded-2xl bg-[#0B0E14] border border-white/10 p-7 sm:p-9 space-y-6">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-[#38BDF8]">
            <Palette className="w-4 h-4" /> User Behavior, Color Psychology &amp; Responsive UX
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
            Designed Around How Ghaziabad Homebuyers Actually Decide &amp; Convert
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm text-white/75 leading-relaxed">
            <div className="space-y-2">
              <h3 className="text-base font-semibold text-white">1. High-Trust Color Hierarchy</h3>
              <p>
                Real estate is a high-stakes financial decision. Clean editorial surfaces, disciplined contrast, and clear status badges for RERA IDs, approved banks, and verified legal checks reduce visual noise and signal institutional credibility rather than loud ad-portal clutter.
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="text-base font-semibold text-white">2. Multi-Session Buyer Memory</h3>
              <p>
                Families rarely buy on session one. Persistent <code className="text-[#38BDF8]">localStorage</code> tools let visitors bookmark flats into a Shortlist Drawer, compare up to 3 units across 13 parameters, and review their own Request History Log with receipt references.
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="text-base font-semibold text-white flex items-center gap-1.5">
                <Smartphone className="w-4 h-4 text-[#38BDF8]" /> 3. Responsive Across All Screens
              </h3>
              <p>
                Built to adapt cleanly across smartphones, foldables, tablets, and desktops so NRI landlords, relocating IT professionals, and local Ghaziabad families can calculate EMIs, inspect floorplates, and book VIP site visits 24/7.
              </p>
            </div>
          </div>
        </section>

        {/* Functional Strengths */}
        <section className="mb-16 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
            Core Engineering &amp; Functional Architecture
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {[
              {
                title: 'Multi-Page Shareable Property Routing',
                body: 'Independent URL routing (#/properties and #/property/:id) lets advisors or buyers share an exact flat link on WhatsApp or email with smooth browser Back/Forward navigation.',
              },
              {
                title: 'Deep Unit-Level Data & Room Schedule',
                body: 'Every unit displays Reference Code (e.g. MKP-CR-104), UP RERA ID, Super vs. Carpet Area with Usable Efficiency %, Floor & Vastu orientation, parking, monthly maintenance, and room-by-room dimensions.',
              },
              {
                title: '3-in-1 Property Inspection System',
                body: 'Buyers switch inside a single unit page between Actual Property View, Architectural Floorplate & Area Summary, and the Crossings Republik Transit Matrix (NH-24, Noida Sec 62 Metro, Ghaziabad RRTS, schools).',
              },
              {
                title: 'Built-In Legal & Banking Pre-Check',
                body: 'Every listing publishes a Due Diligence Checklist (12-year non-encumbrance, original sale deed, RWA zero-dues, Occupancy Certificate) alongside approved financing banks (SBI, HDFC, ICICI, Axis).',
              },
              {
                title: 'Zero-Dead-End Off-Market Query Fallback',
                body: 'When strict filter combinations (society + BHK + budget + keyword) return 0 exact matches, a "Send Search as Custom Query" button pre-fills the buyer exact criteria straight into the advisor desk form.',
              },
              {
                title: '3-Way Conversion Funnel (Buyer, Visitor, Seller)',
                body: 'Combines per-unit viewing/registry copy requests, a VIP Site Visit scheduler, and a dedicated List Property onboarding tab for homeowners wanting to sell or lease out units.',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl bg-[#0B0E14] border border-white/10 p-6 space-y-2"
              >
                <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#38BDF8] shrink-0" />
                  {item.title}
                </h3>
                <p className="text-sm text-white/70 leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Comparison Table */}
        <section className="mb-16 space-y-5">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-[#38BDF8]">
            <Layers className="w-4 h-4" /> Functional Benchmark
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
            Maa Kali Property vs. Local Broker Sites vs. Big Portals
          </h2>
          <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#0B0E14]">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-white/10 text-xs font-mono uppercase tracking-wider text-white/60">
                  <th className="py-4 px-5">Capability</th>
                  <th className="py-4 px-5">Typical Local Broker Site</th>
                  <th className="py-4 px-5">Big Portals (99acres / Magicbricks)</th>
                  <th className="py-4 px-5 text-[#38BDF8]">Maa Kali Property</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-white/75">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.capability}>
                    <td className="py-3.5 px-5 font-semibold text-white">{row.capability}</td>
                    <td className="py-3.5 px-5">{row.localBroker}</td>
                    <td className="py-3.5 px-5">{row.bigPortals}</td>
                    <td className="py-3.5 px-5 text-white">{row.maaKali}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Mission, Vision & Operational Outcomes */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          <div className="rounded-2xl bg-[#0B0E14] border border-white/10 p-7 space-y-3">
            <h2 className="text-xl font-bold text-white">Mission &amp; Vision</h2>
            <p className="text-sm text-white/75 leading-relaxed">
              <strong className="text-white">Mission:</strong> Give homebuyers, tenants, and property
              owners in Crossings Republik and along NH-24 a single, transparent decision-making
              platform with verified dimensions, real per-sq.ft. pricing, legal clearance status,
              stamp duty math, and direct advisor access without aggregator spam.
            </p>
            <p className="text-sm text-white/75 leading-relaxed">
              <strong className="text-white">Vision:</strong> Transform Maa Kali Property Solution
              into Ghaziabad&apos;s most efficient digital property advisory desk where 80% of buyer
              due diligence, unit comparison, and financial planning happens online before stepping
              out for a site visit.
            </p>
          </div>

          <div className="rounded-2xl bg-[#0B0E14] border border-white/10 p-7 space-y-3">
            <h2 className="text-xl font-bold text-white">Operational Outcomes</h2>
            <ul className="space-y-2.5 text-sm text-white/75 leading-relaxed">
              <li>
                <strong className="text-white">Pre-Qualified Inquiries Only:</strong> Exposing real
                prices, carpet areas, maintenance, and EMI commitments upfront ensures advisors spend
                time with budget-aligned buyers and tenants.
              </li>
              <li>
                <strong className="text-white">Faster Trust Cycle:</strong> Publishing RERA IDs,
                approved banks, and Context -&gt; Action -&gt; Outcome reviews builds credibility before
                the first phone call.
              </li>
              <li>
                <strong className="text-white">24/7 Digital Sales Representative:</strong> Works
                across phones, foldables, tablets, and desktops for NRI landlords, IT professionals,
                and local families anytime.
              </li>
            </ul>
          </div>
        </section>

        {/* ₹14,999 Showcase vs ₹25,000+ Full Portal Tier */}
        <section className="mb-16 rounded-2xl bg-[#0B0E14] border border-white/10 p-7 sm:p-9 space-y-6">
          <div className="space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#38BDF8]">
              Live Scope Benchmark · ₹14,999 Website vs. ₹25,000+ Decision Portal
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Green Homes (₹14,999 Tier) vs. Maa Kali Property Solution (₹25,000+ Tier)
            </h2>
            <p className="text-sm text-white/70 max-w-3xl leading-relaxed">
              Real estate teams in Ghaziabad often ask what a ₹15,000 website looks like compared
              to a ₹25,000+ multi-tool portal. Both builds are live so you can inspect the exact
              difference before ordering.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-xl bg-[#06080F] border border-white/10 p-6 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-lg font-semibold text-white">Green Homes (₹14,999 Reference)</h3>
                <span className="font-mono text-xs px-2.5 py-1 rounded bg-white/10 text-[#38BDF8]">
                  7–10 Days
                </span>
              </div>
              <p className="text-sm text-white/70 leading-relaxed">
                Editorial &ldquo;Private Estate Monograph&rdquo; showcase built with warm ivory
                (<code className="text-white/90">#FBF9F5</code>), deep forest green (
                <code className="text-white/90">#0F291E</code>), Cormorant Garamond typography,
                architectural property dossiers, carpet efficiency metrics, and legal due diligence
                sections.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/projects/greenhomes"
                  className="text-xs font-semibold text-[#38BDF8] hover:underline underline-offset-4"
                >
                  Inspect Interactive Demo &rarr;
                </Link>
                <a
                  href="https://greenhomes-vineb.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-medium text-white/75 hover:text-white underline underline-offset-4"
                >
                  Open greenhomes-vineb.vercel.app
                </a>
              </div>
            </div>

            <div className="rounded-xl bg-[#06080F] border border-[#38BDF8]/30 p-6 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-lg font-semibold text-white">
                  Maa Kali Property (₹25,000+ Full Portal)
                </h3>
                <span className="font-mono text-xs px-2.5 py-1 rounded bg-[#38BDF8]/15 text-[#38BDF8]">
                  2–3 Weeks
                </span>
              </div>
              <p className="text-sm text-white/70 leading-relaxed">
                Full decision engine with multi-intent filtering, 3-unit side-by-side comparison,
                UP Stamp Duty (Female/Joint/Male) calculator, per-unit EMI sliders, 12-year legal
                checklists, off-market query fallback, and <code className="text-white/90">localStorage</code>{' '}
                shortlisting.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/projects/category/realestate"
                  className="text-xs font-semibold text-[#38BDF8] hover:underline underline-offset-4"
                >
                  View All Real Estate Projects &rarr;
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="mb-16 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
            Frequently Asked Questions (Ghaziabad Real Estate Web Design)
          </h2>
          <div className="space-y-4">
            {REAL_ESTATE_FAQS.map((faq) => (
              <div
                key={faq.question}
                className="rounded-2xl bg-[#0B0E14] border border-white/10 p-6 space-y-2"
              >
                <h3 className="text-base sm:text-lg font-semibold text-white">{faq.question}</h3>
                <p className="text-sm text-white/70 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Final CTA */}
        <section className="rounded-2xl bg-gradient-to-br from-[#0F172A] to-[#0B0E14] border border-[#38BDF8]/30 p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#38BDF8]">
              Real Estate Engineering in Ghaziabad &amp; Delhi NCR
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold">
              Want a high-converting property portal like Maa Kali Property Solution?
            </h2>
            <p className="text-sm text-white/70">
              Custom real estate websites &amp; CRM portals starting from ₹25,000, built in Patel
              Nagar 2nd, Ghaziabad with 100% code and domain ownership.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/start/demo/maakaliproperties"
              className="inline-flex items-center gap-2 bg-[#38BDF8] hover:bg-[#0EA5E9] text-[#06080F] font-semibold text-sm px-6 py-3.5 rounded-xl transition-colors"
            >
              Launch Project Brief
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/locations/ghaziabad"
              className="inline-flex items-center gap-2 border border-white/20 hover:border-white/40 text-white text-sm font-medium px-5 py-3.5 rounded-xl transition-colors"
            >
              Ghaziabad Agency Hub
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}

import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Layers,
  MapPin,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';
import GuidedProjectFunnel from '@/components/GuidedProjectFunnel';
import ContactDirectColumn from '@/components/ContactDirectColumn';
import FaqAccordionSection from '@/components/FaqAccordionSection';
import { generateSEO } from '@/lib/seo';
import { SITE_CONFIG, getWhatsAppUrl } from '@/lib/site-config';

const PAGE_PATH = '/locations/zirakpur';

export const metadata: Metadata = generateSEO({
  title: 'Website & CRM Development Zirakpur ₹14,999 | Vine B',
  description:
    'Custom Next.js websites from ₹14,999 & WhatsApp CRMs from ₹25,000 for Zirakpur VIP Road builders, banquets, hotels & PCD pharma. Ghaziabad HQ.',
  path: PAGE_PATH,
  skipBrandSuffix: true,
  keywords: [
    'website development company in zirakpur',
    'real estate crm zirakpur',
    'vip road zirakpur website design',
    'banquet hall website zirakpur',
    'pcd pharma website zirakpur',
    'pr 7 airport road builder website',
  ],
});

const ZIRAKPUR_FAQS = [
  {
    question: 'Do you have a physical office on VIP Road or in Zirakpur?',
    answer:
      'No. Vine B Digital is MSME-registered at Patel Nagar 2nd, Ghaziabad, Uttar Pradesh (UDYAM-UP-29-0208780). We do not lease virtual offices or publish fake Zirakpur Google Maps pins. Our founder is available across Chandigarh Tricity by prior appointment for scheduled project reviews.',
  },
  {
    question: 'Why combine a ₹14,999 website with a ₹25,000 WhatsApp CRM for Zirakpur real estate?',
    answer:
      'Builders and channel partners on VIP Road and PR-7 Airport Road spend heavily on Meta and Google ads, yet lose enquiries inside scattered Excel sheets and personal phones. Pairing a fast landing page with our one-time ₹25,000 role-based WhatsApp CRM stops lead leakage, logs UTM ad source per broker, and avoids recurring per-seat SaaS charges.',
  },
  {
    question: 'What do Zirakpur agencies typically charge compared to your fixed pricing?',
    answer:
      'Local agencies across VIP Road and Ambala Highway routinely quote ₹15,000 to ₹60,000+ for business builds, while template resellers quote ₹7,999 to ₹10,000 with restrictive layouts. Our transparent starting scopes are ₹14,999 for a custom Next.js website, ₹24,999 for Shopify e-commerce, ₹25,000 for custom WhatsApp CRM, and ₹45,000+ for custom web portals, with full client ownership.',
  },
  {
    question: 'Can you build direct-booking enquiry sites for Zirakpur wedding banquets and highway hotels?',
    answer:
      'Yes. We structure high-speed mobile pages with hall capacity matrices, catering package PDFs, parking details, availability calendar requests, and direct WhatsApp wedding/room enquiries so venues capture bookings directly rather than paying commission on every aggregator lead.',
  },
  {
    question: 'Is there any per-user monthly fee on your ₹25,000 Real Estate CRM?',
    answer:
      'No. You own the source code and database deployment outright. Whether 3 brokers or 25 sales executives log site visits and follow-ups, you pay zero per-seat SaaS markup to Vine B Digital (only actual cloud hosting and official Meta WhatsApp API usage if enabled).',
  },
  {
    question: 'Can I preview real estate and lead-tracking workflows before paying?',
    answer:
      'Yes. Inspect Maa Kali Property Solution (live client build) at /projects/maakaliproperties, GreenHomes (interactive real estate demo) at /projects/greenhomes, and our custom CRM pipeline walkthrough on /solutions/real-estate-crm-tricity before signing any scope.',
  },
] as const;

const ZIRAKPUR_BELTS = [
  {
    belt: 'VIP Road & Lohgarh Builders / Brokers',
    detail:
      'Residential tower launches, resale desks, and channel partner teams pairing mobile floor-plan pages with Meta/Google Ads UTM tracking and site-visit WhatsApp reminders.',
  },
  {
    belt: 'PR-7 Airport Road Commercial & Retail',
    detail:
      'SCO plots, high-street offices, and commercial leasing teams managing high-ticket investor enquiries that require disciplined multi-day follow-up pipelines.',
  },
  {
    belt: 'Ambala-Zirakpur Highway Hotels & Banquets',
    detail:
      'Marriage palaces, destination banquet resorts, and corporate transit hotels converting Instagram Reels and Google Maps traffic directly into WhatsApp date-block requests.',
  },
  {
    belt: 'Baltana, Bhabat & PCD Pharma Distributors',
    detail:
      'PCD pharma franchise desks and monopoly-territory suppliers publishing structured molecule/composition product lists with instant distributor RFQ WhatsApp forms.',
  },
] as const;

const ZIRAKPUR_STACK = [
  {
    title: 'Single Property / Venue Website',
    price: '₹14,999',
    timeline: 'One-time · 7-14 days',
    points: [
      '5 to 8 custom Next.js mobile-first pages',
      'Floor-plan / hall-capacity tables & map embed',
      'Direct Click-to-WhatsApp + Call buttons',
      '100% domain, hosting & Git handover',
    ],
  },
  {
    title: 'Dual Stack: Site + WhatsApp CRM',
    price: '₹39,999',
    timeline: 'Combined · ₹14,999 + ₹25,000',
    points: [
      'High-speed ad landing page + CRM database',
      'Lead assignment across broker executives',
      'Site-visit stages, reminders & UTM source',
      'Zero per-seat monthly SaaS tax',
    ],
  },
  {
    title: 'Custom WhatsApp CRM Only',
    price: '₹25,000',
    timeline: 'One-time · 2-4 weeks',
    points: [
      'Connects to existing WordPress/Next.js/Ads',
      'Role-isolated admin vs executive views',
      'Missed follow-up alerts & CSV export',
      'See full architecture at /solutions/real-estate-crm-tricity',
    ],
  },
  {
    title: 'B2B / PCD Pharma Portal',
    price: '₹45,000+',
    timeline: 'Milestone · 4-8 weeks',
    points: [
      'Searchable molecule/division catalog',
      'District monopoly availability ledger',
      'Wholesale rate-sheet gating & OTP login',
      'Full PostgreSQL + Next.js repo ownership',
    ],
  },
] as const;

export default function ZirakpurLocationPage() {
  const pageUrl = `${SITE_CONFIG.domain}${PAGE_PATH}`;

  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: 'Website & CRM Development Zirakpur ₹14,999 | Vine B',
        dateModified: '2027-01-01',
        isPartOf: { '@id': `${SITE_CONFIG.domain}/#website` },
        breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
        about: { '@id': `${SITE_CONFIG.domain}/#localbusiness` },
        speakable: {
          '@type': 'SpeakableSpecification',
          cssSelector: ['h1', '.geo-summary'],
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${pageUrl}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_CONFIG.domain },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Chandigarh Tricity',
            item: `${SITE_CONFIG.domain}/locations/chandigarh`,
          },
          { '@type': 'ListItem', position: 3, name: 'Zirakpur', item: pageUrl },
        ],
      },
      {
        '@type': 'Service',
        '@id': `${pageUrl}#service`,
        name: 'Website & Real Estate CRM Development Serving Zirakpur',
        serviceType: 'Website and CRM Development',
        provider: { '@id': `${SITE_CONFIG.domain}/#localbusiness` },
        areaServed: [{ '@type': 'City', name: 'Zirakpur' }],
        url: pageUrl,
        offers: [
          {
            '@type': 'Offer',
            name: 'Custom Next.js Business Website',
            price: '14999.00',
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
            name: 'Custom WhatsApp Real Estate Lead CRM',
            price: '25000.00',
            priceCurrency: 'INR',
          },
          {
            '@type': 'Offer',
            name: 'Custom B2B & PCD Pharma Portal',
            price: '45000.00',
            priceCurrency: 'INR',
          },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        mainEntity: ZIRAKPUR_FAQS.map((item) => ({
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
        <section className="max-w-4xl space-y-6">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs font-mono text-white/50"
          >
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link href="/locations/chandigarh" className="hover:text-white transition-colors">
              Chandigarh Tricity
            </Link>
            <span>/</span>
            <span className="text-[#38BDF8]">Zirakpur</span>
          </nav>

          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8]">
            VIP Road · PR-7 Airport Road · Ambala Highway · Updated 01 Jan 2027
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-bold tracking-tight leading-[1.08]">
            Websites &amp; WhatsApp Lead CRMs Built for Zirakpur
          </h1>
          <p className="geo-summary text-base sm:text-xl text-white/75 leading-relaxed">
            Zirakpur property desks, banquet venues, hotels, and PCD pharma firms lose high-value
            bookings when ad clicks drop into slow pages and unmanaged Excel sheets. Vine B Digital
            ships owned Next.js websites from ₹14,999 and zero-seat-fee WhatsApp CRMs from ₹25,000.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href={getWhatsAppUrl(
                'Zirakpur website/CRM inquiry: business type ___ near VIP Road / PR-7 / Ambala Highway'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] hover:bg-[#1ebe5b] px-5 py-3 text-sm font-semibold text-[#06080F] transition-colors"
            >
              <MessageCircle className="w-4 h-4" /> Get Written Scope on WhatsApp
            </a>
            <Link
              href="/solutions/real-estate-crm-tricity"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 hover:border-[#38BDF8]/60 px-5 py-3 text-sm font-semibold text-white transition-colors"
            >
              See Tricity CRM Architecture <ArrowRight className="w-4 h-4 text-[#38BDF8]" />
            </Link>
          </div>

          <div className="rounded-2xl overflow-hidden border border-white/12 bg-[#0B0E14] grid grid-cols-1 lg:grid-cols-12 items-center">
            <div className="lg:col-span-5 p-6 sm:p-8 space-y-2.5 order-2 lg:order-1">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#38BDF8]">
                CRM Pipeline Interface Preview
              </p>
              <h2 className="text-xl sm:text-2xl font-bold text-white">
                Every VIP Road &amp; PR-7 lead tracked by stage
              </h2>
              <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
                Assign leads per broker, log site visits, and tag Meta/Google UTM sources inside a
                database you own outright with zero per-seat monthly fee.
              </p>
            </div>
            <div className="relative lg:col-span-7 aspect-[16/10] bg-[#080B12] order-1 lg:order-2">
              <Image
                src="/images/services/whatsapp-crm-kanban.jpg"
                alt="Custom WhatsApp Lead CRM pipeline interface preview for Zirakpur builders"
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="rounded-2xl bg-[#0B0E14] border border-white/12 px-4 py-3 flex items-start gap-2.5 text-xs text-white/75 leading-relaxed">
            <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-[#38BDF8]" />
            <span>
              <strong className="text-white">Honest Location Disclosure:</strong> MSME-registered
              HQ in Patel Nagar 2nd, Ghaziabad ({SITE_CONFIG.udyamNumber}). Zero virtual offices or
              fake Zirakpur Maps pins. Founder is available across Chandigarh Tricity for scheduled
              in-person demos and scoping sessions.
            </span>
          </div>
        </section>

        <section className="space-y-6">
          <div className="max-w-3xl space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8] inline-flex items-center gap-1.5">
              <Building2 className="w-4 h-4" /> Commercial Belts Covered
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Engineered for high-ticket Zirakpur enquiries
            </h2>
            <p className="text-sm text-white/75 leading-relaxed">
              Where a single flat booking, banquet date, or PCD monopoly order is worth lakhs, a
              leaked WhatsApp enquiry costs far more than your entire website budget.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {ZIRAKPUR_BELTS.map((item) => (
              <div
                key={item.belt}
                className="rounded-2xl bg-[#0B0E14] border border-white/10 p-6 space-y-2"
              >
                <h3 className="text-lg font-bold text-white">{item.belt}</h3>
                <p className="text-sm text-white/75 leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-6">
          <div className="max-w-3xl space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8] inline-flex items-center gap-1.5">
              <Layers className="w-4 h-4" /> Fixed-Scope INR Stacks
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Website + CRM pricing without agency retainers
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {ZIRAKPUR_STACK.map((tier) => (
              <div
                key={tier.title}
                className="rounded-2xl bg-[#0B0E14] border border-white/12 p-6 space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#38BDF8]">
                    {tier.title}
                  </p>
                  <p className="text-3xl font-bold font-mono tabular-nums text-white">
                    {tier.price}
                  </p>
                  <p className="text-xs text-white/55">{tier.timeline}</p>
                  <ul className="space-y-2 text-xs text-white/80 pt-1">
                    {tier.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#22D3EE] shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-6">
          <div className="max-w-2xl space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8] inline-flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4" /> Live Proof &amp; Honest Demo Labels
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Verify real builds before booking a call
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <Link
              href="/projects/maakaliproperties"
              className="group rounded-2xl bg-[#0B0E14] border border-white/10 hover:border-[#38BDF8]/60 p-6 space-y-2 transition-colors"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-base font-bold text-white group-hover:text-[#38BDF8] transition-colors">
                  Maa Kali Property Solution (Live Client)
                </h3>
                <ArrowRight className="w-4 h-4 text-[#38BDF8] shrink-0" />
              </div>
              <p className="text-xs text-white/70 leading-relaxed">
                Real deployed real-estate inquiry site with mobile discovery and direct WhatsApp lead capture.
              </p>
            </Link>
            <Link
              href="/projects/greenhomes"
              className="group rounded-2xl bg-[#0B0E14] border border-white/10 hover:border-[#38BDF8]/60 p-6 space-y-2 transition-colors"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-base font-bold text-white group-hover:text-[#38BDF8] transition-colors">
                  GreenHomes (Interactive Demo)
                </h3>
                <ArrowRight className="w-4 h-4 text-[#38BDF8] shrink-0" />
              </div>
              <p className="text-xs text-white/70 leading-relaxed">
                Sample luxury builder showcase illustrating floor plans, amenities &amp; site-visit funnels. Not a real client.
              </p>
            </Link>
            <Link
              href="/projects/leadfind"
              className="group rounded-2xl bg-[#0B0E14] border border-white/10 hover:border-[#38BDF8]/60 p-6 space-y-2 transition-colors"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-base font-bold text-white group-hover:text-[#38BDF8] transition-colors">
                  LeadFind Pipeline (Interactive Demo)
                </h3>
                <ArrowRight className="w-4 h-4 text-[#38BDF8] shrink-0" />
              </div>
              <p className="text-xs text-white/70 leading-relaxed">
                Interactive lead-qualification and outbound pipeline tool demonstration for growing sales desks.
              </p>
            </Link>
          </div>
        </section>

        <FaqAccordionSection
          id="faq"
          eyebrow="Zirakpur FAQs"
          title="Frequently Asked Questions"
          subtitle="Real pricing, CRM ownership, zero virtual-office transparency, and live demos for Zirakpur businesses."
          faqs={ZIRAKPUR_FAQS}
          className="border-t border-white/12 pt-14"
        />

        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start border-t border-white/12 pt-14">
          <ContactDirectColumn className="order-2 lg:order-1" />
          <div className="order-1 lg:order-2 lg:col-span-7 min-w-0 w-full">
            <GuidedProjectFunnel
              initialService="Custom CRM Development"
              defaultCity="Zirakpur, Chandigarh Tricity"
              defaultMarket="Chandigarh Tricity / Punjab"
            />
          </div>
        </section>

        <div className="flex flex-wrap gap-3 text-xs pt-4 border-t border-white/10">
          <Link href="/locations/chandigarh" className="text-[#38BDF8] hover:underline">
            Chandigarh &amp; Mohali Hub
          </Link>
          <span className="text-white/30">·</span>
          <Link href="/locations/panchkula" className="text-[#38BDF8] hover:underline">
            Panchkula
          </Link>
          <span className="text-white/30">·</span>
          <Link href="/locations/kharar" className="text-[#38BDF8] hover:underline">
            Kharar &amp; Sunny Enclave
          </Link>
          <span className="text-white/30">·</span>
          <Link href="/solutions/real-estate-crm-tricity" className="text-[#38BDF8] hover:underline">
            Tricity Real Estate CRM
          </Link>
          <span className="text-white/30">·</span>
          <Link href="/blog/website-development-cost-panchkula-zirakpur-kharar" className="text-[#38BDF8] hover:underline">
            Tricity 2027 Website Cost Guide
          </Link>
        </div>
      </div>
    </div>
  );
}

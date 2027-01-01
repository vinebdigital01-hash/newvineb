import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  MapPin,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';
import GuidedProjectFunnel from '@/components/GuidedProjectFunnel';
import ContactDirectColumn from '@/components/ContactDirectColumn';
import FaqAccordionSection from '@/components/FaqAccordionSection';
import { generateSEO } from '@/lib/seo';
import { SITE_CONFIG, getWhatsAppUrl } from '@/lib/site-config';

const PAGE_PATH = '/locations/panchkula';

export const metadata: Metadata = generateSEO({
  title: 'Website Development in Panchkula ₹14,999 | Vine B',
  description:
    'Custom Next.js websites in Panchkula from ₹14,999 with 100% domain & code ownership. Ghaziabad HQ; founder available in Tricity by appointment.',
  path: PAGE_PATH,
  skipBrandSuffix: true,
  keywords: [
    'website development company in panchkula',
    'website design panchkula',
    'nextjs developer panchkula',
    'clinic website design panchkula',
    'real estate website mdc panchkula',
    'shopify store developer panchkula',
  ],
});

const PANCHKULA_FAQS = [
  {
    question: 'Do you have a physical office in Panchkula?',
    answer:
      'No. Our MSME-registered office is in Patel Nagar 2nd, Ghaziabad, Uttar Pradesh (UDYAM-UP-29-0208780). We do not use virtual offices or fake branch pins in Panchkula. Our founder is available across the Chandigarh Tricity by prior appointment for in-person project scoping.',
  },
  {
    question: 'How much does a custom business website cost in Panchkula?',
    answer:
      'Our custom Next.js business website starts at ₹14,999 one-time (5 to 8 pages, delivered in 7 to 14 business days after content is ready). Shopify e-commerce stores start at ₹24,999, custom WhatsApp CRMs at ₹25,000, and custom web apps at ₹45,000+. No mandatory yearly rental lock-in on your domain or code.',
  },
  {
    question: 'Why does ₹14,999 often beat cheaper ₹4,999 template websites for Panchkula clinics and firms?',
    answer:
      'Ultra-low template offers typically use heavy shared themes, generic layouts, or vendor-owned subdomains that make switching difficult later. Our ₹14,999 Next.js build gives you sub-second mobile speed, clean technical SEO structure, WhatsApp enquiry routing, and 100% ownership of your domain, hosting, and source code from Day 1.',
  },
  {
    question: 'Which Panchkula industries do you work best with?',
    answer:
      'We focus on dental and multi-specialty clinics across Sectors 5, 11, 14, and 20; Chartered Accountants and legal practices needing structured trust pages; real estate consultants in Mansa Devi Complex (MDC) and Sector 20; Industrial Area Phase 1 and 2 MSMEs; and hospitality brands covering Pinjore Gardens and Morni Hills.',
  },
  {
    question: 'Can I see a working mobile sample before confirming my project?',
    answer:
      'Yes. You can inspect 15 live builds and interactive demos at /projects right now, and for clinic, coaching, or property websites we walk through the exact mobile layout flow on a call before invoicing.',
  },
  {
    question: 'Will you help optimize my real Panchkula Google Business Profile?',
    answer:
      'Yes, strictly for your own verified physical business premises in Panchkula (categories, services menu, real photos, WhatsApp link, and compliant neutral review workflows). We never create duplicate pins or virtual-office listings.',
  },
] as const;

const PANCHKULA_CORRIDORS = [
  {
    zone: 'Sectors 5, 11, 14 & 20',
    fit: 'Dental practices, diagnostics, spine/orthopedic clinics, CAs, advocates, and coaching academies upgrading to WhatsApp-first appointment pages.',
  },
  {
    zone: 'Mansa Devi Complex (MDC) & Pinjore-Kalka Belt',
    fit: 'Real estate consultants, builders, and DLF Valley property desks needing mobile floor-plan showcases, EMI clarity, and lead routing.',
  },
  {
    zone: 'Industrial Area Phase 1 & 2',
    fit: 'Manufacturing units, pharma/biotech suppliers, and B2B distributors moving off PDF catalogs into fast RFQ-ready product sites.',
  },
  {
    zone: 'Pinjore Gardens & Morni Hills Hospitality',
    fit: 'Boutique hotels, resorts, and cafes reducing OTA commission leakage with direct room/table WhatsApp enquiry pages.',
  },
] as const;

const REAL_PROOF_LINKS = [
  {
    label: 'Live B2B Client: SK Chevron',
    href: '/projects/skchevron',
    note: 'Industrial architectural glass catalog & export inquiry flow (ideal reference for Ind. Area Phase 1-2 units).',
  },
  {
    label: 'Live Real Estate Client: Maa Kali Property Solution',
    href: '/projects/maakaliproperties',
    note: 'Property discovery & RERA-aware buyer inquiry structure (ideal reference for MDC & Sector 20 brokers).',
  },
  {
    label: 'Live Retail Client: Duti Heritage',
    href: '/projects/dutiheritage',
    note: 'Mobile-first ethnic apparel storefront with WhatsApp order support (reference for D2C & boutique retail).',
  },
  {
    label: 'Clinic Layout Preview (Sample Only)',
    href: '/start/clinic-website',
    note: 'Doctor qualifications, OPD timings & preferred-slot WhatsApp request layout. Not a real clinic client.',
  },
] as const;

export default function PanchkulaLocationPage() {
  const pageUrl = `${SITE_CONFIG.domain}${PAGE_PATH}`;

  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: 'Website Development in Panchkula ₹14,999 | Vine B',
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
          { '@type': 'ListItem', position: 3, name: 'Panchkula', item: pageUrl },
        ],
      },
      {
        '@type': 'Service',
        '@id': `${pageUrl}#service`,
        name: 'Custom Next.js Website Development Serving Panchkula',
        serviceType: 'Website Development',
        provider: { '@id': `${SITE_CONFIG.domain}/#localbusiness` },
        areaServed: [{ '@type': 'City', name: 'Panchkula' }],
        url: pageUrl,
        offers: [
          {
            '@type': 'Offer',
            name: 'Business Website (5-8 Pages, Next.js)',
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
            name: 'Shopify E-Commerce Store',
            price: '24999.00',
            priceCurrency: 'INR',
          },
          {
            '@type': 'Offer',
            name: 'Custom WhatsApp Lead CRM',
            price: '25000.00',
            priceCurrency: 'INR',
          },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        mainEntity: PANCHKULA_FAQS.map((item) => ({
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
            <Link href="/locations/chandigarh" className="hover:text-white transition-colors">
              Chandigarh Tricity
            </Link>
            <span>/</span>
            <span className="text-[#38BDF8]">Panchkula</span>
          </nav>

          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8]">
            Serving Panchkula, MDC &amp; Pinjore · Updated 01 Jan 2027
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-bold tracking-tight leading-[1.08]">
            Custom Next.js Website Development in Panchkula
          </h1>
          <p className="geo-summary text-base sm:text-xl text-white/75 leading-relaxed">
            Vine B Digital builds fast, conversion-focused Next.js business websites for Panchkula
            clinics, CAs, MDC real estate desks, and Industrial Area Phase 1-2 MSMEs starting at
            ₹14,999 one-time, with 100% client ownership of domain, hosting, and source code.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href={getWhatsAppUrl(
                'Panchkula website inquiry: my business is ___ in Sector ___'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] hover:bg-[#1ebe5b] px-5 py-3 text-sm font-semibold text-[#06080F] transition-colors"
            >
              <MessageCircle className="w-4 h-4" /> WhatsApp for Written Quote
            </a>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 hover:border-[#38BDF8]/60 px-5 py-3 text-sm font-semibold text-white transition-colors"
            >
              Inspect 15 Live Demos <ArrowRight className="w-4 h-4 text-[#38BDF8]" />
            </Link>
          </div>

          <div className="rounded-2xl overflow-hidden border border-white/12 bg-[#0B0E14] grid grid-cols-1 lg:grid-cols-12 items-center">
            <div className="relative lg:col-span-6 aspect-[16/10] bg-[#080B12]">
              <Image
                src="/images/services/website-development-card.jpg"
                alt="Custom Next.js mobile website showcase for Panchkula businesses"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="lg:col-span-6 p-6 sm:p-8 space-y-2.5">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#38BDF8]">
                Visual Build Preview · Not a Generic Template
              </p>
              <h2 className="text-xl sm:text-2xl font-bold text-white">
                Built for fast 4G clinic, CA &amp; real-estate enquiries
              </h2>
              <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
                Clean mobile hierarchy, instant WhatsApp openers, and crisp product/service pages
                hosted under your own domain and Git account.
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-[#0B0E14] border border-white/12 px-4 py-3 flex items-start gap-2.5 text-xs text-white/75 leading-relaxed">
            <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-[#38BDF8]" />
            <span>
              <strong className="text-white">Transparent Service-Area Disclosure:</strong> MSME
              registered HQ in Patel Nagar 2nd, Ghaziabad ({SITE_CONFIG.udyamNumber}). No fake
              Panchkula office or virtual address pin. Founder is available across the Chandigarh
              Tricity for scheduled in-person project scoping meetings.
            </span>
          </div>
        </section>

        {/* Honest Pricing Fit vs Regional Market */}
        <section className="space-y-5">
          <div className="max-w-3xl space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8]">
              Clear INR Pricing · Zero Yearly Rental Lock-In
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              What a business website costs in Panchkula
            </h2>
            <p className="text-sm text-white/75 leading-relaxed">
              Across Panchkula and the wider Tricity, established agencies typically quote ₹15,000
              to ₹40,000+ for basic business builds, while pan-India template mills advertise
              ₹3,800 to ₹9,999 starter sites with rigid layouts or annual lock-ins. Our fixed-scope
              tiers sit cleanly below traditional agency retainers without sacrificing code quality
              or ownership.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                name: 'Business Website',
                price: '₹14,999',
                cycle: 'One-time · 7-14 days',
                items: [
                  '5 to 8 custom Next.js pages',
                  'WhatsApp & Call-first mobile layout',
                  'Technical SEO & clean schema baseline',
                  '100% domain & code ownership',
                ],
              },
              {
                name: 'Shopify D2C Store',
                price: '₹24,999',
                cycle: 'One-time · 2-4 weeks',
                items: [
                  'Prepaid UPI checkout optimization',
                  'COD RTO WhatsApp confirmation flow',
                  'Shiprocket / Delhivery integration',
                  'Zero agency sales commission',
                ],
              },
              {
                name: 'Custom WhatsApp CRM',
                price: '₹25,000',
                cycle: 'One-time · 2-4 weeks',
                items: [
                  'Role-based executive lead pipeline',
                  'Meta & Google Ads UTM attribution',
                  'No per-seat monthly SaaS tax',
                  'Ideal for MDC brokers & clinics',
                ],
              },
              {
                name: 'Custom Web App',
                price: '₹45,000+',
                cycle: 'Milestone · 4-8 weeks',
                items: [
                  'Client / dealer / patient portals',
                  'Next.js + PostgreSQL / RBAC',
                  'PDF quoting & approval flows',
                  'Full Git repo handover',
                ],
              },
            ].map((tier) => (
              <div
                key={tier.name}
                className="rounded-2xl bg-[#0B0E14] border border-white/12 p-6 space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#38BDF8]">
                    {tier.name}
                  </p>
                  <p className="text-3xl font-bold font-mono tabular-nums text-white">
                    {tier.price}
                  </p>
                  <p className="text-xs text-white/55">{tier.cycle}</p>
                  <ul className="space-y-2 text-xs text-white/80 pt-1">
                    {tier.items.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#22D3EE] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Panchkula Business Corridors */}
        <section className="space-y-6">
          <div className="max-w-2xl space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8] inline-flex items-center gap-1.5">
              <Building2 className="w-4 h-4" /> Local Market Focus
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Built for Panchkula&apos;s real commercial hubs
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {PANCHKULA_CORRIDORS.map((c) => (
              <div
                key={c.zone}
                className="rounded-2xl bg-[#0B0E14] border border-white/10 p-6 space-y-2"
              >
                <h3 className="text-lg font-bold text-white">{c.zone}</h3>
                <p className="text-sm text-white/75 leading-relaxed">{c.fit}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Real Proof + Honest Demo Labels */}
        <section className="space-y-6">
          <div className="max-w-2xl space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8] inline-flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4" /> Real Builds Only · Zero Fake Logos
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Inspect verified websites and sample layouts
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {REAL_PROOF_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group rounded-2xl bg-[#0B0E14] border border-white/10 hover:border-[#38BDF8]/60 p-6 space-y-2 transition-colors"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-base font-bold text-white group-hover:text-[#38BDF8] transition-colors">
                    {item.label}
                  </h3>
                  <ArrowRight className="w-4 h-4 text-[#38BDF8] shrink-0" />
                </div>
                <p className="text-xs text-white/70 leading-relaxed">{item.note}</p>
              </Link>
            ))}
          </div>
        </section>

        <FaqAccordionSection
          id="faq"
          eyebrow="Panchkula FAQs"
          title="Frequently Asked Questions"
          subtitle="Pricing, ownership, real service-area transparency, and mobile demos for Panchkula businesses."
          faqs={PANCHKULA_FAQS}
          className="border-t border-white/12 pt-14"
        />

        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start border-t border-white/12 pt-14">
          <ContactDirectColumn className="order-2 lg:order-1" />
          <div className="order-1 lg:order-2 lg:col-span-7 min-w-0 w-full">
            <GuidedProjectFunnel
              initialService="Website Development (Business & Custom Web)"
              defaultCity="Panchkula, Chandigarh Tricity"
              defaultMarket="Chandigarh Tricity / Punjab"
            />
          </div>
        </section>

        <div className="flex flex-wrap gap-3 text-xs pt-4 border-t border-white/10">
          <Link href="/locations/chandigarh" className="text-[#38BDF8] hover:underline">
            Chandigarh &amp; Mohali Hub
          </Link>
          <span className="text-white/30">·</span>
          <Link href="/locations/kharar" className="text-[#38BDF8] hover:underline">
            Kharar &amp; Sunny Enclave
          </Link>
          <span className="text-white/30">·</span>
          <Link href="/locations/ghaziabad" className="text-[#38BDF8] hover:underline">
            Ghaziabad HQ
          </Link>
          <span className="text-white/30">·</span>
          <Link href="/start/clinic-website" className="text-[#38BDF8] hover:underline">
            Clinic Websites
          </Link>
          <span className="text-white/30">·</span>
          <Link href="/start/coaching-institute-website" className="text-[#38BDF8] hover:underline">
            Coaching Websites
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

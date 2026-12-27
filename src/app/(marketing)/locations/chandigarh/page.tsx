import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import GuidedProjectFunnel from '@/components/GuidedProjectFunnel';
import ContactDirectColumn from '@/components/ContactDirectColumn';
import { generateSEO } from '@/lib/seo';
import { SITE_CONFIG, getWhatsAppUrl } from '@/lib/site-config';

const PAGE_PATH = '/locations/chandigarh';

export const metadata: Metadata = generateSEO({
  title: 'Website Development Chandigarh & Mohali | Vine B',
  description:
    'Business, clinic, coaching and immigration websites for Chandigarh and Mohali. Domain and code in your name. Ghaziabad based, MSME registered.',
  path: PAGE_PATH,
  skipBrandSuffix: true,
  keywords: [
    'website design company in chandigarh',
    'website development company in mohali',
    'web designing in panchkula',
    'immigration consultant website design',
    'coaching institute website design chandigarh',
    'clinic website design chandigarh',
    'shopify developer in chandigarh',
  ],
});

const CHANDIGARH_FAQS = [
  {
    question: 'Do you have a physical office in Chandigarh, Mohali or Panchkula?',
    answer:
      'No. Our registered office is in Patel Nagar 2nd, Ghaziabad, Uttar Pradesh (MSME UDYAM-UP-29-0208780). We do not use virtual offices or rented addresses in Chandigarh. Projects run smoothly over call, WhatsApp and screen share, with planned Chandigarh visits for scheduled reviews.',
  },
  {
    question: 'How much does a website cost for a Chandigarh or Mohali business?',
    answer:
      'A standalone business website starts at ₹14,999 (7 to 14 days after content is ready). Niche growth packs with enquiry tracking, structured service pages and Google profile setup guidance start at ₹24,999. Shopify stores start at ₹24,999, custom CRMs at ₹25,000, and web apps at ₹45,000.',
  },
  {
    question: 'Can we see a sample before paying for our Chandigarh project?',
    answer:
      'Yes. For immigration consultancies, coaching institutes and clinics, we prepare an interactive preview of your layout structure first so you can test the mobile flow on your phone before confirming the written quote.',
  },
  {
    question: 'Do I own the domain, website code and ad accounts?',
    answer:
      'Yes, 100%. Everything is registered and handed over in your business name. If you ever switch developers later, your domain, source code, database and ad accounts stay completely under your control.',
  },
  {
    question: 'Which Chandigarh Tricity industries do you specialize in?',
    answer:
      'We build dedicated conversion pages and sample layouts for licensed immigration consultants and IELTS institutes, clinics and dentists, coaching institutes, Shopify D2C brands, and B2B service firms across Chandigarh, Mohali and Panchkula.',
  },
  {
    question: 'Will you manage a Google Maps profile for Chandigarh from Ghaziabad?',
    answer:
      'We help you optimize your own verified business profile at your real Chandigarh, Mohali or Panchkula premises (categories, services, photos, and honest review workflows). We never create fake pins or virtual-office listings.',
  },
] as const;

const TRICITY_NICHES = [
  {
    title: 'Immigration Consultants & IELTS Institutes',
    href: '/start/immigration-consultant-website',
    price: 'From ₹14,999 · Niche Pack ₹24,999',
    desc: 'Licence-first layouts showing your registration number and validity date, Mohali/Chandigarh/Panchkula branch tabs, IELTS batch schedules, and WhatsApp enquiry routing.',
  },
  {
    title: 'Coaching Institutes & Academies',
    href: '/start/coaching-institute-website',
    price: 'From ₹14,999 · Admissions Pack ₹24,999',
    desc: 'Batch-wise admission pages, parent-friendly fee and faculty structure, demo class booking to WhatsApp, and optional custom follow-up CRM.',
  },
  {
    title: 'Clinics, Dentists & Specialty Practices',
    href: '/start/clinic-website',
    price: 'From ₹14,999 · Growth Pack ₹24,999',
    desc: 'Doctor qualification and registration slots, clean treatment menus, preferred-slot WhatsApp appointment requests, clinic timings and Google Maps directions.',
  },
] as const;

const TRICITY_ZONES = [
  {
    name: 'Chandigarh (Sectors 17, 22, 34A, 35, IT Park)',
    note: 'Study-abroad consultants, clinics, boutique D2C stores and B2B firms competing on trust and fast mobile enquiry flows.',
  },
  {
    name: 'Mohali (Phase 3B2, Phase 7, Sectors 68-82, Kharar Belt)',
    note: 'Licensed travel and immigration consultancies, IELTS institutes, SaaS/IT teams and local healthcare practices needing clear verification pages.',
  },
  {
    name: 'Panchkula (Sectors 8, 11, 14, 20 & MDC)',
    note: 'Dental clinics, family practices, coaching academies and established retail businesses upgrading from brochure sites to WhatsApp-ready websites.',
  },
] as const;

export default function ChandigarhLocationPage() {
  const pageUrl = `${SITE_CONFIG.domain}${PAGE_PATH}`;

  const chandigarhGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: 'Website Development Chandigarh & Mohali | Vine B',
        isPartOf: { '@id': `${SITE_CONFIG.domain}/#website` },
        breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
        about: { '@id': `${SITE_CONFIG.domain}/#localbusiness` },
        speakable: {
          '@type': 'SpeakableSpecification',
          cssSelector: ['h1', 'header p'],
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${pageUrl}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_CONFIG.domain },
          { '@type': 'ListItem', position: 2, name: 'Chandigarh', item: pageUrl },
        ],
      },
      {
        '@type': 'Service',
        '@id': `${pageUrl}#service`,
        name: 'Website Development for Chandigarh, Mohali and Panchkula',
        serviceType: 'Website Development',
        provider: { '@id': `${SITE_CONFIG.domain}/#localbusiness` },
        areaServed: ['Chandigarh', 'Mohali', 'Panchkula'],
        url: pageUrl,
        offers: [
          {
            '@type': 'Offer',
            name: 'Business Website',
            price: 14999,
            priceCurrency: 'INR',
            url: pageUrl,
          },
          {
            '@type': 'Offer',
            name: 'Niche Growth Pack (with Lead Tracking & GBP Guidance)',
            price: 24999,
            priceCurrency: 'INR',
            url: pageUrl,
          },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        mainEntity: CHANDIGARH_FAQS.map((item) => ({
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
          __html: JSON.stringify(chandigarhGraph).replace(/</g, '\\u003c'),
        }}
      />

      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 space-y-16">
        <header className="max-w-4xl space-y-6">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs font-mono text-white/50"
          >
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-[#38BDF8]">Chandigarh</span>
          </nav>

          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-[#38BDF8]">
            <MapPin className="w-3.5 h-3.5" /> Serving Chandigarh, Mohali &amp; Panchkula · HQ: Ghaziabad ({SITE_CONFIG.udyamNumber})
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-bold tracking-tight leading-[1.08]">
            Website development for Chandigarh, Mohali and Panchkula businesses
          </h1>

          <div className="rounded-2xl bg-[#0B0E14] border border-[#38BDF8]/30 p-6 text-base sm:text-lg text-white/85 leading-relaxed">
            Vine B Digital builds business websites for Chandigarh, Mohali and Panchkula, starting
            at ₹14,999, delivered in 7 to 14 days once content is ready. Your domain, code and
            Google profile stay in your name. We are based in Ghaziabad, work by call and screen
            share, and visit Chandigarh on planned days.
          </div>

          <div className="flex flex-wrap gap-3 pt-1">
            <a
              href={getWhatsAppUrl(
                'Hi Vine B Digital, I want a sample website preview for my business in Chandigarh / Mohali / Panchkula.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#1ebe5b] text-[#06080F] font-semibold text-sm px-6 py-3 rounded-xl transition-colors"
            >
              <MessageCircle className="w-4 h-4" /> Request Sample on WhatsApp
            </a>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 border border-white/15 hover:border-[#38BDF8] text-white text-sm font-medium px-5 py-3 rounded-xl transition-colors"
            >
              Inspect 15 Live Demos <ArrowRight className="w-4 h-4 text-[#38BDF8]" />
            </Link>
          </div>
        </header>

        {/* Honest Transparency Bar */}
        <section className="rounded-2xl bg-[#0B0E14] border border-white/10 p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-1.5">
            <p className="font-mono text-[11px] uppercase tracking-wider text-[#38BDF8] flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5" /> Registered HQ Only
            </p>
            <p className="text-sm text-white/80 leading-relaxed">
              {SITE_CONFIG.address.full}. We never use fake Chandigarh addresses or virtual office pins.
            </p>
          </div>
          <div className="space-y-1.5">
            <p className="font-mono text-[11px] uppercase tracking-wider text-[#22D3EE] flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" /> Sample First, Pay After
            </p>
            <p className="text-sm text-white/80 leading-relaxed">
              Test your niche sample layout on mobile before approving the written scope and milestone schedule.
            </p>
          </div>
          <div className="space-y-1.5">
            <p className="font-mono text-[11px] uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5" /> 100% Asset Ownership
            </p>
            <p className="text-sm text-white/80 leading-relaxed">
              Domain, Next.js source code, database, and Google accounts stay directly under your legal name.
            </p>
          </div>
        </section>

        {/* Dedicated Tricity Niche Pages */}
        <section className="space-y-6">
          <div className="max-w-3xl space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8]">
              Built for High-Trust Tricity Niches
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Pick your industry page &amp; test a working sample
            </h2>
            <p className="text-sm text-white/70">
              A generic brochure site rarely converts Chandigarh buyers. Each niche page below ships with a live interactive layout preview built for how your customers check trust and enquire.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TRICITY_NICHES.map((niche) => (
              <Link
                key={niche.href}
                href={niche.href}
                className="group rounded-2xl bg-[#0B0E14] border border-white/10 hover:border-[#38BDF8]/60 p-6 flex flex-col justify-between gap-4 transition-colors"
              >
                <div className="space-y-2.5">
                  <p className="font-mono text-[11px] text-[#38BDF8]">{niche.price}</p>
                  <h3 className="text-lg font-bold text-white group-hover:text-[#38BDF8] transition-colors leading-snug">
                    {niche.title}
                  </h3>
                  <p className="text-sm text-white/70 leading-relaxed">{niche.desc}</p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-mono text-white/80 group-hover:text-white">
                  Open Sample &amp; Pricing <ArrowRight className="w-3.5 h-3.5 text-[#38BDF8]" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Transparent Pricing & Tricity Market Context */}
        <section className="space-y-6">
          <div className="max-w-3xl space-y-2">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Transparent pricing for Chandigarh, Mohali &amp; Panchkula
            </h2>
            <p className="text-sm text-white/70">
              Public Tricity listings span roughly ₹8,000 to ₹30,000 on marketplaces, ₹14,999 to ₹20,999 for template builds, and ₹25,000 to ₹1,00,000 for multi-page agencies. Our scope separates standalone websites from full growth packs so you only pay for what you use.
            </p>
          </div>

          <div className="rounded-2xl border border-white/12 overflow-x-auto bg-[#0B0E14]">
            <table className="w-full text-left text-sm">
              <thead className="bg-white/[0.04] font-mono text-xs uppercase text-white/70">
                <tr>
                  <th className="py-3.5 px-5">Service</th>
                  <th className="py-3.5 px-5">Starting Price</th>
                  <th className="py-3.5 px-5">What Is Included</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-white/80">
                <tr>
                  <td className="py-4 px-5 font-semibold text-white">
                    <Link href="/start/website-development" className="hover:text-[#38BDF8] underline underline-offset-4">
                      Business Website
                    </Link>
                  </td>
                  <td className="py-4 px-5 font-mono text-[#38BDF8]">₹14,999</td>
                  <td className="py-4 px-5">Fast Next.js build, WhatsApp CTA, Maps embed, schema &amp; 7-14 day delivery</td>
                </tr>
                <tr>
                  <td className="py-4 px-5 font-semibold text-white">Niche Growth Pack</td>
                  <td className="py-4 px-5 font-mono text-[#38BDF8]">₹24,999</td>
                  <td className="py-4 px-5">Multi-branch/service pages, structured enquiry tracking &amp; GBP optimization guidance</td>
                </tr>
                <tr>
                  <td className="py-4 px-5 font-semibold text-white">
                    <Link href="/start/shopify-ecommerce" className="hover:text-[#38BDF8] underline underline-offset-4">
                      Shopify E-Commerce Store
                    </Link>
                  </td>
                  <td className="py-4 px-5 font-mono text-[#38BDF8]">₹24,999</td>
                  <td className="py-4 px-5">Boutique, D2C or apparel storefront with UPI/COD checkout and shipping setup</td>
                </tr>
                <tr>
                  <td className="py-4 px-5 font-semibold text-white">
                    <Link href="/start/crm-development" className="hover:text-[#38BDF8] underline underline-offset-4">
                      Custom CRM &amp; WhatsApp Pipeline
                    </Link>
                  </td>
                  <td className="py-4 px-5 font-mono text-[#38BDF8]">₹25,000</td>
                  <td className="py-4 px-5">Lead tracking for admissions, visa counsellors or multi-staff sales teams</td>
                </tr>
                <tr>
                  <td className="py-4 px-5 font-semibold text-white">
                    <Link href="/start/seo" className="hover:text-[#38BDF8] underline underline-offset-4">
                      SEO &amp; Google Profile Support
                    </Link>
                  </td>
                  <td className="py-4 px-5 font-mono text-[#38BDF8]">₹9,999 / month</td>
                  <td className="py-4 px-5">Search Console reporting, local page structure &amp; ongoing profile guidance</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Three Cities Breakdown */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {TRICITY_ZONES.map((zone) => (
            <div
              key={zone.name}
              className="rounded-2xl bg-[#0B0E14] border border-white/10 p-6 space-y-2.5"
            >
              <h3 className="text-base font-bold text-white flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#22D3EE] shrink-0 mt-0.5" />
                <span>{zone.name}</span>
              </h3>
              <p className="text-sm text-white/70 leading-relaxed">{zone.note}</p>
            </div>
          ))}
        </section>

        {/* FAQs */}
        <section className="space-y-6 border-t border-white/12 pt-14">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8] mb-2">
              Honest Answers
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Frequently Asked Questions
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {CHANDIGARH_FAQS.map((faq) => (
              <div
                key={faq.question}
                className="rounded-2xl bg-[#0B0E14] border border-white/10 p-6 space-y-2"
              >
                <h3 className="text-base font-semibold text-white">{faq.question}</h3>
                <p className="text-sm text-white/70 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Contact & Funnel */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start border-t border-white/12 pt-14">
          <ContactDirectColumn className="order-2 lg:order-1" />
          <div className="order-1 lg:order-2 lg:col-span-7 min-w-0 w-full">
            <GuidedProjectFunnel initialService="Website Development (Business & Custom Web)" />
          </div>
        </section>

        <div className="flex flex-wrap gap-3 text-xs pt-4 border-t border-white/10">
          <Link href="/start/immigration-consultant-website" className="text-[#38BDF8] hover:underline">
            Immigration &amp; IELTS Websites
          </Link>
          <span className="text-white/30">·</span>
          <Link href="/start/coaching-institute-website" className="text-[#38BDF8] hover:underline">
            Coaching Institute Websites
          </Link>
          <span className="text-white/30">·</span>
          <Link href="/start/clinic-website" className="text-[#38BDF8] hover:underline">
            Clinic &amp; Dentist Websites
          </Link>
          <span className="text-white/30">·</span>
          <Link href="/locations/ghaziabad" className="text-[#38BDF8] hover:underline">
            Ghaziabad HQ
          </Link>
          <span className="text-white/30">·</span>
          <Link href="/our-services" className="text-[#38BDF8] hover:underline">
            All Services &amp; INR Pricing
          </Link>
        </div>
      </div>
    </div>
  );
}

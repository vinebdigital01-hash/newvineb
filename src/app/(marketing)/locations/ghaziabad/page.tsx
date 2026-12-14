import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, MapPin, MessageCircle, Calculator } from 'lucide-react';
import { generateSEO } from '@/lib/seo';
import { SITE_CONFIG, getWhatsAppUrl } from '@/lib/site-config';
import { BreadcrumbStructuredData, FAQStructuredData } from '@/components/StructuredData';

export const metadata: Metadata = generateSEO({
  title: 'Website, CRM & SEO Agency in Ghaziabad',
  description:
    'MSME-registered agency in Patel Nagar, Ghaziabad. Custom CRM from ₹25,000, websites from ₹14,999, web apps from ₹45,000+, SEO & GBP from ₹9,999/mo. Get a written quote.',
  path: '/locations/ghaziabad',
});

const GHAZIABAD_FAQS = [
  {
    question: 'How much does website development cost in Ghaziabad?',
    answer:
      'At Vine B Digital, websites start at ₹14,999, custom CRMs at ₹25,000 and web apps at ₹45,000+. The final price depends on the number of pages, e-commerce, integrations and content. You get a written scope and quote before any work starts.',
  },
  {
    question: 'Is Vine B Digital a registered business, and where is the office?',
    answer:
      'Yes. Vine B Digital is MSME-registered under Udyam number UDYAM-UP-29-0208780. The office is at G, Ravidas Nagar, Patel Nagar 2nd, Ghaziabad, Uttar Pradesh 201001. Call or WhatsApp +91 97174 66626 to fix a time before visiting.',
  },
  {
    question: 'Do I own my website, domain and ad accounts?',
    answer:
      'Yes, 100%. Your domain, source code and ad accounts stay in your name, and you pay ad spend directly to Google or Meta, not through us.',
  },
  {
    question: 'What can a custom CRM do that a spreadsheet cannot?',
    answer:
      'A custom CRM is built around how your team actually sells. It keeps every enquiry in one place, assigns it to a team member, reminds you when to follow up and shows which sources bring paying customers. Custom CRMs start at ₹25,000.',
  },
  {
    question: 'How long does local SEO and Google Business Profile work take in Ghaziabad?',
    answer:
      'Most businesses see early movement in Google Maps within a few weeks. Competitive searches such as "dentist in Indirapuram" usually take three to six months. Nobody can honestly guarantee a number one rank. SEO and GBP management starts at ₹9,999 per month.',
  },
  {
    question: 'Do you work with businesses outside Ghaziabad?',
    answer:
      'Yes. Alongside Ghaziabad we serve Noida, Greater Noida, New Delhi, Gurugram, Faridabad and the wider Delhi NCR. Most work happens by call, WhatsApp and screen-share, and we meet in person in Ghaziabad.',
  },
] as const;

const NEIGHBOURHOODS = [
  {
    area: 'Indirapuram',
    detail:
      'Local competition is heavy: coaching centres, clinics, salons, restaurants and home-service businesses sit within a few kilometres of each other. The first job is usually a fast website plus a properly optimised Google Business Profile, so you appear in map results when someone searches nearby.',
  },
  {
    area: 'Raj Nagar Extension & Vasundhara',
    detail:
      'Dense with residential societies, which means brokers, builders, interior designers and society-based service providers. These businesses live on enquiries, so we build lead-capture pages and a simple CRM that makes sure no call or WhatsApp enquiry goes unanswered.',
  },
  {
    area: 'Vaishali & Kaushambi',
    detail:
      'Near the Delhi border and the metro, customers come from both Ghaziabad and East Delhi. For professional practices, tutors and shops here, we set up service-area targeting so you are found beyond a single street.',
  },
  {
    area: 'Sahibabad Industrial Belt',
    detail:
      'Manufacturers and suppliers here usually need a credible B2B website with product pages, catalogue enquiries and a way to track buyers who ask for quotes, which often means a CRM or web app rather than a brochure site.',
  },
] as const;

export default function GhaziabadLocationPage() {
  const localSchema = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': `${SITE_CONFIG.domain}/locations/ghaziabad#localservice`,
    parentOrganization: { '@id': `${SITE_CONFIG.domain}/#localbusiness` },
    name: `${SITE_CONFIG.brandName} - Ghaziabad`,
    url: `${SITE_CONFIG.domain}/locations/ghaziabad`,
    telephone: SITE_CONFIG.phoneE164,
    email: SITE_CONFIG.email,
    sameAs: [...SITE_CONFIG.sameAs],
    address: {
      '@type': 'PostalAddress',
      streetAddress: SITE_CONFIG.address.street,
      addressLocality: SITE_CONFIG.address.city,
      addressRegion: SITE_CONFIG.address.state,
      postalCode: SITE_CONFIG.address.postalCode,
      addressCountry: SITE_CONFIG.address.country,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: SITE_CONFIG.address.coordinates.lat,
      longitude: SITE_CONFIG.address.coordinates.lng,
    },
    identifier: {
      '@type': 'PropertyValue',
      name: 'Udyam Registration Number',
      value: SITE_CONFIG.udyamNumber,
    },
    areaServed: [
      'Ghaziabad',
      'Indirapuram',
      'Vaishali',
      'Vasundhara',
      'Raj Nagar Extension',
      'Kaushambi',
      'Sahibabad',
      'Noida',
      'Greater Noida',
      'New Delhi',
      'Gurugram',
      'Faridabad',
    ],
    makesOffer: [
      {
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: 'Custom CRM Development' },
        priceSpecification: { '@type': 'PriceSpecification', minPrice: 25000, priceCurrency: 'INR' },
      },
      {
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: 'Website Development' },
        priceSpecification: { '@type': 'PriceSpecification', minPrice: 14999, priceCurrency: 'INR' },
      },
      {
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: 'Web App Development' },
        priceSpecification: { '@type': 'PriceSpecification', minPrice: 45000, priceCurrency: 'INR' },
      },
      {
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: 'SEO and Google Business Profile Management' },
        priceSpecification: {
          '@type': 'UnitPriceSpecification',
          price: 9999,
          priceCurrency: 'INR',
          unitCode: 'MON',
        },
      },
    ],
  };

  return (
    <div className="bg-[#06080F] text-white min-h-screen pt-28 sm:pt-36 pb-28">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(localSchema).replace(/</g, '\\u003c'),
        }}
      />
      <BreadcrumbStructuredData
        items={[
          { name: 'Home', url: SITE_CONFIG.domain },
          { name: 'Ghaziabad', url: `${SITE_CONFIG.domain}/locations/ghaziabad` },
        ]}
      />
      <FAQStructuredData faqs={[...GHAZIABAD_FAQS]} />

      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-xs font-mono text-white/50 mb-8"
        >
          <Link href="/" className="hover:text-white transition-colors">
            Home
          </Link>
          <span>/</span>
          <span className="text-[#38BDF8]">Ghaziabad</span>
        </nav>

        <header className="max-w-4xl space-y-6 mb-14">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-[#38BDF8]">
            <MapPin className="w-3.5 h-3.5" /> Patel Nagar 2nd, Ghaziabad · {SITE_CONFIG.udyamNumber}
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.08]">
            Website Development, Custom CRM &amp; SEO Agency in Ghaziabad
          </h1>
          <div className="rounded-2xl bg-[#0B0E14] border border-[#38BDF8]/30 p-6 text-base sm:text-lg text-white/85 leading-relaxed">
            Vine B Digital is an MSME-registered ({SITE_CONFIG.udyamNumber}) agency in Patel Nagar
            2nd, Ghaziabad. Custom CRMs start at <strong>₹25,000</strong>, websites at{' '}
            <strong>₹14,999</strong>, web apps at <strong>₹45,000+</strong>, and SEO or Google
            Business Profile management at <strong>₹9,999 per month</strong>. You keep 100%
            ownership of your domain, source code and ad accounts.
          </div>

          <div className="flex flex-wrap gap-3 pt-1">
            <Link
              href="/start/crm-development"
              className="inline-flex items-center gap-2 bg-white hover:bg-slate-200 text-[#06080F] font-semibold text-sm px-6 py-3 rounded-xl transition-colors"
            >
              Start Custom CRM (₹25k+) <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/tools/roi-calculator"
              className="inline-flex items-center gap-2 border border-white/15 hover:border-[#38BDF8] text-white text-sm font-medium px-5 py-3 rounded-xl transition-colors"
            >
              <Calculator className="w-4 h-4 text-[#38BDF8]" /> Estimate ROI &amp; Payback
            </Link>
            <a
              href={getWhatsAppUrl('Hi Vine B Digital, I am looking for a written quote in Ghaziabad.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-white/15 hover:border-[#25D366] text-white text-sm font-medium px-5 py-3 rounded-xl transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-[#25D366]" /> WhatsApp {SITE_CONFIG.phoneDisplay}
            </a>
          </div>
        </header>

        {/* Pricing Table */}
        <section className="mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-6">
            What We Build in Ghaziabad
          </h2>
          <div className="rounded-2xl border border-white/12 overflow-hidden bg-[#0B0E14]">
            <table className="w-full text-left text-sm">
              <thead className="bg-white/[0.04] font-mono text-xs uppercase text-white/70">
                <tr>
                  <th className="py-3.5 px-5">Service</th>
                  <th className="py-3.5 px-5">Starting Price</th>
                  <th className="py-3.5 px-5">Scope</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-white/80">
                <tr>
                  <td className="py-4 px-5 font-semibold text-white">
                    <Link href="/start/crm-development" className="hover:text-[#38BDF8] underline underline-offset-4">
                      Custom CRM
                    </Link>
                  </td>
                  <td className="py-4 px-5 font-mono text-[#38BDF8]">₹25,000</td>
                  <td className="py-4 px-5">Single-team pipeline, WhatsApp alerts, follow-up reminders</td>
                </tr>
                <tr>
                  <td className="py-4 px-5 font-semibold text-white">
                    <Link href="/start/website-development" className="hover:text-[#38BDF8] underline underline-offset-4">
                      Business Website
                    </Link>
                  </td>
                  <td className="py-4 px-5 font-mono text-[#38BDF8]">₹14,999</td>
                  <td className="py-4 px-5">Responsive Next.js build, speed optimization, lead capture</td>
                </tr>
                <tr>
                  <td className="py-4 px-5 font-semibold text-white">
                    <Link href="/start/custom-web-apps" className="hover:text-[#38BDF8] underline underline-offset-4">
                      Web Apps &amp; System Design
                    </Link>
                  </td>
                  <td className="py-4 px-5 font-mono text-[#38BDF8]">₹45,000+</td>
                  <td className="py-4 px-5">Client/dealer portals, billing, inventory &amp; approvals</td>
                </tr>
                <tr>
                  <td className="py-4 px-5 font-semibold text-white">
                    <Link href="/start/google-business-profile" className="hover:text-[#38BDF8] underline underline-offset-4">
                      SEO &amp; Google Business Profile
                    </Link>
                  </td>
                  <td className="py-4 px-5 font-mono text-[#38BDF8]">₹9,999 / month</td>
                  <td className="py-4 px-5">Search Console &amp; GBP insights report with analysis</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-white/55 mt-3">
            Final price depends on scope. You get it in writing before work starts.
          </p>
        </section>

        {/* Ghaziabad Case Studies */}
        <section className="mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-3">
            Verified Ghaziabad Case Studies
          </h2>
          <p className="text-white/70 mb-6 max-w-3xl">
            Inspect how we build conversion-focused websites and Google Maps ranking systems for
            Ghaziabad businesses.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Link
              href="/case-studies/real-estate-website-ghaziabad"
              className="rounded-2xl bg-[#0B0E14] border border-white/10 hover:border-[#38BDF8]/50 p-6 space-y-2 transition-colors block"
            >
              <p className="font-mono text-xs uppercase tracking-wider text-[#38BDF8]">
                Real Estate Web Engineering · Crossings Republik
              </p>
              <h3 className="text-lg font-semibold text-white">
                Maa Kali Property Solution (maakaliproperty.in)
              </h3>
              <p className="text-sm text-white/70 leading-relaxed">
                3-unit side-by-side comparison, UP Stamp Duty calculator, RERA legal checklists, and
                responsive buyer shortlisting.
              </p>
            </Link>
            <Link
              href="/case-studies/google-maps-optimization"
              className="rounded-2xl bg-[#0B0E14] border border-white/10 hover:border-[#38BDF8]/50 p-6 space-y-2 transition-colors block"
            >
              <p className="font-mono text-xs uppercase tracking-wider text-[#38BDF8]">
                Google Maps &amp; Local 3-Pack · Ghaziabad &amp; NCR
              </p>
              <h3 className="text-lg font-semibold text-white">
                4 Documented GBP Optimization Case Studies
              </h3>
              <p className="text-sm text-white/70 leading-relaxed">
                Fashion4rock, SK Chevron, M/S Bhumika Kitchen Center, and Gauraa Creation with
                verified GBP Performance metrics.
              </p>
            </Link>
          </div>
        </section>

        {/* Ghaziabad Neighbourhoods */}
        <section className="mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-3">
            Ghaziabad Neighbourhoods We Build For
          </h2>
          <p className="text-white/70 mb-8 max-w-3xl">
            Ghaziabad is not one market. A clinic in Vaishali and a machinery maker in Sahibabad
            need very different things from a website, so we scope each project around how your
            customers actually find you. Our office is in Patel Nagar, within a short drive of all
            of these.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {NEIGHBOURHOODS.map((n) => (
              <div
                key={n.area}
                className="rounded-2xl bg-[#0B0E14] border border-white/10 p-6 space-y-2.5"
              >
                <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#38BDF8] shrink-0" />
                  {n.area}
                </h3>
                <p className="text-sm text-white/70 leading-relaxed">{n.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* FAQs */}
        <section className="mb-14">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-6">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {GHAZIABAD_FAQS.map((faq) => (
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
      </div>
    </div>
  );
}

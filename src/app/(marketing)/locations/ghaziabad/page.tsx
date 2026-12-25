import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, MapPin, MessageCircle, Calculator } from 'lucide-react';
import { generateSEO } from '@/lib/seo';
import { SITE_CONFIG, getWhatsAppUrl } from '@/lib/site-config';

const GHAZIABAD_DESCRIPTION =
  'Vine B Digital is an MSME registered website development company in Patel Nagar, Ghaziabad. Business websites from ₹14,999, Shopify stores from ₹24,999, custom web apps from ₹45,000. Live in 7 to 14 days, 100% ownership.';

const baseMeta = generateSEO({
  title: 'Website Development Company in Ghaziabad | Websites from ₹14,999 | Vine B Digital',
  description: GHAZIABAD_DESCRIPTION,
  path: '/locations/ghaziabad',
});

export const metadata: Metadata = {
  ...baseMeta,
  description: GHAZIABAD_DESCRIPTION,
};

const GHAZIABAD_FAQS = [
  {
    question: 'How much does website development cost in Ghaziabad?',
    answer:
      'At Vine B Digital, a business website starts at ₹14,999, a Shopify store at ₹24,999, a custom CRM at ₹25,000 and a custom web app at ₹45,000. The final price depends on pages, ecommerce and integrations, and you get it in writing before work starts.',
  },
  {
    question: 'How many days will my website take?',
    answer:
      'Most business websites go live in 7 to 14 days after content is ready. Shopify stores and custom web apps take longer depending on products and features, and the timeline is fixed in writing before we start.',
  },
  {
    question: 'Will my website have WhatsApp booking and Google Maps?',
    answer:
      'Yes. Every business website includes a WhatsApp enquiry button, click to call, Google Maps, services and pricing pages, so a customer can reach you in one tap.',
  },
  {
    question: 'Is Vine B Digital a registered business, and where is the office?',
    answer:
      'Yes. Vine B Digital is MSME registered under Udyam number UDYAM-UP-29-0208780. The office is at G, Ravidas Nagar, Patel Nagar 2nd, Ghaziabad, Uttar Pradesh 201001. Call or WhatsApp +91 97174 66626 to fix a time before visiting.',
  },
  {
    question: 'Do I own my website, domain and ad accounts?',
    answer:
      'Yes, 100%. Your domain, website, source code and ad accounts stay in your name. If you ever move to another developer, everything goes with you.',
  },
  {
    question: 'I already have an old website. Can you redesign it?',
    answer:
      'Yes. We handle website redesign in Ghaziabad without losing your Google rankings, and we tell you honestly if your current website only needs small fixes instead of a full rebuild.',
  },
  {
    question: 'Do you work with businesses outside Ghaziabad?',
    answer:
      'Yes. Alongside Ghaziabad we serve Noida, Greater Noida, New Delhi, Gurugram, Faridabad and the wider Delhi NCR. Most work happens by call, WhatsApp and screen share, and we meet in person in Ghaziabad.',
  },
] as const;

const NEIGHBOURHOODS = [
  {
    area: 'Indirapuram - Website Developer in Indirapuram',
    detail:
      'As a website developer in Indirapuram, we see heavy local competition across coaching centres, clinics, salons, restaurants and home-service businesses within a few kilometres of each other. The first job is usually a fast website plus a properly optimised Google Business Profile, so you appear in map results when someone searches nearby.',
  },
  {
    area: 'Raj Nagar Extension & Vasundhara - Website Developer in Raj Nagar Extension',
    detail:
      'Businesses working with a website developer in Raj Nagar Extension and Vasundhara serve dense residential societies, including builders, interior designers and local service providers. These businesses live on enquiries, so we build lead-capture pages and a simple CRM that makes sure no call or WhatsApp enquiry goes unanswered.',
  },
  {
    area: 'Vaishali & Kaushambi - Website Developer in Vaishali Ghaziabad',
    detail:
      'If you need a website developer in Vaishali Ghaziabad or Kaushambi near the Delhi border, customers often arrive from both Ghaziabad and East Delhi. For professional practices, tutors and shops here, we set up service-area targeting so you are found beyond a single street.',
  },
  {
    area: 'Sahibabad Industrial Belt',
    detail:
      'Manufacturers and suppliers here usually need a credible B2B website with product pages, catalogue enquiries and a way to track buyers who ask for quotes, which often means a CRM or web app rather than a brochure site.',
  },
] as const;

export default function GhaziabadLocationPage() {
  const pageUrl = `${SITE_CONFIG.domain}/locations/ghaziabad`;

  const ghaziabadGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: 'Website Development Company in Ghaziabad | Websites from ₹14,999 | Vine B Digital',
        isPartOf: { '@id': `${SITE_CONFIG.domain}/#website` },
        breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${pageUrl}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_CONFIG.domain },
          { '@type': 'ListItem', position: 2, name: 'Ghaziabad', item: pageUrl },
        ],
      },
      {
        '@type': 'LocalBusiness',
        '@id': `${pageUrl}#localservice`,
        parentOrganization: { '@id': `${SITE_CONFIG.domain}/#localbusiness` },
        name: SITE_CONFIG.brandName,
        description:
          'Website development company in Ghaziabad building business websites, Shopify stores, custom CRM systems and custom web apps for businesses in Ghaziabad, Noida, Gurugram and Delhi NCR.',
        url: pageUrl,
        telephone: '+91 97174 66626',
        email: 'hello@vinebdigital.com',
        priceRange: '₹9,999 to ₹45,000+',
        sameAs: [...SITE_CONFIG.sameAs],
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'G, Ravidas Nagar, Patel Nagar 2nd',
          addressLocality: 'Ghaziabad',
          addressRegion: 'UP',
          postalCode: '201001',
          addressCountry: 'IN',
        },
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: [
              'Monday',
              'Tuesday',
              'Wednesday',
              'Thursday',
              'Friday',
              'Saturday',
            ],
            opens: '10:00',
            closes: '19:30',
          },
        ],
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
      },
      {
        '@type': 'Service',
        '@id': `${pageUrl}#service`,
        name: 'Website Development in Ghaziabad',
        serviceType: 'Website Development',
        provider: { '@id': `${SITE_CONFIG.domain}/#localbusiness` },
        areaServed: 'Ghaziabad',
        url: pageUrl,
        offers: {
          '@type': 'Offer',
          price: 14999,
          priceCurrency: 'INR',
          url: pageUrl,
        },
      },
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        mainEntity: GHAZIABAD_FAQS.map((item) => ({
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
          __html: JSON.stringify(ghaziabadGraph).replace(/</g, '\\u003c'),
        }}
      />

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
            Website Development Company in Ghaziabad
          </h1>
          <p className="text-lg sm:text-xl text-white/85 leading-relaxed max-w-3xl">
            Websites that bring customers. Design people remember. Pricing that is clear. From ₹14,999, live in 7 to 14 days.
          </p>
          <p className="text-xs sm:text-sm font-mono text-[#38BDF8] tracking-wide">
            Website ₹14,999 | Shopify ₹24,999 | CRM ₹25,000 | Web App ₹45,000
          </p>
          <div className="rounded-2xl bg-[#0B0E14] border border-[#38BDF8]/30 p-6 text-base sm:text-lg text-white/85 leading-relaxed">
            Vine B Digital is an MSME registered ({SITE_CONFIG.udyamNumber}) website development
            company in Patel Nagar 2nd, Ghaziabad. Custom CRMs start at <strong>₹25,000</strong>,
            websites at <strong>₹14,999</strong>, Shopify stores at <strong>₹24,999</strong>, web
            apps at <strong>₹45,000</strong>, and SEO or Google Business Profile management at{' '}
            <strong>₹9,999 per month</strong>. You keep 100% ownership of your domain, website and
            source code.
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

        {/* First 100 Words GEO Answer Block */}
        <section aria-label="Quick Answer" className="mb-14">
          <div className="geo-summary rounded-2xl bg-[#0B0E14] border border-[#38BDF8]/30 p-6 sm:p-8 text-base sm:text-lg text-white/85 leading-relaxed">
            Vine B Digital is an MSME registered website development company in Patel Nagar, Ghaziabad, serving businesses across Delhi NCR and pan India. A business website starts at ₹14,999 and goes live in 7 to 14 days with WhatsApp enquiry buttons, Google Maps, services and pricing pages. Shopify stores start at ₹24,999, custom CRM systems at ₹25,000 and custom web apps at ₹45,000. Your domain, website and source code stay 100% in your name, with the full price given in writing before work starts.
          </div>
        </section>

        {/* Pricing Table */}
        <section className="mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-6">
            Website Development Cost in Ghaziabad
          </h2>
          <div className="rounded-2xl border border-white/12 overflow-x-auto bg-[#0B0E14]">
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
                    <Link href="/start/website-development" className="hover:text-[#38BDF8] underline underline-offset-4">
                      Business Website Design Ghaziabad
                    </Link>
                  </td>
                  <td className="py-4 px-5 font-mono text-[#38BDF8]">₹14,999</td>
                  <td className="py-4 px-5">Responsive Next.js build, WhatsApp enquiry buttons, speed optimization and Google Maps</td>
                </tr>
                <tr>
                  <td className="py-4 px-5 font-semibold text-white">
                    <Link href="/start/shopify-ecommerce" className="hover:text-[#38BDF8] underline underline-offset-4">
                      Shopify Store &amp; Ecommerce Website Development Ghaziabad
                    </Link>
                  </td>
                  <td className="py-4 px-5 font-mono text-[#38BDF8]">₹24,999</td>
                  <td className="py-4 px-5">Shopify store development in Ghaziabad with UPI checkout, product collections and shipping setup</td>
                </tr>
                <tr>
                  <td className="py-4 px-5 font-semibold text-white">
                    <Link href="/start/crm-development" className="hover:text-[#38BDF8] underline underline-offset-4">
                      Custom CRM Development Ghaziabad
                    </Link>
                  </td>
                  <td className="py-4 px-5 font-mono text-[#38BDF8]">₹25,000</td>
                  <td className="py-4 px-5">Single-team pipeline, WhatsApp alerts and automated follow-up reminders</td>
                </tr>
                <tr>
                  <td className="py-4 px-5 font-semibold text-white">
                    <Link href="/start/custom-web-apps" className="hover:text-[#38BDF8] underline underline-offset-4">
                      Web Apps &amp; System Design
                    </Link>
                  </td>
                  <td className="py-4 px-5 font-mono text-[#38BDF8]">₹45,000</td>
                  <td className="py-4 px-5">Client and dealer portals, billing, inventory and approvals</td>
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
          <p className="text-xs text-white/55 mt-3 leading-relaxed">
            Final price depends on scope, and you get it in writing before work starts. When comparing the best website development company in Ghaziabad for your business, check three things before paying: written scope, real client work, and full domain and code ownership.
          </p>
        </section>

        {/* More services in Ghaziabad */}
        <section className="mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-3">
            More services in Ghaziabad
          </h2>
          <p className="text-white/70 mb-6 max-w-3xl">
            Alongside website development, Shopify stores, custom CRMs and custom web apps, Vine B Digital also provides these growth and marketplace services for Ghaziabad businesses.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              {
                title: 'SEO in Ghaziabad',
                href: '/start/seo',
                desc: 'Technical site audits, local keyword pages, clean schema markup and Search Console tracking built to improve organic enquiries.',
              },
              {
                title: 'Google Business Profile optimisation in Ghaziabad',
                href: '/start/google-business-profile',
                desc: 'Category accuracy, service listings, regular updates and review workflows so local customers find your Patel Nagar or NCR business on Maps.',
              },
              {
                title: 'Google Ads management in Ghaziabad',
                href: '/start/performance-marketing',
                desc: 'High-intent Search campaigns with conversion tracking and direct ad-account ownership so you pay ad spend straight to Google.',
              },
              {
                title: 'Meta Ads management in Ghaziabad',
                href: '/start/performance-marketing',
                desc: 'Lead generation and Click-to-WhatsApp campaigns on Facebook and Instagram with clear weekly CPL reporting.',
              },
              {
                title: 'Amazon, Flipkart, Myntra and Meesho seller management',
                href: '/start/marketplace-management',
                desc: 'Account onboarding, keyword-indexed product listings, catalogue hygiene and marketplace ad management for Indian sellers.',
              },
            ].map((srv) => (
              <Link
                key={srv.title}
                href={srv.href}
                className="rounded-2xl bg-[#0B0E14] border border-white/10 hover:border-[#38BDF8]/50 p-5 space-y-2 transition-colors block"
              >
                <h3 className="text-base font-semibold text-white">{srv.title}</h3>
                <p className="text-sm text-white/70 leading-relaxed">{srv.desc}</p>
                <p className="text-xs font-mono text-[#38BDF8] pt-1">View service scope &rarr;</p>
              </Link>
            ))}
          </div>
        </section>

        {/* Ghaziabad Case Studies */}
        <section className="mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-3">
            Verified Ghaziabad Case Studies
          </h2>
          <p className="text-white/70 mb-6 max-w-3xl">
            Real client websites and interactive demos built for businesses in Ghaziabad, Delhi NCR, and beyond.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                name: 'Maa Kali Property Solution',
                tag: 'Real Estate Platform',
                domain: 'Crossings Republik · NH-24',
                initials: 'MK',
                kind: 'Live Client' as const,
                built:
                  'Real estate decision website for Crossings Republik & NH-24, Ghaziabad with 3-unit comparison, UP Stamp Duty calculator, and RERA legal checklists.',
                href: '/case-studies/real-estate-website-ghaziabad',
                linkLabel: 'View Case Study',
              },
              {
                name: 'SK Chevron',
                tag: 'B2B Manufacturing',
                domain: 'skchevron.com',
                initials: 'SK',
                kind: 'Live Client' as const,
                built:
                  'B2B architectural glass manufacturing website catalog with distributor enquiry flow and Google Business Profile optimization.',
                href: '/case-studies/google-maps-optimization/skchevron',
                linkLabel: 'View Case Study',
              },
              {
                name: 'Cuberro UK',
                tag: 'E-Commerce Storefront',
                domain: 'cuberro.com',
                initials: 'CU',
                kind: 'Live Client' as const,
                built:
                  'Multi-category baby gear and nursery e-commerce storefront with structured category discovery and mobile cart UX.',
                href: '/projects/cuberro',
                linkLabel: 'View Project',
              },
              {
                name: 'Duti Heritage',
                tag: 'D2C Apparel Store',
                domain: 'dutiheritage.co.in',
                initials: 'DH',
                kind: 'Live Client' as const,
                built:
                  'Mobile-first women ethnic and fusion apparel storefront with curated collections and WhatsApp order support.',
                href: '/projects/dutiheritage',
                linkLabel: 'View Project',
              },
              {
                name: 'Fashion4rock',
                tag: 'Apparel Demo & GBP',
                domain: 'Interactive Demo',
                initials: 'F4',
                kind: 'Demo' as const,
                built:
                  'Interactive apparel storefront demo with shop-the-reel merchandising, plus documented Google Business Profile optimization.',
                href: '/case-studies/google-maps-optimization/fashion4rock',
                linkLabel: 'View Demo & Case Study',
              },
              {
                name: 'Gauraa Creation',
                tag: 'Local SEO & Maps',
                domain: 'Ghaziabad · Delhi NCR',
                initials: 'GC',
                kind: 'Live Client' as const,
                built:
                  'Local search and Google Business Profile optimization in Ghaziabad and Delhi NCR for higher map discovery.',
                href: '/case-studies/google-maps-optimization/gauraa-creation',
                linkLabel: 'View Case Study',
              },
              {
                name: 'M/S Bhumika Kitchen Center',
                tag: 'Local SEO & Maps',
                domain: 'Ghaziabad · Kitchenware',
                initials: 'BK',
                kind: 'Live Client' as const,
                built:
                  'Local search and Google Business Profile optimization in Ghaziabad for kitchenware and appliance buyers.',
                href: '/case-studies/google-maps-optimization/bhumika-kitchen-center',
                linkLabel: 'View Case Study',
              },
            ].map((item) => {
              const isDemo = item.kind === 'Demo';
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`group rounded-2xl p-5 space-y-4 transition-colors block ${
                    isDemo
                      ? 'bg-[#0B0E14]/90 border border-[#38BDF8]/30 hover:border-[#38BDF8]'
                      : 'bg-[#0B0E14] border border-white/10 hover:border-emerald-400/50'
                  }`}
                >
                  <div
                    className="h-36 rounded-xl border border-white/[0.08] bg-[#06080F] p-4 flex flex-col justify-between relative overflow-hidden"
                    style={{
                      backgroundImage:
                        'radial-gradient(rgba(255,255,255,0.06) 1px, transparent 1px)',
                      backgroundSize: '16px 16px',
                    }}
                  >
                    <div className="flex items-center justify-between gap-2 relative z-10">
                      <span
                        className={`inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full border ${
                          isDemo
                            ? 'text-[#38BDF8] border-[#38BDF8]/30 bg-[#0B0E14]/90'
                            : 'text-emerald-400 border-emerald-500/30 bg-[#0B0E14]/90'
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            isDemo ? 'bg-[#38BDF8]' : 'bg-emerald-400'
                          }`}
                        />
                        {item.kind}
                      </span>
                      <span className="font-mono text-[10px] text-white/45 truncate">
                        {item.tag}
                      </span>
                    </div>

                    <div className="flex items-end justify-between gap-3 relative z-10">
                      <div className="min-w-0">
                        <p className="text-base font-bold text-white truncate group-hover:text-[#38BDF8] transition-colors">
                          {item.name}
                        </p>
                        <p className="font-mono text-[11px] text-white/50 truncate mt-0.5">
                          {item.domain}
                        </p>
                      </div>
                      <span className="w-10 h-10 rounded-xl border border-white/12 bg-white/[0.04] font-mono text-xs font-bold text-white/85 flex items-center justify-center shrink-0">
                        {item.initials}
                      </span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-lg font-semibold text-white">{item.name}</h3>
                    <p className="text-sm text-white/70 leading-relaxed">{item.built}</p>
                    <p className="text-xs font-mono text-[#38BDF8] pt-1">
                      {item.linkLabel} &rarr;
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Ghaziabad Neighbourhoods */}
        <section className="mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-3">
            Areas Our Website Development Company in Ghaziabad Serves
          </h2>
          <p className="text-white/70 mb-8 max-w-3xl">
            Working with a local website developer in Ghaziabad matters because a clinic in Vaishali and a machinery maker in Sahibabad need very different things from a website. We scope each project around how your customers actually find you, and our office is in Patel Nagar, within a short drive of all of these.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {NEIGHBOURHOODS.map((n) => (
              <div
                key={n.area}
                className="rounded-2xl bg-[#0B0E14] border border-white/10 p-6 space-y-2.5"
              >
                {/* Neighbourhood subpages do not exist yet; keep heading unlinked */}
                <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#38BDF8] shrink-0" />
                  {n.area}
                </h3>
                <p className="text-sm text-white/70 leading-relaxed">{n.detail}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-2xl bg-[#0B0E14] border border-white/10 p-6 space-y-3">
            <h3 className="text-base font-semibold text-white">
              Helpful Guides &amp; Next Steps
            </h3>
            <p className="text-sm text-white/70 leading-relaxed">
              Compare{' '}
              <Link
                href="/blog/website-development-cost-delhi-ncr"
                className="text-[#38BDF8] hover:underline underline-offset-4"
              >
                website development cost in Delhi NCR
              </Link>
              , explore{' '}
              <Link
                href="/blog/custom-crm-whatsapp-automation-delhi-ncr"
                className="text-[#38BDF8] hover:underline underline-offset-4"
              >
                custom CRM development and WhatsApp automation
              </Link>
              , review{' '}
              <Link
                href="/start/shopify-ecommerce"
                className="text-[#38BDF8] hover:underline underline-offset-4"
              >
                Shopify store development in Ghaziabad
              </Link>
              , or{' '}
              <Link
                href="/contact-us/call"
                className="text-[#38BDF8] hover:underline underline-offset-4"
              >
                book a 45-minute website consultation
              </Link>{' '}
              with our Patel Nagar team.
            </p>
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

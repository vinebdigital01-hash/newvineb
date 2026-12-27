import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, CheckCircle2, Clock, CreditCard, Monitor } from 'lucide-react';
import { PUBLIC_FAQS, PUBLIC_SERVICES } from '@/lib/agency-knowledge';
import { SITE_CONFIG } from '@/lib/site-config';
import { getShowcaseByService } from '@/lib/demos';
import { generateSEO } from '@/lib/seo';
import { ServiceOrderButton } from '@/components/ServiceOrderButton';

export const metadata: Metadata = generateSEO({
  title: 'Services, Live Demos & INR Pricing',
  description:
    'Explore transparent INR pricing paired with live interactive demos for Website Development (from ₹14,999), Shopify & E-Commerce (from ₹24,999), SEO & Google Business Profile (from ₹9,999/mo), and Performance Ads.',
  path: '/our-services',
});

export default function ServicesPage() {
  const pageUrl = `${SITE_CONFIG.domain}/our-services`;
  const servicesGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: 'Services, Live Demos & INR Pricing | Vine B Digital',
        isPartOf: { '@id': `${SITE_CONFIG.domain}/#website` },
        breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${pageUrl}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_CONFIG.domain },
          { '@type': 'ListItem', position: 2, name: 'Services', item: pageUrl },
        ],
      },
      {
        '@type': 'OfferCatalog',
        '@id': `${pageUrl}#catalog`,
        name: 'Services, Live Demos & INR Pricing',
        itemListElement: PUBLIC_SERVICES.map((srv) => ({
          '@type': 'Offer',
          price: srv.startingPriceNumeric,
          priceCurrency: 'INR',
          itemOffered: {
            '@type': 'Service',
            name: srv.name,
            serviceType: srv.name,
            description: srv.summary,
            url: `${SITE_CONFIG.domain}/start/${srv.slug}`,
            areaServed: [...SITE_CONFIG.serviceCities.slice(0, 4), 'Delhi NCR', 'India'],
            provider: { '@id': `${SITE_CONFIG.domain}/#localbusiness` },
          },
        })),
      },
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        mainEntity: PUBLIC_FAQS.map((item) => ({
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
          __html: JSON.stringify(servicesGraph).replace(/</g, '\\u003c'),
        }}
      />
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="max-w-4xl mb-14 sm:mb-20">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8] mb-4">
            Services, Live Demos &amp; INR Pricing
          </p>
          <h1 className="text-4xl sm:text-6xl lg:text-[64px] font-bold tracking-tight leading-[1.05] mb-6">
            Clear INR pricing. Real demos to inspect first.
          </h1>
          <p className="text-base sm:text-xl text-white/70 leading-relaxed max-w-3xl mb-8">
            Vine B Digital builds business websites from ₹14,999, Shopify stores from ₹24,999,
            custom CRMs from ₹25,000, Next.js web apps from ₹45,000+, and SEO, Google Business
            Profile, or ad retainers from ₹9,999/month. Preview live interactive demos first, then
            start your guided brief with written deliverables, timelines, and 100% ownership.
          </p>

          {/* Top 3-Step Funnel Orientation */}
          <div className="grid grid-cols-1 sm:grid-cols-3 border-y border-white/12 divide-y sm:divide-y-0 sm:divide-x divide-white/12">
            {[
              { step: '01 · INSPECT', label: 'Pick a service & test matching live demos' },
              { step: '02 · CONFIGURE', label: 'Confirm scope, timeline & budget in the brief funnel' },
              { step: '03 · LAUNCH', label: 'Receive scope PDF & milestone INR invoice within 24h' },
            ].map((item) => (
              <div key={item.step} className="py-4 sm:px-5 first:sm:pl-0 last:sm:pr-0">
                <span className="font-mono text-[11px] text-[#38BDF8] block mb-1">
                  {item.step}
                </span>
                <p className="text-xs sm:text-sm text-white/80 font-medium">{item.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Service Catalog with Linked Live Demos + Transparent INR Pricing */}
        <div className="divide-y divide-white/12 border-t border-b border-white/12">
          {PUBLIC_SERVICES.map((service) => {
            const matchingDemos = getShowcaseByService(service.name);
            return (
              <div
                key={service.num}
                className="py-10 sm:py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
              >
                <div className="lg:col-span-5">
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <span className="font-mono text-xs text-[#38BDF8] tracking-widest">
                      {service.num} / 0{PUBLIC_SERVICES.length}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded bg-white/[0.05] border border-white/10 text-white/75">
                      <Clock className="w-3 h-3 text-[#38BDF8]" /> {service.deliveryTimeline}
                    </span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-white mb-3">
                    {service.name}
                  </h2>
                  <p className="text-sm sm:text-base text-white/65 leading-relaxed mb-5">
                    {service.summary}
                  </p>

                  {/* Matching Live Demo Chips: Direct to Interactive Preview Stage */}
                  {matchingDemos.length > 0 && (
                    <div className="pt-4 border-t border-white/10">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-white/45 mb-2.5">
                        Inspect Matching Live Demos
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {matchingDemos.slice(0, 4).map((demo) => (
                          <Link
                            key={demo.id}
                            href={`/projects/${demo.id}`}
                            className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg bg-[#0B0E14] border border-white/12 hover:border-[#38BDF8] text-white/85 hover:text-white transition-colors"
                          >
                            <Monitor className="w-3 h-3 text-[#38BDF8]" />
                            {demo.name}
                            <ArrowUpRight className="w-3 h-3 text-white/45" />
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5 pt-1">
                  {service.deliverables.map((item) => (
                    <div key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" />
                      <span className="text-sm text-white/85">{item}</span>
                    </div>
                  ))}
                </div>

                <div className="lg:col-span-3 flex flex-col lg:items-end justify-between gap-4 pt-1">
                  <div className="lg:text-right">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-white/45">
                      Starting ({service.billingModel})
                    </p>
                    <div className="text-2xl sm:text-3xl font-bold text-white tracking-tight mt-0.5">
                      {service.startingPriceInr}
                    </div>
                    <p className="text-[11px] text-white/50 mt-0.5">
                      Transparent INR Invoice · Scope confirmed pre-pay
                    </p>
                  </div>

                  <div className="flex flex-wrap lg:justify-end gap-2.5">
                    {service.name.toLowerCase().includes('google business profile') && (
                      <Link
                        href="/case-studies/google-maps-optimization"
                        className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium px-4 py-2.5 rounded-xl border border-[#38BDF8]/40 bg-[#38BDF8]/10 hover:bg-[#38BDF8]/20 text-[#38BDF8] transition-colors"
                      >
                        View GBP Case Studies
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    )}
                    {matchingDemos[0] && (
                      <Link
                        href={`/projects/${matchingDemos[0].id}`}
                        className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium px-4 py-2.5 rounded-xl border border-white/15 hover:border-white/35 text-white/85 hover:text-white transition-colors"
                      >
                        Watch Demo
                      </Link>
                    )}
                    <ServiceOrderButton
                      serviceLabel={service.name}
                      serviceSlug={service.slug}
                      demoId={matchingDemos[0]?.id}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Payment, Billing & Compliance Disclosure Strip */}
        <div className="mt-16 rounded-2xl bg-[#0B0E14] border border-white/12 p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-4">
            <p className="font-mono text-xs uppercase tracking-wider text-[#38BDF8]">
              Billing, Payment &amp; Digital Delivery Standards
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Simple milestone billing with full buyer protection.
            </h2>
            <p className="text-sm sm:text-base text-white/70 leading-relaxed">
              Projects are billed clearly in INR via UPI, Credit/Debit Cards, NetBanking, or Bank
              Transfer. One-time website builds follow 50% advance on scope sign-off and 50% prior
              to launch; monthly SEO, GMB &amp; ads retainers bill per 30-day cycle with formal INR
              invoices. Paid ad budgets go directly from your account to Meta or Google.
            </p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-white/60 pt-1">
              <span className="inline-flex items-center gap-1.5">
                <CreditCard className="w-3.5 h-3.5 text-[#38BDF8]" /> UPI · Cards · NetBanking
              </span>
              <span>·</span>
              <span>
                {SITE_CONFIG.legalName} ({SITE_CONFIG.udyamNumber})
              </span>
              <span>·</span>
              <Link href="/refund-and-cancellation" className="text-[#38BDF8] hover:underline">
                Refund Policy
              </Link>
              <span>·</span>
              <Link href="/service-delivery-policy" className="text-[#38BDF8] hover:underline">
                Digital Delivery Policy
              </Link>
              <span>·</span>
              <Link href="/terms-and-conditions" className="text-[#38BDF8] hover:underline">
                Terms
              </Link>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-3">
            <ServiceOrderButton
              serviceLabel="Custom Agency Proposal"
              variant="secondary"
            />
            <div className="flex flex-wrap items-center justify-center lg:justify-end gap-4 text-xs sm:text-sm font-medium">
              <Link
                href="/projects"
                className="inline-flex items-center gap-1.5 text-white/75 hover:text-white transition-colors"
              >
                Browse All 15 Live Demos <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/tools/roi-calculator"
                className="text-[#38BDF8] hover:underline underline-offset-4"
              >
                ROI Calculator
              </Link>
              <Link
                href="/tools/flipkart-settlement-calculator"
                className="text-[#38BDF8] hover:underline underline-offset-4"
              >
                Flipkart Calculator
              </Link>
              <Link
                href="/contact-us/call"
                className="text-white/75 hover:text-white underline underline-offset-4"
              >
                Book 45-Min Call
              </Link>
            </div>
          </div>
        </div>

        {/* Service, Billing & Ownership FAQs (Matches FAQStructuredData) */}
        <section className="mt-16 border-t border-white/12 pt-14">
          <div className="max-w-3xl mb-8">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8] mb-2">
              Frequently Asked Questions
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Pricing, timelines &amp; asset ownership clarity.
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PUBLIC_FAQS.map((faq) => (
              <div
                key={faq.question}
                className="rounded-2xl bg-[#0B0E14] border border-white/10 p-6 space-y-2.5"
              >
                <h3 className="text-base font-semibold text-white">{faq.question}</h3>
                <p className="text-sm text-white/65 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

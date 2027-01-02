import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CheckCircle2 } from 'lucide-react';
import GuidedProjectFunnel from '@/components/GuidedProjectFunnel';
import ContactDirectColumn from '@/components/ContactDirectColumn';
import { PUBLIC_SERVICES, getServiceBySlug } from '@/lib/agency-knowledge';
import { getShowcaseByService } from '@/lib/demos';
import { generateSEO } from '@/lib/seo';
import { SITE_CONFIG } from '@/lib/site-config';

export function generateStaticParams() {
  return PUBLIC_SERVICES.map((s) => ({ slug: s.slug }));
}

interface ServiceSeoOverride {
  title: string;
  description: string;
  h1: string;
  keywords: string[];
  stackTitle: string;
  stackItems: string[];
  relatedLinks: { label: string; href: string }[];
}

const SERVICE_SEO_OVERRIDES: Record<string, ServiceSeoOverride> = {
  'shopify-ecommerce': {
    title: 'Shopify Development Agency Delhi NCR',
    description:
      'Custom Shopify store development, Shopify Liquid & headless Next.js storefronts, prepaid UPI checkout optimization, COD RTO WhatsApp verification, and Shiprocket/Delhivery setup across Delhi NCR & India.',
    h1: 'Shopify Development & High-Converting E-Commerce Stores',
    keywords: [
      'shopify development',
      'shopify development agency india',
      'shopify developer delhi ncr',
      'shopify store development ghaziabad noida gurugram',
      'shopify cod rto optimization',
      'custom shopify theme development india',
    ],
    stackTitle: 'Shopify Engineering Stack & D2C Conversion Architecture',
    stackItems: [
      'Custom Shopify Liquid themes & headless Next.js storefronts built for 4G mobile speed',
      'Razorpay, Cashfree & PayU prepaid UPI checkout discounts to reduce Cash-on-Delivery RTO',
      'WhatsApp automated COD order confirmation & Shiprocket / Delhivery fulfillment sync',
      'Meta Pixel + CAPI, Google Merchant Center feed & Enhanced Conversions setup',
    ],
    relatedLinks: [
      { label: 'Shopify B2B Wholesale Portals, Net-Terms & Tally Sync', href: '/blog/shopify-b2b-wholesale-portal-erp-sync-delhi-ncr' },
      { label: 'Shopify Technical SEO, Speed & 1-Tap UPI Checkout', href: '/blog/shopify-technical-seo-speed-upi-checkout-delhi-ncr' },
      { label: 'Shopify Development & E-Commerce Growth', href: '/blog/shopify-development-agency-delhi-ncr-ecommerce-growth' },
      { label: 'Shopify COD RTO Reduction Guide', href: '/blog/shopify-cod-rto-reduction-whatsapp-india' },
      { label: 'Flipkart Net Settlement Calculator (Free)', href: '/tools/flipkart-settlement-calculator' },
      { label: 'Meesho Profit Calculator (Free)', href: '/tools/meesho-profit-calculator' },
      { label: 'All Free Seller & ROI Tools', href: '/tools' },
      { label: 'Shopify & Website Cost Guide (NCR)', href: '/blog/website-development-cost-delhi-ncr' },
      { label: 'Google PMax vs Meta Advantage+ D2C', href: '/blog/google-pmax-vs-meta-advantage-plus-d2c-roas-india' },
      { label: 'Inspect Live E-Commerce Demos', href: '/projects/category/ecommerce' },
    ],
  },
  'website-development': {
    title: 'Website Development Company Delhi NCR',
    description:
      'Custom Next.js & React website development in Ghaziabad, Noida, Gurugram & Delhi NCR starting at ₹14,999. Sub-second Core Web Vitals, technical SEO, RERA/B2B catalogs, and 100% code ownership.',
    h1: 'Website Development & Next.js Web Engineering in Delhi NCR',
    keywords: [
      'web development',
      'website development company ghaziabad',
      'website development agency delhi ncr',
      'nextjs web development india',
      'b2b website development noida gurugram',
      'real estate website development ghaziabad',
    ],
    stackTitle: 'Modern Web Development Standards & Core Web Vitals',
    stackItems: [
      'Next.js App Router, TypeScript & Tailwind CSS for sub-second SSR/SSG page loads',
      'Built-in technical SEO: semantic H1-H3, JSON-LD schema, canonicals & sitemap.xml',
      'Turnstile-protected WhatsApp + Cal.id conversational lead funnels with UTM tracking',
      '100% Git repository, domain, cloud hosting & source code ownership from day one',
    ],
    relatedLinks: [
      { label: 'Website Development Agency Evaluation Checklist (NCR)', href: '/blog/website-development-agency-evaluation-checklist-delhi-ncr' },
      { label: 'UP Medical Store Website & FSDA Order Guide', href: '/blog/up-medical-store-website-fsda-order' },
      { label: 'Hospital Pharmacy PTR/PTC Website (UP)', href: '/start/hospital-pharmacy-website' },
      { label: 'Sahibabad Factory Website Cost & RFQ Guide', href: '/blog/factory-website-cost-sahibabad-ghaziabad' },
      { label: 'B2B SaaS Next.js Redesign (Gurugram & Noida)', href: '/blog/b2b-saas-website-redesign-nextjs-gurugram-noida' },
      { label: 'WordPress to Next.js Migration (Delhi NCR)', href: '/blog/wordpress-to-nextjs-migration-delhi-ncr' },
      { label: 'Next.js Web Development & System Design', href: '/blog/nextjs-system-design-website-development-delhi-ncr' },
      { label: 'K-12 School & Coaching Admissions Playbook', href: '/blog/school-coaching-admissions-website-seo-delhi-ncr' },
      { label: 'Ghaziabad Real Estate Case Study', href: '/case-studies/real-estate-website-ghaziabad' },
      { label: 'B2B Manufacturing Website & RFQ SEO', href: '/blog/b2b-manufacturing-website-rfq-seo-delhi-ncr' },
      { label: 'Website Cost Breakdown (2027 Guide)', href: '/blog/website-development-cost-delhi-ncr' },
    ],
  },
  'custom-web-apps': {
    title: 'Custom Web Apps & System Design India',
    description:
      'Full-stack web application development and scalable system design in Delhi NCR & India: Next.js, PostgreSQL, REST/GraphQL APIs, role-based client portals, billing workflows & milestone architecture.',
    h1: 'Custom Web Applications & Scalable System Design',
    keywords: [
      'system design',
      'web system design agency india',
      'custom web application development delhi ncr',
      'client portal development noida gurugram',
      'saas mvp development india',
      'nextjs postgresql system architecture',
    ],
    stackTitle: 'Full-Stack System Design & Production Architecture',
    stackItems: [
      'Database schema modeling (PostgreSQL / Firestore), indexing & role-based access control (RBAC)',
      'REST/RPC API design, webhook orchestration, Cal/WhatsApp integrations & audit logging',
      'Multi-tenant client/dealer portals, approval workflows, quotation engines & PDF billing',
      'Clean CI/CD deployment, automated backups & 100% cloud/Git ownership handover',
    ],
    relatedLinks: [
      { label: 'DPDP Client Portals, Next.js RBAC & API Security Audit', href: '/blog/dpdp-compliant-client-portals-nextjs-rbac-security-delhi-ncr' },
      { label: 'Shopify B2B Wholesale Portals & Tally Sync (NCR)', href: '/blog/shopify-b2b-wholesale-portal-erp-sync-delhi-ncr' },
      { label: 'Custom Web App & MVP Validation Architecture', href: '/blog/custom-web-app-mvp-validation-nextjs-system-architecture-delhi-ncr' },
      { label: 'Custom Web Apps & Client Portals Guide', href: '/blog/custom-web-app-client-portal-delhi-ncr' },
      { label: 'Next.js Architecture & System Design', href: '/blog/nextjs-system-design-website-development-delhi-ncr' },
      { label: 'Custom CRM & WhatsApp Automation', href: '/blog/custom-crm-whatsapp-automation-delhi-ncr' },
      { label: 'Explore B2B & SaaS Live Demos', href: '/projects/category/business' },
    ],
  },
  'crm-development': {
    title: 'Custom CRM & WhatsApp Automation India',
    description:
      'Custom CRM development with Meta WhatsApp Cloud API alerts, role-based lead protection, Meta CAPI feedback, and source-wise ROI tracking across Ghaziabad, Noida, Gurugram & India.',
    h1: 'Custom CRM Development & WhatsApp Lead Pipelines',
    keywords: [
      'custom crm development india',
      'whatsapp crm integration delhi ncr',
      'lead management crm agency ghaziabad noida',
    ],
    stackTitle: 'CRM Pipeline & Attribution Architecture',
    stackItems: [
      'Instant Meta Ads, Google Ads & website form capture with UTM attribution',
      'Automated 60-second WhatsApp Cloud API routing & status reminders',
      'Role-isolated executive views to prevent bulk CSV/Excel lead leakage',
      'Server-side Meta CAPI QualifiedLead & ClosedWon conversion feedback',
    ],
    relatedLinks: [
      { label: 'DPDP Client Portals, Next.js RBAC & API Security Audit', href: '/blog/dpdp-compliant-client-portals-nextjs-rbac-security-delhi-ncr' },
      { label: 'WhatsApp API Lead Qualification & 72h CTWA Window', href: '/blog/whatsapp-business-api-lead-qualification-noida-gurugram' },
      { label: 'SaaS CRM vs Custom CRM 18-Month TCO & Architecture', href: '/blog/saas-crm-vs-custom-crm-tco-architecture-delhi-ncr' },
      { label: 'Dealer Portal, Tally & WhatsApp MVP Validation', href: '/blog/dealer-portal-tally-whatsapp-mvp-validation-delhi-ncr' },
      { label: 'Custom CRM & WhatsApp Automation Guide', href: '/blog/custom-crm-whatsapp-automation-delhi-ncr' },
      { label: 'B2B Google OCI, Meta CAPI & WhatsApp Lead Filter', href: '/blog/b2b-google-ads-meta-oci-capi-whatsapp-delhi-ncr' },
      { label: 'ROI & Lead-Leakage Calculator', href: '/tools/roi-calculator' },
    ],
  },
  seo: {
    title: 'SEO & AI Search (GEO) Retainers India',
    description:
      'Technical SEO, Google AI Overviews (GEO), schema markup, and high-intent organic ranking retainers in Ghaziabad, Noida, Gurugram & New Delhi.',
    h1: 'Technical SEO & AI Search (GEO) Growth Retainers',
    keywords: [
      'seo agency ghaziabad noida gurugram',
      'technical seo services delhi ncr',
      'ai search geo optimization agency india',
    ],
    stackTitle: 'Technical SEO & Generative Engine Optimization (GEO)',
    stackItems: [
      'Core Web Vitals, crawl budget, canonical consolidation & schema graph engineering',
      'Answer-first (BLUF) commercial content & FAQPage markup for AI Overviews',
      'Google Search Console Pos 4-20 quick-win optimization & internal linking',
      'Clean entity alignment across website, llms.txt, Google Maps & citations',
    ],
    relatedLinks: [
      { label: 'Multi-City Local SEO & City Pages Without Doorway Spam', href: '/blog/multi-city-local-seo-city-pages-google-maps-delhi-ncr' },
      { label: 'Technical SEO, Schema & Core Web Vitals Architecture', href: '/blog/technical-seo-schema-core-web-vitals-delhi-ncr' },
      { label: 'GEO & AI Search Playbook (Delhi NCR)', href: '/blog/geo-ai-search-optimization-delhi-ncr' },
      { label: 'Google Maps Optimization Case Studies', href: '/case-studies/google-maps-optimization' },
    ],
  },
  'google-business-profile': {
    title: 'Google Business Profile Agency NCR',
    description:
      'Google Maps Local 3-Pack optimization, suspension-safe category & phone verification, review workflows, and local NAP citations in Ghaziabad, Noida, Gurugram & Delhi.',
    h1: 'Google Business Profile & Local 3-Pack Optimization',
    keywords: [
      'google business profile optimization ghaziabad noida',
      'google maps local 3 pack agency delhi ncr',
      'gmb optimization service india',
    ],
    stackTitle: 'Local 3-Pack & AI Map Citation Stack',
    stackItems: [
      'Primary & secondary GBP category audit + suspension-safe phone/address verification',
      'Weekly Google Maps posts, service catalog items & geo-tagged photo updates',
      'Compliant post-delivery WhatsApp review request workflows & owner responses',
      'Consistent Name, Address, Phone (NAP) & LocalBusiness JSON-LD across city hubs',
    ],
    relatedLinks: [
      { label: 'Multi-City Local SEO & City Pages Without Doorway Spam', href: '/blog/multi-city-local-seo-city-pages-google-maps-delhi-ncr' },
      { label: 'GBP Reinstatement & Local Link Building (NCR)', href: '/blog/google-business-profile-reinstatement-local-link-building-delhi-ncr' },
      { label: 'Local Citations & Digital PR for AI Search', href: '/blog/local-citations-digital-pr-google-maps-ai-search-delhi-ncr' },
      { label: '4 Documented Google Maps Case Studies', href: '/case-studies/google-maps-optimization' },
      { label: 'GBP Local 3-Pack Greater Noida & Faridabad', href: '/blog/google-business-profile-greater-noida-faridabad' },
    ],
  },
  'sales-funnels': {
    title: 'Sales Funnels & Lead Automation India',
    description:
      'High-converting Next.js landing pages, interactive ROI/qualification steps, Turnstile spam protection, and instant WhatsApp + Cal.id routing across Delhi NCR & India.',
    h1: 'Sales Funnels & Automated Lead Routing Systems',
    keywords: [
      'sales funnel development agency india',
      'landing page conversion optimization delhi ncr',
      'whatsapp lead automation funnel',
    ],
    stackTitle: 'Conversion Funnel & Speed Engineering',
    stackItems: [
      'Sub-second Next.js landing pages engineered for 4G mobile ad traffic',
      'One-question-at-a-time conversational qualification + budget-band filtering',
      'Instant WhatsApp Cloud API + Cal.id dual conversion handoff with zero popups',
      'Meta CAPI & Google Enhanced Conversions event instrumentation',
    ],
    relatedLinks: [
      { label: 'Landing Page CRO, Paid Ads & Weekly Attribution Audit', href: '/blog/conversion-rate-optimization-paid-ads-weekly-attribution-delhi-ncr' },
      { label: '5-Minute Landing Page CRO Audit', href: '/blog/cro-landing-page-audit-delhi-ncr' },
      { label: 'ROI & Lead-Leakage Calculator', href: '/tools/roi-calculator' },
    ],
  },
  'performance-marketing': {
    title: 'Google & Meta Ads Agency Delhi NCR',
    description:
      'ROI-focused Google Search, PMax, and Meta Advantage+ / Click-to-WhatsApp ads management with CAPI, Enhanced Conversions & 100% client ad-account ownership.',
    h1: 'Performance Marketing (Google Ads & Meta Ads)',
    keywords: [
      'performance marketing agency delhi ncr',
      'gtm server side setup india',
      'server side gtm meta capi agency',
      'meta click to whatsapp ads agency',
      'google ads management ghaziabad noida gurugram',
    ],
    stackTitle: 'Paid Media, Server-Side GTM (sGTM) & CAPI',
    stackItems: [
      'First-party Server-Side GTM (sGTM) + UPI webhook event_id deduplication to recover dropped conversions',
      '100% client ad account, Pixel & GA4 ownership (media spend paid directly to Meta/Google)',
      'Meta Conversions API (CAPI) + Google Ads Enhanced Conversions (SHA-256) setup',
      'PMax brand-exclusion guardrails, Meta ASC caps & weekly CPQL scorecard',
    ],
    relatedLinks: [
      { label: 'Landing Page CRO, Paid Ads & Weekly Attribution Audit', href: '/blog/conversion-rate-optimization-paid-ads-weekly-attribution-delhi-ncr' },
      { label: 'Server-Side GTM, GA4 & Meta CAPI India', href: '/blog/server-side-gtm-ga4-meta-capi-india' },
      { label: 'B2B Google OCI, Meta CAPI & WhatsApp Lead Filter', href: '/blog/b2b-google-ads-meta-oci-capi-whatsapp-delhi-ncr' },
      { label: 'Meta Click-to-WhatsApp vs Google Search Ads', href: '/blog/meta-whatsapp-vs-google-ads-capi-delhi-ncr' },
      { label: 'Google PMax vs Meta Advantage+ D2C ROAS', href: '/blog/google-pmax-vs-meta-advantage-plus-d2c-roas-india' },
      { label: 'ROI & Ad Attribution Calculator', href: '/tools/roi-calculator' },
    ],
  },
  'marketplace-management': {
    title: 'Amazon & Flipkart Management India',
    description:
      'End-to-end Amazon India & Flipkart growth: keyword-indexed listings, A+ Brand Story graphics, sponsored ads ACOS optimization & hybrid Shopify D2C expansion.',
    h1: 'Amazon & Flipkart Marketplace Growth Retainers',
    keywords: [
      'amazon flipkart seller management agency india',
      'amazon ppc acos optimization delhi ncr',
      'flipkart catalog a plus content service',
    ],
    stackTitle: 'Marketplace Rank, A+ Content & ACOS Control',
    stackItems: [
      'Backend search-term & title indexing across Amazon India & Flipkart categories',
      'A+ Detail Pages & Brand Story visual modules to lift product-page conversion',
      'Exact/phrase Sponsored Products bidding to cut wasted broad-match ACOS',
      'Buy Box health, settlement reconciliation & owned Shopify D2C transition',
    ],
    relatedLinks: [
      { label: 'Flipkart Net Settlement Calculator (Free)', href: '/tools/flipkart-settlement-calculator' },
      { label: 'Meesho Profit Calculator (Free)', href: '/tools/meesho-profit-calculator' },
      { label: 'All Free Seller & ROI Tools', href: '/tools' },
      { label: 'Amazon, Flipkart, Blinkit & ONDC Seller Margins', href: '/blog/amazon-flipkart-blinkit-ondc-seller-margins-noida-delhi-ncr' },
      { label: 'Meesho Selling Price Calculator & Guide', href: '/blog/meesho-selling-price-kaise-nikale' },
      { label: 'Amazon, Flipkart & Shopify Hybrid Playbook', href: '/blog/amazon-flipkart-shopify-hybrid-delhi-ncr' },
      { label: 'ROI & Margin Calculator', href: '/tools/roi-calculator' },
    ],
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    return generateSEO({
      title: 'Start a Project',
      description: 'Configure your digital growth scope with Vine B Digital.',
      path: '/start',
      noIndex: true,
    });
  }

  const override = SERVICE_SEO_OVERRIDES[slug];
  const seoTitle =
    override?.title ||
    (service.name.length > 40 ? service.name : `${service.name} (${service.startingPriceInr})`);

  return generateSEO({
    title: seoTitle,
    description:
      override?.description ||
      `${service.summary} Billing: ${service.billingModel} · Turnaround: ${service.deliveryTimeline}.`,
    path: `/start/${service.slug}`,
    keywords: override?.keywords,
  });
}

export default async function StartServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const override = SERVICE_SEO_OVERRIDES[slug];
  const relatedDemos = getShowcaseByService(service.name).slice(0, 4);
  const pageUrl = `${SITE_CONFIG.domain}/start/${service.slug}`;
  const pageTitle = override?.title || service.name;

  const serviceFaqs = [
    {
      question: `How much does ${service.name} cost at Vine B Digital?`,
      answer: `${service.name} starts at ${service.startingPriceInr} (${service.billingModel}). Final scope and milestone pricing are confirmed in writing before kickoff with zero hidden charges.`,
    },
    {
      question: `What is the delivery timeline for ${service.name}?`,
      answer: `Typical delivery for ${service.name} is ${service.deliveryTimeline}, including ${service.deliverables.slice(0, 2).join(' and ')} across Delhi NCR and remote India.`,
    },
    {
      question: `Do I retain 100% ownership of my code, domain, and ad accounts?`,
      answer: `Yes. Every client retains 100% ownership of source code, domains, GA4, Search Console, Google Business Profile, and ad accounts from day one.`,
    },
  ];

  const serviceGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: `${pageTitle} | Vine B Digital`,
        isPartOf: { '@id': `${SITE_CONFIG.domain}/#website` },
        breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${pageUrl}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_CONFIG.domain },
          { '@type': 'ListItem', position: 2, name: 'Start', item: `${SITE_CONFIG.domain}/start` },
          { '@type': 'ListItem', position: 3, name: service.name, item: pageUrl },
        ],
      },
      {
        '@type': 'Service',
        '@id': `${pageUrl}#service`,
        name: service.name,
        serviceType: service.name,
        description: service.summary,
        url: pageUrl,
        areaServed: ['Ghaziabad', 'Noida', 'Gurugram', 'Delhi NCR', 'India'],
        provider: { '@id': `${SITE_CONFIG.domain}/#localbusiness` },
        offers: {
          '@type': 'Offer',
          price: service.startingPriceNumeric,
          priceCurrency: 'INR',
          priceSpecification: {
            '@type': 'PriceSpecification',
            priceCurrency: 'INR',
            minPrice: service.startingPriceNumeric,
          },
          url: pageUrl,
        },
      },
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        mainEntity: serviceFaqs.map((item) => ({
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
          __html: JSON.stringify(serviceGraph).replace(/</g, '\\u003c'),
        }}
      />
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-xs font-mono text-white/50 mb-8"
        >
          <Link href="/" className="hover:text-white transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link href="/our-services" className="hover:text-white transition-colors">
            Services &amp; Pricing
          </Link>
          <span>/</span>
          <span className="text-[#38BDF8]">{service.name}</span>
        </nav>

        <header className="max-w-4xl mb-12 sm:mb-14 space-y-5">
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-[#38BDF8]">
            <span>{service.num} · Tailored Onboarding</span>
            <span className="text-white/30">·</span>
            <span className="text-white/75">Starts {service.startingPriceInr}</span>
            <span className="text-white/30">·</span>
            <span className="text-white/60">{service.deliveryTimeline}</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight leading-[1.05]">
            {override?.h1 || `Start your ${service.name} roadmap.`}
          </h1>
          <p className="text-base sm:text-xl text-white/70 leading-relaxed max-w-3xl">
            {service.summary} Starting at {service.startingPriceInr} ({service.deliveryTimeline}),{' '}
            {SITE_CONFIG.brandName} delivers structured milestones, written scope clarity, and
            100% client ownership across Delhi NCR and pan-India.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
            {service.deliverables.map((item) => (
              <div
                key={item}
                className="rounded-xl bg-[#0B0E14] border border-white/10 px-4 py-3 flex items-start gap-2.5 text-xs text-white/80"
              >
                <CheckCircle2 className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" />
                <span>{item}</span>
              </div>
            ))}
          </div>

          {relatedDemos.length > 0 && (
            <div className="pt-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/50 mb-2.5">
                Interactive Demo Inspiration ({relatedDemos.length})
              </p>
              <div className="flex flex-wrap gap-2">
                {relatedDemos.map((demo) => (
                  <Link
                    key={demo.id}
                    href={`/projects/${demo.id}`}
                    className="text-xs font-mono px-3 py-1.5 rounded-lg border border-white/12 bg-white/[0.03] text-white/80 hover:text-white hover:border-[#38BDF8]/50 transition-colors"
                  >
                    {demo.name} · {demo.industry}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          <ContactDirectColumn className="order-2 lg:order-1" />
          <div className="order-1 lg:order-2 lg:col-span-7 min-w-0 w-full">
            <GuidedProjectFunnel initialService={service.name} />
          </div>
        </div>

        {/* 3-Question Service FAQ (Matches FAQStructuredData) */}
        <section className="mt-16 border-t border-white/12 pt-12 space-y-6">
          <div className="max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8] mb-2">
              Frequently Asked Questions
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              {service.name}: Pricing, Timeline &amp; Ownership
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {serviceFaqs.map((faq) => (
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

        {/* Technical Stack & Related Guides (Topical Authority + Internal Links) */}
        {override && (
          <section className="mt-14 border-t border-white/12 pt-12 grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 space-y-4">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8]">
                Engineering Standards
              </p>
              <h2 className="text-2xl font-bold tracking-tight">{override.stackTitle}</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {override.stackItems.map((item) => (
                  <div
                    key={item}
                    className="rounded-xl bg-[#0B0E14] border border-white/10 p-4 flex items-start gap-2.5 text-sm text-white/80"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8]">
                Related Playbooks &amp; Case Studies
              </p>
              <h2 className="text-xl font-bold tracking-tight">Deep-Dive Guides</h2>
              <div className="space-y-2.5">
                {override.relatedLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="block rounded-xl bg-[#0B0E14] border border-white/10 hover:border-[#38BDF8]/50 px-4 py-3 text-sm font-medium text-white/85 hover:text-[#38BDF8] transition-colors"
                  >
                    {link.label} &rarr;
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

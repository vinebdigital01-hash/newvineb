import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CheckCircle2 } from 'lucide-react';
import GuidedProjectFunnel from '@/components/GuidedProjectFunnel';
import ContactDirectColumn from '@/components/ContactDirectColumn';
import { BreadcrumbStructuredData, FAQStructuredData } from '@/components/StructuredData';
import { PUBLIC_SERVICES, getServiceBySlug } from '@/lib/agency-knowledge';
import { getShowcaseByService } from '@/lib/demos';
import { generateSEO } from '@/lib/seo';
import { SITE_CONFIG } from '@/lib/site-config';

export function generateStaticParams() {
  return PUBLIC_SERVICES.map((s) => ({ slug: s.slug }));
}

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

  const seoTitle =
    slug === 'seo'
      ? `SEO & AI Search (GEO) Retainers (${service.startingPriceInr}/mo)`
      : service.name.length > 40
      ? service.name
      : `${service.name} (${service.startingPriceInr})`;

  return generateSEO({
    title: seoTitle,
    description: `${service.summary} Billing: ${service.billingModel} · Turnaround: ${service.deliveryTimeline}.`,
    path: `/start/${service.slug}`,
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

  const relatedDemos = getShowcaseByService(service.name).slice(0, 4);
  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.name,
    description: service.summary,
    url: `${SITE_CONFIG.domain}/start/${service.slug}`,
    areaServed: SITE_CONFIG.serviceCities.map((city) => ({
      '@type': 'City',
      name: city,
    })),
    provider: { '@id': `${SITE_CONFIG.domain}/#localbusiness` },
    offers: {
      '@type': 'Offer',
      priceCurrency: 'INR',
      price: service.startingPriceNumeric,
      url: `${SITE_CONFIG.domain}/start/${service.slug}`,
    },
  };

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

  return (
    <div className="bg-[#06080F] text-white min-h-screen pt-28 sm:pt-36 pb-28">
      <FAQStructuredData faqs={serviceFaqs} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(serviceSchema).replace(/</g, '\\u003c'),
        }}
      />
      <BreadcrumbStructuredData
        items={[
          { name: 'Home', url: SITE_CONFIG.domain },
          { name: 'Services', url: `${SITE_CONFIG.domain}/our-services` },
          { name: service.name, url: `${SITE_CONFIG.domain}/start/${service.slug}` },
        ]}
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
            Start your {service.name} roadmap.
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
          <ContactDirectColumn />
          <div className="lg:col-span-7 min-w-0 w-full">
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
      </div>
    </div>
  );
}

import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import GuidedProjectFunnel from '@/components/GuidedProjectFunnel';
import ContactDirectColumn from '@/components/ContactDirectColumn';
import { BreadcrumbStructuredData, FAQStructuredData } from '@/components/StructuredData';
import { SHOWCASE_ITEMS } from '@/lib/demos';
import { generateSEO } from '@/lib/seo';
import { SITE_CONFIG } from '@/lib/site-config';

export function generateStaticParams() {
  return SHOWCASE_ITEMS.map((item) => ({ slug: item.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const demo = SHOWCASE_ITEMS.find((item) => item.id === slug);
  if (!demo) {
    return generateSEO({
      title: 'Start a Project',
      description: 'Configure your digital growth scope with Vine B Digital.',
      path: '/start',
      noIndex: true,
    });
  }

  return generateSEO({
    title: `Build Like ${demo.name} (${demo.startingPriceInr})`,
    description: `Launch a project inspired by ${demo.name} (${demo.industry}) with ${demo.recommendedService}. Starts at ${demo.startingPriceInr} · ${demo.deliveryTimeline}.`,
    path: `/start/demo/${demo.id}`,
  });
}

export default async function StartDemoFunnelPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const demo = SHOWCASE_ITEMS.find((item) => item.id === slug);

  if (!demo) {
    notFound();
  }

  const numericPrice = demo.startingPriceInr.replace(/[^\d]/g, '') || '14999';
  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: `${demo.recommendedService} (${demo.name} Architecture)`,
    description: `${demo.summary} Timeline: ${demo.deliveryTimeline}.`,
    url: `${SITE_CONFIG.domain}/start/demo/${demo.id}`,
    provider: { '@id': `${SITE_CONFIG.domain}/#localbusiness` },
    areaServed: ['Ghaziabad', 'Noida', 'Gurugram', 'New Delhi', 'Faridabad'],
    offers: {
      '@type': 'Offer',
      priceCurrency: 'INR',
      price: numericPrice,
      availability: 'https://schema.org/InStock',
      url: `${SITE_CONFIG.domain}/start/demo/${demo.id}`,
    },
  };

  const demoFaqs = [
    {
      question: `How much does a ${demo.name}-style ${demo.recommendedService} build cost?`,
      answer: `Builds inspired by ${demo.name} (${demo.industry}) start at ${demo.startingPriceInr} with typical delivery in ${demo.deliveryTimeline} and 100% client code and domain ownership.`,
    },
    {
      question: `Can I customize the ${demo.name} layout, features, and CRM integrations?`,
      answer: `Yes. Every build is tailored to your brand, INR pricing, WhatsApp Cloud API or CRM workflows, and SEO schema requirements before kickoff.`,
    },
    {
      question: `Can I preview the ${demo.name} interactive build before starting?`,
      answer: `Yes. You can test both Desktop and Mobile views live on our portfolio stage at /projects/${demo.id} or book a 45-minute walkthrough call at /contact-us/call.`,
    },
  ];

  return (
    <div className="bg-[#06080F] text-white min-h-screen pt-28 sm:pt-36 pb-28">
      <FAQStructuredData faqs={demoFaqs} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(serviceSchema).replace(/</g, '\\u003c'),
        }}
      />
      <BreadcrumbStructuredData
        items={[
          { name: 'Home', url: SITE_CONFIG.domain },
          { name: 'Selected Work', url: `${SITE_CONFIG.domain}/projects` },
          { name: demo.name, url: `${SITE_CONFIG.domain}/projects/${demo.id}` },
          { name: `Build Like ${demo.name}`, url: `${SITE_CONFIG.domain}/start/demo/${demo.id}` },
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
          <Link href="/projects" className="hover:text-white transition-colors">
            Selected Work
          </Link>
          <span>/</span>
          <Link href={`/projects/${demo.id}`} className="hover:text-white transition-colors">
            {demo.name}
          </Link>
          <span>/</span>
          <span className="text-[#38BDF8]">Configure Brief</span>
        </nav>

        <header className="max-w-4xl mb-12 sm:mb-14 space-y-4">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8]">
            Demo-Anchored Funnel · Pre-Selected Architecture: {demo.name}
          </p>
          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight leading-[1.05]">
            Build your platform inspired by {demo.name}.
          </h1>
          <p className="text-base sm:text-xl text-white/70 leading-relaxed max-w-3xl">
            Pre-configured for <strong>{demo.recommendedService}</strong> ({demo.startingPriceInr}{' '}
            · {demo.deliveryTimeline}). Customize your target market, budget range, and timeline in
            seconds.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          <ContactDirectColumn />
          <div className="lg:col-span-7 min-w-0 w-full">
            <GuidedProjectFunnel
              initialService={demo.recommendedService}
              initialDemoId={demo.id}
            />
          </div>
        </div>

        {/* Unique Crawlable Scope Breakdown per Demo Funnel */}
        <section className="mt-16 border-t border-white/12 pt-12 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 space-y-3">
            <p className="font-mono text-xs uppercase tracking-widest text-[#38BDF8]">
              Architecture &amp; Deliverables
            </p>
            <h2 className="text-2xl font-bold tracking-tight">
              What a {demo.name}-style build includes
            </h2>
            <p className="text-sm text-white/70 leading-relaxed">{demo.summary}</p>
            <div className="flex flex-wrap gap-4 pt-2 text-xs font-mono">
              <Link href={`/projects/${demo.id}`} className="text-[#38BDF8] hover:underline">
                Inspect {demo.name} Preview &rarr;
              </Link>
              <Link
                href={`/projects/category/${demo.category}`}
                className="text-white/75 hover:text-white underline underline-offset-4"
              >
                All {demo.categoryLabel} Builds
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {demo.highlights.map((h) => (
              <div
                key={h}
                className="rounded-xl bg-[#0B0E14] border border-white/10 p-5 text-sm text-white/85"
              >
                {h}
              </div>
            ))}
            <div className="rounded-xl bg-[#0B0E14] border border-[#38BDF8]/25 p-5 text-sm text-white/85">
              Starting at <strong className="text-[#38BDF8]">{demo.startingPriceInr}</strong> ·
              Delivery in <strong>{demo.deliveryTimeline}</strong> with 100% client code &amp;
              domain ownership.
            </div>
          </div>
        </section>

        {/* 3-Question Demo FAQ (Matches FAQStructuredData) */}
        <section className="mt-12 border-t border-white/12 pt-10 space-y-6">
          <h2 className="text-2xl font-bold tracking-tight">
            {demo.name} Build: Frequently Asked Questions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {demoFaqs.map((faq) => (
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

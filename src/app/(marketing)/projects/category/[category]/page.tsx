import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import DemoShowcaseStage from '@/components/DemoShowcaseStage';
import { BreadcrumbStructuredData } from '@/components/StructuredData';
import { SHOWCASE_CATEGORIES, SHOWCASE_ITEMS, type DemoCategory } from '@/lib/demos';
import { generateSEO } from '@/lib/seo';
import { SITE_CONFIG } from '@/lib/site-config';

const INDEXABLE_CATEGORIES = SHOWCASE_CATEGORIES.filter(
  (c): c is { id: DemoCategory; label: string } => c.id !== 'all'
);

export function generateStaticParams() {
  return INDEXABLE_CATEGORIES.map((c) => ({ category: c.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  const cat = INDEXABLE_CATEGORIES.find((entry) => entry.id === category);
  if (!cat) {
    return generateSEO({
      title: 'Portfolio Category Not Found',
      description: 'Explore our live client builds and interactive industry demos.',
      path: '/projects',
      noIndex: true,
    });
  }

  return generateSEO({
    title: `${cat.label} Demos & Case Studies`,
    description: `Explore live ${cat.label.toLowerCase()} builds and interactive prototypes engineered by Vine B Digital with transparent INR starting packages.`,
    path: `/projects/category/${cat.id}`,
  });
}

export default async function ProjectCategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const cat = INDEXABLE_CATEGORIES.find((entry) => entry.id === category);

  if (!cat) {
    notFound();
  }

  const matchingCount = SHOWCASE_ITEMS.filter((item) => item.category === cat.id).length;

  return (
    <div className="bg-[#06080F] text-white min-h-screen pt-28 sm:pt-36 pb-28">
      <BreadcrumbStructuredData
        items={[
          { name: 'Home', url: SITE_CONFIG.domain },
          { name: 'Selected Work', url: `${SITE_CONFIG.domain}/projects` },
          { name: cat.label, url: `${SITE_CONFIG.domain}/projects/category/${cat.id}` },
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
          <span className="text-[#38BDF8]">{cat.label}</span>
        </nav>

        <header className="max-w-4xl mb-12 sm:mb-16">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8] mb-4">
            {cat.label} · {matchingCount} Verified {matchingCount === 1 ? 'Build' : 'Builds'}
          </p>
          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight leading-[1.04] mb-5">
            {cat.label} engineered for measurable growth.
          </h1>
          <p className="text-base sm:text-xl text-white/70 leading-relaxed max-w-2xl">
            Inspect every live desktop and mobile build in this vertical, review key architecture
            highlights, and configure your own project scope without popups.
          </p>
        </header>

        <DemoShowcaseStage key={cat.id} initialCategory={cat.id} />

        {/* Category & Case Study Recommendations */}
        <section className="mt-20 pt-14 border-t border-white/10 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#38BDF8] mb-2">
                Recommended Next Steps
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
                Explore Other Categories &amp; Case Studies
              </h2>
            </div>
            <Link
              href="/projects"
              className="text-sm font-medium text-[#38BDF8] hover:underline underline-offset-4"
            >
              View All {SHOWCASE_ITEMS.length} Builds &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {INDEXABLE_CATEGORIES.filter((other) => other.id !== cat.id).map((other) => {
              const count = SHOWCASE_ITEMS.filter((item) => item.category === other.id).length;
              return (
                <Link
                  key={other.id}
                  href={`/projects/category/${other.id}`}
                  className="rounded-2xl bg-[#0B0E14] border border-white/10 hover:border-[#38BDF8]/50 p-5 space-y-1.5 transition-colors block"
                >
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#38BDF8]">
                    {count} {count === 1 ? 'Build' : 'Builds'}
                  </p>
                  <h3 className="text-base font-semibold text-white">{other.label}</h3>
                  <p className="text-xs text-white/60">
                    Inspect live desktop &amp; mobile demos in {other.label}.
                  </p>
                </Link>
              );
            })}

            <Link
              href={
                cat.id === 'realestate'
                  ? '/case-studies/real-estate-website-ghaziabad'
                  : '/case-studies/google-maps-optimization'
              }
              className="rounded-2xl bg-[#0B0E14] border border-[#38BDF8]/30 hover:border-[#38BDF8] p-5 space-y-1.5 transition-colors block"
            >
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#38BDF8]">
                Detailed Case Study
              </p>
              <h3 className="text-base font-semibold text-white">
                {cat.id === 'realestate'
                  ? 'Ghaziabad Real Estate Case Study'
                  : 'Google Maps & Local SEO Case Studies'}
              </h3>
              <p className="text-xs text-white/60">
                {cat.id === 'realestate'
                  ? 'Full architecture breakdown of Maa Kali Property Solution.'
                  : '4 verified GBP & Local 3-Pack client case studies.'}
              </p>
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}

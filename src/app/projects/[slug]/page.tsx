import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import DemoShowcaseStage from '@/components/DemoShowcaseStage';
import { ShowcaseItemStructuredData } from '@/components/StructuredData';
import { SHOWCASE_ITEMS } from '@/lib/demos';
import { getServiceSlug } from '@/lib/agency-knowledge';
import { generateSEO } from '@/lib/seo';

export function generateStaticParams() {
  return SHOWCASE_ITEMS.map((item) => ({ slug: item.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = SHOWCASE_ITEMS.find((entry) => entry.id === slug);
  if (!item) {
    return generateSEO({
      title: 'Project Not Found',
      description: 'Explore our live client builds and interactive industry demos.',
      path: '/projects',
      noIndex: true,
    });
  }

  const isMakhana = item.id === 'makhana';
  return generateSEO({
    title: isMakhana
      ? 'Makhana Website Demo with WhatsApp Funnel'
      : `${item.name} (${item.categoryLabel})`,
    description: isMakhana
      ? 'Live makhana-selling website demo: flavour selector, WhatsApp order funnel, checkout flow. Built by Vine B Digital for D2C food brands in Bihar & India.'
      : `${item.industry}. ${item.summary}`,
    path: `/projects/${item.id}`,
    keywords: [
      item.name,
      item.domain,
      item.industry,
      item.recommendedService,
      ...(isMakhana
        ? ['makhana business website', 'mithila makhana website', 'website for makhana selling']
        : []),
      'Vine B Digital portfolio',
    ],
  });
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = SHOWCASE_ITEMS.find((entry) => entry.id === slug);

  if (!item) {
    notFound();
  }

  const serviceSlug = getServiceSlug(item.recommendedService);

  return (
    <div className="bg-[#06080F] text-white min-h-screen pt-28 sm:pt-36 pb-28">
      <ShowcaseItemStructuredData item={item} />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Clean Static SEO Breadcrumb */}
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
          <Link
            href={`/projects/category/${item.category}`}
            className="hover:text-white transition-colors"
          >
            {item.categoryLabel}
          </Link>
          <span>/</span>
          <span className="text-[#38BDF8]">{item.name}</span>
        </nav>

        {/* Plain Crawlable Semantic Overview for Search & AI Engines */}
        <header className="max-w-4xl mb-12 space-y-5">
          <div className="flex flex-wrap items-center gap-3">
            <span
              className={`font-mono text-xs uppercase tracking-widest px-2.5 py-1 rounded border ${
                item.kind === 'Live Client'
                  ? 'text-emerald-400 border-emerald-400/30 bg-emerald-400/10'
                  : 'text-[#38BDF8] border-[#38BDF8]/30 bg-[#38BDF8]/10'
              }`}
            >
              {item.kind}
            </span>
            <span className="font-mono text-xs text-white/55">{item.location}</span>
            <span className="font-mono text-xs text-white/40">{item.domain}</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight leading-[1.06]">
            {item.name}: {item.industry}
          </h1>

          <p className="text-base sm:text-xl text-white/75 leading-relaxed max-w-3xl">
            {item.summary}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              href={item.id === 'makhana' ? '/start/makhana-website' : `/start/demo/${item.id}`}
              className="inline-flex items-center gap-2 bg-white hover:bg-slate-200 text-[#06080F] font-semibold text-sm px-6 py-3 rounded-xl transition-colors"
            >
              {item.id === 'makhana'
                ? 'Start Your Makhana Website'
                : `Start a Build Like ${item.name}`}{' '}
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 border border-white/15 hover:border-white/35 text-white text-sm font-medium px-5 py-3 rounded-xl transition-colors"
            >
              Open {item.domain} Live <ArrowUpRight className="w-4 h-4" />
            </a>
            <Link
              href={`/start/${serviceSlug}`}
              className="inline-flex items-center gap-1.5 text-xs font-mono text-[#38BDF8] hover:underline px-2 py-2"
            >
              Service: {item.recommendedService} ({item.startingPriceInr})
            </Link>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-white/65 pt-1">
            <Link href="/contact-us/call" className="hover:text-[#38BDF8] underline underline-offset-4">
              Book 45-Min Strategy Call
            </Link>
            <span>·</span>
            <Link href="/tools/roi-calculator" className="hover:text-[#38BDF8] underline underline-offset-4">
              Estimate Project ROI &amp; Payback
            </Link>
          </div>
        </header>

        {/* Interactive Stage Pre-Loaded to This Clean Canonical Project */}
        <DemoShowcaseStage key={item.id} initialDemoId={item.id} />

        {/* Structured Semantic Breakdown Section for Zero-JS Readers & AI Search */}
        <section className="mt-20 border-t border-white/12 pt-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-3">
            <p className="font-mono text-xs uppercase tracking-widest text-[#38BDF8]">
              Project Architecture &amp; Commercial Fit
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Built for {item.industry}
            </h2>
            <p className="text-sm text-white/65 leading-relaxed">
              Every build by Vine B Digital ships with mobile-first Core Web Vitals optimization,
              clean semantic HTML, structured schema markup, and direct WhatsApp &amp; CRM lead
              routing.
            </p>
            <div className="pt-3 flex flex-wrap gap-4">
              <Link
                href={`/projects/category/${item.category}`}
                className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#38BDF8] hover:underline"
              >
                All {item.categoryLabel} Builds <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              {item.category === 'realestate' && (
                <Link
                  href="/case-studies/real-estate-website-ghaziabad"
                  className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-white/80 hover:text-[#38BDF8] transition-colors"
                >
                  Read Ghaziabad Real Estate Case Study <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              )}
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-white/60 hover:text-white transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> All Portfolio Categories
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {item.highlights.map((highlight) => (
              <div
                key={highlight}
                className="rounded-xl bg-[#0B0E14] border border-white/10 p-5 flex items-start gap-3"
              >
                <CheckCircle2 className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" />
                <span className="text-sm text-white/85 leading-relaxed">{highlight}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Sibling Builds in Same Category for Strong Internal Linking */}
        {SHOWCASE_ITEMS.some((other) => other.category === item.category && other.id !== item.id) && (
          <section className="mt-14 border-t border-white/12 pt-10 space-y-6">
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight">
              More {item.categoryLabel} Projects by Vine B Digital
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {SHOWCASE_ITEMS.filter(
                (other) => other.category === item.category && other.id !== item.id
              ).map((other) => (
                <Link
                  key={other.id}
                  href={`/projects/${other.id}`}
                  className="rounded-2xl bg-[#0B0E14] border border-white/10 hover:border-[#38BDF8]/50 p-6 space-y-2 transition-colors block"
                >
                  <p className="font-mono text-xs uppercase tracking-wider text-[#38BDF8]">
                    {other.kind} · {other.startingPriceInr}
                  </p>
                  <h3 className="text-lg font-semibold text-white">{other.name}</h3>
                  <p className="text-sm text-white/70 leading-relaxed">{other.summary}</p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

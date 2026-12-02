'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import {
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  Monitor,
  RotateCw,
  Smartphone,
} from 'lucide-react';
import {
  SHOWCASE_CATEGORIES,
  SHOWCASE_ITEMS,
  type DemoCategory,
  type ShowcaseItem,
} from '@/lib/demos';

interface DemoShowcaseStageProps {
  initialDemoId?: string;
  initialCategory?: string;
}

/**
 * Interactive Desktop / Mobile live demo stage paired with a zero-modal conversion funnel bridge.
 * Strictly avoids generic AI-slop cards, outer glows, and modal traps.
 */
export default function DemoShowcaseStage({
  initialDemoId,
  initialCategory,
}: DemoShowcaseStageProps) {
  const searchParams = useSearchParams();
  const paramDemo = searchParams.get('demo') || initialDemoId;
  const paramCat = searchParams.get('category') || initialCategory;

  const validCat = SHOWCASE_CATEGORIES.some((c) => c.id === paramCat)
    ? (paramCat as 'all' | DemoCategory)
    : 'all';

  const initialItem =
    SHOWCASE_ITEMS.find((item) => item.id === paramDemo) ||
    SHOWCASE_ITEMS.find((item) => item.id === 'skchevron') ||
    SHOWCASE_ITEMS[0];

  const [selectedCategory, setSelectedCategory] = useState<'all' | DemoCategory>(validCat);
  const [selectedId, setSelectedId] = useState<string>(initialItem.id);
  const [viewport, setViewport] = useState<'desktop' | 'mobile'>('desktop');
  const [reloadTick, setReloadTick] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const t = setTimeout(() => {
      if (paramCat && SHOWCASE_CATEGORIES.some((c) => c.id === paramCat)) {
        setSelectedCategory(paramCat as 'all' | DemoCategory);
      }
      if (paramDemo && SHOWCASE_ITEMS.some((item) => item.id === paramDemo)) {
        setSelectedId(paramDemo);
        setIsLoaded(false);
      }
    }, 0);
    return () => clearTimeout(t);
  }, [paramDemo, paramCat]);

  const visibleItems = useMemo(() => {
    if (selectedCategory === 'all') return SHOWCASE_ITEMS;
    return SHOWCASE_ITEMS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  const activeItem: ShowcaseItem = useMemo(() => {
    return (
      visibleItems.find((item) => item.id === selectedId) ||
      visibleItems[0] ||
      SHOWCASE_ITEMS[0]
    );
  }, [visibleItems, selectedId]);

  const handleSelectDemo = (item: ShowcaseItem, scrollToStage = false) => {
    setSelectedId(item.id);
    setIsLoaded(false);

    if (typeof window !== 'undefined') {
      const nextUrl = new URL(window.location.href);
      nextUrl.searchParams.set('demo', item.id);
      if (selectedCategory !== 'all') {
        nextUrl.searchParams.set('category', selectedCategory);
      } else {
        nextUrl.searchParams.delete('category');
      }
      window.history.replaceState({}, '', nextUrl.toString());
    }

    if (scrollToStage && stageRef.current) {
      stageRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleCategoryChange = (cat: 'all' | DemoCategory) => {
    setSelectedCategory(cat);
    const matching =
      cat === 'all' ? SHOWCASE_ITEMS : SHOWCASE_ITEMS.filter((i) => i.category === cat);
    if (matching.length > 0 && !matching.some((m) => m.id === selectedId)) {
      setSelectedId(matching[0].id);
      setIsLoaded(false);
    }
  };

  const funnelHref = `/contact-us?service=${encodeURIComponent(
    activeItem.recommendedService
  )}&demo=${encodeURIComponent(activeItem.id)}#project-funnel`;

  return (
    <div className="space-y-20">
      {/* Category Navigation & Quick Index */}
      <div ref={stageRef} className="scroll-mt-28 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/10">
          <div className="flex flex-wrap items-center gap-2">
            {SHOWCASE_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleCategoryChange(cat.id)}
                  className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                    active
                      ? 'bg-white text-[#06080F] font-semibold'
                      : 'bg-white/[0.04] text-white/70 hover:text-white border border-white/10'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          <span className="font-mono text-xs text-white/45">
            {visibleItems.length} {visibleItems.length === 1 ? 'Build' : 'Builds'} Ready to Inspect
          </span>
        </div>

        {/* Horizontal Interactive Build Selector Bar */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 hide-scrollbar">
          {visibleItems.map((item) => {
            const isSelected = activeItem.id === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectDemo(item, false)}
                className={`shrink-0 px-3.5 py-2.5 rounded-xl border text-left transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[#0F172A] border-[#38BDF8] text-white'
                    : 'bg-[#0B0E14] border-white/10 text-white/65 hover:text-white hover:border-white/25'
                }`}
              >
                <div className="flex items-center gap-2">
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      item.kind === 'Live Client' ? 'bg-emerald-400' : 'bg-[#38BDF8]'
                    }`}
                  />
                  <span className="text-xs sm:text-sm font-semibold whitespace-nowrap">
                    {item.name}
                  </span>
                </div>
                <span className="block font-mono text-[10px] text-white/40 mt-0.5 truncate max-w-[165px]">
                  {item.domain}
                </span>
              </button>
            );
          })}
        </div>

        {/* Split Interactive Browser Stage (8 Cols Preview + 4 Cols Scope & Funnel Bridge) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Live Interactive Browser Frame */}
          <div className="lg:col-span-8 rounded-2xl bg-[#0B0E14] border border-white/12 overflow-hidden">
            {/* Browser Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-b border-white/10 bg-[#080B10]">
              <div className="flex items-center gap-2 min-w-0">
                <div className="hidden sm:flex items-center gap-1.5 mr-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                  <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                  <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                </div>
                <span className="font-mono text-xs text-white/75 bg-white/[0.05] border border-white/10 px-3 py-1 rounded-md truncate max-w-[210px] sm:max-w-[320px]">
                  https://{activeItem.domain}
                </span>
              </div>

              <div className="flex items-center gap-2">
                {/* Viewport Switcher */}
                <div className="inline-flex rounded-lg bg-white/[0.04] border border-white/10 p-0.5">
                  <button
                    type="button"
                    onClick={() => setViewport('desktop')}
                    aria-label="Desktop preview"
                    className={`p-1.5 rounded-md transition-colors cursor-pointer ${
                      viewport === 'desktop'
                        ? 'bg-white text-[#06080F]'
                        : 'text-white/60 hover:text-white'
                    }`}
                  >
                    <Monitor className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewport('mobile')}
                    aria-label="Mobile preview"
                    className={`p-1.5 rounded-md transition-colors cursor-pointer ${
                      viewport === 'mobile'
                        ? 'bg-white text-[#06080F]'
                        : 'text-white/60 hover:text-white'
                    }`}
                  >
                    <Smartphone className="w-3.5 h-3.5" />
                  </button>
                </div>

                {activeItem.canEmbed && (
                  <button
                    type="button"
                    onClick={() => {
                      setIsLoaded(false);
                      setReloadTick((t) => t + 1);
                    }}
                    aria-label="Reload preview"
                    className="p-1.5 rounded-lg border border-white/10 text-white/65 hover:text-white hover:border-white/25 transition-colors cursor-pointer"
                  >
                    <RotateCw className="w-3.5 h-3.5" />
                  </button>
                )}

                <a
                  href={activeItem.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg bg-white text-[#06080F] hover:bg-slate-200 transition-colors"
                >
                  Open Live <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

            {/* Viewport Container */}
            <div className="relative bg-[#06080F] flex justify-center items-start min-h-[480px] sm:min-h-[580px] p-0 sm:p-4 overflow-hidden">
              {activeItem.canEmbed ? (
                <div
                  className={`relative bg-white overflow-hidden transition-all duration-300 border border-white/10 ${
                    viewport === 'mobile'
                      ? 'w-[375px] max-w-full h-[580px] rounded-[24px] my-2'
                      : 'w-full h-[520px] sm:h-[580px] rounded-xl'
                  }`}
                >
                  {!isLoaded && (
                    <div className="absolute inset-0 z-10 bg-[#0B0E14] p-6 space-y-4 pointer-events-none">
                      <div className="h-4 w-40 rounded bg-white/10 animate-pulse" />
                      <div className="h-8 w-3/4 rounded bg-white/10 animate-pulse" />
                      <div className="h-4 w-1/2 rounded bg-white/[0.06] animate-pulse" />
                      <div className="pt-8 grid grid-cols-2 gap-4">
                        <div className="h-44 rounded-xl bg-white/[0.05] animate-pulse" />
                        <div className="h-44 rounded-xl bg-white/[0.05] animate-pulse" />
                      </div>
                      <p className="text-xs font-mono text-white/45 pt-4">
                        Loading live interactive preview of {activeItem.domain}...
                      </p>
                    </div>
                  )}

                  <iframe
                    key={`${activeItem.id}-${reloadTick}`}
                    src={activeItem.url}
                    title={`${activeItem.name} Interactive Preview`}
                    onLoad={() => setIsLoaded(true)}
                    className="w-full h-full border-0 bg-white"
                    loading="eager"
                    sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                  />
                </div>
              ) : (
                /* Clean Direct Launch Frame when client server sets X-Frame-Options: DENY */
                <div className="w-full min-h-[480px] flex flex-col justify-between p-8 sm:p-12 bg-[#0B0E14] rounded-xl border border-white/10">
                  <div className="max-w-xl space-y-4">
                    <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-emerald-400">
                      Live Production Store · {activeItem.location}
                    </span>
                    <h3 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
                      {activeItem.name}
                    </h3>
                    <p className="text-sm sm:text-base text-white/70 leading-relaxed">
                      {activeItem.summary}
                    </p>
                    <p className="text-xs font-mono text-white/45">
                      For security, {activeItem.domain} restricts inline framing and opens directly
                      in its live production storefront tab.
                    </p>
                  </div>

                  <div className="pt-8">
                    <a
                      href={activeItem.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-white hover:bg-slate-200 text-[#06080F] font-semibold text-sm px-6 py-3.5 rounded-xl transition-colors"
                    >
                      Launch {activeItem.domain} Live <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Inspector & Direct Funnel Bridge (Zero Modals) */}
          <aside className="lg:col-span-4 rounded-2xl bg-[#0B0E14] border border-white/12 p-6 sm:p-7 space-y-6">
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span
                  className={`font-mono text-[11px] uppercase tracking-wider ${
                    activeItem.kind === 'Live Client' ? 'text-emerald-400' : 'text-[#38BDF8]'
                  }`}
                >
                  {activeItem.kind}
                </span>
                <span className="font-mono text-[11px] text-white/45">{activeItem.location}</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mb-2">
                {activeItem.name}
              </h2>
              <p className="text-xs font-mono text-white/50 mb-4">{activeItem.industry}</p>
              <p className="text-sm text-white/70 leading-relaxed">{activeItem.summary}</p>
            </div>

            <div className="border-t border-white/10 pt-5 space-y-2.5">
              <p className="font-mono text-[11px] uppercase tracking-wider text-white/45">
                Key Architecture Highlights
              </p>
              <ul className="space-y-2">
                {activeItem.highlights.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5 text-sm text-white/85">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#38BDF8] shrink-0 mt-2" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-white/10 pt-5 grid grid-cols-2 gap-4">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-white/45">
                  Matching Service
                </p>
                <p className="text-sm font-semibold text-white mt-1">
                  {activeItem.recommendedService}
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-white/45">
                  Starts At · Turnaround
                </p>
                <p className="text-sm font-semibold text-white mt-1">
                  {activeItem.startingPriceInr} · {activeItem.deliveryTimeline}
                </p>
              </div>
            </div>

            <div className="pt-2 space-y-3">
              <Link
                href={funnelHref}
                className="w-full inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-200 text-[#06080F] font-semibold text-sm px-5 py-3.5 rounded-xl transition-colors"
              >
                Start a Build Like This <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/our-services"
                className="w-full inline-flex items-center justify-center gap-2 border border-white/15 hover:border-white/35 text-white/85 hover:text-white font-medium text-xs sm:text-sm px-5 py-3 rounded-xl transition-colors"
              >
                Compare All INR Packages &amp; Scope
              </Link>
            </div>
          </aside>
        </div>
      </div>

      {/* Editorial Directory Table — Click Any Build to Inspect Live Above */}
      <div className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/12 pb-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#38BDF8] mb-1">
              Complete Index
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Select any client or demo to inspect live above
            </h2>
          </div>
          <p className="text-xs font-mono text-white/45">
            Click a row to load inside the Desktop/Mobile preview stage
          </p>
        </div>

        <div className="divide-y divide-white/10">
          {visibleItems.map((item, idx) => {
            const isSelected = activeItem.id === item.id;
            return (
              <div
                key={item.id}
                className={`py-6 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center transition-colors ${
                  isSelected ? 'bg-white/[0.03] -mx-4 px-4 rounded-xl' : ''
                }`}
              >
                <div className="lg:col-span-5 flex items-start gap-4">
                  <span className="font-mono text-xs text-white/40 pt-1">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <h3 className="text-lg sm:text-xl font-semibold text-white">{item.name}</h3>
                      <span
                        className={`font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded border ${
                          item.kind === 'Live Client'
                            ? 'text-emerald-400 border-emerald-400/30 bg-emerald-400/10'
                            : 'text-[#38BDF8] border-[#38BDF8]/30 bg-[#38BDF8]/10'
                        }`}
                      >
                        {item.kind}
                      </span>
                    </div>
                    <p className="text-xs font-mono text-white/45 mt-0.5">{item.domain}</p>
                  </div>
                </div>

                <div className="lg:col-span-4 text-sm text-white/65">
                  <p className="font-medium text-white/85">{item.industry}</p>
                  <p className="text-xs text-white/50 mt-0.5">
                    Fits: {item.recommendedService} ({item.startingPriceInr})
                  </p>
                </div>

                <div className="lg:col-span-3 flex flex-wrap items-center lg:justify-end gap-2.5">
                  <button
                    type="button"
                    onClick={() => handleSelectDemo(item, true)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold px-3.5 py-2 rounded-lg bg-white text-[#06080F] hover:bg-slate-200 transition-colors cursor-pointer"
                  >
                    Preview Demo
                  </button>
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium px-3 py-2 rounded-lg border border-white/15 text-white/80 hover:text-white hover:border-white/35 transition-colors"
                  >
                    Live <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

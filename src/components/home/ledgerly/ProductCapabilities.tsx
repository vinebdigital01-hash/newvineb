'use client';

import React, { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { cn } from '@/lib/utils';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface Discipline {
  num: string;
  navLabel: string;
  title: string;
  description: string;
  specs: { label: string; value: string }[];
}

const disciplines: Discipline[] = [
  {
    num: '01',
    navLabel: 'Website Development',
    title: 'Websites built for speed & conversion.',
    description:
      'Custom business websites, landing pages, and lead portals built cleanly for instant mobile loading, strong Google SEO, and effortless WhatsApp & booking inquiries.',
    specs: [
      { label: 'Core Build', value: 'Custom Responsive Web' },
      { label: 'First Paint', value: '< 0.8s Mobile' },
      { label: 'Ownership', value: '100% Client Owned' },
    ],
  },
  {
    num: '02',
    navLabel: 'E-Commerce & Marketplaces',
    title: 'Online stores engineered to lift sales.',
    description:
      'Custom Shopify storefronts and Amazon India / Flipkart catalog systems with smooth UPI/Card/COD checkouts built around buyer intent so every ad click converts.',
    specs: [
      { label: 'Platforms', value: 'Shopify & Custom Web' },
      { label: 'Marketplaces', value: 'Amazon & Flipkart' },
      { label: 'Focus', value: 'AOV & Prepaid Orders' },
    ],
  },
  {
    num: '03',
    navLabel: 'SEO & Paid Acquisition',
    title: 'Predictable customer acquisition.',
    description:
      'Full-funnel Meta Ads, Google Search campaigns, and Google Business Profile Local SEO - turning search and social traffic into qualified sales conversations.',
    specs: [
      { label: 'Channels', value: 'Meta, Search & Maps' },
      { label: 'Attribution', value: 'Revenue-Backed' },
      { label: 'Cadence', value: 'Weekly Ad Optimization' },
    ],
  },
];

export default function ProductCapabilities() {
  const sectionRef = useRef<HTMLElement>(null);
  const itemsRef = useRef<(HTMLDivElement | null)[]>([]);
  const stRef = useRef<ScrollTrigger | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const activeIndexRef = useRef(0);

  useGSAP(
    () => {
      if (!sectionRef.current) return;

      const mm = gsap.matchMedia();

      const setupPinnedShowcase = (endDistance: string) => {
        const items = itemsRef.current.filter((el): el is HTMLDivElement => el !== null);
        if (items.length < 3) return;

        gsap.set(items[0], { autoAlpha: 1, y: 0 });
        gsap.set([items[1], items[2]], { autoAlpha: 0, y: 36 });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            pin: true,
            scrub: 0.35,
            start: 'top top',
            end: endDistance,
            anticipatePin: 1,
            fastScrollEnd: true,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              stRef.current = self;
              const p = self.progress;
              const nextIdx = p < 0.34 ? 0 : p < 0.68 ? 1 : 2;
              if (nextIdx !== activeIndexRef.current) {
                activeIndexRef.current = nextIdx;
                setActiveIndex(nextIdx);
              }
            },
          },
        });

        tl.to({}, { duration: 0.45 })
          .to(items[0], { autoAlpha: 0, y: -28, duration: 0.45, ease: 'power2.inOut', force3D: true })
          .to(items[1], { autoAlpha: 1, y: 0, duration: 0.45, ease: 'power2.out', force3D: true }, '<0.12')
          .to({}, { duration: 0.55 })
          .to(items[1], { autoAlpha: 0, y: -28, duration: 0.45, ease: 'power2.inOut', force3D: true })
          .to(items[2], { autoAlpha: 1, y: 0, duration: 0.45, ease: 'power2.out', force3D: true }, '<0.12')
          .to({}, { duration: 0.5 });

        return () => tl.kill();
      };

      mm.add('(min-width: 1024px)', () => setupPinnedShowcase('+=1800'));
      mm.add('(max-width: 1023px)', () => setupPinnedShowcase('+=1050'));

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  const jumpToDiscipline = (idx: number) => {
    setActiveIndex(idx);
    activeIndexRef.current = idx;
    const st = stRef.current;
    if (!st) return;
    const targets = [0.05, 0.5, 0.95];
    window.scrollTo({ top: st.start + (st.end - st.start) * targets[idx], behavior: 'smooth' });
  };

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#06080F] overflow-x-clip min-h-[100dvh] flex flex-col justify-end lg:justify-center pt-28 pb-[92px] md:pb-12 lg:py-0"
    >
      {/* Self-hosted editorial atmosphere with architectural grid (zero third-party AI video CDN) */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden bg-[#06080F]">
        <div
          className="absolute inset-0 opacity-70"
          style={{
            background:
              'radial-gradient(ellipse 60% 55% at 24% 28%, rgba(148,163,184,0.16) 0%, rgba(30,41,59,0.08) 42%, transparent 72%), radial-gradient(ellipse 50% 45% at 78% 76%, rgba(14,116,144,0.12) 0%, transparent 70%)',
          }}
        />
        <div
          className="absolute inset-0 opacity-[0.14]"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(226,232,240,0.45) 1px, transparent 1px), linear-gradient(to bottom, rgba(226,232,240,0.45) 1px, transparent 1px)',
            backgroundSize: '72px 72px',
            maskImage: 'radial-gradient(ellipse 75% 70% at 30% 40%, #000 0%, transparent 75%)',
            WebkitMaskImage: 'radial-gradient(ellipse 75% 70% at 30% 40%, #000 0%, transparent 75%)',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#06080F] via-transparent to-[#06080F]/60 pointer-events-none" />
        <div className="hidden lg:block absolute inset-y-0 right-0 w-[62%] bg-gradient-to-l from-[#06080F]/90 via-[#06080F]/55 to-transparent pointer-events-none" />
      </div>

      {/* Padded Container */}
      <div className="w-full max-w-[1360px] mx-auto px-5 sm:px-10 lg:px-14 xl:px-16 relative z-10 lg:h-[82dvh] lg:min-h-[540px] lg:max-h-[760px] flex items-end lg:items-center">
        <div className="w-full lg:h-full grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 lg:gap-12 xl:gap-20 items-center">
          {/* Left Column - Pinned Still While Scrolling; Skylight Visible Above */}
          <div className="lg:col-span-5 lg:h-full flex flex-col justify-end lg:pb-6">
            <h2 className="text-[26px] sm:text-[36px] lg:text-[38px] xl:text-[46px] font-semibold text-white tracking-[-0.03em] leading-[1.08] mb-2 sm:mb-3 drop-shadow-sm">
              One team.{' '}
              <span className="text-white/65 font-normal">Complete control.</span>
            </h2>
            <p className="text-[13px] sm:text-[15px] text-white/75 max-w-[40ch] leading-[1.5]">
              Instead of managing scattered freelancers, partner with one senior team owning architecture, storefront conversion, and paid scale.
            </p>

            {/* Compact Single-Row Hairline Chapter Index (All Devices) */}
            <nav aria-label="Disciplines" className="flex items-center gap-5 xl:gap-6 mt-3.5 sm:mt-6 pt-3 sm:pt-4 border-t border-white/15">
              {disciplines.map((item, i) => {
                const isActive = activeIndex === i;
                return (
                  <button
                    key={item.num}
                    type="button"
                    onClick={() => jumpToDiscipline(i)}
                    className={cn(
                      'relative pb-1.5 text-left transition-colors duration-300 cursor-pointer text-[12px] sm:text-[13px] font-medium tracking-tight flex items-center gap-1.5 sm:gap-2 whitespace-nowrap',
                      isActive ? 'text-white' : 'text-white/60 hover:text-white/85'
                    )}
                  >
                    <span className={cn("font-mono text-[10px] tabular-nums", isActive ? "text-[#22D3EE]" : "opacity-70")}>{item.num}</span>
                    <span>{item.navLabel.split(' ')[0]}</span>
                    <span
                      className={cn(
                        'absolute bottom-0 left-0 h-px bg-[#22D3EE] transition-all duration-300',
                        isActive ? 'w-full opacity-100' : 'w-0 opacity-0'
                      )}
                    />
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Right Column - Pinned Single-Discipline Specification Stage */}
          <div className="lg:col-span-7 relative h-[245px] sm:h-[295px] lg:h-[380px] xl:h-[400px] lg:pl-10 lg:border-l lg:border-white/12">
            {disciplines.map((item, index) => (
              <div
                key={item.num}
                ref={(el) => {
                  itemsRef.current[index] = el;
                }}
                className="w-full flex flex-col justify-start lg:justify-center will-change-[transform,opacity] absolute inset-x-0 top-0 lg:inset-y-0 lg:left-10 lg:right-0 pt-1 lg:pt-0"
              >
                <div className="flex items-baseline gap-3 sm:gap-4 mb-2 sm:mb-4">
                  <span className="font-mono text-[11px] sm:text-xs tracking-widest text-white/60 tabular-nums">
                    {item.num} / 03
                  </span>
                  <span className="text-[11px] sm:text-xs uppercase tracking-[0.14em] text-white/65 font-medium">
                    {item.navLabel}
                  </span>
                </div>

                <h3 className="text-[21px] sm:text-[32px] xl:text-[44px] font-semibold text-white tracking-[-0.025em] leading-[1.12] mb-2 sm:mb-4">
                  {item.title}
                </h3>

                <p className="text-[13px] sm:text-[16px] xl:text-[18px] text-white/75 leading-[1.52] sm:leading-[1.65] max-w-[54ch]">
                  {item.description}
                </p>

                {/* Crisp Key-Value Ledger - zero badges/icons */}
                <div className="grid grid-cols-3 gap-3 sm:gap-8 pt-3.5 sm:pt-6 mt-3.5 sm:mt-8 border-t border-white/15">
                  {item.specs.map((spec) => (
                    <div key={spec.label} className="min-w-0">
                      <div className="text-[10px] sm:text-[11px] uppercase tracking-[0.1em] text-white/60 mb-0.5 sm:mb-1 truncate">
                        {spec.label}
                      </div>
                      <div className="text-[12px] sm:text-[14px] xl:text-[15px] font-medium text-white tracking-tight leading-snug">
                        {spec.value}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

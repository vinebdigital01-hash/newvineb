'use client';

import React, { useRef, useState, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import OptionWheel, { OptionWheelHandle } from '@/components/ui/OptionWheel';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { useBookingModal } from '@/components/BookingModalContext';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const SERVICES = [
  {
    title: 'Website Development',
    description: 'We build fast, conversion-focused business websites, corporate portals, and landing pages engineered to rank on Google and scale your leads across Delhi NCR & India.',
    features: ['Custom Responsive Web Builds', 'CMS & Admin Portals', 'Mobile Speed Optimization', 'WhatsApp & CRM Lead Wiring']
  },
  {
    title: 'Search Engine Optimization',
    description: 'Dominate organic and AI search (GEO/AIO) with technical SEO and authority building that drive high-intent inquiries directly to your pipeline.',
    features: ['Technical SEO & Schema Audits', 'GEO & AI Overview Optimization', 'Keyword Gap Analysis', 'High-Intent Local Pages']
  },
  {
    title: 'Performance Marketing',
    description: 'Maximize your ROI with precision-targeted ad campaigns across Google Search, Meta, YouTube, and LinkedIn, scaled profitably.',
    features: ['Google & Meta Media Buying', 'ROAS-Driven Bidding', 'A/B Creative Testing', 'Conversion Pixel & CAPI']
  },
  {
    title: 'Google My Business',
    description: 'Turn local searches in Ghaziabad, Noida, Gurugram & Delhi into calls and visits. We fully optimize your GMB profile for Top 3 Local Pack rankings.',
    features: ['Local 3-Pack Strategy', 'Review Velocity Systems', 'Profile & Q&A Optimization', 'NCR Citation Building']
  },
  {
    title: 'Amazon Seller Management',
    description: 'Scale your e-commerce brand on Amazon India and Flipkart with end-to-end listing SEO, A+ content, and profitable sponsored ads.',
    features: ['Listing Optimization (SEO)', 'Amazon PPC Management', 'A+ Content Creation', 'Buy Box & Inventory Strategy']
  },
  {
    title: 'Sales Funnels',
    description: 'Stop losing leads. We engineer high-converting sales funnels designed to turn cold traffic into loyal paying customers.',
    features: ['Lead Magnet Creation', 'Landing Page Optimization', 'Automated Email Sequences', 'Upsell/Downsell Pathways']
  },
  {
    title: 'Social Media Management',
    description: 'Build a cult-like following with viral content strategies and community management that elevates your brand presence.',
    features: ['Organic Growth Strategy', 'Short-Form Video Production', 'Community Engagement', 'Influencer Partnerships']
  },
  {
    title: 'Brand Identity Design',
    description: 'Stand out in a crowded market with a premium, cohesive brand identity that commands authority and trust.',
    features: ['Logo & Typography Systems', 'Brand Guidelines', 'Marketing Collateral', 'Visual Positioning']
  },
  {
    title: 'Content Strategy',
    description: 'Educate, engage, and convert. We craft compelling content that aligns with your buyer\'s journey and positions you as an authority.',
    features: ['Blog & Article Writing', 'Whitepapers & E-Books', 'Video Scripting', 'Content Distribution']
  },
  {
    title: 'Conversion Rate Optimization',
    description: 'Squeeze more profit out of your existing traffic through rigorous data analysis and continuous A/B split testing.',
    features: ['Heatmap & Session Analysis', 'A/B & Multivariate Testing', 'Friction Point Removal', 'Checkout Optimization']
  }
];

export default function SecuritySection() {
  const { openBooking } = useBookingModal();
  const containerRef = useRef<HTMLDivElement>(null);
  const pinnedRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const wheelRef = useRef<OptionWheelHandle>(null);
  const stRef = useRef<ScrollTrigger | null>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const activeIndexRef = useRef(0);
  const [wheelCfg, setWheelCfg] = useState({ fontSize: 1.75, inset: 12, spacing: 2.3 });

  useEffect(() => {
    const handleResize = () => {
      const w = window.innerWidth;
      if (w < 640) {
        setWheelCfg({ fontSize: 1.05, inset: 2, spacing: 2.15 });
      } else if (w < 1024) {
        setWheelCfg({ fontSize: 1.35, inset: 8, spacing: 2.2 });
      } else if (w < 1280) {
        setWheelCfg({ fontSize: 1.55, inset: 8, spacing: 2.25 });
      } else {
        setWheelCfg({ fontSize: 1.85, inset: 12, spacing: 2.3 });
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const switchService = (nextIndex: number) => {
    if (nextIndex === activeIndexRef.current || nextIndex < 0 || nextIndex >= SERVICES.length) return;
    activeIndexRef.current = nextIndex;
    gsap.to(contentRef.current, {
      opacity: 0,
      y: 12,
      duration: 0.14,
      overwrite: true,
      onComplete: () => {
        setActiveIndex(nextIndex);
        gsap.to(contentRef.current, {
          opacity: 1,
          y: 0,
          duration: 0.28,
          ease: 'power3.out',
          overwrite: true,
        });
      },
    });
  };

  useGSAP(() => {
    const mm = gsap.matchMedia();

    const setupPinnedWheel = (endDistance: string) => {
      let rafId = 0;
      let pendingProgress = 0;
      let scheduled = false;

      const applyProgress = () => {
        scheduled = false;
        const maxIndex = SERVICES.length - 1;
        const exactValue = pendingProgress * maxIndex;
        wheelRef.current?.setValue(exactValue, false);
        const snappedIndex = Math.round(exactValue);
        if (snappedIndex !== activeIndexRef.current && snappedIndex >= 0 && snappedIndex <= maxIndex) {
          switchService(snappedIndex);
        }
      };

      const st = ScrollTrigger.create({
        trigger: containerRef.current,
        start: 'top top',
        end: endDistance,
        pin: true,
        scrub: 0.25,
        anticipatePin: 1,
        fastScrollEnd: true,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          stRef.current = self;
          pendingProgress = self.progress;
          if (!scheduled) {
            scheduled = true;
            rafId = requestAnimationFrame(applyProgress);
          }
        },
      });

      return () => {
        st.kill();
        if (rafId) cancelAnimationFrame(rafId);
      };
    };

    mm.add('(min-width: 1024px)', () => setupPinnedWheel('+=2000'));
    mm.add('(max-width: 1023px)', () => setupPinnedWheel('+=1200'));

    return () => mm.revert();
  }, { scope: containerRef });

  const handleWheelSelect = (idx: number) => {
    switchService(idx);
    const st = stRef.current;
    if (!st) return;
    const progress = idx / (SERVICES.length - 1);
    window.scrollTo({
      top: st.start + (st.end - st.start) * progress,
      behavior: 'smooth',
    });
  };

  const activeService = SERVICES[activeIndex];

  return (
    <section ref={containerRef} className="relative bg-[#06080F] text-white overflow-x-clip">
      <div ref={pinnedRef} className="min-h-[100dvh] lg:h-[100dvh] w-full relative overflow-hidden flex flex-col justify-center">
        {/* Subtle technical grid background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />

        {/* Zero-cost radial glow */}
        <div
          className="absolute left-0 top-1/2 -translate-y-1/2 w-[500px] lg:w-[800px] h-[500px] lg:h-[800px] pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(37,99,235,0.12) 0%, rgba(34,211,238,0.04) 40%, rgba(6,8,15,0) 70%)' }}
        />

        <div className="container mx-auto px-6 sm:px-8 lg:px-12 max-w-7xl relative z-10 flex flex-col lg:grid lg:grid-cols-2 gap-4 sm:gap-6 lg:gap-12 items-center h-full lg:h-[80dvh] pt-[74px] pb-[94px] md:pt-12 md:pb-12 lg:py-0">
          {/* LEFT: Option Wheel (single clean selector on both mobile & PC — zero redundant pill strip) */}
          <div className="h-[150px] sm:h-[190px] lg:h-full w-full relative flex items-center justify-start">
            <OptionWheel
              ref={wheelRef}
              items={SERVICES.map(s => s.title)}
              defaultSelected={activeIndex}
              disableScroll={true}
              draggable={false}
              onChange={handleWheelSelect}
              textColor="#64748b"
              activeColor="#22D3EE"
              fontSize={wheelCfg.fontSize}
              spacing={wheelCfg.spacing}
              curve={1.3}
              tilt={6}
              blur={0}
              fade={0.32}
              minOpacity={0.08}
              inset={wheelCfg.inset}
              className="lg:pl-6 xl:pl-10"
            />
          </div>

          {/* RIGHT: Dynamic Service Details */}
          <div className="flex-1 lg:h-full w-full flex flex-col justify-center pr-0 lg:pr-6 xl:pr-10">
            <div ref={contentRef} className="will-change-[opacity,transform]">
              <div className="flex items-center gap-3 mb-2 sm:mb-4">
                <span className="font-mono text-xs tracking-widest text-[#22D3EE] tabular-nums">
                  {String(activeIndex + 1).padStart(2, '0')} / {SERVICES.length}
                </span>
                <span className="h-px w-8 bg-white/20" />
              </div>

              <h2 className="text-[24px] sm:text-4xl md:text-5xl xl:text-[54px] font-bold tracking-tight text-white mb-2.5 sm:mb-4 lg:mb-6 leading-[1.1]">
                {activeService.title}
              </h2>

              <p className="text-[13.5px] sm:text-base md:text-lg lg:text-xl text-slate-400 mb-4 sm:mb-6 lg:mb-10 leading-relaxed max-w-xl">
                {activeService.description}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 lg:gap-4 mb-5 sm:mb-8 lg:mb-10">
                {activeService.features.map((feature, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 sm:gap-3">
                    <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 text-[#22D3EE] shrink-0 mt-0.5" />
                    <span className="text-[13px] sm:text-sm lg:text-base text-slate-100 font-medium leading-snug">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3 sm:gap-5">
                <button
                  type="button"
                  onClick={() =>
                    openBooking({
                      service: activeService.title,
                      source: `security_wheel_${activeService.title.toLowerCase().replace(/\s+/g, '_')}`,
                    })
                  }
                  className="group relative inline-flex items-center justify-center gap-2 lg:gap-3 bg-gradient-to-r from-[#2563EB] to-[#0891B2] hover:from-[#1D4ED8] hover:to-[#06B6D4] text-white px-5 py-2.5 sm:px-7 sm:py-3.5 lg:px-8 lg:py-4 rounded-full font-semibold text-sm sm:text-base lg:text-lg overflow-hidden transition-all hover:scale-[1.03] shadow-[0_8px_24px_rgba(37,99,235,0.35)] border border-white/15 cursor-pointer"
                >
                  <span className="relative z-10">Book a Strategy Call</span>
                  <ArrowRight className="relative z-10 w-4 h-4 lg:w-5 lg:h-5 group-hover:translate-x-1 transition-transform" />
                </button>
                <a
                  href="/our-services"
                  className="text-sm font-medium text-white/75 hover:text-[#22D3EE] underline underline-offset-4 transition-colors"
                >
                  Explore all services
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

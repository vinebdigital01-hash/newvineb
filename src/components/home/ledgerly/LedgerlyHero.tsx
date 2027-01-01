'use client';

import { useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { TrendingUp, Star, ShieldCheck, Zap } from 'lucide-react';
import dynamic from 'next/dynamic';
import { MacBookMockup } from './dashboard-showcase/MacBookMockup';
import { LazyMount } from '@/components/ui/LazyMount';

const ClientCommandCenter = dynamic(
  () =>
    import('./dashboard-showcase/ClientCommandCenter').then(
      (mod) => mod.ClientCommandCenter
    ),
  { ssr: false }
);

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function LedgerlyHero() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.from('.hero-element', {
      y: 24,
      opacity: 0,
      duration: 0.55,
      stagger: 0.08,
      ease: 'power2.out',
      force3D: true,
      scrollTrigger: {
        trigger: container.current,
        start: 'top 85%',
        once: true,
      },
    });
  }, { scope: container });

  return (
    <section ref={container} className="relative pt-14 pb-8 bg-[#F8FAFC] overflow-hidden font-sans border-t border-slate-200/70">
      {/* Subtle architectural grid & directional wash (zero external CDN video) */}
      <div className="absolute inset-x-0 top-0 h-[520px] sm:h-[620px] lg:h-[680px] z-0 pointer-events-none">
        <div
          className="absolute inset-0 opacity-60"
          style={{
            backgroundImage:
              'radial-gradient(rgba(15,23,42,0.09) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
            maskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.9), transparent 85%)',
            WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.9), transparent 85%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at 50% 0%, rgba(37,99,235,0.07) 0%, rgba(6,182,212,0.04) 38%, rgba(248,250,252,0.9) 72%), linear-gradient(to bottom, rgba(248,250,252,0.35), #F8FAFC 94%)',
          }}
        />
      </div>
      <div id="command-center" className="max-w-7xl mx-auto px-4 sm:px-6 relative z-20">
        {/* Main Content */}
        <div className="text-center max-w-4xl mx-auto mb-10 sm:mb-14">
          <h2 className="hero-element text-[36px] sm:text-[52px] md:text-[72px] lg:text-[84px] font-bold text-[#0F172A] tracking-tight leading-[1.08] mb-6">
            We scale brands with <br className="hidden sm:block" />
            <span className="inline-flex flex-wrap items-center justify-center align-middle gap-2 sm:gap-0">
              <span className="sm:mr-3">measurable</span>
              <span className="relative inline-flex items-center justify-center bg-[#06080F] text-[#22D3EE] rounded-xl sm:rounded-2xl px-3.5 py-1.5 sm:px-5 sm:py-3 text-xl sm:text-3xl md:text-5xl sm:mt-[-10px] shadow-[0_12px_28px_rgba(37,99,235,0.22)] border border-[#2563EB]/30">
                <TrendingUp className="w-5 h-5 sm:w-8 sm:h-8 mr-1.5 sm:mr-2 text-[#22D3EE]" /> ROI
              </span>
            </span>
          </h2>
          
          <p className="hero-element text-base sm:text-xl text-slate-600 font-medium max-w-2xl mx-auto mb-8 sm:mb-10 leading-relaxed">
            Scale across Delhi NCR and pan-India with high-converting websites, Local SEO, Google Maps visibility, and ROI-focused Meta &amp; Google Ads.
          </p>

          <div className="hero-element flex flex-col sm:flex-row items-center justify-center gap-4 mb-10 sm:mb-12">
            <Link
              href="/start"
              className="bg-[#06080F] hover:bg-slate-800 text-white rounded-full px-8 py-4 font-semibold text-base sm:text-lg transition-colors w-full sm:w-auto text-center"
            >
              Start Guided Project Brief
            </Link>
            <Link
              href="/projects"
              className="bg-white text-[#0F172A] border border-slate-200 hover:border-slate-400 rounded-full px-8 py-4 font-semibold text-base sm:text-lg shadow-sm hover:bg-slate-50 transition-colors w-full sm:w-auto text-center"
            >
              Watch Live Demos
            </Link>
          </div>

          <div className="hero-element flex flex-wrap items-center justify-center gap-3 sm:gap-6 md:gap-10 bg-white/95 py-3 px-5 sm:px-8 rounded-2xl sm:rounded-full border border-slate-200/80 shadow-sm inline-flex">
            <div className="flex items-center gap-2 text-xs sm:text-sm text-[#0F172A] font-semibold">
              <Star className="w-4 h-4 sm:w-5 sm:h-5 text-[#2563EB] fill-[#2563EB]/15" />
              Ghaziabad &amp; NCR Local Partner
            </div>
            <div className="hidden sm:block w-1 h-1 rounded-full bg-slate-300"></div>
            <div className="flex items-center gap-2 text-xs sm:text-sm text-[#0F172A] font-semibold">
              <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5 text-[#0891B2]" />
              MSME Registered Agency
            </div>
            <div className="hidden sm:block w-1 h-1 rounded-full bg-slate-300"></div>
            <div className="flex items-center gap-2 text-xs sm:text-sm text-[#0F172A] font-semibold">
              <Zap className="w-4 h-4 sm:w-5 sm:h-5 text-[#2563EB]" />
              Live ROAS &amp; Lead Attribution
            </div>
          </div>
        </div>

        {/* MacBook Dashboard Mockup */}
        <div className="relative w-full mx-auto z-30">
          <MacBookMockup>
            <LazyMount
              className="w-full h-full"
              rootMargin="350px"
              fallback={<div className="w-full h-full bg-[#F5F5F7]" />}
            >
              <ClientCommandCenter />
            </LazyMount>
          </MacBookMockup>
        </div>
      </div>
    </section>
  );
}

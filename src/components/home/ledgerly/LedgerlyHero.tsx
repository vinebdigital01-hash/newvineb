'use client';

import { useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { TrendingUp, Star, ShieldCheck, Zap } from 'lucide-react';
import { MacBookMockup } from './dashboard-showcase/MacBookMockup';
import { ClientCommandCenter } from './dashboard-showcase/ClientCommandCenter';
import { ViewportVideo } from '@/components/ui/ViewportVideo';
import { useBookingModal } from '@/components/BookingModalContext';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function LedgerlyHero() {
  const container = useRef<HTMLDivElement>(null);
  const { openBooking } = useBookingModal();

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
      {/* Subtle architectural Azure/Cyan mist over top header */}
      <div className="absolute inset-x-0 top-0 h-[520px] sm:h-[620px] lg:h-[680px] z-0 pointer-events-none">
        <ViewportVideo
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover opacity-35"
        >
          <source src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260714_113715_c7e0daa0-8bdd-4486-a2da-040901f8f0ea.mp4" type="video/mp4" />
        </ViewportVideo>
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at 50% 0%, rgba(37,99,235,0.08) 0%, rgba(6,182,212,0.05) 38%, rgba(248,250,252,0.92) 72%), linear-gradient(to bottom, rgba(248,250,252,0.55), #F8FAFC 92%)',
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
            <button
              type="button"
              onClick={() => openBooking({ source: 'command_center_hero' })}
              className="bg-gradient-to-r from-[#2563EB] to-[#0891B2] hover:from-[#1D4ED8] hover:to-[#06B6D4] text-white rounded-full px-8 py-4 font-semibold text-base sm:text-lg shadow-[0_10px_28px_rgba(37,99,235,0.28)] hover:-translate-y-0.5 transition-all w-full sm:w-auto cursor-pointer"
            >
              Book 45-Min Strategy Call
            </button>
            <Link
              href="/projects"
              className="bg-white text-[#0F172A] border border-slate-200 hover:border-[#2563EB]/50 rounded-full px-8 py-4 font-semibold text-base sm:text-lg shadow-sm hover:bg-slate-50 hover:-translate-y-0.5 transition-all w-full sm:w-auto text-center"
            >
              View Our Work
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
            <ClientCommandCenter />
          </MacBookMockup>
        </div>
      </div>
    </section>
  );
}

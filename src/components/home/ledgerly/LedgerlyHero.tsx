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
    <section ref={container} className="relative pt-10 pb-8 bg-white overflow-hidden font-sans">
      {/* Atmospheric video scoped behind the top hero header only, fading cleanly into solid white behind the MacBook so video decoding never overlaps the interactive dashboard */}
      <div className="absolute inset-x-0 top-0 h-[520px] sm:h-[620px] lg:h-[680px] z-0 bg-black/5 pointer-events-none">
        <ViewportVideo
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        >
          <source src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260714_113715_c7e0daa0-8bdd-4486-a2da-040901f8f0ea.mp4" type="video/mp4" />
        </ViewportVideo>
        <div className="absolute inset-0 bg-gradient-to-b from-white/80 via-white/45 to-white" />
      </div>
      <div id="command-center" className="max-w-7xl mx-auto px-4 sm:px-6 relative z-20">
        {/* Main Content */}
        <div className="text-center max-w-4xl mx-auto mb-10 sm:mb-14">
          <h2 className="hero-element text-[36px] sm:text-[52px] md:text-[72px] lg:text-[88px] font-bold text-[#1D1D1D] tracking-tight leading-[1.1] mb-6 drop-shadow-sm">
            We scale brands with <br className="hidden sm:block" />
            <span className="inline-flex flex-wrap items-center justify-center align-middle gap-2 sm:gap-0">
              <span className="sm:mr-3">measurable</span>
              <span className="relative inline-flex items-center justify-center bg-[#090A0D] text-[#9AFD0D] rounded-xl sm:rounded-2xl px-3.5 py-1.5 sm:px-5 sm:py-3 text-xl sm:text-3xl md:text-5xl sm:mt-[-10px] shadow-[0_10px_24px_rgba(0,0,0,0.22)] border border-black/15">
                <TrendingUp className="w-5 h-5 sm:w-8 sm:h-8 mr-1.5 sm:mr-2 text-[#9AFD0D]" /> ROI
              </span>
            </span>
          </h2>
          
          <p className="hero-element text-base sm:text-xl text-[#1D1D1D] font-medium max-w-2xl mx-auto mb-8 sm:mb-10 leading-relaxed">
            Dominate Delhi NCR and global markets with sub-second Next.js architecture, Local SEO, and revenue-backed Google &amp; Meta acquisition.
          </p>

          <div className="hero-element flex flex-col sm:flex-row items-center justify-center gap-4 mb-10 sm:mb-12">
            <button
              type="button"
              onClick={() => openBooking({ source: 'command_center_hero' })}
              className="bg-[#090A0D] text-white rounded-full px-8 py-4 font-semibold text-base sm:text-lg shadow-lg hover:bg-zinc-800 hover:-translate-y-0.5 transition-all w-full sm:w-auto cursor-pointer"
            >
              Book 45-Min Strategy Call
            </button>
            <Link
              href="/projects"
              className="bg-white text-[#1D1D1D] border border-zinc-200 rounded-full px-8 py-4 font-semibold text-base sm:text-lg shadow-sm hover:bg-zinc-50 hover:-translate-y-0.5 transition-all w-full sm:w-auto text-center"
            >
              View Our Work
            </Link>
          </div>

          <div className="hero-element flex flex-wrap items-center justify-center gap-3 sm:gap-6 md:gap-10 bg-white/95 py-3 px-5 sm:px-8 rounded-2xl sm:rounded-full border border-zinc-200/80 shadow-sm inline-flex">
            <div className="flex items-center gap-2 text-xs sm:text-sm text-[#1D1D1D] font-semibold">
              <Star className="w-4 h-4 sm:w-5 sm:h-5 text-amber-500 fill-amber-500" />
              Ghaziabad &amp; NCR Local Partner
            </div>
            <div className="hidden sm:block w-1 h-1 rounded-full bg-gray-400"></div>
            <div className="flex items-center gap-2 text-xs sm:text-sm text-[#1D1D1D] font-semibold">
              <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-600" />
              MSME Registered Agency
            </div>
            <div className="hidden sm:block w-1 h-1 rounded-full bg-gray-400"></div>
            <div className="flex items-center gap-2 text-xs sm:text-sm text-[#1D1D1D] font-semibold">
              <Zap className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" />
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

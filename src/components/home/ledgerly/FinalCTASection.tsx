'use client';

import React, { useRef } from 'react';
import { ArrowRight, MessageCircle, Calendar } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useBookingModal } from '@/components/BookingModalContext';
import { SITE_CONFIG, getWhatsAppUrl } from '@/lib/site-config';

gsap.registerPlugin(ScrollTrigger);

export default function FinalCTASection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { openBooking } = useBookingModal();

  useGSAP(() => {
    gsap.from('.cta-content > *', {
      y: 40,
      opacity: 0,
      duration: 0.85,
      stagger: 0.15,
      ease: 'power3.out',
      force3D: true,
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 75%',
        once: true,
      },
    });

    gsap.from('.cta-preview-card', {
      y: 60,
      opacity: 0,
      duration: 0.85,
      ease: 'power3.out',
      force3D: true,
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 80%',
        once: true,
      },
    });
  }, { scope: sectionRef });

  return (
    <section
      ref={sectionRef}
      className="bg-[#F8FAFC] relative overflow-hidden pt-20 pb-36 sm:pb-44 lg:py-40 flex flex-col items-center justify-center min-h-[75vh] lg:min-h-screen border-t border-slate-200/70"
    >
      <div className="container mx-auto px-6 sm:px-8 lg:px-12 relative z-10 mb-14 sm:mb-20">
        <div className="cta-content flex flex-col items-center justify-center max-w-4xl mx-auto text-center space-y-6 sm:space-y-8">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#0284C7] font-semibold">
            Delhi NCR · India &amp; Worldwide
          </p>

          <h2 className="text-[38px] sm:text-[56px] lg:text-[78px] text-[#0F172A] tracking-tight leading-[1.08] font-semibold">
            Ready to dominate your market?
          </h2>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4 w-full sm:w-auto pt-2">
            <button
              type="button"
              onClick={() => openBooking({ source: 'final_cta_strategy_call', mode: 'calendar' })}
              className="pl-6 pr-2.5 py-2.5 rounded-full bg-gradient-to-r from-[#2563EB] to-[#0891B2] hover:from-[#1D4ED8] hover:to-[#06B6D4] text-white flex items-center justify-center gap-4 hover:-translate-y-0.5 transition-all group w-full sm:w-auto cursor-pointer shadow-[0_12px_30px_rgba(37,99,235,0.3)]"
            >
              <span className="text-base sm:text-lg font-semibold">Book 45-Min Strategy Call</span>
              <div className="bg-white/20 rounded-full p-2 flex items-center justify-center group-hover:scale-105 transition-transform">
                <ArrowRight className="w-5 h-5 text-white" />
              </div>
            </button>

            <a
              href={getWhatsAppUrl('Hi Vine B Digital, I am ready to discuss scaling my business.')}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 rounded-full border border-slate-300 bg-white text-[#0F172A] hover:border-[#2563EB] inline-flex items-center justify-center gap-2.5 font-medium text-base transition-colors w-full sm:w-auto shadow-sm"
            >
              <MessageCircle className="w-5 h-5 text-[#25D366]" />
              WhatsApp {SITE_CONFIG.phoneDisplay}
            </a>
          </div>
        </div>
      </div>

      {/* Editorial Strategy Audit Session Card */}
      <div className="cta-preview-card relative z-10 w-[calc(100%-32px)] max-w-3xl bg-[#06080F] text-white border border-[#2563EB]/25 rounded-2xl sm:rounded-3xl shadow-[0_24px_60px_-15px_rgba(6,8,15,0.35)] p-6 sm:p-8 mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-5 border-b border-white/10">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#22D3EE]">
              Included Free in Your 45-Min Call
            </p>
            <h3 className="text-lg sm:text-xl font-semibold tracking-tight mt-1">
              Live Growth, Speed &amp; Local Maps Audit
            </h3>
          </div>
          <a
            href={SITE_CONFIG.calBookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-white bg-gradient-to-r from-[#2563EB] to-[#0891B2] px-4 py-2 rounded-full font-semibold hover:brightness-110 transition-all shadow-[0_4px_16px_rgba(37,99,235,0.35)]"
          >
            <Calendar className="w-3.5 h-3.5" /> Cal.id Instant Slot
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 text-left">
          <div>
            <span className="font-mono text-[11px] text-white/45">01 · ARCHITECTURE</span>
            <p className="text-sm font-medium text-white mt-1">Mobile Core Web Vitals &amp; Conversion Leak Check</p>
          </div>
          <div>
            <span className="font-mono text-[11px] text-white/45">02 · LOCAL SEO / MAPS</span>
            <p className="text-sm font-medium text-white mt-1">Google Business Profile &amp; NCR Keyword Gap</p>
          </div>
          <div>
            <span className="font-mono text-[11px] text-white/45">03 · ACQUISITION</span>
            <p className="text-sm font-medium text-white mt-1">90-Day Roadmap &amp; Transparent Scope Estimate</p>
          </div>
        </div>
      </div>
    </section>
  );
}

'use client';

import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { useBookingModal } from '@/components/BookingModalContext';
import { PUBLIC_SERVICES } from '@/lib/agency-knowledge';

export default function ServicesPage() {
  const { openBooking } = useBookingModal();

  return (
    <div className="bg-[#06080F] text-white min-h-screen pt-32 pb-28">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="max-w-4xl mb-20">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#22D3EE] mb-4">
            Services · Delhi NCR &amp; Worldwide
          </p>
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05] mb-6">
            One senior team across engineering, design, and acquisition.
          </h1>
          <p className="text-base sm:text-xl text-white/70 leading-relaxed max-w-2xl">
            Every discipline below is engineered to work as one system—fast custom code, measurable local search visibility, and zero-leak lead conversion.
          </p>
        </div>

        <div className="border-t border-white/15">
          {PUBLIC_SERVICES.map((service) => (
            <div
              key={service.num}
              className="py-10 sm:py-14 border-b border-white/12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
            >
              <div className="lg:col-span-5">
                <span className="font-mono text-xs text-[#22D3EE] tracking-widest">
                  {service.num} / 0{PUBLIC_SERVICES.length}
                </span>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-white mt-2 mb-3">
                  {service.name}
                </h2>
                <p className="text-sm sm:text-base text-white/65 leading-relaxed">
                  {service.summary}
                </p>
              </div>

              <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {service.deliverables.map((item) => (
                  <div key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#22D3EE] shrink-0 mt-0.5" />
                    <span className="text-sm text-white/85">{item}</span>
                  </div>
                ))}
              </div>

              <div className="lg:col-span-2 flex lg:justify-end pt-1">
                <button
                  type="button"
                  onClick={() =>
                    openBooking({
                      service: service.name,
                      source: `services_page_${service.num}`,
                    })
                  }
                  className="inline-flex items-center gap-2 text-sm font-semibold text-white bg-gradient-to-r from-[#2563EB] to-[#0891B2] hover:brightness-110 px-5 py-2.5 rounded-full transition-all cursor-pointer whitespace-nowrap shadow-[0_6px_20px_rgba(37,99,235,0.3)]"
                >
                  Book Call <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

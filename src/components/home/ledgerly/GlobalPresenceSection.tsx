"use client";

import React, { useRef, useState } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowRight } from "lucide-react";
import { useBookingModal } from "@/components/BookingModalContext";
import { LazyMount } from "@/components/ui/LazyMount";

const Globe3D = dynamic(
  () => import("@/components/ui/3d-globe").then((mod) => mod.Globe3D),
  { ssr: false }
);

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface RegionHub {
  lat: number;
  lng: number;
  label: string;
  count: string;
  services: string;
}

const sampleMarkers: RegionHub[] = [
  {
    lat: 28.6692,
    lng: 77.4538,
    label: "Delhi NCR HQ",
    count: "Ghaziabad · Noida · Delhi · Gurugram",
    services: "Next.js Web Dev, Local SEO, GMB 3-Pack, Meta & Google Ads"
  },
  {
    lat: 37.0902,
    lng: -95.7129,
    label: "United States",
    count: "SaaS & D2C Partners",
    services: "Sales Funnels, Headless Shopify, Custom CRM"
  },
  {
    lat: 55.3781,
    lng: -3.4360,
    label: "United Kingdom",
    count: "Service & Local Brands",
    services: "Local SEO, Google Business Profile, Landing Pages"
  },
  {
    lat: 25.2048,
    lng: 55.2708,
    label: "UAE (Dubai)",
    count: "E-Commerce & Real Estate",
    services: "Performance Ads, High-Ticket Lead Funnels"
  },
  {
    lat: -25.2744,
    lng: 133.7751,
    label: "Australia",
    count: "Growth Retainers",
    services: "Lead Generation, Technical SEO, CRO"
  }
];

export default function GlobalPresenceSection() {
  const { openBooking } = useBookingModal();
  const sectionRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  const [hoveredData, setHoveredData] = useState<RegionHub>(sampleMarkers[0]);

  useGSAP(() => {
    gsap.fromTo(
      textRef.current,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
      }
    );
  }, { scope: sectionRef });

  return (
    <section 
      ref={sectionRef} 
      className="relative bg-[#06080F] text-white py-24 lg:py-32 overflow-hidden border-t border-white/[0.06]"
    >
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
      
      <div className="container mx-auto px-6 sm:px-8 lg:px-12 max-w-7xl relative z-10 flex flex-col lg:flex-row items-center gap-12">
        
        {/* Left Side: Header & Tooltip Area */}
        <div ref={textRef} className="w-full lg:w-1/3 flex flex-col items-start text-left relative z-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0D111C] border border-white/10 text-xs lg:text-sm font-medium text-slate-300 mb-6">
            <span className="w-2 h-2 rounded-full bg-[#22D3EE] animate-pulse"></span>
            Global Impact
          </div>
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-6">
            Rooted in NCR.{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#38BDF8] to-[#22D3EE]">Operating worldwide.</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-400 leading-relaxed mb-6">
            Select a region or tap the globe to explore our active markets from Ghaziabad &amp; Delhi NCR to global teams.
          </p>

          {/* Clickable Hub Selector (works effortlessly on mobile touch + desktop) */}
          <div className="flex flex-wrap gap-2 mb-5">
            {sampleMarkers.map((region) => {
              const isSelected = hoveredData.label === region.label;
              return (
                <button
                  key={region.label}
                  type="button"
                  onClick={() => setHoveredData(region)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-gradient-to-r from-[#2563EB] to-[#0891B2] text-white font-semibold shadow-[0_4px_14px_rgba(37,99,235,0.35)] border border-white/15'
                      : 'bg-white/[0.04] text-slate-300 border border-white/10 hover:border-[#22D3EE]/50'
                  }`}
                >
                  {region.label}
                </button>
              );
            })}
          </div>

          {/* Active Hub Details Card */}
          <div className="w-full min-h-[156px] rounded-2xl bg-[#0D111C]/90 border border-white/10 shadow-[0_8px_32px_0_rgba(0,0,0,0.45)] backdrop-blur-xl p-6 transition-all duration-300 relative overflow-hidden">
            <div className="flex flex-col h-full justify-between relative z-10">
              <div>
                <h3 className="text-2xl font-bold text-white mb-1.5 tracking-tight">{hoveredData.label}</h3>
                <div className="inline-flex items-center gap-2 text-[#22D3EE] text-sm font-semibold mb-3">
                  <div className="w-2 h-2 rounded-full bg-[#22D3EE] animate-pulse" />
                  {hoveredData.count}
                </div>
                <p className="text-sm text-slate-300 leading-relaxed mb-4">
                  <span className="text-white font-medium">Focus:</span> {hoveredData.services}
                </p>
              </div>
              <button
                type="button"
                onClick={() => openBooking({ source: `globe_${hoveredData.label.toLowerCase().replace(/\s+/g, '_')}` })}
                className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-white/80 hover:text-[#22D3EE] transition-colors cursor-pointer self-start"
              >
                Schedule Region Strategy Call <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Right Side: 3D Globe Container */}
        <div className="relative w-full lg:w-2/3 h-[340px] sm:h-[440px] md:h-[520px] lg:h-[680px] overflow-visible touch-pan-y">
          {/* Zero-cost Radial Glow */}
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] rounded-full pointer-events-none"
            style={{ background: 'radial-gradient(circle, rgba(37,99,235,0.16) 0%, rgba(34,211,238,0.06) 40%, rgba(6,8,15,0) 70%)' }}
          />
          
          <LazyMount
            className="w-full h-full"
            rootMargin="300px"
            fallback={
              <div className="w-full h-full flex items-center justify-center p-6">
                <div className="w-full max-w-md rounded-3xl border border-white/10 bg-[#0B0E14]/90 p-6 space-y-4">
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#22D3EE]">
                    Active Client Hubs
                  </p>
                  <div className="divide-y divide-white/10">
                    {sampleMarkers.map((hub) => (
                      <button
                        key={hub.label}
                        type="button"
                        onClick={() => setHoveredData(hub)}
                        className="w-full py-3 flex items-center justify-between text-left hover:text-[#22D3EE] transition-colors cursor-pointer"
                      >
                        <span className="text-sm font-semibold text-white">{hub.label}</span>
                        <span className="text-xs font-mono text-white/55">{hub.count}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            }
          >
            <Globe3D
              markers={sampleMarkers.map(m => ({ lat: m.lat, lng: m.lng, label: m.label }))}
              config={{
                radius: 2,
                showAtmosphere: false,
                bumpScale: 2,
                autoRotateSpeed: 0.45,
                enableZoom: false,
                enablePan: false,
                markerSize: 0.08,
              }}
              className="w-full h-full"
              onMarkerClick={(marker) => {
                const fullData = sampleMarkers.find(m => m.label === marker.label);
                if (fullData) setHoveredData(fullData);
              }}
              onMarkerHover={(marker) => {
                if (marker) {
                  const fullData = sampleMarkers.find(m => m.label === marker.label);
                  if (fullData) setHoveredData(fullData);
                }
              }}
            />
          </LazyMount>

          {/* Vignette Overlay for Depth */}
          <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_100px_rgba(6,8,15,0.85)] rounded-[2rem]" />
        </div>
        
      </div>
    </section>
  );
}

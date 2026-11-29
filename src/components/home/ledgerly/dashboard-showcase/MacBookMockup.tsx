import React from "react";
import { cn } from "@/lib/utils";

/**
 * Studio-grade Apple MacBook Pro hardware silhouette (Apple.com front unibody profile).
 * Zero heavy 3D CSS DOM bloat — crisp, realistic brushed aluminum + obsidian glass
 * across Mobile (375px), iPhone, Surface Duo, iPad, and Mac.
 */
export function MacBookMockup({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative mx-auto w-full max-w-[1080px] mb-10 sm:mb-16 md:mb-24 flex flex-col items-center select-none",
        className
      )}
    >
      {/* ═══════════ 1. DISPLAY LID (Precision Anodized Aluminum + Obsidian Glass) ═══════════ */}
      <div
        className="relative w-[92%] sm:w-[90%] rounded-t-[14px] sm:rounded-t-[22px] md:rounded-t-[28px] rounded-b-[2px] p-[2px] sm:p-[3px] shadow-[0_24px_60px_-15px_rgba(0,0,0,0.28),0_8px_20px_-6px_rgba(0,0,0,0.12)] z-10"
        style={{
          background:
            "linear-gradient(135deg, #f4f4f6 0%, #9ca0a8 28%, #e2e4e8 54%, #6e727a 100%)",
        }}
      >
        {/* Inner Black Rubber Gasket + Glossy Display Bezel */}
        <div className="relative w-full rounded-t-[12px] sm:rounded-t-[19px] md:rounded-t-[25px] rounded-b-[1px] bg-[#08080a] p-[5px] sm:p-[9px] md:p-[13px] pb-[3px] sm:pb-[5px] md:pb-[7px] overflow-hidden flex flex-col shadow-[inset_0_0_0_1px_rgba(255,255,255,0.09)]">
          {/* Authentic MacBook Pro Camera Notch */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[54px] sm:w-[92px] md:w-[126px] h-[10px] sm:h-[16px] md:h-[20px] bg-[#08080a] rounded-b-[6px] sm:rounded-b-[9px] z-50 flex justify-center items-center gap-1.5 pb-[1px]">
            {/* Sapphire FaceTime HD Lens */}
            <div className="relative w-[4px] h-[4px] sm:w-[7px] sm:h-[7px] rounded-full bg-[#11131a] border border-[#2a2e38] flex items-center justify-center">
              <div className="w-[1.5px] h-[1.5px] sm:w-[2.5px] sm:h-[2.5px] rounded-full bg-[#3b82f6]/80" />
            </div>
            <div className="w-[1.5px] h-[1.5px] sm:w-[2.5px] sm:h-[2.5px] rounded-full bg-emerald-400/75" />
          </div>

          {/* Liquid Retina XDR Screen */}
          <div className="relative w-full aspect-[4/3] sm:aspect-[16/10] bg-[#F5F5F7] rounded-[4px] sm:rounded-[6px] overflow-hidden z-10 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)]">
            <div className="absolute inset-0 overflow-y-auto hide-scrollbar bg-[#F5F5F7] select-text">
              {children}
            </div>
          </div>

          {/* Bottom Bezel Chin + Subtle Apple-style Engraving */}
          <div className="h-[11px] sm:h-[15px] md:h-[18px] flex items-center justify-center">
            <span className="text-[5.5px] sm:text-[7.5px] md:text-[9px] font-medium tracking-[0.24em] text-white/30">
              MacBook Pro
            </span>
          </div>

          {/* Subtle Studio Glass Reflection Sheen */}
          <div
            className="absolute inset-0 pointer-events-none z-40"
            style={{
              background:
                "linear-gradient(120deg, rgba(255,255,255,0.065) 0%, rgba(255,255,255,0.015) 30%, rgba(255,255,255,0) 48%)",
            }}
          />
        </div>
      </div>

      {/* ═══════════ 2. RECESSED ANODIZED HINGE CHANNEL ═══════════ */}
      <div className="relative w-[92%] sm:w-[90%] h-[3px] sm:h-[4px] md:h-[5px] bg-[#18181b] flex justify-center items-center z-[9]">
        <div className="w-full h-full bg-gradient-to-r from-[#27272a] via-[#09090b] to-[#27272a]" />
      </div>

      {/* ═══════════ 3. PRECISION-MILLED UNIBODY ALUMINUM BASE (Wider than Lid) ═══════════ */}
      <div className="relative w-full flex flex-col items-center z-[8]">
        {/* Top Specular Deck Rim + Chamfered Aluminum Front Lip */}
        <div
          className="relative w-full h-[14px] sm:h-[20px] md:h-[26px] rounded-t-[3px] rounded-b-[10px] sm:rounded-b-[15px] md:rounded-b-[20px] flex justify-center items-start overflow-hidden"
          style={{
            background:
              "linear-gradient(180deg, #f7f7f9 0%, #e5e6ea 18%, #cfd1d6 52%, #a2a5ad 84%, #71747c 100%)",
            boxShadow:
              "inset 0 1px 0 rgba(255,255,255,0.9), inset 0 -1px 2px rgba(0,0,0,0.22), 0 10px 26px -6px rgba(0,0,0,0.22)",
          }}
        >
          {/* Subtle Side End-Cap Depth Highlights */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "linear-gradient(90deg, rgba(0,0,0,0.16) 0%, rgba(255,255,255,0.18) 4%, rgba(255,255,255,0) 14%, rgba(255,255,255,0) 86%, rgba(255,255,255,0.18) 96%, rgba(0,0,0,0.16) 100%)",
            }}
          />

          {/* Signature Centered Milled Thumb Scoop Notch */}
          <div
            className="relative w-[15%] min-w-[58px] max-w-[144px] h-[5px] sm:h-[7px] md:h-[9px] rounded-b-full"
            style={{
              background:
                "linear-gradient(180deg, #62656d 0%, #989ba3 75%, #b8bbc2 100%)",
              boxShadow:
                "inset 0 2px 4px rgba(0,0,0,0.45), 0 1px 0 rgba(255,255,255,0.5)",
            }}
          />
        </div>

        {/* Tapered Rubber Feet */}
        <div className="w-[88%] flex justify-between px-3 sm:px-8">
          <div className="w-6 sm:w-10 md:w-12 h-[2.5px] sm:h-[3.5px] bg-[#1f2024] rounded-b-sm shadow-sm" />
          <div className="w-6 sm:w-10 md:w-12 h-[2.5px] sm:h-[3.5px] bg-[#1f2024] rounded-b-sm shadow-sm" />
        </div>

        {/* Studio Desk Contact Shadow */}
        <div
          className="w-[96%] h-[26px] sm:h-[40px] -mt-2 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(0,0,0,0.24) 0%, rgba(0,0,0,0.07) 48%, rgba(0,0,0,0) 74%)",
          }}
        />
      </div>
    </div>
  );
}

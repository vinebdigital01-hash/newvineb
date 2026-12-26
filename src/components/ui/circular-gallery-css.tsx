"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export interface CircularGalleryItem {
  image: string;
  text: string;
  link: string;
}

interface CircularGalleryProps {
  items: CircularGalleryItem[];
  bend?: number;
  textColor?: string;
  borderRadius?: number;
  font?: string;
  scrollEase?: number;
  className?: string;
}

/**
 * Full-density, responsive GPU-composited 3D curved circular arc gallery.
 * Dynamically caps card height against the actual container height so cards
 * and titles NEVER clip on any device (360px phones, short 1366x768 laptops,
 * tablets, desktops, or 1920px+ ultrawides). Zero WebGL crashes, zero scrollbars.
 */
export function CircularGallery({
  items,
  bend = 3,
  textColor = "#ffffff",
  scrollEase = 0.08,
  className = "",
}: CircularGalleryProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  // Doubled ribbon keeps edge-to-edge density on 1920px+ ultrawides with fewer DOM nodes
  const ribbon = [...items, ...items];
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const targetOffsetRef = useRef(0);
  const currentOffsetRef = useRef(0);
  const scrollOffsetRef = useRef(0);
  const dragOffsetRef = useRef(0);
  const draggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartOffsetRef = useRef(0);
  const movedRef = useRef(false);
  const rafRef = useRef<number | null>(null);

  const [cardDims, setCardDims] = useState({ width: 310, height: 370, gap: 26 });

  useEffect(() => {
    const updateDims = () => {
      const w = window.innerWidth;
      const containerH = wrapperRef.current?.clientHeight || Math.round(window.innerHeight * 0.62);
      // Reserve vertical headroom for bottom label + arc curve + shadow
      const labelReserve = w < 640 ? 78 : w < 1024 ? 92 : 108;
      const maxCardH = Math.max(180, containerH - labelReserve);

      let width: number;
      let targetHeight: number;
      let gap: number;

      if (w < 420) {
        width = 196;
        targetHeight = 232;
        gap = 16;
      } else if (w < 640) {
        width = 216;
        targetHeight = 256;
        gap = 18;
      } else if (w < 1024) {
        width = 264;
        targetHeight = 312;
        gap = 22;
      } else if (w < 1440) {
        width = 304;
        targetHeight = 362;
        gap = 26;
      } else {
        width = 340;
        targetHeight = 406;
        gap = 30;
      }

      const height = Math.min(targetHeight, maxCardH);
      // Keep aspect ratio balanced if height was clamped on short-height laptops
      const clampedWidth =
        height < targetHeight ? Math.max(176, Math.round(width * (height / targetHeight))) : width;

      setCardDims({ width: clampedWidth, height, gap });
    };

    updateDims();
    window.addEventListener("resize", updateDims, { passive: true });
    return () => window.removeEventListener("resize", updateDims);
  }, []);

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;

    const total = items.length;
    const step = cardDims.width + cardDims.gap;
    const loopWidth = step * total;
    const ribbonWidth = ribbon.length * step;
    const halfRibbon = ribbonWidth / 2;

    const renderFrame = (offset: number) => {
      const vw = el.clientWidth || window.innerWidth;
      const isMobile = vw < 640;
      const halfView = Math.max(vw / 2, 220);
      const wrapped = ((offset % loopWidth) + loopWidth) % loopWidth;
      const arcStrength = isMobile ? Math.min(bend, 2.0) : Math.max(bend, 2.2);

      for (let i = 0; i < ribbon.length; i++) {
        const card = cardRefs.current[i];
        if (!card) continue;

        let x = i * step - wrapped;
        while (x < -halfRibbon) x += ribbonWidth;
        while (x > halfRibbon) x -= ribbonWidth;

        const norm = x / halfView;
        const absNorm = Math.abs(norm);

        if (absNorm > 1.9) {
          card.style.visibility = "hidden";
          continue;
        }
        card.style.visibility = "visible";

        // Balanced curve that never clips top corners or bottom titles
        const yCurve = isMobile ? 11 : 17;
        const y = norm * norm * arcStrength * yCurve - (isMobile ? 4 : 8);
        const z = -norm * norm * (isMobile ? 55 : 95) + (1 - Math.min(absNorm, 1)) * 28;
        const rotZ = norm * arcStrength * (isMobile ? 1.8 : 2.3);
        const rotY = -norm * (isMobile ? 10 : 15);
        const scale = Math.max(0.84, 1.0 - absNorm * 0.08);
        const zIndex = Math.round(100 - absNorm * 40);

        card.style.zIndex = String(zIndex);
        card.style.opacity =
          absNorm > 1.55 ? String(Math.max(0, 1 - (absNorm - 1.55) / 0.35)) : "1";
        card.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, ${z.toFixed(1)}px) rotateZ(${rotZ.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
      }
    };

    const animate = () => {
      targetOffsetRef.current = scrollOffsetRef.current + dragOffsetRef.current;
      const diff = targetOffsetRef.current - currentOffsetRef.current;

      if (Math.abs(diff) > 0.15) {
        currentOffsetRef.current += diff * Math.min(Math.max(scrollEase * 1.4, 0.08), 0.25);
        renderFrame(currentOffsetRef.current);
        rafRef.current = window.requestAnimationFrame(animate);
      } else {
        currentOffsetRef.current = targetOffsetRef.current;
        renderFrame(currentOffsetRef.current);
        rafRef.current = null;
      }
    };

    const kick = () => {
      if (rafRef.current === null) {
        rafRef.current = window.requestAnimationFrame(animate);
      }
    };

    renderFrame(currentOffsetRef.current);

    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    mm.add("(max-width: 1023px)", () => {
      const st = ScrollTrigger.create({
        trigger: el.closest(".service-splide-container") || el,
        pin: true,
        anticipatePin: 1,
        fastScrollEnd: true,
        start: "center 52%",
        end: "+=900",
        scrub: 0.25,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          scrollOffsetRef.current = self.progress * loopWidth;
          kick();
        },
      });
      return () => st.kill();
    });

    mm.add("(min-width: 1024px)", () => {
      const st = ScrollTrigger.create({
        trigger: el.closest(".service-splide-container") || el,
        pin: true,
        anticipatePin: 1,
        start: "center center",
        end: "+=1500",
        scrub: 0.25,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          scrollOffsetRef.current = self.progress * loopWidth;
          kick();
        },
      });
      return () => st.kill();
    });

    const onPointerDown = (e: PointerEvent) => {
      draggingRef.current = true;
      movedRef.current = false;
      dragStartXRef.current = e.clientX;
      dragStartOffsetRef.current = dragOffsetRef.current;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!draggingRef.current) return;
      const dx = e.clientX - dragStartXRef.current;
      if (Math.abs(dx) > 6) {
        movedRef.current = true;
        window.getSelection()?.removeAllRanges();
      }
      dragOffsetRef.current = dragStartOffsetRef.current - dx * 1.15;
      kick();
    };

    const stopDrag = () => {
      draggingRef.current = false;
    };

    const onResize = () => renderFrame(currentOffsetRef.current);

    el.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerup", stopDrag, { passive: true });
    window.addEventListener("pointercancel", stopDrag, { passive: true });
    window.addEventListener("blur", stopDrag, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });

    return () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      mm.revert();
      el.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", stopDrag);
      window.removeEventListener("pointercancel", stopDrag);
      window.removeEventListener("blur", stopDrag);
      window.removeEventListener("resize", onResize);
    };
  }, [items, ribbon.length, bend, scrollEase, cardDims.width, cardDims.gap]);

  return (
    <div
      ref={wrapperRef}
      className={`relative w-full h-full min-h-[340px] sm:min-h-[410px] md:min-h-[490px] lg:min-h-[540px] overflow-x-clip overflow-y-visible select-none cursor-grab active:cursor-grabbing flex items-center justify-center py-6 sm:py-8 ${className}`}
      style={{ perspective: "1350px", touchAction: "pan-y" }}
    >
      {/* Subtle ambient glow behind center arc card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[62%] h-[78%] rounded-full"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(34,211,238,0.14) 0%, rgba(37,99,235,0.08) 42%, rgba(6,8,15,0) 74%)",
        }}
      />

      <div
        className="relative w-full h-full flex items-center justify-center"
        style={{ transformStyle: "preserve-3d" }}
      >
        {ribbon.map((item, idx) => (
          <div
            key={`${item.link}-${idx}`}
            ref={(node) => {
              cardRefs.current[idx] = node;
            }}
            role="link"
            tabIndex={idx < items.length ? 0 : -1}
            aria-label={item.text}
            onClick={() => {
              if (!movedRef.current && item.link) {
                router.push(item.link);
              }
            }}
            onKeyDown={(e) => {
              if ((e.key === "Enter" || e.key === " ") && item.link) {
                e.preventDefault();
                router.push(item.link);
              }
            }}
            className="absolute flex flex-col items-center gap-2.5 sm:gap-3.5 will-change-transform group rounded-[24px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]"
            style={{
              width: cardDims.width,
            }}
          >
            <div
              className="relative w-full overflow-hidden rounded-[20px] sm:rounded-[24px] bg-[#0B0F1A] shadow-[0_26px_70px_rgba(0,0,0,0.6)] ring-1 ring-white/15 group-hover:ring-[#22D3EE]/55 transition-all duration-300"
              style={{ height: cardDims.height }}
            >
              <Image
                src={item.image}
                alt={item.text}
                fill
                sizes="(max-width: 640px) 216px, (max-width: 1023px) 264px, 340px"
                draggable={false}
                loading="lazy"
                className="object-cover pointer-events-none select-none transition-transform duration-500 group-hover:scale-[1.04]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/55 to-transparent"
              />
            </div>
            <span
              className="max-w-full truncate px-1 text-sm sm:text-lg lg:text-[22px] font-semibold tracking-[-0.02em] text-center drop-shadow-[0_2px_10px_rgba(0,0,0,0.75)] group-hover:text-[#22D3EE] transition-colors"
              style={{ color: textColor }}
            >
              {item.text}
            </span>
          </div>
        ))}
      </div>

      {/* Soft cinematic edge fade (narrower on mobile so cards stay crisp) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-20 lg:w-28 bg-gradient-to-r from-[#06080F] to-transparent z-[120]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-20 lg:w-28 bg-gradient-to-l from-[#06080F] to-transparent z-[120]"
      />
    </div>
  );
}

export default CircularGallery;

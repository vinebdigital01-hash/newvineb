"use client";

import React, { useEffect, useRef, useState } from "react";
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
 * Pure GPU-composited CSS 3D curved circular arc gallery.
 * Preserves the exact curved visual arc, rounded cards, pinning scroll motion,
 * drag interaction, and zero-scrollbar edge-to-edge layout of the WebGL gallery
 * while eliminating OGL WebGL context crashes and lowering JS/GPU overhead.
 */
export function CircularGallery({
  items,
  bend = 3,
  textColor = "#ffffff",
  className = "",
}: CircularGalleryProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  const progressRef = useRef(0);
  const dragOffsetRef = useRef(0);
  const draggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartOffsetRef = useRef(0);
  const movedRef = useRef(false);
  const [cardDims, setCardDims] = useState({ width: 320, height: 400, gap: 40 });

  // Double items for seamless wide arc feel
  const doubled = [...items, ...items];
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const updateDims = () => {
      const w = window.innerWidth;
      if (w < 640) {
        setCardDims({ width: 220, height: 270, gap: 24 });
      } else if (w < 1024) {
        setCardDims({ width: 268, height: 330, gap: 32 });
      } else {
        setCardDims({ width: 320, height: 396, gap: 44 });
      }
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
    const maxOffset = step * total;

    const renderArc = () => {
      const vw = el.clientWidth || window.innerWidth;
      const center = vw / 2;
      const rawOffset = progressRef.current * maxOffset + dragOffsetRef.current;
      // Wrap smoothly in [0, maxOffset)
      const wrapped = ((rawOffset % maxOffset) + maxOffset) % maxOffset;
      const bendFactor = bend * 14;

      for (let i = 0; i < doubled.length; i++) {
        const card = cardRefs.current[i];
        if (!card) continue;

        let x = i * step - wrapped;
        // Wrap individual cards around viewport center for continuous circular loop
        const totalTrack = doubled.length * step;
        while (x < -totalTrack / 2) x += totalTrack;
        while (x > totalTrack / 2) x -= totalTrack;

        // Normalize distance from center (-1 .. 1 relative to half viewport)
        const norm = x / Math.max(center, 320);
        const y = norm * norm * bendFactor;
        const rotZ = norm * bend * 2.2;
        const rotY = -norm * 10;
        const scale = Math.max(0.84, 1 - Math.abs(norm) * 0.06);

        card.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotateZ(${rotZ.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
        card.style.opacity = Math.abs(norm) > 2.3 ? "0" : "1";
      }
    };

    renderArc();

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
          progressRef.current = self.progress;
          renderArc();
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
          progressRef.current = self.progress;
          renderArc();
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
      if (Math.abs(dx) > 6) movedRef.current = true;
      dragOffsetRef.current = dragStartOffsetRef.current - dx * 1.15;
      renderArc();
    };

    const onPointerUp = () => {
      draggingRef.current = false;
    };

    const onResize = () => renderArc();

    el.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });

    return () => {
      mm.revert();
      el.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("resize", onResize);
    };
  }, [items, doubled.length, bend, cardDims.width, cardDims.gap]);

  return (
    <div
      ref={wrapperRef}
      className={`relative w-full h-full overflow-hidden select-none cursor-grab active:cursor-grabbing flex items-center justify-center ${className}`}
      style={{ perspective: "1200px", touchAction: "pan-y" }}
    >
      <div
        ref={trackRef}
        className="relative w-full h-full flex items-center justify-center"
        style={{ transformStyle: "preserve-3d" }}
      >
        {doubled.map((item, idx) => (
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
            className="absolute flex flex-col items-center gap-3 sm:gap-4 will-change-transform group"
            style={{
              width: cardDims.width,
            }}
          >
            <div
              className="w-full overflow-hidden rounded-[20px] sm:rounded-[24px] bg-[#0B0F1A] shadow-[0_24px_60px_rgba(0,0,0,0.45)] border border-white/10 transition-shadow duration-300 group-hover:shadow-[0_28px_70px_rgba(34,211,238,0.18)]"
              style={{ height: cardDims.height }}
            >
              <img
                src={item.image}
                alt={item.text}
                draggable={false}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover pointer-events-none select-none transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
            <span
              className="text-base sm:text-xl lg:text-[24px] font-semibold tracking-tight text-center whitespace-nowrap"
              style={{ color: textColor }}
            >
              {item.text}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CircularGallery;

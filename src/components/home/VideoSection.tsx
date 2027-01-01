"use client";
import React, { useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

function getTargetPillSize() {
  if (typeof window === 'undefined') return { width: 130, height: 56 };
  const w = window.innerWidth;
  if (w >= 1024) return { width: 130, height: 56 };
  if (w >= 640) return { width: 104, height: 42 };
  return { width: 76, height: 32 };
}

export default function VideoSection() {
  const container = useRef<HTMLElement>(null);
  const revealRef = useRef<HTMLDivElement>(null);
  const figureRef = useRef<HTMLElement>(null);
  const blueOverlayRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();

    // Smooth opacity fade on revealRef (avoid transform/scale on ancestor so figureRef measurement never shifts by 32px)
    if (revealRef.current) {
      gsap.fromTo(
        revealRef.current,
        { opacity: 0.35 },
        {
          opacity: 1,
          duration: 0.85,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: container.current,
            start: 'top 85%',
            once: true,
          },
        }
      );
    }

    const createMorphTimeline = (start: string, end: string) => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container.current,
          start,
          end,
          scrub: 0.25,
          invalidateOnRefresh: true,
        },
      });

      tl.to(
        figureRef.current,
        {
          duration: 1,
          scaleX: () => {
            if (!figureRef.current) return 0.1;
            const { width } = getTargetPillSize();
            return width / Math.max(figureRef.current.offsetWidth, width);
          },
          scaleY: () => {
            if (!figureRef.current) return 0.1;
            const { height } = getTargetPillSize();
            return height / Math.max(figureRef.current.offsetHeight, height);
          },
          borderRadius: '240px',
          force3D: true,
          x: () => {
            const t = document.querySelector('#image-palced');
            if (!t || !figureRef.current) return 0;
            const targetRect = t.getBoundingClientRect();
            const figRect = figureRef.current.getBoundingClientRect();
            const { width: targetW } = getTargetPillSize();
            const targetCenterX =
              targetRect.left + (targetRect.width > 10 ? targetRect.width / 2 : targetW / 2);
            const figCenterX = figRect.left + figRect.width / 2;
            return targetCenterX - figCenterX;
          },
          y: () => {
            const t = document.querySelector('#image-palced');
            if (!t || !figureRef.current) return 0;
            const targetRect = t.getBoundingClientRect();
            const figRect = figureRef.current.getBoundingClientRect();
            const targetCenterY = targetRect.top + targetRect.height / 2;
            const figCenterY = figRect.top + figRect.height / 2;
            return targetCenterY - figCenterY;
          },
          ease: 'power1.inOut',
        },
        0
      )
        .to(
          blueOverlayRef.current,
          {
            duration: 0.45,
            opacity: 1,
            ease: 'power1.inOut',
          },
          0.5
        );

      return () => tl.kill();
    };

    // Desktop (>= 1024px)
    mm.add('(min-width: 1024px)', () => createMorphTimeline('top top', 'bottom top'));

    // Mobile & Tablet (< 1024px): complete morph cleanly into #image-palced without riding over the Services badge
    mm.add('(max-width: 1023px)', () => createMorphTimeline('top 60%', 'bottom 30%'));

    return () => mm.revert();
  }, { scope: container });

  return (
    <section ref={container} className="video-images-section bg-transparent pointer-events-none text-white w-full relative z-10">
      <div className="w-full relative mx-auto px-[16px] lg:px-0 top-0 py-8 sm:py-12 lg:py-0 lg:h-screen flex flex-col justify-center">
        <div ref={revealRef} className="relative w-full flex justify-center pointer-events-auto will-change-transform">
          <figure
            ref={figureRef}
            style={{ willChange: 'transform' }}
            className="video-figure relative w-full lg:w-[90vw] aspect-[2.15/1] sm:aspect-[2.3/1] lg:aspect-[2.46/1] rounded-[20px] sm:rounded-[24px] overflow-hidden mx-auto m-0 bg-[#0B0E14] border border-white/10 flex items-center justify-center"
          >
            <Image
              src="/images/services/system-design.jpg"
              alt="Vine B Digital full-stack web engineering, CRM, and e-commerce system showcase"
              fill
              sizes="(max-width: 1024px) 100vw, 90vw"
              className="object-cover"
            />

            {/* Subtle cyan pill frame ring that appears as showcase shrinks into slot */}
            <div
              ref={blueOverlayRef}
              className="pointer-events-none absolute inset-0 w-full h-full opacity-0 rounded-[240px] ring-2 ring-[#22D3EE]/85 bg-[#06080F]/20 z-20"
            />
          </figure>
        </div>
      </div>
    </section>
  );
}

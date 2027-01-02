"use client";
import React, { useRef, useEffect, useState } from 'react';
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
  const videoRef = useRef<HTMLVideoElement>(null);
  const revealRef = useRef<HTMLDivElement>(null);
  const figureRef = useRef<HTMLElement>(null);
  const blueOverlayRef = useRef<HTMLDivElement>(null);
  const [isMuted, setIsMuted] = useState(true);

  // Pause video automatically when scrolled out of viewport
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!video.src && video.dataset.src) {
            video.src = video.dataset.src;
            video.load();
          }
          video.play()?.catch(() => {});
        } else {
          video.pause();
        }
      },
      { rootMargin: '80px', threshold: 0.01 }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  useGSAP(() => {
    const mm = gsap.matchMedia();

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
          '.mute-btn',
          {
            duration: 0.65,
            opacity: 0,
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

    mm.add('(min-width: 1024px)', () => createMorphTimeline('top top', 'bottom top'));
    mm.add('(max-width: 1023px)', () => createMorphTimeline('top 60%', 'bottom 30%'));

    return () => mm.revert();
  }, { scope: container });

  const toggleMute = () => {
    if (videoRef.current) {
      const nextMuted = !videoRef.current.muted;
      videoRef.current.muted = nextMuted;
      setIsMuted(nextMuted);
    }
  };

  return (
    <section ref={container} className="video-images-section bg-transparent pointer-events-none text-white w-full relative z-10">
      <div className="w-full relative mx-auto px-[16px] lg:px-0 top-0 py-8 sm:py-12 lg:py-0 lg:h-screen flex flex-col justify-center">
        <div ref={revealRef} className="relative w-full flex justify-center pointer-events-auto will-change-transform">
          <figure
            ref={figureRef}
            style={{ willChange: 'transform' }}
            className="video-figure relative w-full lg:w-[90vw] aspect-[2.15/1] sm:aspect-[2.3/1] lg:aspect-[2.46/1] rounded-[20px] sm:rounded-[24px] overflow-hidden mx-auto m-0 bg-[#1a1a1a] flex items-center justify-center"
          >
            <video
              ref={videoRef}
              loop
              muted
              playsInline
              preload="metadata"
              poster="/images/services/system-design.jpg"
              className="absolute top-0 left-0 w-full h-full object-cover"
              data-src="/videos/showcase-reel.mp4"
            />

            {/* Subtle cyan pill frame ring that appears as video shrinks into slot */}
            <div
              ref={blueOverlayRef}
              className="pointer-events-none absolute inset-0 w-full h-full opacity-0 rounded-[240px] ring-2 ring-[#22D3EE]/85 bg-[#06080F]/20 z-20"
            />

            <button
              type="button"
              onClick={toggleMute}
              className="mute-btn absolute bottom-3 right-3 sm:bottom-4 sm:right-4 lg:bottom-[36px] lg:right-[36px] z-50 bg-gradient-to-br from-[#2563EB] to-[#22D3EE] text-white w-[38px] h-[38px] sm:w-[48px] sm:h-[48px] lg:w-[120px] lg:h-[120px] rounded-full flex items-center justify-center transition-transform hover:scale-110 shadow-[0_8px_30px_rgba(37,99,235,0.4)] cursor-pointer"
              aria-label={isMuted ? 'Unmute video' : 'Mute video'}
              aria-pressed={!isMuted}
            >
              {isMuted ? (
                <svg width="20" height="20" viewBox="0 0 24 24" className="lg:!w-[50px] lg:!h-[50px]" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <path d="M16.5 12C16.5 10.23 15.5 8.71 14 7.97V10.18L16.45 12.63C16.48 12.43 16.5 12.22 16.5 12Z" fill="white" />
                  <path d="M19 12C19 12.94 18.8 13.82 18.46 14.64L19.97 16.15C20.63 14.91 21 13.5 21 12C21 7.72 18 4.14 14 3.23V5.29C16.89 6.15 19 8.83 19 12Z" fill="white" />
                  <path d="M4.27 3L3 4.27L7.73 9H3V15H7L12 20V13.27L16.25 17.52C15.58 18.04 14.83 18.46 14 18.7V20.77C15.38 20.45 16.63 19.82 17.68 18.96L19.73 21L21 19.73L12 10.73L4.27 3ZM12 4L9.91 6.09L12 8.18V4Z" fill="white" />
                </svg>
              ) : (
                <svg width="20" height="20" viewBox="0 0 24 24" className="lg:!w-[50px] lg:!h-[50px]" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <path d="M3 9V15H7L12 20V4L7 9H3ZM16.5 12C16.5 10.23 15.5 8.71 14 7.97V16.02C15.48 15.29 16.5 13.77 16.5 12ZM14 3.23V5.29C16.89 6.15 19 8.83 19 12C19 15.17 16.89 17.85 14 18.71V20.77C18.01 19.86 21 16.28 21 12C21 7.72 18.01 4.14 14 3.23Z" fill="white" />
                </svg>
              )}
            </button>
          </figure>
        </div>
      </div>
    </section>
  );
}

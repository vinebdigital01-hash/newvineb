"use client";
import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

export default function MarqueeSection() {
  const container = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();

    const getStartX = () => {
      if (!textRef.current) return 0;
      return -(textRef.current.scrollWidth - window.innerWidth + 40);
    };

    // Mobile/Tablet (<1024px): pin cleanly at center with shorter scrub so marquee stops & sweeps across cleanly
    mm.add('(max-width: 1023px)', () => {
      gsap.fromTo(
        textRef.current,
        { x: getStartX },
        {
          x: 0,
          ease: 'none',
          force3D: true,
          scrollTrigger: {
            trigger: container.current,
            pin: true,
            anticipatePin: 1,
            fastScrollEnd: true,
            start: 'center center',
            end: '+=850',
            scrub: 0.25,
            refreshPriority: 0,
            invalidateOnRefresh: true,
          },
        }
      );
    });

    // Desktop: smooth pin with shorter scroll distance
    mm.add('(min-width: 1024px)', () => {
      gsap.fromTo(
        textRef.current,
        { x: getStartX },
        {
          x: 0,
          ease: 'none',
          force3D: true,
          scrollTrigger: {
            trigger: container.current,
            pin: true,
            anticipatePin: 1,
            start: 'center center',
            end: '+=1500',
            scrub: 0.3,
            refreshPriority: 0,
            invalidateOnRefresh: true,
          },
        }
      );
    });
  }, { scope: container });

  return (
    <section ref={container} className="marquee-section relative w-full bg-transparent py-[24px] md:py-[56px] lg:py-[100px] overflow-hidden flex items-center mt-0 lg:mt-[64px]">
      <div 
        ref={textRef} 
        className="marquee-text whitespace-nowrap flex items-center gap-[24px] sm:gap-[32px] md:gap-[56px] lg:gap-[80px] text-white font-bold text-[44px] sm:text-[64px] md:text-[100px] lg:text-[160px] tracking-tighter w-fit will-change-transform"
      >
        {/* Left Side */}
        <span className="text-transparent" style={{ WebkitTextStroke: '2px #22D3EE' }}>
          MARKETING
        </span>
        
        {/* Visual Element 1: Star/Sparkle Icon */}
        <div className="flex items-center justify-center text-[#22D3EE]">
          <svg width="0.8em" height="0.8em" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
          </svg>
        </div>

        <span>DRIVES</span>
        
        {/* Visual Element 2: Pill Shape with Right Arrow */}
        <div className="w-[100px] h-[50px] md:w-[180px] md:h-[80px] lg:w-[240px] lg:h-[110px] rounded-full bg-gradient-to-r from-[#2563EB] to-[#22D3EE] inline-flex items-center justify-center flex-shrink-0 shadow-[0_0_30px_rgba(34,211,238,0.25)]">
            <svg width="0.6em" height="0.6em" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
        </div>
        
        {/* Center: Stylized Text (GROWTH) */}
        <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-[#38BDF8] to-[#22D3EE] font-display font-bold relative pr-2">
          GROWTH
          <div className="absolute -bottom-1 md:-bottom-2 left-0 w-full h-[4px] md:h-[6px] bg-gradient-to-r from-[#2563EB] to-[#22D3EE] rounded-full"></div>
        </span>
        
        {/* Visual Element 3: Pill Shape with Left Arrow */}
        <div className="w-[100px] h-[50px] md:w-[180px] md:h-[80px] lg:w-[240px] lg:h-[110px] rounded-full bg-gradient-to-r from-[#22D3EE] to-[#2563EB] inline-flex items-center justify-center flex-shrink-0 shadow-[0_0_30px_rgba(34,211,238,0.25)]">
            <svg width="0.6em" height="0.6em" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 12H5M12 5l-7 7 7 7"/>
            </svg>
        </div>

        <span>DRIVES</span>
        
        {/* Visual Element 4: Star/Sparkle Icon */}
        <div className="flex items-center justify-center text-[#22D3EE]">
          <svg width="0.8em" height="0.8em" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
          </svg>
        </div>
        
        {/* Right Side */}
        <span className="text-transparent" style={{ WebkitTextStroke: '2px #22D3EE' }}>
          MARKETING
        </span>
      </div>
    </section>
  );
}

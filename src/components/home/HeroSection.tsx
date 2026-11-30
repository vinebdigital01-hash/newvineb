"use client";

import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { MaskedAvatars } from "@/components/ui/MaskedAvatars";
import { useBookingModal } from "@/components/BookingModalContext";

const HERO_IMAGES = [
  { src: "/images/hero/hero-10.webp", alt: "Mobile product UI/UX showcase" },
  { src: "/images/hero/hero-5.webp", alt: "Interactive mobile web experience" },
  { src: "/images/hero/hero-11.webp", alt: "Custom app interface design" },
  { src: "/images/hero/hero-1.webp", alt: "Modern product onboarding flow" },
  { src: "/images/hero/hero-2.webp", alt: "High-converting dark SaaS dashboard" },
  { src: "/images/hero/brand-identity-hero.webp", alt: "Brand identity and packaging system" },
  { src: "/images/hero/hero-4.webp", alt: "Marketing performance analytics UI" },
  { src: "/images/hero/hero-6.webp", alt: "Responsive web platform design" },
  { src: "/images/hero/hero-8.webp", alt: "Conversion checkout optimization" },
  { src: "/images/hero/hero-9.webp", alt: "Growth retention interface" },
  { src: "/images/hero/hero-7.webp", alt: "Vine B Digital flagship product showcase" },
];

export default function HeroSection() {
  const { openBooking } = useBookingModal();
  const container = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const gapRef = useRef<HTMLDivElement>(null);
  const [avatarDims, setAvatarDims] = useState({ size: 52, column: 35 });
  const [cardItems, setCardItems] = useState(HERO_IMAGES);
  const cardItemsRef = useRef(HERO_IMAGES);
  const [droppingSrc, setDroppingSrc] = useState<string | null>(null);
  const [deckPhase, setDeckPhase] = useState<"idle" | "in" | "inited">("idle");

  // Responsive avatar strip sizing so it never overflows mobile viewports
  useEffect(() => {
    const updateAvatarDims = () => {
      const w = window.innerWidth;
      if (w < 400) {
        setAvatarDims({ size: 36, column: 22 });
      } else if (w < 640) {
        setAvatarDims({ size: 42, column: 26 });
      } else if (w < 768) {
        setAvatarDims({ size: 46, column: 30 });
      } else {
        setAvatarDims({ size: 52, column: 35 });
      }
    };
    updateAvatarDims();
    window.addEventListener("resize", updateAvatarDims);
    return () => window.removeEventListener("resize", updateAvatarDims);
  }, []);

  // Card cycling logic — pure React state so resize/re-renders never fight DOM mutations
  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setDeckPhase("inited");
      return;
    }

    // Step 1: Trigger the "in" state quickly so cards land in sync with the split gap (~2.3s)
    const inTimer = setTimeout(() => {
      setDeckPhase("in");
    }, 80);

    // Step 2: Switch to "inited" state once fan-out transitions finish
    const initedTimer = setTimeout(() => {
      setDeckPhase("inited");
    }, 2400);

    // Step 3: Cycle top card cleanly via state every 3s
    let cycleInterval: ReturnType<typeof setInterval>;
    let swapTimer: ReturnType<typeof setTimeout>;
    const cycleTimer = setTimeout(() => {
      cycleInterval = setInterval(() => {
        const current = cardItemsRef.current;
        const topSrc = current[current.length - 1]?.src ?? null;
        setDroppingSrc(topSrc);
        swapTimer = setTimeout(() => {
          setDroppingSrc(null);
          const next = [current[current.length - 1], ...current.slice(0, -1)];
          cardItemsRef.current = next;
          setCardItems(next);
        }, 800);
      }, 3000);
    }, 2800);

    return () => {
      clearTimeout(inTimer);
      clearTimeout(initedTimer);
      clearTimeout(cycleTimer);
      clearTimeout(swapTimer);
      if (cycleInterval) clearInterval(cycleInterval);
    };
  }, []);

  // GSAP animations for text, center card gap, and fade elements
  useGSAP(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      gsap.set(".hero-title-main .w", { y: 0, opacity: 1 });
      gsap.set(".fade", { y: 0, opacity: 1 });
      if (window.innerWidth >= 1024 && gapRef.current) {
        gsap.set(gapRef.current, { width: window.innerWidth >= 1280 ? 224 : 188 });
      }
      return;
    }

    // Hero title word-by-word reveal
    gsap.fromTo(
      ".hero-title-main .w",
      { y: 80, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        stagger: 0.08,
        ease: "power4.out",
        delay: 0.6,
      }
    );

    // Description and buttons fade in
    gsap.fromTo(
      ".fade",
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: "power3.out",
        delay: 1.2,
      }
    );

    // Desktop only: smoothly expand the center grid track so the card deck automatically sits in the exact gap without ever overlapping text
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      if (!gapRef.current) return;
      gsap.fromTo(
        gapRef.current,
        { width: 0 },
        {
          width: () => (window.innerWidth >= 1280 ? 224 : 188),
          duration: 1.2,
          ease: "power3.inOut",
          delay: 0.9,
        }
      );
    });
  }, { scope: container });

  return (
    <section
      ref={container}
      className="hero-sections bg-[#06080F] text-white relative overflow-x-clip"
    >
      {/* Subtle Logo-Matched Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[900px] h-[520px] opacity-35 blur-3xl"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(37,99,235,0.34) 0%, rgba(6,182,212,0.16) 45%, transparent 72%)",
        }}
      />
      <div className="container mx-auto px-5 sm:px-8 lg:px-12 relative w-full pt-[96px] sm:pt-[148px] lg:pt-[200px] xl:pt-[220px] pb-[100px] md:pb-[48px] lg:pb-[60px]">
        <div className="hero-blocks w-full">
          <section
            className={`homeHeader relative w-full ${deckPhase === "in" ? "in" : ""} ${deckPhase === "inited" ? "inited" : ""}`}
            ref={headerRef}
          >
            {/* Hero Content */}
            <div className="homeHeader__content relative z-20">
              <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] items-center justify-items-center lg:justify-items-stretch lg:gap-x-3 xl:gap-x-5 w-full">
                <h1 className="hero-title-main contents">
                  <div className="flex flex-wrap justify-center gap-x-2.5 sm:gap-x-4 lg:contents text-[34px] sm:text-[48px] md:text-[60px] lg:text-[clamp(38px,4.4vw,76px)] leading-[1.12] font-bold tracking-tight">
                    <span className="w split-left lg:col-start-1 lg:row-start-1 lg:text-right lg:whitespace-nowrap inline-block relative z-30" data-i="1">
                      We Design
                    </span>
                    <span className="w split-right lg:col-start-3 lg:row-start-1 lg:text-left lg:whitespace-nowrap inline-block relative z-30" data-i="2">
                      &amp; Build
                    </span>
                  </div>
                  <div className="flex flex-wrap justify-center gap-x-2.5 sm:gap-x-4 mt-1 lg:mt-0 lg:contents text-[34px] sm:text-[48px] md:text-[60px] lg:text-[clamp(38px,4.4vw,76px)] leading-[1.12] font-bold tracking-tight">
                    <span className="w split-left-2 lg:col-start-1 lg:row-start-2 lg:text-right lg:whitespace-nowrap inline-block relative z-30 drop-shadow-md" data-i="3">
                      Experiences
                    </span>
                    <span className="w split-right-2 lg:col-start-3 lg:row-start-2 lg:text-left lg:whitespace-nowrap inline-block relative z-30 drop-shadow-md" data-i="4">
                      That Convert
                    </span>
                  </div>
                </h1>

                {/* Stacked Card Deck — mobile: centered below headline; desktop: centered inside the expanding middle column */}
                <div
                  ref={gapRef}
                  aria-hidden="true"
                  className="hero-card-gap lg:col-start-2 lg:row-start-1 lg:row-span-2 flex items-center justify-center my-4 sm:my-6 lg:my-0 lg:w-0 lg:overflow-visible z-10 pointer-events-none"
                >
                  <div className="homeHeader__mediaCards relative shrink-0 pointer-events-none" ref={cardsRef}>
                    {cardItems.map((img) => (
                      <div
                        key={img.src}
                        className={`homeHeader__mediaCard ${droppingSrc === img.src ? "drop" : ""}`}
                      >
                        <Image
                          alt={img.alt}
                          className="media"
                          width={180}
                          height={232}
                          sizes="(max-width: 640px) 128px, (max-width: 1279px) 150px, 180px"
                          src={img.src}
                          priority
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="text-[14.5px] sm:text-[17px] md:text-[18px] lg:text-[20px] leading-[1.58] lg:leading-[1.64] mx-auto pt-[6px] sm:pt-[16px] lg:pt-[56px] max-w-[740px] text-[#B5B5B5] font-normal fade text-center px-2 sm:px-0">
                <p className="description">
                  We design high-performing websites, mobile apps, and SaaS
                  platforms that delight users. And we build websites that turn
                  those experiences into results. Enhance your brand, drive
                  sales, and grow your revenue with us.
                </p>
              </div>
            </div>

            {/* Hero Footer — CTAs */}
            <div className="homeHeader__footer">
              <div className="hero-bottom-block pt-[16px] sm:pt-[24px] md:pt-[40px] fade">
                <div className="hero-inner">
                  <div className="flex justify-center items-center flex-row gap-[20px] flex-wrap md:flex-nowrap">
                    <div className="buttons-wrapper flex flex-col sm:flex-row gap-[14px] sm:gap-[20px] justify-center items-center w-full sm:w-auto">
                      <button
                        type="button"
                        onClick={() => openBooking({ source: "hero_strategy_call" })}
                        aria-label="Book a 45-Minute Strategy Call"
                        className="bg-gradient-to-r from-[#2563EB] to-[#0891B2] hover:from-[#1D4ED8] hover:to-[#06B6D4] text-white font-semibold text-[14px] sm:text-[16px] px-[24px] sm:px-[30px] py-[12px] sm:py-[14px] rounded-full hover:scale-[1.03] transition-all duration-300 shadow-[0_10px_28px_rgba(37,99,235,0.35)] border border-white/15 whitespace-nowrap cursor-pointer"
                      >
                        Book Strategy Call
                      </button>

                      <a
                        aria-label="See Our Portfolio"
                        className="border border-white/25 text-white hover:border-[#22D3EE] hover:text-[#22D3EE] font-medium text-[14px] sm:text-[16px] px-[22px] sm:px-[28px] py-[11px] sm:py-[13px] rounded-full transition-colors duration-300 whitespace-nowrap"
                        href="/projects"
                      >
                        See Our Work
                      </a>

                      <div className="max-w-full overflow-x-clip flex justify-center origin-center">
                        <MaskedAvatars
                          size={avatarDims.size}
                          border={2}
                          column={avatarDims.column}
                          movement={0.1}
                        />
                      </div>
                    </div>
                  </div>
                  <p className="mt-5 text-center font-mono text-[11px] uppercase tracking-[0.18em] text-white/45">
                    Ghaziabad · Noida · Delhi · Gurugram &amp; Worldwide
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { MaskedAvatars } from "@/components/ui/MaskedAvatars";

const HERO_IMAGES = [
  { src: "/images/services/website-development-card.jpg", alt: "Website Development - Custom Next.js engineering and Shopify storefronts by Vine B Digital" },
  { src: "/images/services/system-design.jpg", alt: "System Design - Full-stack architecture and 99.9% uptime portal workflows" },
  { src: "/images/services/custom-crm-whatsapp-card.jpg", alt: "Custom CRM & WhatsApp - Automated lead pipelines and order workflows" },
  { src: "/images/services/whatsapp-crm-kanban.jpg", alt: "WhatsApp CRM - Auto-confirmed order pipeline and response automation" },
  { src: "/images/services/revenue-attribution.jpg", alt: "Revenue Attribution - Conversion rate and GA4 CAPI attribution analytics" },
  { src: "/images/services/ecommerce-storefront.jpg", alt: "Shopify & E-Commerce Storefront - High-converting product page UX" },
  { src: "/images/services/instant-upi-checkout.jpg", alt: "Instant UPI Checkout - Prepaid checkout optimization and RTO reduction" },
  { src: "/images/services/performance-marketing-card.jpg", alt: "Performance Marketing - ROI-focused Meta Reels and Google Search Ads" },
  { src: "/images/services/local-seo-google-maps-card.jpg", alt: "Local SEO & Google Maps - Delhi NCR Local 3-Pack rankings and map calls" },
  { src: "/images/services/google-maps-local-rank.jpg", alt: "Google Business Profile - #1 Local Rank and map visibility growth" },
  { src: "/images/services/marketplace-buybox.jpg", alt: "Amazon & Flipkart Marketplace Growth - Buy Box optimization and ACOS control" },
  { src: "/images/services/content-engine.jpg", alt: "Content Engine - Multi-channel editorial calendar and organic reach" },
  { src: "/images/services/brand-identity.jpg", alt: "Brand Identity - Packaging, visual system, and tactile design" },
];

export default function HeroSection() {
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

  // Card cycling logic - pure React state so resize/re-renders never fight DOM mutations
  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      const reducedTimer = setTimeout(() => setDeckPhase("inited"), 0);
      return () => clearTimeout(reducedTimer);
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

    // Hero title subtle settle (keep opacity: 1 immediately for instant LCP)
    gsap.fromTo(
      ".hero-title-main .w",
      { y: 12, opacity: 1 },
      {
        y: 0,
        opacity: 1,
        duration: 0.45,
        stagger: 0.04,
        ease: "power3.out",
        delay: 0,
      }
    );

    // Description and buttons subtle settle (no opacity: 0 delay blocking CTAs)
    gsap.fromTo(
      ".fade",
      { y: 10, opacity: 1 },
      {
        opacity: 1,
        y: 0,
        duration: 0.45,
        stagger: 0.06,
        ease: "power3.out",
        delay: 0,
      }
    );

    // Desktop only: start headline words together, then smoothly open the center slot in sync as the card deck drops from above (1.28s-2.58s)
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      if (!gapRef.current) return;
      gsap.fromTo(
        gapRef.current,
        { width: 0 },
        {
          width: () => (window.innerWidth >= 1280 ? 248 : 210),
          duration: 1.0,
          ease: "power3.inOut",
          delay: 1.05,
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
      <div className="container mx-auto px-5 sm:px-8 lg:px-12 relative w-full pt-[88px] sm:pt-[148px] lg:pt-[200px] xl:pt-[220px] pb-[152px] md:pb-[48px] lg:pb-[60px]">
        <div className="hero-blocks w-full">
          <section
            className={`homeHeader relative w-full ${deckPhase === "in" ? "in" : ""} ${deckPhase === "inited" ? "inited" : ""}`}
            ref={headerRef}
          >
            {/* Hero Content */}
            <div className="homeHeader__content relative z-20">
              <p className="text-center font-mono text-[11px] sm:text-xs uppercase tracking-[0.18em] text-[#38BDF8] mb-3 sm:mb-4">
                Website Development · Shopify · Local SEO · Delhi NCR
              </p>
              <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] items-center justify-items-center lg:justify-items-stretch lg:gap-x-2.5 xl:gap-x-3 w-full">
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

                {/* Stacked Card Deck - mobile: centered below headline; desktop: centered inside the expanding middle column */}
                <div
                  ref={gapRef}
                  aria-hidden="true"
                  className="hero-card-gap lg:col-start-2 lg:row-start-1 lg:row-span-2 flex items-center justify-center my-4 sm:my-6 lg:my-0 lg:w-0 lg:overflow-visible z-10 pointer-events-none"
                >
                  <div className="homeHeader__mediaCards relative shrink-0 pointer-events-none" ref={cardsRef}>
                    {cardItems.map((img, idx) => (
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
                          priority={idx >= cardItems.length - 2}
                          loading={idx >= cardItems.length - 2 ? undefined : "lazy"}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="text-[14.5px] sm:text-[17px] md:text-[18px] lg:text-[20px] leading-[1.58] lg:leading-[1.64] mx-auto pt-[6px] sm:pt-[16px] lg:pt-[56px] max-w-[740px] text-[#B5B5B5] font-normal fade text-center px-2 sm:px-0">
                <p className="description">
                  We build high-converting websites, Shopify stores, SEO systems,
                  and Meta &amp; Google ad campaigns that generate real calls,
                  qualified leads, and measurable revenue for your business.
                </p>
              </div>
            </div>

            {/* Hero Footer - CTAs */}
            <div className="homeHeader__footer">
              <div className="hero-bottom-block pt-[16px] sm:pt-[24px] md:pt-[40px] fade">
                <div className="hero-inner">
                  <div className="flex justify-center items-center flex-row gap-[20px] flex-wrap md:flex-nowrap">
                    <div className="buttons-wrapper flex flex-col sm:flex-row gap-[14px] sm:gap-[20px] justify-center items-center w-full sm:w-auto">
                      <Link
                        href="/start"
                        aria-label="Start Guided Project Funnel"
                        className="bg-white hover:bg-slate-200 text-[#06080F] font-semibold text-[14px] sm:text-[16px] px-[24px] sm:px-[30px] py-[12px] sm:py-[14px] rounded-full transition-colors duration-200 whitespace-nowrap"
                      >
                        Start Project
                      </Link>

                      <Link
                        aria-label="Explore Live Demos"
                        className="border border-white/25 text-white hover:border-[#38BDF8] hover:text-[#38BDF8] font-medium text-[14px] sm:text-[16px] px-[22px] sm:px-[28px] py-[11px] sm:py-[13px] rounded-full transition-colors duration-300 whitespace-nowrap"
                        href="/projects"
                      >
                        Explore Live Demos
                      </Link>

                      <div className="max-w-full flex justify-center origin-center">
                        <MaskedAvatars
                          size={avatarDims.size}
                          border={2}
                          column={avatarDims.column}
                          movement={0.1}
                        />
                      </div>
                    </div>
                  </div>
                  <p className="mt-5 text-center font-mono text-[11px] uppercase tracking-[0.18em] text-white/60">
                    Ghaziabad · Noida · Delhi · Gurugram &amp; Worldwide
                  </p>
                  <div className="mt-5 pt-4 border-t border-white/[0.08] max-w-4xl mx-auto flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[11px] sm:text-xs font-mono text-white/75">
                    <Link href="/start/website-development" className="hover:text-[#38BDF8] transition-colors">
                      Website <span className="text-white font-semibold">₹14,999</span>
                    </Link>
                    <span aria-hidden="true" className="text-white/20 hidden sm:inline">·</span>
                    <Link href="/start/shopify-ecommerce" className="hover:text-[#38BDF8] transition-colors">
                      Shopify <span className="text-white font-semibold">₹24,999</span>
                    </Link>
                    <span aria-hidden="true" className="text-white/20 hidden sm:inline">·</span>
                    <Link href="/start/crm-development" className="hover:text-[#38BDF8] transition-colors">
                      CRM <span className="text-white font-semibold">₹25,000</span>
                    </Link>
                    <span aria-hidden="true" className="text-white/20 hidden sm:inline">·</span>
                    <Link href="/locations/ghaziabad" className="hover:text-[#38BDF8] transition-colors">
                      Patel Nagar, Ghaziabad
                    </Link>
                    <span aria-hidden="true" className="text-white/20 hidden sm:inline">·</span>
                    <Link href="/projects" className="text-[#38BDF8] hover:text-white transition-colors">
                      100% Ownership · 15 Live Demos →
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>
  );
}

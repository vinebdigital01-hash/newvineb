"use client";
import React from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { LazyMount } from "@/components/ui/LazyMount";

gsap.registerPlugin(ScrollTrigger);

const CircularGallery = dynamic(() => import("@/components/ui/circular-gallery").then((mod) => mod.CircularGallery), {
  ssr: false, // OGL WebGL requires browser APIs
});

const SERVICE_GALLERY_ITEMS = [
  { image: "/images/services/website-development-card.jpg", text: "Website Development", link: "/start/website-development" },
  { image: "/images/services/local-seo-google-maps-card.jpg", text: "SEO & Google Maps", link: "/start/google-business-profile" },
  { image: "/images/services/ecommerce-storefront.jpg", text: "E-Commerce & Shopify", link: "/start/shopify-ecommerce" },
  { image: "/images/services/custom-crm-whatsapp-card.jpg", text: "Custom CRM & WhatsApp", link: "/start/crm-development" },
  { image: "/images/services/performance-marketing-card.jpg", text: "Meta & Google Ads", link: "/start/performance-marketing" },
  { image: "/images/services/system-design.jpg", text: "System Design", link: "/start/custom-web-apps" },
  { image: "/images/services/marketplace-buybox.jpg", text: "Amazon & Flipkart", link: "/start/marketplace-management" },
  { image: "/images/services/instant-upi-checkout.jpg", text: "Prepaid UPI & Funnels", link: "/start/sales-funnels" },
  { image: "/images/services/brand-identity.jpg", text: "Brand Identity", link: "/projects" },
];

export default function ServicesSection() {
  useGSAP(() => {
    const mm = gsap.matchMedia();

    const expandSlot = (start: string, end: string, targetWidth: number) => {
      const tween = gsap.fromTo(
        "#image-palced",
        { width: 0 },
        {
          width: targetWidth,
          ease: "power1.inOut",
          scrollTrigger: {
            trigger: ".video-images-section",
            start,
            end,
            scrub: 0.25,
            invalidateOnRefresh: true,
          },
        }
      );
      return () => tween.kill();
    };

    mm.add("(min-width: 1024px)", () => expandSlot("top top", "bottom top", 130));
    mm.add("(min-width: 640px) and (max-width: 1023px)", () => expandSlot("top 52%", "bottom 18%", 104));
    mm.add("(max-width: 639px)", () => expandSlot("top 52%", "bottom 18%", 76));

    return () => mm.revert();
  });

  return (
    <>
      <section className="services-section relative w-full pt-[40px] lg:pt-0 overflow-x-clip">
        <div className="services-pin-stage">
          <div className="container mx-auto px-6 sm:px-8 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="vineb-heading">
                  <div className="block-top">
                    <div className="block-title">
                      <span className="bg-white/[0.06] border border-white/10 text-white text-[13px] sm:text-[16px] font-medium leading-[24px] rounded-[40px] px-[14px] sm:px-[16px] py-[6px] sm:py-[8px] inline-flex items-center">
                        <span className="w-[10px] h-[10px] sm:w-[11px] sm:h-[11px] bg-[#22D3EE] rounded-full mr-[8px] sm:mr-[10px] inline-flex shadow-[0_0_10px_rgba(34,211,238,0.65)]"></span>
                        Services
                      </span>
                    </div>
                  </div>
                  <div className="main-heading mt-[10px] lg:mt-[12px]">
                    <h2 className="main-title text-white text-[26px] sm:text-[36px] md:text-[48px] lg:text-[56px] leading-[1.13] lg:leading-[64px] font-semibold tracking-tight">
                      <span className="whitespace-nowrap">
                        <span>We help </span>
                        <span
                          id="image-palced"
                          className="w-0 inline-block align-middle relative h-[32px] sm:h-[42px] lg:h-[56px] transition-none"
                        ></span>
                        <span> you</span>
                      </span>
                      <span> design</span>
                      <br />
                      <span>
                        and build better digital products. All in ONE place!
                      </span>
                    </h2>
                  </div>
                </div>
              </div>
              <div className="lg:col-span-5">
                <div className="services-descriptions lg:pl-[32px]">
                  <div className="text-[14px] sm:text-[16px] leading-[22px] sm:leading-[24px] mt-[8px] lg:mt-[24px]">
                    <p className="text-[#B5B5B5] text-[14px] sm:text-[18px] lg:text-[20px] lg:leading-[32px] font-normal">
                      You need a partner who handles the complete digital engine.
                      From custom website development and online stores to SEO,
                      Google Maps, and paid ads: rely on one accountable team.
                    </p>
                  </div>
                  <div className="btn-wrapper mt-[16px] lg:mt-[48px] text-white">
                    <Link
                      className="solid-buttons button-slide transition-all duration-300 ease-in-out max-sm:!py-[10px]"
                      href="/our-services"
                    >
                      <div className="button-text-wrapper">
                        <span className="button-text">See All Services</span>
                        <span
                          className="button-text button-text-hover"
                          aria-hidden="true"
                        >
                          See All Services
                        </span>
                      </div>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Full-bleed Circular Gallery - clean borderless edge-to-edge circular arc */}
          <div className="text-white relative w-full mt-[12px] sm:mt-[24px] md:mt-[36px] lg:mt-[48px] pb-[12px] md:pb-[48px]">
            <div
              className="service-splide-container w-full h-[350px] sm:h-[420px] md:h-[500px] lg:h-[68vh] lg:min-h-[540px] lg:max-h-[680px]"
              style={{
                position: "relative",
                zIndex: "1",
              }}
            >
              <LazyMount
                className="w-full h-full"
                rootMargin="1200px"
                fallback={
                  <div className="w-full h-full flex items-center gap-5 overflow-x-auto px-6 sm:px-10 snap-x snap-mandatory">
                    {SERVICE_GALLERY_ITEMS.map((item) => (
                      <Link
                        key={item.text}
                        href={item.link}
                        className="group relative shrink-0 w-[260px] sm:w-[300px] lg:w-[340px] h-[300px] sm:h-[360px] lg:h-[420px] rounded-2xl overflow-hidden border border-white/10 bg-[#0B0F1A] snap-center transition-transform duration-300 hover:-translate-y-1"
                      >
                        <img
                          src={item.image}
                          alt={item.text}
                          loading="lazy"
                          className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                        <span className="absolute bottom-5 left-5 right-5 text-white text-lg sm:text-xl font-semibold tracking-tight">
                          {item.text}
                        </span>
                      </Link>
                    ))}
                  </div>
                }
              >
                <CircularGallery
                  items={SERVICE_GALLERY_ITEMS}
                  bend={3}
                  textColor="#ffffff"
                  borderRadius={0.06}
                  font="600 28px Inter, sans-serif"
                  scrollEase={0.08}
                />
              </LazyMount>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

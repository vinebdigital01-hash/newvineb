'use client';

import React, { useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Check } from 'lucide-react';
import { useBookingModal } from '@/components/BookingModalContext';

gsap.registerPlugin(ScrollTrigger);

const pricingPlans = [
  {
    name: 'SEO & Local GMB',
    price: '₹9,999',
    unit: '/month',
    description: 'For businesses targeting Google Maps Local 3-Pack & organic search leads.',
    features: [
      'Google Business Profile optimization',
      'On-page & local city keyword SEO',
      'Review velocity & NAP citations',
      'Monthly ranking & call tracking report',
    ],
    isPopular: false,
  },
  {
    name: 'Business Website',
    price: '₹14,999',
    unit: 'one-time',
    description: 'Custom responsive business website engineered for speed and inquiries.',
    features: [
      'Custom responsive multi-page site',
      'WhatsApp & lead capture integration',
      'On-page SEO & Google Analytics setup',
      'Fast 7–14 business day delivery',
      '100% client source & domain ownership',
    ],
    isPopular: true,
  },
  {
    name: 'Shopify & E-Commerce',
    price: '₹24,999',
    unit: 'one-time',
    description: 'Conversion-focused online store ready for UPI, Card & COD orders.',
    features: [
      'Complete store & catalog setup',
      'UPI / Card / NetBanking gateway wiring',
      'Shipping courier & invoice workflow',
      'Product SEO & conversion layout',
      'Prepaid checkout optimization',
    ],
    isPopular: false,
  },
];

export default function PricingSection() {
  const container = useRef<HTMLDivElement>(null);
  const { openBooking } = useBookingModal();

  useGSAP(() => {
    gsap.from('.pricing-card', {
      y: 50,
      opacity: 0,
      duration: 0.8,
      stagger: 0.2,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: container.current,
        start: 'top 80%',
      },
    });
  }, { scope: container });

  return (
    <section ref={container} className="bg-[#06080F] py-24 relative text-white">
      <div className="container mx-auto px-[16px] 2xl:px-0">
        <div className="text-center mb-16">
          <h2 className="text-[32px] md:text-[48px] lg:text-[56px] font-bold tracking-tight text-white mb-4">
            Transparent INR packages.
          </h2>
          <p className="text-slate-400 text-base sm:text-lg max-w-xl mx-auto">
            Clear starting pricing in INR for websites, e-commerce storefronts, and monthly growth retainers.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {pricingPlans.map((plan, index) => (
            <div key={index} className="pricing-card h-full">
              <div
                className={`border rounded-3xl p-8 h-full flex flex-col bg-[#0D111C] ${
                  plan.isPopular ? 'border-[#22D3EE]/50 shadow-[0_12px_40px_rgba(37,99,235,0.2)]' : 'border-white/10'
                }`}
              >
                <div className="mb-8">
                  {plan.isPopular && (
                    <span className="bg-[#22D3EE]/15 text-[#22D3EE] border border-[#22D3EE]/30 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-4 inline-block">
                      Most Popular
                    </span>
                  )}
                  <h3 className="text-2xl font-bold mb-2 text-white">{plan.name}</h3>
                  <div className="flex items-baseline gap-1.5 mb-2">
                    <span className="text-4xl font-extrabold text-white">{plan.price}</span>
                    <span className="text-slate-400 text-sm">{plan.unit}</span>
                  </div>
                  <p className="text-slate-400 text-sm">{plan.description}</p>
                </div>
                <ul className="space-y-3.5 mb-8 flex-1">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-[#22D3EE] shrink-0" />
                      <span className="text-slate-300 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={() => openBooking({ service: `${plan.name} (${plan.price})`, source: 'pricing_card' })}
                  className="w-full bg-gradient-to-r from-[#2563EB] to-[#0891B2] hover:brightness-110 text-white font-semibold py-3 px-4 rounded-xl transition-all cursor-pointer"
                >
                  Request Scope &amp; Pay Link
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

'use client';

import React, { useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Plus, Minus, ArrowRight } from 'lucide-react';
import { FAQStructuredData } from '@/components/StructuredData';
import { useBookingModal } from '@/components/BookingModalContext';

gsap.registerPlugin(ScrollTrigger);

const faqs = [
  {
    question: 'What platforms and tech stacks do you build on?',
    answer:
      'We engineer websites and web apps on React and Next.js for sub-second speed and clean SEO. For e-commerce, we build high-converting Shopify and headless storefronts, alongside custom CRMs, dashboards, and automated WhatsApp lead funnels.',
  },
  {
    question: 'Do you serve businesses across Ghaziabad, Noida, Gurugram, and Delhi?',
    answer:
      'Yes. Our studio is headquartered in Ghaziabad (Patel Nagar 2nd) and we actively partner with clinics, D2C brands, real estate groups, manufacturers, and SaaS teams across Delhi NCR—offering both virtual strategy sprints and in-person meetings by appointment.',
  },
  {
    question: 'Do we keep ownership of our ad accounts, domain, and code?',
    answer:
      '100% yes. You always retain full admin ownership of your Meta Business Manager, Google Ads accounts, domain, and codebase. You pay ad platforms directly for ad spend, while we work on a transparent project milestone or monthly growth retainer.',
  },
  {
    question: 'How long does a website build or Local SEO campaign take?',
    answer:
      'A high-converting landing page or conversion funnel ships in 10–14 days. Custom Next.js websites or Shopify stores typically take 3–6 weeks. For Google Business Profile (Local SEO), profile stabilization happens in 2–4 weeks, with compounding organic rankings across 60–90 days.',
  },
  {
    question: 'Can you optimize our Amazon India and Flipkart seller accounts?',
    answer:
      'Yes. Our marketplace team manages keyword-driven listing SEO, A+ brand storytelling creatives, sponsored ads ACOS control, and organic rank optimization tailored specifically for Amazon India and Flipkart buyers.',
  },
  {
    question: 'How do pricing and payments work?',
    answer:
      'We quote cleanly based on measurable scope rather than rigid generic packages—with transparent INR and USD proposals after a quick 45-minute discovery audit. Standard development projects run on clear milestone billing (typically 50% kickoff, 50% on launch).',
  },
];

export default function FAQSection() {
  const container = useRef<HTMLDivElement>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const { openBooking } = useBookingModal();

  useGSAP(() => {
    gsap.from('.faq-item', {
      y: 30,
      opacity: 0,
      duration: 0.6,
      stagger: 0.08,
      ease: 'power2.out',
      force3D: true,
      scrollTrigger: {
        trigger: container.current,
        start: 'top 80%',
      },
    });
  }, { scope: container });

  const toggleQuestion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" ref={container} className="bg-white py-20 lg:py-32 text-zinc-900 border-t border-zinc-100">
      <FAQStructuredData faqs={faqs} />

      <div className="container mx-auto px-6 sm:px-8 lg:px-12">
        <div className="text-center mb-16">
          <h2 className="text-[32px] md:text-[48px] lg:text-[56px] font-bold tracking-tight text-[#1D1D1D] mb-4">
            Questions? Clear answers.
          </h2>
          <p className="text-zinc-500 text-base sm:text-lg max-w-xl mx-auto">
            Everything founders ask before kicking off a website, Local SEO, or paid growth engagement.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          {faqs.map((faq, index) => (
            <div key={index} className="faq-item border-b border-gray-200 last:border-b-0 will-change-[transform,opacity]">
              <button
                type="button"
                onClick={() => toggleQuestion(index)}
                className="w-full flex items-center justify-between py-6 text-left group focus:outline-none cursor-pointer"
              >
                <span className="text-lg sm:text-xl font-medium text-[#1D1D1D] group-hover:text-zinc-600 transition-colors pr-4">
                  {faq.question}
                </span>
                <span className="ml-4 flex-shrink-0 text-zinc-400 group-hover:text-black transition-colors relative w-6 h-6 flex items-center justify-center">
                  <span className={`absolute transition-all duration-300 ${openIndex === index ? 'rotate-180 opacity-0 scale-50' : 'rotate-0 opacity-100 scale-100'}`}>
                    <Plus className="w-5 h-5" />
                  </span>
                  <span className={`absolute transition-all duration-300 ${openIndex === index ? 'rotate-0 opacity-100 scale-100' : '-rotate-180 opacity-0 scale-50'}`}>
                    <Minus className="w-5 h-5" />
                  </span>
                </span>
              </button>

              <div
                className={`grid transition-all duration-500 ease-in-out ${
                  openIndex === index ? 'grid-rows-[1fr] opacity-100 mb-6' : 'grid-rows-[0fr] opacity-0 mb-0'
                }`}
              >
                <div className="overflow-hidden">
                  <p className="text-zinc-600 text-base sm:text-lg leading-relaxed pr-6 sm:pr-12">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <button
            type="button"
            onClick={() => openBooking({ source: 'faq_cta' })}
            className="inline-flex items-center gap-2 text-sm sm:text-base font-semibold text-[#1D1D1D] hover:underline underline-offset-4 cursor-pointer"
          >
            Still have project questions? Book a free 45-min call <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}

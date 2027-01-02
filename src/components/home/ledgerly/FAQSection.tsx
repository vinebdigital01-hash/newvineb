'use client';

import React, { useRef, useState } from 'react';
import Link from 'next/link';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Plus, Minus, ArrowRight } from 'lucide-react';
import { FAQStructuredData } from '@/components/StructuredData';
import { PUBLIC_FAQS } from '@/lib/agency-knowledge';

gsap.registerPlugin(ScrollTrigger);

const faqs = PUBLIC_FAQS;

export default function FAQSection() {
  const container = useRef<HTMLDivElement>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  useGSAP(() => {
    gsap.from('.faq-item', {
      y: 20,
      opacity: 1,
      duration: 0.5,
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
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section id="faq" ref={container} className="bg-[#F8FAFC] py-20 lg:py-32 text-slate-900 border-t border-slate-200/70">
      <FAQStructuredData faqs={faqs} />

      <div className="container mx-auto px-6 sm:px-8 lg:px-12">
        <div className="text-center mb-16">
          <h2 className="text-[32px] md:text-[48px] lg:text-[56px] font-bold tracking-tight text-[#0F172A] mb-4">
            Questions? Clear answers.
          </h2>
          <p className="text-slate-500 text-base sm:text-lg max-w-xl mx-auto">
            Everything founders ask before kicking off a website, Local SEO, or paid growth engagement.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          {faqs.map((faq, index) => (
            <div key={index} className="faq-item border-b border-slate-200 last:border-b-0 will-change-[transform,opacity]">
              <button
                type="button"
                id={`faq-trigger-${index}`}
                aria-expanded={openIndex === index}
                aria-controls={`faq-panel-${index}`}
                onClick={() => toggleQuestion(index)}
                className="w-full flex items-center justify-between py-6 min-h-[48px] text-left group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-lg cursor-pointer"
              >
                <span className="text-lg sm:text-xl font-medium text-[#0F172A] group-hover:text-[#2563EB] transition-colors pr-4">
                  {faq.question}
                </span>
                <span className="ml-4 flex-shrink-0 text-slate-400 group-hover:text-[#2563EB] transition-colors relative w-6 h-6 flex items-center justify-center pointer-events-none">
                  <span className={`absolute transition-all duration-300 ${openIndex === index ? 'rotate-180 opacity-0 scale-50' : 'rotate-0 opacity-100 scale-100'}`}>
                    <Plus className="w-5 h-5" />
                  </span>
                  <span className={`absolute transition-all duration-300 ${openIndex === index ? 'rotate-0 opacity-100 scale-100' : '-rotate-180 opacity-0 scale-50'}`}>
                    <Minus className="w-5 h-5" />
                  </span>
                </span>
              </button>

              <div
                id={`faq-panel-${index}`}
                role="region"
                aria-labelledby={`faq-trigger-${index}`}
                className={`grid transition-all duration-500 ease-in-out ${
                  openIndex === index ? 'grid-rows-[1fr] opacity-100 mb-6' : 'grid-rows-[0fr] opacity-0 mb-0'
                }`}
              >
                <div className="overflow-hidden">
                  <p className="text-slate-600 text-base sm:text-lg leading-relaxed pr-6 sm:pr-12">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/contact-us/call"
            className="inline-flex items-center gap-2 text-sm sm:text-base font-semibold text-[#1D4ED8] hover:text-[#2563EB] hover:underline underline-offset-4"
          >
            Still have project questions? Book a free 45-min call <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

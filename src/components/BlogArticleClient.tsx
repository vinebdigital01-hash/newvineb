'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ChevronDown, Check, Share2, ArrowRight, Calendar } from 'lucide-react';
import type { BlogFaqItem } from '@/lib/blog-posts';

export interface TocItem {
  id: string;
  label: string;
}

export function BlogReadingProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setProgress(0);
        return;
      }
      setProgress(Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)));
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    return () => window.removeEventListener('scroll', updateProgress);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[2px] z-50 bg-transparent pointer-events-none"
    >
      <div
        className="h-full bg-[#38BDF8] transition-[width] duration-75"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}

export function CopyArticleLinkButton() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard blocked in restricted browser contexts; fail silently
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex items-center gap-1.5 text-xs font-mono text-white/60 hover:text-white border border-white/12 hover:border-white/30 px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
    >
      {copied ? (
        <>
          <Check className="w-3.5 h-3.5 text-emerald-400" /> Copied Link
        </>
      ) : (
        <>
          <Share2 className="w-3.5 h-3.5" /> Share Guide
        </>
      )}
    </button>
  );
}

export function BlogTableOfContents({ items }: { items: TocItem[] }) {
  const [activeId, setActiveId] = useState<string>(items[0]?.id || '');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (items.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((e) => e.isIntersecting);
        if (visible?.target.id) {
          setActiveId(visible.target.id);
        }
      },
      { rootMargin: '-20% 0px -65% 0px', threshold: 0.05 }
    );

    items.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [items]);

  if (items.length === 0) return null;

  return (
    <>
      {/* Mobile Compact Jump Menu */}
      <div className="lg:hidden mb-8 rounded-xl border border-white/12 bg-[#0B0E14]">
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="w-full flex items-center justify-between px-4 py-3 text-xs font-mono uppercase tracking-wider text-white/80 cursor-pointer"
        >
          <span>On This Page ({items.length} sections)</span>
          <ChevronDown
            className={`w-4 h-4 text-white/50 transition-transform ${
              mobileOpen ? 'rotate-180' : ''
            }`}
          />
        </button>
        {mobileOpen && (
          <nav aria-label="Article Sections" className="border-t border-white/10 px-4 py-3 space-y-2">
            {items.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMobileOpen(false)}
                className="block text-sm text-white/75 hover:text-[#38BDF8] py-0.5 transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
        )}
      </div>

      {/* Desktop Sticky Sidebar - Fixed cleanly via top-24 without hiding Meeting CTA */}
      <aside className="hidden lg:block sticky top-24 space-y-4">
        <div className="rounded-xl border border-white/12 bg-[#0B0E14] p-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#38BDF8] mb-2">
            Contents
          </p>
          <nav
            aria-label="Table of Contents"
            className="space-y-0.5 border-l border-white/10"
          >
            {items.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  title={item.label}
                  className={`block pl-3 py-1 text-[12px] leading-snug truncate border-l -ml-px transition-colors ${
                    isActive
                      ? 'border-[#38BDF8] text-white font-medium'
                      : 'border-transparent text-white/60 hover:text-white/95'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
        </div>

        <div className="rounded-xl border border-white/12 bg-[#0B0E14] p-4 sm:p-5 space-y-3.5">
          <div className="space-y-1">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#38BDF8]">
              Vine B Digital · Delhi NCR
            </p>
            <h3 className="text-base font-semibold text-white">
              Need an exact INR project breakdown?
            </h3>
            <p className="text-xs text-white/60 leading-relaxed">
              Test 12 live websites first, then scope your Year-1 roadmap or book a call.
            </p>
          </div>
          <div className="space-y-2">
            <Link
              href="/contact-us/call"
              className="w-full inline-flex items-center justify-center gap-1.5 bg-white hover:bg-slate-200 text-[#06080F] text-xs font-semibold px-4 py-2.5 rounded-lg transition-colors"
            >
              <Calendar className="w-3.5 h-3.5 text-[#06080F]" /> Book 45-Min Strategy Call
            </Link>
            <Link
              href="/start"
              className="w-full inline-flex items-center justify-center gap-1.5 border border-white/15 hover:border-white/35 text-white text-xs font-medium px-4 py-2.5 rounded-lg transition-colors"
            >
              Configure Project Scope <ArrowRight className="w-3.5 h-3.5 text-[#38BDF8]" />
            </Link>
          </div>
        </div>
      </aside>
    </>
  );
}

export function BlogFaqAccordion({ faqs }: { faqs: BlogFaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-white/10 border-y border-white/10">
      {faqs.map((faq, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={faq.question} className="py-4">
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="w-full flex items-start justify-between gap-4 text-left cursor-pointer group"
            >
              <span className="text-base sm:text-lg font-medium text-white group-hover:text-[#38BDF8] transition-colors">
                {faq.question}
              </span>
              <ChevronDown
                className={`w-4 h-4 text-white/50 shrink-0 mt-1 transition-transform duration-200 ${
                  isOpen ? 'rotate-180 text-[#38BDF8]' : ''
                }`}
              />
            </button>
            <div
              className={`grid transition-all duration-200 ${
                isOpen ? 'grid-rows-[1fr] pt-2.5 opacity-100' : 'grid-rows-[0fr] opacity-0'
              }`}
            >
              <div className="overflow-hidden">
                <p className="text-sm sm:text-base text-[#B8C0CC] leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

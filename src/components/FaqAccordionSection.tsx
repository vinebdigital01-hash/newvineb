import { ChevronDown } from 'lucide-react';

export interface FaqAccordionItem {
  question: string;
  answer: string;
}

interface FaqAccordionSectionProps {
  id?: string;
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  faqs: readonly FaqAccordionItem[];
  className?: string;
}

/**
 * Canonical single-column dropdown FAQ section used across marketing,
 * location, niche, and free-tool pages. Works 100% without JavaScript.
 */
export default function FaqAccordionSection({
  id = 'faq',
  eyebrow = 'Frequently Asked Questions',
  title = 'Questions? Clear answers.',
  subtitle,
  faqs,
  className = '',
}: FaqAccordionSectionProps) {
  return (
    <section
      id={id}
      className={`scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start ${className}`}
    >
      <div className="lg:col-span-4 space-y-2">
        <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#8B929E]">
          {eyebrow}
        </p>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-[#F4F6F8] leading-tight">
          {title}
        </h2>
        {subtitle && (
          <p className="text-sm text-[#9DA4B2] leading-relaxed">{subtitle}</p>
        )}
      </div>

      <div className="lg:col-span-8 rounded-2xl bg-[#101218] border border-white/[0.08] divide-y divide-white/[0.08] overflow-hidden">
        {faqs.map((faq, idx) => (
          <details key={faq.question} open={idx === 0} className="group">
            <summary className="flex items-center justify-between gap-4 px-5 sm:px-6 py-4 sm:py-5 cursor-pointer list-none select-none text-sm sm:text-base font-semibold text-[#F5F5F2] hover:bg-white/[0.025] transition-colors [&::-webkit-details-marker]:hidden">
              <span>{faq.question}</span>
              <span className="shrink-0 w-7 h-7 rounded-full border border-white/[0.12] flex items-center justify-center text-[#A3ABB9] group-open:bg-[#F5F5F2] group-open:text-[#0E1015] group-open:border-[#F5F5F2] transition-all duration-200">
                <ChevronDown
                  className="w-4 h-4 transition-transform duration-200 group-open:rotate-180"
                  strokeWidth={1.75}
                />
              </span>
            </summary>
            <div className="px-5 sm:px-6 pb-5 pt-0 text-sm text-[#A5ACB8] leading-relaxed border-t border-white/[0.04]">
              <p className="pt-3 max-w-[68ch]">{faq.answer}</p>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}

import type { Metadata } from 'next';
import { SITE_CONFIG } from '@/lib/site-config';
import GuidedProjectFunnel from '@/components/GuidedProjectFunnel';
import ContactDirectColumn from '@/components/ContactDirectColumn';

export const metadata: Metadata = {
  title: 'Contact Us & Project Funnel | Vine B Digital',
  description:
    'Configure your website, e-commerce, SEO, Google Business Profile, or ad growth brief and book a 45-minute strategy call with Vine B Digital in Delhi NCR.',
  alternates: {
    canonical: `${SITE_CONFIG.domain}/contact-us`,
  },
  openGraph: {
    title: 'Contact Us & Guided Project Funnel | Vine B Digital',
    description:
      'Pick your service, attach a live demo style, choose your timeline, and request a clear INR proposal or book a strategy call.',
    url: `${SITE_CONFIG.domain}/contact-us`,
    type: 'website',
  },
};

export default function Contact() {
  return (
    <div className="bg-[#06080F] text-white min-h-screen pt-28 sm:pt-36 pb-28">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Top Heading */}
        <div className="max-w-3xl mb-14 sm:mb-16">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8] mb-4">
            Start a Project · Delhi NCR &amp; Global
          </p>
          <h1 className="text-4xl sm:text-6xl lg:text-[64px] font-bold tracking-tight leading-[1.05] mb-5">
            Build your project roadmap in 60 seconds.
          </h1>
          <p className="text-base sm:text-xl text-white/70 leading-relaxed">
            Pick your service, attach a live demo style from our showcase, choose your target
            timeline, and receive a clear INR proposal or book a 45-minute call directly.
          </p>
        </div>

        {/* Main Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          <ContactDirectColumn />

          <div className="lg:col-span-7">
            <GuidedProjectFunnel />
          </div>
        </div>
      </div>
    </div>
  );
}

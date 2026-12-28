import type { Metadata } from 'next';
import { SITE_CONFIG } from '@/lib/site-config';
import { generateSEO } from '@/lib/seo';
import GuidedProjectFunnel from '@/components/GuidedProjectFunnel';
import ContactDirectColumn from '@/components/ContactDirectColumn';

export const metadata: Metadata = generateSEO({
  title: 'Contact Vine B Digital Ghaziabad | WhatsApp & Quote',
  description:
    'Get a written INR quote or call +91 97174 66626. Patel Nagar 2nd, Ghaziabad office (UDYAM-UP-29-0208780). Free 45-min strategy call.',
  path: '/contact-us',
  skipBrandSuffix: true,
});

export default function Contact() {
  const pageUrl = `${SITE_CONFIG.domain}/contact-us`;
  const contactGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ContactPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: 'Contact Us & Guided Project Funnel',
        description:
          'Configure your website, e-commerce, SEO, Google Business Profile, or ad growth brief and book a 45-minute strategy call with Vine B Digital in Delhi NCR.',
        isPartOf: { '@id': `${SITE_CONFIG.domain}/#website` },
        breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
        about: { '@id': `${SITE_CONFIG.domain}/#localbusiness` },
        mainEntity: {
          '@type': 'ContactPoint',
          telephone: SITE_CONFIG.phoneE164,
          email: SITE_CONFIG.email,
          contactType: 'customer support',
          areaServed: 'IN',
          availableLanguage: ['English', 'Hindi'],
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${pageUrl}#breadcrumb`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: SITE_CONFIG.domain,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Contact',
            item: pageUrl,
          },
        ],
      },
    ],
  };

  return (
    <div className="bg-[#06080F] text-white min-h-screen pt-28 sm:pt-36 pb-28">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(contactGraph).replace(/</g, '\\u003c'),
        }}
      />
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

          <div className="lg:col-span-7 min-w-0 w-full">
            <GuidedProjectFunnel />
          </div>
        </div>
      </div>
    </div>
  );
}

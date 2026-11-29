import { SITE_CONFIG } from '@/lib/site-config';

/**
 * Renders verified Organization + ProfessionalService JSON-LD graph
 * connecting Vine B Digital's physical NCR headquarters, booking endpoint, and offerings.
 */
export function AgencyStructuredData() {
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfessionalService',
        '@id': `${SITE_CONFIG.domain}/#localbusiness`,
        name: SITE_CONFIG.brandName,
        url: SITE_CONFIG.domain,
        logo: `${SITE_CONFIG.domain}/vineb-logo.png`,
        image: `${SITE_CONFIG.domain}/images/hero/hero-2.webp`,
        description:
          'Custom Next.js web development, UI/UX design, Local SEO, Google Business Profile dominance, Headless Shopify, and Performance Marketing agency serving Ghaziabad, Noida, Gurugram, and Delhi NCR.',
        telephone: SITE_CONFIG.phoneE164,
        email: SITE_CONFIG.backupEmail,
        hasMap: SITE_CONFIG.googleMapsUrl,
        identifier: SITE_CONFIG.udyamNumber,
        priceRange: '₹₹-₹₹₹',
        address: {
          '@type': 'PostalAddress',
          streetAddress: SITE_CONFIG.address.street,
          addressLocality: SITE_CONFIG.address.city,
          addressRegion: SITE_CONFIG.address.state,
          postalCode: SITE_CONFIG.address.postalCode,
          addressCountry: SITE_CONFIG.address.country,
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: SITE_CONFIG.address.coordinates.lat,
          longitude: SITE_CONFIG.address.coordinates.lng,
        },
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
            opens: '10:00',
            closes: '19:30',
          },
        ],
        areaServed: SITE_CONFIG.serviceCities.map((city) => ({
          '@type': 'City',
          name: city,
        })),
        contactPoint: {
          '@type': 'ContactPoint',
          telephone: SITE_CONFIG.phoneE164,
          contactType: 'sales',
          areaServed: 'IN',
          availableLanguage: ['English', 'Hindi'],
        },
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_CONFIG.domain}/#website`,
        url: SITE_CONFIG.domain,
        name: SITE_CONFIG.brandName,
        publisher: { '@id': `${SITE_CONFIG.domain}/#localbusiness` },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

/**
 * Renders structured FAQPage schema for Google Rich Results and AI Overviews (AIO).
 */
export function FAQStructuredData({
  faqs,
}: {
  faqs: ReadonlyArray<{ question: string; answer: string }>;
}) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

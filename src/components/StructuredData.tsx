import { SITE_CONFIG } from '@/lib/site-config';
import { PUBLIC_SERVICES } from '@/lib/agency-knowledge';
import type { BlogPostEntry } from '@/lib/blog-posts';

function safeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

/**
 * Renders verified Organization + ProfessionalService + OfferCatalog JSON-LD graph
 * connecting Vine B Digital's physical Ghaziabad office, services, and AI citation entities.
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
          'Website development company in Ghaziabad building business websites, Shopify stores, custom CRM systems and custom web apps, with SEO, Google Business Profile optimisation, Google Ads, Meta Ads and marketplace seller management for businesses in Ghaziabad, Noida, Gurugram and Delhi NCR.',
        telephone: SITE_CONFIG.phoneE164,
        email: SITE_CONFIG.email,
        hasMap: SITE_CONFIG.googleMapsUrl,
        sameAs: [...SITE_CONFIG.sameAs],
        identifier: SITE_CONFIG.udyamNumber,
        priceRange: '₹9,999 – ₹45,000+',
        founder: {
          '@type': 'Person',
          name: SITE_CONFIG.founderName,
          jobTitle: 'Founder & Growth Strategist',
          url: `${SITE_CONFIG.domain}/about-us`,
          image: `${SITE_CONFIG.domain}${SITE_CONFIG.founderImage}`,
          sameAs: [SITE_CONFIG.founderLinkedIn],
        },
        knowsAbout: [
          'Website Development',
          'Custom CRM Development',
          'Custom Web Apps & System Design',
          'Shopify & E-Commerce Development',
          'Search Engine Optimization (SEO)',
          'Google Business Profile Local SEO',
          'Performance Marketing (Meta & Google Ads)',
          'Amazon & Flipkart Seller Management',
          'Sales Funnels & Lead Automation',
          'Conversion Rate Optimization',
        ],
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
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Website Development, SEO, Ads and Marketplace Services (INR)',
          itemListElement: PUBLIC_SERVICES.map((srv) => ({
            '@type': 'Offer',
            priceCurrency: 'INR',
            priceSpecification: {
              '@type': 'PriceSpecification',
              priceCurrency: 'INR',
              minPrice: srv.startingPriceNumeric,
            },
            itemOffered: {
              '@type': 'Service',
              name: srv.name,
              description: srv.summary,
              areaServed: 'Delhi NCR & India',
              provider: { '@id': `${SITE_CONFIG.domain}/#localbusiness` },
            },
          })),
        },
        contactPoint: {
          '@type': 'ContactPoint',
          telephone: SITE_CONFIG.phoneE164,
          email: SITE_CONFIG.email,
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
        inLanguage: 'en-IN',
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: safeJsonLd(schema) }}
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
      dangerouslySetInnerHTML={{ __html: safeJsonLd(schema) }}
    />
  );
}

/**
 * Renders Article + BreadcrumbList + Speakable schema for blog posts to power
 * ChatGPT Search, Perplexity, Claude, and Google AI Overviews citations.
 */
export function ArticleStructuredData({ article }: { article: BlogPostEntry }) {
  const articleUrl = `${SITE_CONFIG.domain}/blog/${article.slug}`;
  const imageUrl = article.image.startsWith('http')
    ? article.image
    : `${SITE_CONFIG.domain}${article.image}`;

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        '@id': `${articleUrl}#article`,
        headline: article.title,
        description: article.description,
        image: [imageUrl],
        datePublished: article.publishedDate,
        dateModified: article.publishedDate,
        articleSection: article.category,
        inLanguage: 'en-IN',
        mainEntityOfPage: articleUrl,
        author: {
          '@type': 'Person',
          name: SITE_CONFIG.founderName,
          url: `${SITE_CONFIG.domain}/about-us`,
          sameAs: [SITE_CONFIG.founderLinkedIn],
        },
        publisher: { '@id': `${SITE_CONFIG.domain}/#localbusiness` },
        speakable: {
          '@type': 'SpeakableSpecification',
          cssSelector: ['h1', '.geo-summary', '.geo-takeaway'],
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_CONFIG.domain },
          { '@type': 'ListItem', position: 2, name: 'Insights & Playbooks', item: `${SITE_CONFIG.domain}/blog` },
          { '@type': 'ListItem', position: 3, name: article.title, item: articleUrl },
        ],
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: safeJsonLd(schema) }}
    />
  );
}

export function BreadcrumbStructuredData({
  items,
}: {
  items: { name: string; url: string }[];
}) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((entry, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: entry.name,
      item: entry.url,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: safeJsonLd(schema) }}
    />
  );
}

export function ShowcaseItemStructuredData({
  item,
}: {
  item: {
    id: string;
    name: string;
    categoryLabel: string;
    industry: string;
    summary: string;
    url: string;
    recommendedService: string;
    startingPriceInr: string;
    highlights: string[];
  };
}) {
  const pageUrl = `${SITE_CONFIG.domain}/projects/${item.id}`;
  const providerId = `${SITE_CONFIG.domain}/#localbusiness`;

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CreativeWork',
        '@id': `${pageUrl}#work`,
        name: `${item.name} - ${item.categoryLabel}`,
        headline: item.industry,
        description: item.summary,
        url: pageUrl,
        mainEntityOfPage: pageUrl,
        sameAs: item.url,
        creator: { '@id': providerId },
        publisher: { '@id': providerId },
        about: item.recommendedService,
        keywords: item.highlights.join(', '),
        offers: {
          '@type': 'Offer',
          priceCurrency: 'INR',
          priceSpecification: {
            '@type': 'PriceSpecification',
            priceCurrency: 'INR',
            minPrice: Number.parseInt(item.startingPriceInr.replace(/[^0-9]/g, ''), 10) || 14999,
          },
          url: `${SITE_CONFIG.domain}/start/demo/${item.id}`,
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_CONFIG.domain },
          { '@type': 'ListItem', position: 2, name: 'Selected Work', item: `${SITE_CONFIG.domain}/projects` },
          { '@type': 'ListItem', position: 3, name: item.name, item: pageUrl },
        ],
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: safeJsonLd(schema) }}
    />
  );
}

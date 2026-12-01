import type { Metadata } from 'next';
import { SITE_CONFIG } from './site-config';

interface SEOProps {
  title: string;
  description: string;
  path?: string;
  image?: string;
  type?: 'website' | 'article';
  publishedTime?: string;
  modifiedTime?: string;
  keywords?: string[];
  noIndex?: boolean;
}

/**
 * Generates consistent Next.js Metadata across all public routes with canonical URLs,
 * Open Graph tags, and AI-overview friendly snippet directives.
 */
export function generateSEO({
  title,
  description,
  path = '',
  image = '/images/hero/hero-2.webp',
  type = 'website',
  publishedTime,
  modifiedTime,
  keywords = [],
  noIndex = false,
}: SEOProps): Metadata {
  const cleanPath = path.startsWith('/') || path === '' ? path : `/${path}`;
  const url = `${SITE_CONFIG.domain}${cleanPath}`;
  const fullTitle = title.includes(SITE_CONFIG.brandName)
    ? title
    : `${title} | ${SITE_CONFIG.brandName}`;

  const absoluteImage = image.startsWith('http')
    ? image
    : `${SITE_CONFIG.domain}${image.startsWith('/') ? image : `/${image}`}`;

  return {
    metadataBase: new URL(SITE_CONFIG.domain),
    title: fullTitle,
    description,
    keywords: [
      'Vine B Digital',
      'website development agency Ghaziabad',
      'digital marketing agency Delhi NCR',
      'SEO agency Noida Gurugram',
      'Google Business Profile optimization NCR',
      'Shopify ecommerce development India',
      ...keywords,
    ],
    alternates: {
      canonical: url,
      types: {
        'application/rss+xml': `${SITE_CONFIG.domain}/feed.xml`,
        'text/markdown': `${SITE_CONFIG.domain}/llms.txt`,
      },
    },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: SITE_CONFIG.brandName,
      type,
      locale: 'en_IN',
      images: [{ url: absoluteImage, width: 1200, height: 630, alt: fullTitle }],
      ...(publishedTime && { publishedTime }),
      ...(modifiedTime && { modifiedTime }),
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [absoluteImage],
    },
    robots: noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            'max-video-preview': -1,
            'max-image-preview': 'large',
            'max-snippet': -1,
          },
        },
  };
}

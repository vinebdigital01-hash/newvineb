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
  skipBrandSuffix?: boolean;
  ogTitle?: string;
  ogDescription?: string;
  imageAlt?: string;
}

/**
 * Clamps meta descriptions at a clean word boundary to satisfy Bing & Google's 160-char snippet limit.
 */
function clampMetaDescription(text: string, maxLen = 150): string {
  const normalized = text.replace(/\s+/g, ' ').trim();
  if (normalized.length <= maxLen) return normalized;
  const slice = normalized.slice(0, maxLen - 3);
  const lastSpace = slice.lastIndexOf(' ');
  const trimmed = lastSpace > 100 ? slice.slice(0, lastSpace) : slice;
  return `${trimmed.replace(/[.,;:\-–]+$/, '')}...`;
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
  skipBrandSuffix = false,
  ogTitle,
  ogDescription,
  imageAlt,
}: SEOProps): Metadata {
  const safeDescription = clampMetaDescription(description, 150);
  const cleanPath = path.startsWith('/') || path === '' ? path : `/${path}`;
  const url = `${SITE_CONFIG.domain}${cleanPath}`;
  const fullTitle =
    skipBrandSuffix || title.includes(SITE_CONFIG.brandName)
      ? title
      : `${title} | ${SITE_CONFIG.brandName}`;

  const absoluteImage = image.startsWith('http')
    ? image
    : `${SITE_CONFIG.domain}${image.startsWith('/') ? image : `/${image}`}`;

  return {
    metadataBase: new URL(SITE_CONFIG.domain),
    title: fullTitle,
    description: safeDescription,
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
      title: ogTitle ?? fullTitle,
      description: ogDescription ?? safeDescription,
      url,
      siteName: SITE_CONFIG.brandName,
      type,
      locale: 'en_IN',
      images: [{ url: absoluteImage, width: 1200, height: 630, alt: imageAlt ?? fullTitle }],
      ...(publishedTime && { publishedTime }),
      ...(modifiedTime && { modifiedTime }),
    },
    twitter: {
      card: 'summary_large_image',
      title: ogTitle ?? fullTitle,
      description: safeDescription,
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

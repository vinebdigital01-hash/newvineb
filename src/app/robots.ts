import type { MetadataRoute } from 'next';
import { SITE_CONFIG } from '@/lib/site-config';

const PUBLIC_ALLOWED_PATHS = [
  '/',
  '/_next/static/',
  '/_next/image',
  '/our-services',
  '/projects',
  '/case-studies/',
  '/start',
  '/locations/',
  '/solutions/',
  '/partners/',
  '/templates/',
  '/tools/',
  '/about-us',
  '/contact-us',
  '/blog',
  '/blog/',
  '/privacy-policy',
  '/terms-and-conditions',
  '/refund-and-cancellation',
  '/service-delivery-policy',
  '/llms.txt',
  '/llms-full.txt',
  '/feed.xml',
  '/sitemap.xml',
];

const INTERNAL_DISALLOWED_PATHS = [
  '/api/',
  '/state/',
  '/reports/',
  '/data/',
  '/content/',
  '/products/',
  '/research/',
  '/.agents/',
  '/.git/',
  '/.env',
  '/AGENTS.md',
  '/CLAUDE.md',
  '/admin/',
  '/portal/',
  '/private/',
];

const CRAWLERS = [
  '*',
  'Googlebot',
  'Google-Extended',
  'Bingbot',
  'BraveBot',
  'OAI-SearchBot',
  'GPTBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-SearchBot',
  'Claude-User',
  'PerplexityBot',
  'Perplexity-User',
  'Applebot-Extended',
  'Meta-ExternalAgent',
  'DuckAssistBot',
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: CRAWLERS.map((userAgent) => ({
      userAgent,
      allow: PUBLIC_ALLOWED_PATHS,
      disallow: INTERNAL_DISALLOWED_PATHS,
    })),
    sitemap: `${SITE_CONFIG.domain}/sitemap.xml`,
  };
}

export interface QuickBuyPack {
  id: string;
  serviceRef: string;
  name: string;
  tagline: string;
  priceInr: number;
  turnaround: string;
  deliverables: string[];
}

/**
 * Fixed-price productized sprint packs ordered directly inside the Client Portal.
 * Server validates packId and enforces authoritative priceInr from this catalog.
 */
export const QUICK_BUY_PACKS: readonly QuickBuyPack[] = [
  {
    id: 'extra-landing-page',
    serviceRef: 'sales-funnels',
    name: 'Extra Conversion Landing Page',
    tagline: 'Focused mobile-first campaign page for Meta or Google Ads.',
    priceInr: 4999,
    turnaround: '3 to 4 business days',
    deliverables: [
      'Responsive Next.js / campaign page',
      'Lead form wired to WhatsApp & CRM',
      'GA4 & conversion event tracking',
    ],
  },
  {
    id: 'speed-vitals-sprint',
    serviceRef: 'website-development',
    name: 'Core Web Vitals Speed Sprint',
    tagline: 'Audit and optimize LCP, CLS, image payloads, and scripts.',
    priceInr: 6999,
    turnaround: '4 to 5 business days',
    deliverables: [
      'Before & after Lighthouse report',
      'Image/font/JS bundle tuning',
      'Mobile 4G bottleneck fixes',
    ],
  },
  {
    id: 'gbp-post-pack',
    serviceRef: 'google-business-profile',
    name: 'GBP Local Post Pack (8 Posts)',
    tagline: 'One month of hyperlocal Google Business Profile updates.',
    priceInr: 2999,
    turnaround: '3 business days',
    deliverables: [
      '8 ready-to-publish NCR-targeted posts',
      'Photo caption & CTA checklist',
      'Service keyword optimization',
    ],
  },
  {
    id: 'sku-catalog-cleanup',
    serviceRef: 'marketplace-management',
    name: 'Marketplace SKU Cleanup (25 SKUs)',
    tagline: 'Fix titles, pricing slabs, return leaks, and keyword attributes.',
    priceInr: 3999,
    turnaround: '4 to 6 business days',
    deliverables: [
      '25 Flipkart/Amazon/Meesho SKU fixes',
      'Rs 1,000 commission-cliff check',
      'Margin & volumetric weight sheet',
    ],
  },
] as const;

export function getQuickBuyPack(id: string): QuickBuyPack | undefined {
  return QUICK_BUY_PACKS.find((p) => p.id === id);
}

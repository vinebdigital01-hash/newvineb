import type { MetadataRoute } from 'next';
import { SITE_CONFIG } from '@/lib/site-config';
import { BLOG_POSTS } from '@/lib/blog-posts';
import { PUBLIC_SERVICES } from '@/lib/agency-knowledge';
import { SHOWCASE_CATEGORIES, SHOWCASE_ITEMS } from '@/lib/demos';
import { GOOGLE_MAPS_CASE_STUDIES } from '@/lib/case-studies';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_CONFIG.domain;
  const now = new Date();

  const blogEntries: MetadataRoute.Sitemap = BLOG_POSTS.map((post) => ({
    url: `${base}/blog/${post.slug}`,
    lastModified: new Date(post.publishedDate),
    changeFrequency: 'monthly',
    priority: 0.75,
  }));

  const projectCategoryEntries: MetadataRoute.Sitemap = SHOWCASE_CATEGORIES.filter(
    (c) => c.id !== 'all'
  ).map((c) => ({
    url: `${base}/projects/category/${c.id}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.78,
  }));

  const projectDetailEntries: MetadataRoute.Sitemap = SHOWCASE_ITEMS.map((item) => ({
    url: `${base}/projects/${item.id}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  const serviceFunnelEntries: MetadataRoute.Sitemap = PUBLIC_SERVICES.map((s) => ({
    url: `${base}/start/${s.slug}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.82,
  }));

  const demoFunnelEntries: MetadataRoute.Sitemap = SHOWCASE_ITEMS.map((item) => ({
    url: `${base}/start/demo/${item.id}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  const caseStudyEntries: MetadataRoute.Sitemap = GOOGLE_MAPS_CASE_STUDIES.filter(
    (c) => c.clientConsent
  ).map((c) => ({
    url: `${base}/case-studies/google-maps-optimization/${c.slug}`,
    lastModified: new Date(c.lastUpdated),
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  return [
    { url: base, lastModified: now, changeFrequency: 'weekly', priority: 1.0 },
    { url: `${base}/our-services`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${base}/projects`, lastModified: now, changeFrequency: 'weekly', priority: 0.88 },
    ...projectCategoryEntries,
    ...projectDetailEntries,
    { url: `${base}/start`, lastModified: now, changeFrequency: 'monthly', priority: 0.86 },
    { url: `${base}/start/ai-website-rescue`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${base}/start/makhana-website`, lastModified: now, changeFrequency: 'monthly', priority: 0.86 },
    { url: `${base}/start/medical-store-website`, lastModified: now, changeFrequency: 'weekly', priority: 0.88 },
    { url: `${base}/start/hospital-pharmacy-website`, lastModified: now, changeFrequency: 'weekly', priority: 0.88 },
    { url: `${base}/start/pharmacy-website/lucknow`, lastModified: now, changeFrequency: 'weekly', priority: 0.84 },
    { url: `${base}/start/pharmacy-website/amroha`, lastModified: now, changeFrequency: 'weekly', priority: 0.83 },
    { url: `${base}/start/pharmacy-website/sonbhadra`, lastModified: now, changeFrequency: 'weekly', priority: 0.83 },
    { url: `${base}/start/pharmacy-website/kanpur`, lastModified: now, changeFrequency: 'weekly', priority: 0.84 },
    { url: `${base}/start/immigration-consultant-website`, lastModified: now, changeFrequency: 'monthly', priority: 0.86 },
    { url: `${base}/start/coaching-institute-website`, lastModified: now, changeFrequency: 'monthly', priority: 0.86 },
    { url: `${base}/start/clinic-website`, lastModified: now, changeFrequency: 'monthly', priority: 0.86 },
    ...serviceFunnelEntries,
    ...demoFunnelEntries,
    { url: `${base}/about-us`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${base}/locations/ghaziabad`, lastModified: now, changeFrequency: 'monthly', priority: 0.88 },
    { url: `${base}/locations/noida`, lastModified: now, changeFrequency: 'monthly', priority: 0.86 },
    { url: `${base}/locations/gurugram`, lastModified: now, changeFrequency: 'monthly', priority: 0.86 },
    { url: `${base}/locations/delhi`, lastModified: now, changeFrequency: 'monthly', priority: 0.86 },
    { url: `${base}/locations/faridabad`, lastModified: now, changeFrequency: 'monthly', priority: 0.86 },
    { url: `${base}/locations/chandigarh`, lastModified: now, changeFrequency: 'monthly', priority: 0.86 },
    { url: `${base}/locations/panchkula`, lastModified: now, changeFrequency: 'monthly', priority: 0.86 },
    { url: `${base}/locations/kharar`, lastModified: now, changeFrequency: 'monthly', priority: 0.86 },
    { url: `${base}/locations/zirakpur`, lastModified: now, changeFrequency: 'monthly', priority: 0.86 },
    { url: `${base}/locations/patiala`, lastModified: now, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${base}/locations/meerut`, lastModified: now, changeFrequency: 'monthly', priority: 0.86 },
    { url: `${base}/locations/dehradun`, lastModified: now, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${base}/locations/ludhiana`, lastModified: now, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${base}/solutions/real-estate-crm-tricity`, lastModified: now, changeFrequency: 'monthly', priority: 0.87 },
    { url: `${base}/solutions/sports-goods-export-website-india`, lastModified: now, changeFrequency: 'monthly', priority: 0.87 },
    { url: `${base}/solutions/clinic-dental-website-tricity`, lastModified: now, changeFrequency: 'monthly', priority: 0.86 },
    { url: `${base}/tools`, lastModified: now, changeFrequency: 'weekly', priority: 0.85 },
    { url: `${base}/tools/roi-calculator`, lastModified: now, changeFrequency: 'monthly', priority: 0.82 },
    { url: `${base}/tools/flipkart-settlement-calculator`, lastModified: now, changeFrequency: 'monthly', priority: 0.88 },
    { url: `${base}/tools/meesho-profit-calculator`, lastModified: now, changeFrequency: 'monthly', priority: 0.88 },
    { url: `${base}/tools/meesho-label-cropper`, lastModified: now, changeFrequency: 'monthly', priority: 0.88 },
    { url: `${base}/tools/amazon-india-fee-calculator`, lastModified: now, changeFrequency: 'monthly', priority: 0.88 },
    { url: `${base}/tools/pharmacy-counter-qr-standee`, lastModified: now, changeFrequency: 'weekly', priority: 0.88 },
    { url: `${base}/tools/pharmacy-stock-csv-validator`, lastModified: now, changeFrequency: 'weekly', priority: 0.88 },
    { url: `${base}/tools/ai-website-cost-calculator`, lastModified: now, changeFrequency: 'weekly', priority: 0.89 },
    { url: `${base}/tools/fix-vs-rebuild-calculator`, lastModified: now, changeFrequency: 'weekly', priority: 0.89 },
    { url: `${base}/tools/website-renewal-checker`, lastModified: now, changeFrequency: 'weekly', priority: 0.89 },
    { url: `${base}/partners/pharmacy-website-referral`, lastModified: now, changeFrequency: 'monthly', priority: 0.82 },
    { url: `${base}/templates/up-fsda-pharmacy-website`, lastModified: now, changeFrequency: 'weekly', priority: 0.82 },
    { url: `${base}/contact-us`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${base}/contact-us/call`, lastModified: now, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${base}/blog`, lastModified: now, changeFrequency: 'weekly', priority: 0.85 },
    ...blogEntries,
    { url: `${base}/case-studies/google-maps-optimization`, lastModified: now, changeFrequency: 'monthly', priority: 0.84 },
    { url: `${base}/case-studies/real-estate-website-ghaziabad`, lastModified: now, changeFrequency: 'monthly', priority: 0.85 },
    ...caseStudyEntries,
    { url: `${base}/privacy-policy`, lastModified: now, changeFrequency: 'yearly', priority: 0.4 },
    { url: `${base}/terms-and-conditions`, lastModified: now, changeFrequency: 'yearly', priority: 0.4 },
    { url: `${base}/refund-and-cancellation`, lastModified: now, changeFrequency: 'yearly', priority: 0.4 },
    { url: `${base}/service-delivery-policy`, lastModified: now, changeFrequency: 'yearly', priority: 0.4 },
  ];
}

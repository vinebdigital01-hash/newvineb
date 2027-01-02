import fs from 'node:fs';
import path from 'node:path';

const HOST = 'https://vinebdigital.com';
const SITEMAP_URL = `${HOST}/sitemap.xml`;

const PRIORITY_PATHS = [
  '/our-services',
  '/start/makhana-website',
  '/projects/makhana',
  '/blog/how-to-sell-makhana-on-blinkit',
  '/blog/makhana-business-ideas-hindi',
  '/about-us',
  '/case-studies/google-maps-optimization',
  '/case-studies/real-estate-website-ghaziabad',
  '/start/website-development',
  '/start/ai-website-rescue',
  '/blog/domain-developer-ke-naam-par-hai-wapas-kaise-lein',
  '/blog/razorpay-website-verification-rejected-fix-india',
  '/blog/google-ai-studio-antigravity-custom-domain-without-billing',
  '/blog/website-google-par-show-nahi-ho-rahi-kya-karein',
  '/blog/website-se-enquiry-nahi-aa-rahi-fix-hindi',
  '/blog/lovable-v0-ai-website-cost-india-2027',
  '/blog/google-business-profile-business-site-band-ho-gaya-fix',
  '/blog/wix-se-nextjs-wordpress-migration-india-guide',
  '/blog/website-not-secure-ssl-kaise-thik-kare-business',
  '/blog/2027-india-ai-website-builder-3-year-rupee-cost-audit',
  '/start/shopify-ecommerce',
  '/start/crm-development',
  '/start/custom-web-apps',
  '/start/seo',
  '/start/google-business-profile',
  '/start/performance-marketing',
  '/start/marketplace-management',
  '/start/sales-funnels',
  '/projects',
  '/projects/category/realestate',
  '/projects/maakaliproperties',
  '/projects/greenhomes',
  '/locations/ghaziabad',
  '/locations/noida',
  '/locations/gurugram',
  '/locations/delhi',
  '/locations/faridabad',
  '/locations/chandigarh',
  '/locations/panchkula',
  '/locations/kharar',
  '/locations/zirakpur',
  '/locations/patiala',
  '/locations/meerut',
  '/locations/dehradun',
  '/locations/ludhiana',
  '/solutions/real-estate-crm-tricity',
  '/solutions/sports-goods-export-website-india',
  '/solutions/clinic-dental-website-tricity',
  '/start/medical-store-website',
  '/start/hospital-pharmacy-website',
  '/start/pharmacy-website/lucknow',
  '/start/pharmacy-website/amroha',
  '/start/pharmacy-website/sonbhadra',
  '/start/pharmacy-website/kanpur',
  '/partners/pharmacy-website-referral',
  '/templates/up-fsda-pharmacy-website',
  '/start/immigration-consultant-website',
  '/start/coaching-institute-website',
  '/start/clinic-website',
  '/tools',
  '/tools/flipkart-settlement-calculator',
  '/tools/meesho-profit-calculator',
  '/tools/meesho-label-cropper',
  '/tools/roi-calculator',
  '/tools/pharmacy-counter-qr-standee',
  '/tools/pharmacy-stock-csv-validator',
  '/tools/ai-website-cost-calculator',
  '/tools/fix-vs-rebuild-calculator',
  '/tools/website-renewal-checker',
  '/tools/amazon-india-fee-calculator',
  '/blog/website-development-agency-evaluation-checklist-delhi-ncr',
  '/blog/shopify-b2b-wholesale-portal-erp-sync-delhi-ncr',
  '/blog/blinkit-25000-listing-activation-fee-per-sku-hisaab',
  '/blog/whatsapp-business-api-lead-qualification-noida-gurugram',
  '/blog/up-fsda-medical-store-website-niyam-hindi',
  '/blog/marg-erp-pharmacy-stock-export-website',
  '/blog/own-domain-vs-1999-subdomain-pharmacy-website',
  '/blog/multi-city-local-seo-city-pages-google-maps-delhi-ncr',
  '/blog/cro-zero-click-traffic-recovery-delhi-ncr',
  '/blog/dpdp-compliant-client-portals-nextjs-rbac-security-delhi-ncr',
  '/blog/website-development-cost-panchkula-zirakpur-kharar',
  '/blog/how-to-verify-medical-store-licence-pvpi-up',
  '/contact-us',
];

function loadEnvLocal() {
  const envPath = path.resolve(process.cwd(), '.env.local');
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eqIndex = trimmed.indexOf('=');
    if (eqIndex === -1) continue;
    const key = trimmed.slice(0, eqIndex).trim();
    const val = trimmed.slice(eqIndex + 1).trim().replace(/^["']|["']$/g, '');
    if (!process.env[key]) {
      process.env[key] = val;
    }
  }
}

async function getRemainingQuota(apiKey) {
  const endpoint = `https://ssl.bing.com/webmaster/api.svc/json/GetUrlSubmissionQuota?siteUrl=${encodeURIComponent(`${HOST}/`)}&apikey=${encodeURIComponent(apiKey)}`;
  const res = await fetch(endpoint);
  if (!res.ok) return 50;
  const data = await res.json();
  const d = data?.d ?? data;
  const daily = typeof d?.DailyQuota === 'number' ? d.DailyQuota : 50;
  const monthly = typeof d?.MonthlyQuota === 'number' ? d.MonthlyQuota : daily;
  return Math.max(0, Math.min(daily, monthly));
}

async function main() {
  loadEnvLocal();
  const apiKey = process.env.BING_WEBMASTER_API_KEY;
  if (!apiKey) {
    throw new Error('BING_WEBMASTER_API_KEY missing in .env.local or environment');
  }

  const remainingQuota = await getRemainingQuota(apiKey);
  if (remainingQuota === 0) {
    console.log('Bing daily/monthly URL submission quota is 0 remaining today.');
    return;
  }

  const sitemapRes = await fetch(SITEMAP_URL);
  if (!sitemapRes.ok) {
    throw new Error(`Failed to fetch ${SITEMAP_URL} (${sitemapRes.status})`);
  }

  const xml = await sitemapRes.text();
  const sitemapUrls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
  if (sitemapUrls.length === 0) {
    throw new Error('No <loc> URLs found in sitemap.xml');
  }

  const priorityFullUrls = PRIORITY_PATHS.map((p) => `${HOST}${p}`).filter((u) =>
    sitemapUrls.includes(u)
  );
  const restUrls = sitemapUrls.filter((u) => !priorityFullUrls.includes(u));
  const orderedUrls = [...priorityFullUrls, ...restUrls];

  const batch = orderedUrls.slice(0, Math.min(remainingQuota, 100));
  const endpoint = `https://ssl.bing.com/webmaster/api.svc/json/SubmitUrlbatch?apikey=${encodeURIComponent(apiKey)}`;

  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({
      siteUrl: `${HOST}/`,
      urlList: batch,
    }),
  });

  const text = await res.text();
  console.log(
    `Bing SubmitUrlbatch status: ${res.status} | Quota remaining before call: ${remainingQuota} | URLs sent: ${batch.length}`
  );
  if (text) console.log('Response:', text);

  if (!res.ok) {
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : err);
  process.exit(1);
});

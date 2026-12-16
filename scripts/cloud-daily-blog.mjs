import fs from 'node:fs';
import path from 'node:path';

const BLOG_FILE = path.resolve(process.cwd(), 'src/lib/blog-posts.ts');
const CALENDAR_FILE = path.resolve(process.cwd(), 'state/content_calendar.csv');
const KEYWORDS_FILE = path.resolve(process.cwd(), 'state/keywords.csv');

const VALID_IMAGES = [
  '/images/services/website-development-card.jpg',
  '/images/services/local-seo-google-maps-card.jpg',
  '/images/services/performance-marketing-card.jpg',
  '/images/services/custom-crm-whatsapp-card.jpg',
  '/images/services/ecommerce-storefront.jpg',
  '/images/services/system-design.jpg',
  '/images/services/marketplace-buybox.jpg',
];

const VALID_CTA_PATHS = new Set([
  '/our-services',
  '/start/website-development',
  '/start/shopify-ecommerce',
  '/start/crm-development',
  '/start/custom-web-apps',
  '/start/seo',
  '/start/google-business-profile',
  '/start/performance-marketing',
  '/start/marketplace-management',
  '/start/sales-funnels',
  '/start/makhana-website',
  '/projects',
  '/contact-us/call',
  '/tools/roi-calculator',
]);

function getTodayIst() {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date());
}

function stripEmDashes(value) {
  if (typeof value === 'string') {
    return value.replace(/\u2014/g, ' - ').replace(/\u2013/g, '-');
  }
  if (Array.isArray(value)) return value.map(stripEmDashes);
  if (value && typeof value === 'object') {
    const out = {};
    for (const [k, v] of Object.entries(value)) {
      out[k] = stripEmDashes(v);
    }
    return out;
  }
  return value;
}

function clampString(str, maxLen) {
  const s = String(str || '').trim();
  return s.length <= maxLen ? s : `${s.slice(0, maxLen - 3).trim()}...`;
}

function csvEscape(str) {
  const s = String(str || '').replace(/"/g, '""');
  return `"${s}"`;
}

async function main() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.log('GEMINI_API_KEY not set; skipping cloud daily blog generation.');
    return;
  }

  const today = getTodayIst();
  const blogSource = fs.readFileSync(BLOG_FILE, 'utf8');

  if (blogSource.includes(`publishedDate: "${today}"`) || blogSource.includes(`"publishedDate": "${today}"`)) {
    console.log(`Blog post for ${today} already exists. Skipping generation.`);
    return;
  }

  const existingSlugs = [...blogSource.matchAll(/slug:\s*["']([^"']+)["']/g)].map((m) => m[1]);
  const keywordsRaw = fs.existsSync(KEYWORDS_FILE) ? fs.readFileSync(KEYWORDS_FILE, 'utf8') : '';
  const keywordLines = keywordsRaw.split(/\r?\n/).slice(0, 120).join('\n');

  const gscQueriesFile = path.resolve(process.cwd(), 'data/gsc-queries.csv');
  const gscQueriesRaw = fs.existsSync(gscQueriesFile)
    ? fs.readFileSync(gscQueriesFile, 'utf8').split(/\r?\n/).slice(0, 45).join('\n')
    : 'Not available';

  const prompt = `You are the Senior Technical SEO & GEO Content Strategist for Vine B Digital (vinebdigital.com), an MSME-registered (UDYAM-UP-29-0208780) full-service digital engineering and growth agency in Ghaziabad, Delhi NCR founded by Neeraj Kumar.

Generate ONE original, high-intent B2B/D2C blog post JSON object for today (${today}) targeting Delhi NCR / India buyers.

STRICT RULES:
1. NEVER duplicate any existing slug: ${existingSlugs.join(', ')}.
2. NEVER use Unicode em-dash (\u2014) or en-dash (\u2013). Use commas, colons, or standard hyphens (-).
3. NEVER use "cheap", "affordable", "low cost", "under 15000", or fake "3-10x" multipliers.
4. NEVER invent client names, case studies, or unverified metrics. Only cite Vine B Digital's real entry pricing: Website Development (from Rs 14,999), Shopify/E-Commerce (from Rs 24,999), Custom CRM (from Rs 25,000), Custom Web Apps (from Rs 45,000+), SEO & GBP Retainers (from Rs 9,999/month), Performance Marketing (from Rs 12,000/month).
5. "seoTitle" MUST be <= 50 characters. "description" MUST be 130 to 152 characters.
6. "image" MUST be one of: ${VALID_IMAGES.join(', ')}.
7. "ctaLinks" must contain 2 to 3 items whose "href" is strictly from: ${[...VALID_CTA_PATHS].join(', ')}.
8. Include 4 to 5 practical "sections" (with bullets and at least 1 comparison table) and 3 to 4 "faqs".
9. "author" MUST be "Neeraj Kumar, Founder at Vine B Digital".
10. "publishedDate" MUST be "${today}".

Live Google Search Console (GSC) Queries (PRIORITIZE boosting Pos 4-40 quick-win or newly-indexed commercial queries with zero or few dedicated posts, such as Ghaziabad/Noida/Delhi agency, Shopify development/SEO, Next.js migration, or SEO retainer queries):
${gscQueriesRaw}

Reference keywords list (pick the highest-priority uncovered BOFU keyword, score 50.0 / 37.5 first, or a topic that directly reinforces the live GSC queries above):
${keywordLines}

Return ONLY valid JSON matching this shape:
{
  "slug": "kebab-case-slug",
  "title": "Full Article Title",
  "seoTitle": "Short SEO Title <= 50 chars",
  "description": "130-152 char meta description",
  "category": "Category Name",
  "readTime": "9 min read",
  "publishedDate": "${today}",
  "market": "Delhi NCR & Pan-India",
  "image": "/images/services/website-development-card.jpg",
  "featured": true,
  "author": "Neeraj Kumar, Founder at Vine B Digital",
  "lead": "45-60 word direct BLUF answer",
  "sections": [
    {
      "heading": "Section heading",
      "body": "Paragraph text",
      "paragraphs": ["Optional extra paragraph"],
      "bullets": ["Bullet 1", "Bullet 2"],
      "table": { "headers": ["Col 1", "Col 2"], "rows": [["A", "B"]] }
    }
  ],
  "faqs": [
    { "question": "Question?", "answer": "Direct factual answer." }
  ],
  "sources": [
    { "label": "Vine B Digital Services", "url": "https://vinebdigital.com/our-services" }
  ],
  "ctaLinks": [
    { "label": "View INR Pricing", "href": "/our-services" },
    { "label": "Book 45-Min Strategy Call", "href": "/contact-us/call" }
  ],
  "takeaway": "Concise 1-sentence takeaway."
}`;

  const callModel = async (model) => {
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;
    return fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          responseMimeType: 'application/json',
          temperature: 0.4,
        },
      }),
    });
  };

  let res = await callModel(process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite');
  if (res.status === 404) {
    const listRes = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(apiKey)}`
    );
    if (listRes.ok) {
      const listData = await listRes.json();
      const found = (listData.models || []).find(
        (m) =>
          m.name &&
          m.name.includes('flash') &&
          Array.isArray(m.supportedGenerationMethods) &&
          m.supportedGenerationMethods.includes('generateContent')
      );
      if (found?.name) {
        res = await callModel(found.name.replace(/^models\//, ''));
      }
    }
  }

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Gemini API error (${res.status}): ${errText}`);
  }

  const data = await res.json();
  const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!rawText) {
    throw new Error('Gemini API returned empty content.');
  }

  let entry = stripEmDashes(JSON.parse(rawText));

  // Normalize & validate required fields
  entry.slug = String(entry.slug || '')
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/^-|-$/g, '');

  if (!entry.slug || existingSlugs.includes(entry.slug)) {
    throw new Error(`Invalid or duplicate slug generated: ${entry.slug}`);
  }

  entry.seoTitle = clampString(entry.seoTitle || entry.title, 52);
  entry.description = clampString(entry.description, 154);
  entry.publishedDate = today;
  entry.author = 'Neeraj Kumar, Founder at Vine B Digital';
  entry.featured = true;
  if (!VALID_IMAGES.includes(entry.image)) {
    entry.image = VALID_IMAGES[0];
  }
  if (Array.isArray(entry.ctaLinks)) {
    entry.ctaLinks = entry.ctaLinks.filter((c) => c && VALID_CTA_PATHS.has(c.href));
  }
  if (!entry.ctaLinks || entry.ctaLinks.length === 0) {
    entry.ctaLinks = [
      { label: 'View Transparent INR Pricing', href: '/our-services' },
      { label: 'Book 45-Min Strategy Call', href: '/contact-us/call' },
    ];
  }

  const marker = 'export const BLOG_POSTS: BlogPostEntry[] = [';
  const idx = blogSource.indexOf(marker);
  if (idx === -1) {
    throw new Error('Could not find BLOG_POSTS array marker in src/lib/blog-posts.ts');
  }

  const serialized = JSON.stringify(entry, null, 2)
    .split('\n')
    .map((line) => `  ${line}`)
    .join('\n');

  const updatedBlogSource =
    blogSource.slice(0, idx + marker.length) +
    `\n${serialized},` +
    blogSource.slice(idx + marker.length);

  fs.writeFileSync(BLOG_FILE, updatedBlogSource, 'utf8');

  // Append to state/content_calendar.csv
  if (fs.existsSync(CALENDAR_FILE)) {
    const calRaw = fs.readFileSync(CALENDAR_FILE, 'utf8').trimEnd();
    const lines = calRaw.split(/\r?\n/);
    const lastLine = lines[lines.length - 1] || '';
    const lastId = parseInt((lastLine.split(',')[0] || '0').trim(), 10) || lines.length;
    const nextId = lastId + 1;
    const newRow = [
      nextId,
      today,
      csvEscape(entry.title),
      'commercial',
      csvEscape(entry.category),
      'blog',
      'published',
      csvEscape(`Cloud autopilot published via Gemini API`),
      'Neeraj Kumar',
      'founder',
      `https://vinebdigital.com/blog/${entry.slug}`,
    ].join(',');
    fs.writeFileSync(CALENDAR_FILE, `${calRaw}\n${newRow}\n`, 'utf8');
  }

  console.log(`Generated and staged blog post: https://vinebdigital.com/blog/${entry.slug}`);
  if (process.env.GITHUB_OUTPUT) {
    fs.appendFileSync(process.env.GITHUB_OUTPUT, `new_blog_path=/blog/${entry.slug}\n`);
  }
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : err);
  process.exit(1);
});

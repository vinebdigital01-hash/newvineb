import fs from 'node:fs';
import path from 'node:path';

const BLOG_FILE = path.resolve(process.cwd(), 'src/lib/blog-posts.ts');
const CALENDAR_FILE = path.resolve(process.cwd(), 'state/content_calendar.csv');
const KEYWORD_MAP_FILE = path.resolve(process.cwd(), 'state/keyword-map.csv');
const KEYWORDS_FILE = path.resolve(process.cwd(), 'state/keywords.csv');
const GSC_QUERIES_FILE = path.resolve(process.cwd(), 'data/gsc-queries.csv');
const APP_MARKETING_DIR = path.resolve(process.cwd(), 'src/app/(marketing)');

const VALID_IMAGES = [
  '/images/services/website-development-card.jpg',
  '/images/services/local-seo-google-maps-card.jpg',
  '/images/services/performance-marketing-card.jpg',
  '/images/services/custom-crm-whatsapp-card.jpg',
  '/images/services/ecommerce-storefront.jpg',
  '/images/services/system-design.jpg',
  '/images/services/marketplace-buybox.jpg',
];

const CANDIDATE_CTA_PATHS = [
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
  '/start/medical-store-website',
  '/start/immigration-consultant-website',
  '/start/coaching-institute-website',
  '/start/clinic-website',
  '/locations/ghaziabad',
  '/locations/chandigarh',
  '/projects',
  '/contact-us/call',
  '/tools/roi-calculator',
  '/tools/flipkart-settlement-calculator',
  '/tools/meesho-profit-calculator',
];

// Head commercial/city queries belong on /, /locations/*, or /start/* pages.
// Blocking them prevents blog cannibalization and scaled-content spam risk.
const RESERVED_HEAD_PATTERNS = [
  /^digital\s+marketing\s+(agency|company|services?)(\s+in)?(\s+(ghaziabad|noida|delhi|ncr|delhi\s*ncr|gurugram|faridabad|chandigarh|mohali|india))?$/i,
  /^(best\s+)?seo\s+(agency|company|services?)(\s+in)?(\s+(ghaziabad|noida|delhi|ncr|delhi\s*ncr|gurugram|faridabad|chandigarh|mohali))?$/i,
  /^(best\s+)?website\s+(design|designing|development)\s+(agency|company)(\s+in)?(\s+(ghaziabad|noida|delhi|ncr|delhi\s*ncr|gurugram|faridabad|chandigarh|mohali))?$/i,
  /^(best\s+)?shopify\s+(development\s+agency|developer|expert)(\s+in)?(\s+(delhi|noida|gurugram|chandigarh|mohali|ghaziabad|india))?$/i,
  /^(vineb|vine\s*b|cuberro|skchevron|dutiheritage|149\s+w\s+28th)/i,
  /^near\s+digital\s+marketing/i,
  /^check\s+deeply$/i,
  /^ad\s+agency$/i,
];

const RESEARCH_SEEDS_IN = [
  'salon website design',
  'restaurant qr menu',
  'dry fruits online',
  'website design chandigarh',
  'meesho seller charges',
  'flipkart seller fees',
  'immigration website',
  'clinic website design',
  'coaching website',
  'factory website',
  'medical store website',
  'whatsapp business api',
];

const SUGGEST_NOISE_RE = /\b(song|lyrics|login|app|download|course|free\s*template|pdf|apk|crack|mod|portal\s*login|meaning|wiki)\b/i;

const STOP_WORDS = new Set([
  'the', 'and', 'for', 'with', 'your', 'from', 'that', 'this', 'how', 'what',
  'best', 'guide', 'india', 'delhi', 'ncr', '2026', '2027', 'kaise', 'kare',
  'banaye', 'mein', 'aata', 'hai', 'kitna', 'into', 'complete', 'online',
]);

function getTodayIst() {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date());
}

function getValidCtaPaths() {
  const knowledgeFile = path.resolve(process.cwd(), 'src/lib/agency-knowledge.ts');
  const knowledgeRaw = fs.existsSync(knowledgeFile) ? fs.readFileSync(knowledgeFile, 'utf8') : '';
  const serviceSlugs = new Set(
    [...knowledgeRaw.matchAll(/slug:\s*['"]([a-z0-9-]+)['"]/g)].map((m) => m[1])
  );
  return CANDIDATE_CTA_PATHS.filter((routePath) => {
    if (routePath === '/our-services' || routePath === '/projects' || routePath === '/contact-us/call') {
      return true;
    }
    const clean = routePath.replace(/^\//, '');
    const directPage = path.join(APP_MARKETING_DIR, clean, 'page.tsx');
    if (fs.existsSync(directPage)) return true;
    if (clean.startsWith('start/')) {
      const slug = clean.slice('start/'.length);
      return serviceSlugs.has(slug);
    }
    return false;
  });
}

function parseCsvLine(line) {
  const out = [];
  let cur = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i += 1) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        cur += '"';
        i += 1;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === ',' && !inQuotes) {
      out.push(cur.trim());
      cur = '';
    } else {
      cur += ch;
    }
  }
  out.push(cur.trim());
  return out;
}

function tokenize(str) {
  return new Set(
    String(str || '')
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, ' ')
      .split(/[\s-]+/)
      .filter((t) => t.length >= 3 && !STOP_WORDS.has(t))
  );
}

function tokenOverlapRatio(a, b) {
  const ta = tokenize(a);
  const tb = tokenize(b);
  if (ta.size === 0 || tb.size === 0) return 0;
  let shared = 0;
  for (const tok of ta) {
    if (tb.has(tok)) shared += 1;
  }
  return shared / Math.min(ta.size, tb.size);
}

function isReservedHeadQuery(query) {
  const q = String(query || '').replace(/^"+|"+$/g, '').trim();
  if (!q || q.length < 4) return true;
  return RESERVED_HEAD_PATTERNS.some((re) => re.test(q));
}

function isAlreadyCovered(candidate, existingSlugs, existingTitles) {
  const normCand = String(candidate || '').toLowerCase();
  for (const slug of existingSlugs) {
    if (tokenOverlapRatio(normCand, slug) >= 0.7) return true;
  }
  for (const title of existingTitles) {
    if (tokenOverlapRatio(normCand, title) >= 0.7) return true;
  }
  return false;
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

async function fetchGoogleSuggestIN(seed) {
  const url = `https://suggestqueries.google.com/complete/search?client=firefox&gl=in&hl=en&q=${encodeURIComponent(seed)}`;
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 6000);
    const res = await fetch(url, {
      signal: controller.signal,
      headers: { 'User-Agent': 'Mozilla/5.0' },
    });
    clearTimeout(timer);
    if (!res.ok) return [];
    const data = await res.json();
    return Array.isArray(data?.[1]) ? data[1].map(String) : [];
  } catch {
    return [];
  }
}

function loadKeywordMapCandidates(existingSlugs, existingTitles) {
  if (!fs.existsSync(KEYWORD_MAP_FILE)) return [];
  const raw = fs.readFileSync(KEYWORD_MAP_FILE, 'utf8').replace(/^\uFEFF/, '');
  const lines = raw.split(/\r?\n/).filter((l) => l.trim());
  if (lines.length < 2) return [];
  const headers = parseCsvLine(lines[0]).map((h) => h.toLowerCase());
  const iKw = headers.findIndex((h) => h === 'keyword');
  const iPrio = headers.findIndex((h) => h === 'priority');
  const iSweet = headers.findIndex((h) => h.includes('sweet spot'));
  const iTarget = headers.findIndex((h) => h.includes('target page'));
  const iStatus = headers.findIndex((h) => h.includes('page status'));
  const iMarket = headers.findIndex((h) => h === 'market');
  const iCluster = headers.findIndex((h) => h === 'cluster');

  const items = [];
  for (let i = 1; i < lines.length; i += 1) {
    const cols = parseCsvLine(lines[i]);
    const kw = (cols[iKw] || '').trim();
    const prio = (cols[iPrio] || 'P3').trim();
    const sweet = (cols[iSweet] || '').trim().toLowerCase() === 'yes';
    const target = (cols[iTarget] || '').trim();
    const status = (cols[iStatus] || '').trim().toLowerCase();
    if (!kw || isReservedHeadQuery(kw)) continue;
    // Only queue blog gaps (New blog post / To write) or uncovered P1/P2 sweet spots
    const isBlogGap = target.toLowerCase().includes('new blog') || status.includes('to write');
    if (!isBlogGap) continue;
    if (isAlreadyCovered(kw, existingSlugs, existingTitles)) continue;

    let score = prio === 'P1' ? 100 : prio === 'P2' ? 70 : 40;
    if (sweet) score += 30;
    items.push({
      query: kw,
      source: `keyword-map.csv (${prio}${sweet ? ', Sweet Spot' : ''}, To write)`,
      market: cols[iMarket] || 'India',
      cluster: cols[iCluster] || 'Growth',
      score,
    });
  }
  return items.sort((a, b) => b.score - a.score);
}

function loadGscCandidates(existingSlugs, existingTitles) {
  if (!fs.existsSync(GSC_QUERIES_FILE)) return [];
  const raw = fs.readFileSync(GSC_QUERIES_FILE, 'utf8').replace(/^\uFEFF/, '');
  const lines = raw.split(/\r?\n/).filter((l) => l.trim());
  if (lines.length < 2) return [];
  const out = [];
  for (let i = 1; i < lines.length; i += 1) {
    const cols = parseCsvLine(lines[i]);
    const query = (cols[0] || '').replace(/^"+|"+$/g, '').trim();
    const clicks = Number(cols[1] || 0);
    const impressions = Number(cols[2] || 0);
    const position = Number(cols[4] || 100);
    if (!query || isReservedHeadQuery(query)) continue;
    if (impressions < 1) continue;
    if (isAlreadyCovered(query, existingSlugs, existingTitles)) continue;
    // Favor informational / niche / long-tail queries in striking distance (Pos 5-90)
    const score =
      (position >= 5 && position <= 30 ? 45 : 25) +
      Math.min(30, impressions * 5) +
      clicks * 10;
    out.push({
      query,
      source: `GSC (${impressions} imp, ${clicks} clicks, Pos ${position})`,
      market: 'India / NCR',
      cluster: 'GSC Demand',
      score,
    });
  }
  return out.sort((a, b) => b.score - a.score).slice(0, 12);
}

async function discoverLiveDemand(existingSlugs, existingTitles) {
  const mapCandidates = loadKeywordMapCandidates(existingSlugs, existingTitles);
  const gscCandidates = loadGscCandidates(existingSlugs, existingTitles);

  // Rotate 4 seeds daily so every niche gets real Google India Autocomplete checks
  const dayOfYear = Math.floor(
    (Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000
  );
  const pickedSeeds = [];
  for (let i = 0; i < 4; i += 1) {
    pickedSeeds.push(RESEARCH_SEEDS_IN[(dayOfYear + i * 3) % RESEARCH_SEEDS_IN.length]);
  }
  if (mapCandidates[0]?.query) {
    pickedSeeds.unshift(mapCandidates[0].query);
  }

  const suggestResults = [];
  for (const seed of [...new Set(pickedSeeds)].slice(0, 5)) {
    const suggestions = await fetchGoogleSuggestIN(seed);
    for (const s of suggestions.slice(0, 6)) {
      if (SUGGEST_NOISE_RE.test(s)) continue;
      if (isReservedHeadQuery(s)) continue;
      if (isAlreadyCovered(s, existingSlugs, existingTitles)) continue;
      suggestResults.push({
        query: s,
        source: `Google Suggest IN (seed: "${seed}")`,
        market: 'India',
        cluster: 'Live Search Demand',
        score: 55,
      });
    }
  }

  // Deduplicate by lowercase query
  const seen = new Set();
  const merged = [...mapCandidates, ...gscCandidates, ...suggestResults].filter((item) => {
    const key = item.query.toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });

  return {
    seedsChecked: [...new Set(pickedSeeds)].slice(0, 5),
    topCandidate: merged[0] || null,
    candidates: merged.slice(0, 15),
    suggestCount: suggestResults.length,
    mapGapCount: mapCandidates.length,
    gscCount: gscCandidates.length,
  };
}

function validateGeneratedEntry(entry, existingSlugs, existingTitles, validCtaPaths) {
  const errors = [];
  const rawBlob = JSON.stringify(entry);
  if (/[\u2014\u2013]/.test(rawBlob)) errors.push('Contains em/en dash');
  const banned = [
    /\bcheap\b/i,
    /\baffordable\b/i,
    /\blow\s*cost\b/i,
    /\bunder\s*(rs\.?|₹)?\s*15,?000\b/i,
    /\bfsda\s+approved\b/i,
    /\b4\.[89]\s*\/\s*5\b/i,
    /\b230\s+reviews?\b/i,
    /\bguaranteed\s+#?1\b/i,
    /\b[3-9]x\s*(to\s*10x)?\s*(roas|roi|revenue)\b/i,
  ];
  for (const re of banned) {
    if (re.test(rawBlob)) errors.push(`Contains prohibited claim matching ${re}`);
  }
  if (!entry.slug || existingSlugs.includes(entry.slug)) {
    errors.push(`Duplicate or empty slug: ${entry.slug}`);
  }
  if (isReservedHeadQuery(entry.title)) {
    errors.push(`Title targets reserved head/city page query: ${entry.title}`);
  }
  if (isAlreadyCovered(entry.title, existingSlugs, existingTitles)) {
    errors.push(`Title overlaps heavily with an existing blog post: ${entry.title}`);
  }
  if (!Array.isArray(entry.sections) || entry.sections.length < 3) {
    errors.push('Fewer than 3 sections');
  }
  const hasTable = (entry.sections || []).some(
    (s) => s && s.table && Array.isArray(s.table.rows) && s.table.rows.length > 0
  );
  if (!hasTable) errors.push('Missing comparison/data table');
  if (!Array.isArray(entry.faqs) || entry.faqs.length < 3) {
    errors.push('Fewer than 3 FAQs');
  }
  if (Array.isArray(entry.ctaLinks)) {
    entry.ctaLinks = entry.ctaLinks.filter((c) => c && validCtaPaths.includes(c.href));
  }
  return errors;
}

async function callGemini(apiKey, prompt, { jsonMode = true, useSearch = false } = {}) {
  const invoke = async (model) => {
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;
    const body = {
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: jsonMode ? 0.35 : 0.2,
        ...(jsonMode ? { responseMimeType: 'application/json' } : {}),
      },
      ...(useSearch ? { tools: [{ google_search: {} }] } : {}),
    };
    return fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
  };

  let res = await invoke(process.env.GEMINI_MODEL || 'gemini-2.5-flash');
  if (res.status === 404 || res.status === 400) {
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
        res = await invoke(found.name.replace(/^models\//, ''));
      }
    }
  }
  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Gemini API error (${res.status}): ${errText.slice(0, 300)}`);
  }
  const data = await res.json();
  return data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
}

async function main() {
  const dryRun = process.argv.includes('--dry-run');
  const today = getTodayIst();
  const blogSource = fs.readFileSync(BLOG_FILE, 'utf8');

  if (!dryRun && (blogSource.includes(`publishedDate: "${today}"`) || blogSource.includes(`"publishedDate": "${today}"`))) {
    console.log(`Blog post for ${today} already exists. Skipping generation.`);
    return;
  }

  const existingSlugs = [...blogSource.matchAll(/["']?slug["']?:\s*["']([^"']+)["']/g)].map((m) => m[1]);
  const existingTitles = [...blogSource.matchAll(/["']?title["']?:\s*["']([^"']+)["']/g)].map((m) => m[1]);
  const validCtaPaths = getValidCtaPaths();

  const demand = await discoverLiveDemand(existingSlugs, existingTitles);
  console.log('Demand research summary:', JSON.stringify({
    date: today,
    seedsChecked: demand.seedsChecked,
    mapGapCount: demand.mapGapCount,
    gscCount: demand.gscCount,
    suggestCount: demand.suggestCount,
    topCandidate: demand.topCandidate,
    previewTop5: demand.candidates.slice(0, 5),
    validCtaPathsCount: validCtaPaths.length,
  }, null, 2));

  if (dryRun) {
    console.log('Dry run complete. No files written.');
    return;
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.log('GEMINI_API_KEY not set; skipping cloud daily blog generation.');
    return;
  }

  if (!demand.topCandidate) {
    console.log('No uncovered non-cannibalizing search demand candidate found today. Skipping.');
    return;
  }

  const keywordsRaw = fs.existsSync(KEYWORDS_FILE) ? fs.readFileSync(KEYWORDS_FILE, 'utf8') : '';
  const candidateLines = demand.candidates
    .map((c, i) => `${i + 1}. "${c.query}" [Source: ${c.source} | Market: ${c.market}]`)
    .join('\n');

  // Optional live web research grounding pass (gracefully skipped if tool disabled on model)
  let webFacts = 'Live search grounding unavailable; rely strictly on verified Vine B Digital facts and cautious non-fabricated Indian market guidance.';
  try {
    const researched = await callGemini(
      apiKey,
      `Research what Indian buyers actually search for and current 2026 facts/pricing ranges/rules for: "${demand.topCandidate.query}". Return concise bullet points with zero invented statistics. Never mention "FSDA approved".`,
      { jsonMode: false, useSearch: true }
    );
    if (researched && researched.trim().length > 40) {
      webFacts = researched.trim().slice(0, 2200);
    }
  } catch (err) {
    console.warn('Google Search grounding step skipped:', err instanceof Error ? err.message : err);
  }

  const prompt = `You are the Senior Technical SEO & GEO Content Strategist for Vine B Digital (vinebdigital.com), an MSME-registered (UDYAM-UP-29-0208780) digital engineering and growth agency in Patel Nagar 2nd, Ghaziabad, Delhi NCR founded by Neeraj Kumar.

Generate ONE original, high-intent, genuinely useful blog post JSON object for today (${today}) based strictly on REAL verified search demand below.

TARGET DEMAND CANDIDATE (PRIMARY):
"${demand.topCandidate.query}" (${demand.topCandidate.source})

Other live demand signals for supporting H2/H3/FAQ coverage:
${candidateLines}

Verified current web research notes (use cautiously; do not invent stats):
${webFacts}

Additional keyword reference (never target head city-agency terms):
${keywordsRaw.split(/\r?\n/).slice(0, 40).join('\n')}

STRICT ANTI-CANNIBALIZATION & QUALITY RULES:
1. NEVER write a generic "digital marketing agency in ghaziabad", "seo company in ghaziabad", "website design company in ghaziabad", or "digital marketing agency delhi ncr" post. Those belong on / and /locations/*.
2. NEVER duplicate any existing slug (${existingSlugs.join(', ')}) or closely repeat an existing article title.
3. NEVER use Unicode em-dash (\u2014) or en-dash (\u2013). Use commas, colons, or hyphens (-).
4. NEVER say "cheap", "affordable", "low cost", "under 15000", "FSDA approved", "4.8 / 5", "4.9 / 5", "230 reviews", "guaranteed #1", or fake multipliers ("3x-10x ROAS").
5. Only cite Vine B Digital's real entry pricing: Website Development (from Rs 14,999), Shopify/E-Commerce (from Rs 24,999), Custom CRM (from Rs 25,000), Custom Web Apps (from Rs 45,000+), SEO & GBP Retainers (from Rs 9,999/month), Performance Marketing (from Rs 12,000/month), Marketplace Management (from Rs 9,999/month).
6. Use crisp, practical Indian/Hinglish-friendly wording where natural for India seller/SMB searches (zero AI fluff).
7. "seoTitle" MUST be <= 50 characters. "description" MUST be 130 to 152 characters.
8. "image" MUST be one of: ${VALID_IMAGES.join(', ')}.
9. "ctaLinks" must contain 2 to 3 items strictly from: ${validCtaPaths.join(', ')}.
10. Include 4 to 5 practical "sections" (with bullets and at least 1 real comparison/checklist table) and 4 "faqs".
11. "author" MUST be "Neeraj Kumar, Founder at Vine B Digital".
12. "publishedDate" MUST be "${today}".

Return ONLY valid JSON matching:
{
  "slug": "kebab-case-slug",
  "title": "Full Article Title",
  "seoTitle": "Short SEO Title <= 50 chars",
  "description": "130-152 char meta description",
  "category": "Category Name",
  "readTime": "8 min read",
  "publishedDate": "${today}",
  "market": "${demand.topCandidate.market}",
  "image": "/images/services/website-development-card.jpg",
  "featured": true,
  "author": "Neeraj Kumar, Founder at Vine B Digital",
  "demandEvidence": "${demand.topCandidate.source}",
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
    { "label": "Book Strategy Call", "href": "/contact-us/call" }
  ],
  "takeaway": "Concise 1-sentence takeaway."
}`;

  const rawText = await callGemini(apiKey, prompt, { jsonMode: true, useSearch: false });
  if (!rawText) {
    throw new Error('Gemini API returned empty content.');
  }

  let entry = stripEmDashes(JSON.parse(rawText));
  const demandEvidence = String(entry.demandEvidence || demand.topCandidate.source);
  delete entry.demandEvidence;

  entry.slug = String(entry.slug || '')
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/^-|-$/g, '');
  entry.seoTitle = clampString(entry.seoTitle || entry.title, 50);
  entry.description = clampString(entry.description, 152);
  entry.publishedDate = today;
  entry.author = 'Neeraj Kumar, Founder at Vine B Digital';
  entry.featured = true;
  if (!VALID_IMAGES.includes(entry.image)) {
    entry.image = VALID_IMAGES[0];
  }

  const gateErrors = validateGeneratedEntry(entry, existingSlugs, existingTitles, validCtaPaths);
  if (gateErrors.length > 0) {
    throw new Error(`Quality/anti-cannibalization gate failed: ${gateErrors.join('; ')}`);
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
      csvEscape(`Auto-researched demand: ${demandEvidence}`),
      'Neeraj Kumar',
      'founder',
      `https://vinebdigital.com/blog/${entry.slug}`,
    ].join(',');
    fs.writeFileSync(CALENDAR_FILE, `${calRaw}\n${newRow}\n`, 'utf8');
  }

  console.log(`Published demand-researched blog: https://vinebdigital.com/blog/${entry.slug}`);
  console.log(`Demand evidence: ${demandEvidence}`);
  if (process.env.GITHUB_OUTPUT) {
    fs.appendFileSync(process.env.GITHUB_OUTPUT, `new_blog_path=/blog/${entry.slug}\n`);
  }
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : err);
  process.exit(1);
});

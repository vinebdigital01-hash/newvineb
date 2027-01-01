import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

const WORKSPACE_ROOT = path.resolve(import.meta.dirname, '..');
const DATA_DIR = path.join(WORKSPACE_ROOT, 'data');

/**
 * Loads key=value pairs from .env.local without overwriting already-set process.env variables.
 */
function loadEnvLocal() {
  const envPath = path.join(WORKSPACE_ROOT, '.env.local');
  if (!fs.existsSync(envPath)) return;

  const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const eqIdx = line.indexOf('=');
    if (eqIdx === -1) continue;
    const key = line.slice(0, eqIdx).trim();
    let val = line.slice(eqIdx + 1).trim();
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    }
    if (key && process.env[key] === undefined) {
      process.env[key] = val;
    }
  }
}

/**
 * Base64url-encodes a string or Buffer for Google OAuth2 JWT assertions.
 */
function base64UrlEncode(input) {
  return Buffer.from(input)
    .toString('base64')
    .replace(/=/g, '')
    .replace(/\+/g, '-')
    .replace(/\//g, '_');
}

/**
 * Exchanges a Google Cloud Service Account JSON key for a read-only OAuth2 access token.
 */
async function getAccessToken(serviceAccount, scopes) {
  const now = Math.floor(Date.now() / 1000);
  const header = base64UrlEncode(JSON.stringify({ alg: 'RS256', typ: 'JWT' }));
  const claimSet = base64UrlEncode(
    JSON.stringify({
      iss: serviceAccount.client_email,
      scope: scopes.join(' '),
      aud: 'https://oauth2.googleapis.com/token',
      exp: now + 3600,
      iat: now,
    })
  );

  const unsignedJwt = `${header}.${claimSet}`;
  const signer = crypto.createSign('RSA-SHA256');
  signer.update(unsignedJwt);
  signer.end();
  const signature = base64UrlEncode(signer.sign(serviceAccount.private_key));
  const assertion = `${unsignedJwt}.${signature}`;

  const body = new URLSearchParams({
    grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
    assertion,
  });

  const res = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: body.toString(),
  });

  const json = await res.json();
  if (!res.ok || !json.access_token) {
    throw new Error(`OAuth token exchange failed (${res.status}): ${JSON.stringify(json)}`);
  }
  return json.access_token;
}

/**
 * Formats a Date offset in days from today as YYYY-MM-DD (UTC).
 */
function formatIsoDateOffset(daysOffset) {
  const d = new Date();
  d.setUTCDate(d.getUTCDate() + daysOffset);
  return d.toISOString().slice(0, 10);
}

/**
 * Escapes a single CSV cell per RFC 4180.
 */
function csvCell(value) {
  const str = String(value ?? '');
  if (/[",\r\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

/**
 * Writes rows of objects to a UTF-8 CSV file with headers.
 */
function writeCsv(filePath, headers, rows) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  const lines = [headers.join(',')];
  for (const row of rows) {
    lines.push(headers.map((h) => csvCell(row[h])).join(','));
  }
  fs.writeFileSync(filePath, `${lines.join('\n')}\n`, 'utf8');
}

/**
 * Calls a Google REST API endpoint and parses the JSON response.
 */
async function googleApi(url, accessToken, options = {}) {
  const res = await fetch(url, {
    ...options,
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
  });
  const text = await res.text();
  let data = {};
  try {
    data = text ? JSON.parse(text) : {};
  } catch {
    data = { raw: text };
  }
  return { ok: res.ok, status: res.status, data };
}

/**
 * Fetches last-28-day Search Console query, page, and query-page metrics into /data/.
 */
async function fetchGscData(accessToken, sourceDate) {
  const sitesRes = await googleApi('https://www.googleapis.com/webmasters/v3/sites', accessToken);
  if (!sitesRes.ok) {
    return {
      ok: false,
      error: `GSC sites.list failed (${sitesRes.status}): ${JSON.stringify(sitesRes.data?.error || sitesRes.data)}`,
    };
  }

  const entries = sitesRes.data.siteEntry || [];
  if (entries.length === 0) {
    return {
      ok: false,
      error:
        'GSC connected cleanly, but 0 properties are shared with this service account email yet.',
    };
  }

  const preferredOrder = [
    process.env.GSC_SITE_URL,
    'sc-domain:vinebdigital.com',
    'https://vinebdigital.com/',
    'https://www.vinebdigital.com/',
  ].filter(Boolean);

  const selectedSite =
    preferredOrder.find((url) => entries.some((e) => e.siteUrl === url)) || entries[0].siteUrl;

  const endDate = formatIsoDateOffset(-2);
  const startDate = formatIsoDateOffset(-30);
  const encodedSite = encodeURIComponent(selectedSite);
  const endpoint = `https://www.googleapis.com/webmasters/v3/sites/${encodedSite}/searchAnalytics/query`;

  const queryConfigs = [
    { file: 'gsc-queries.csv', dimensions: ['query'], rowLimit: 500 },
    { file: 'gsc-pages.csv', dimensions: ['page'], rowLimit: 500 },
    { file: 'gsc-query-pages.csv', dimensions: ['query', 'page'], rowLimit: 500 },
  ];

  const counts = {};
  for (const cfg of queryConfigs) {
    const res = await googleApi(endpoint, accessToken, {
      method: 'POST',
      body: JSON.stringify({
        startDate,
        endDate,
        dimensions: cfg.dimensions,
        rowLimit: cfg.rowLimit,
      }),
    });

    if (!res.ok) {
      return {
        ok: false,
        error: `GSC query (${cfg.file}) failed (${res.status}): ${JSON.stringify(res.data?.error || res.data)}`,
      };
    }

    const rows = (res.data.rows || []).map((r) => {
      const record = {};
      cfg.dimensions.forEach((dim, idx) => {
        record[dim] = r.keys?.[idx] ?? '';
      });
      record.clicks = r.clicks ?? 0;
      record.impressions = r.impressions ?? 0;
      record.ctr = Number(((r.ctr ?? 0) * 100).toFixed(2));
      record.position = Number((r.position ?? 0).toFixed(2));
      record.start_date = startDate;
      record.end_date = endDate;
      record.source_date = sourceDate;
      return record;
    });

    const headers = [
      ...cfg.dimensions,
      'clicks',
      'impressions',
      'ctr',
      'position',
      'start_date',
      'end_date',
      'source_date',
    ];
    writeCsv(path.join(DATA_DIR, cfg.file), headers, rows);
    counts[cfg.file] = rows.length;
  }

  // Optional non-blocking Generative AI Performance report (GSC 2026 scope: "generativeAi")
  let aiReport = { ok: false, skipped: true };
  try {
    const aiRes = await googleApi(endpoint, accessToken, {
      method: 'POST',
      body: JSON.stringify({
        startDate,
        endDate,
        type: 'web',
        scope: 'generativeAi',
        dimensions: ['page'],
        rowLimit: 250,
      }),
    });

    if (aiRes.ok) {
      const aiRows = (aiRes.data.rows || []).map((r) => ({
        page: r.keys?.[0] ?? '',
        clicks: r.clicks ?? 0,
        impressions: r.impressions ?? 0,
        ctr: Number(((r.ctr ?? 0) * 100).toFixed(2)),
        start_date: startDate,
        end_date: endDate,
        source_date: sourceDate,
      }));
      writeCsv(
        path.join(DATA_DIR, 'gsc-ai-pages.csv'),
        ['page', 'clicks', 'impressions', 'ctr', 'start_date', 'end_date', 'source_date'],
        aiRows
      );
      counts['gsc-ai-pages.csv'] = aiRows.length;
      aiReport = { ok: true, rows: aiRows.length };
    } else {
      aiReport = { ok: false, status: aiRes.status, error: aiRes.data?.error?.message || 'Unsupported or empty' };
    }
  } catch (err) {
    aiReport = { ok: false, error: err instanceof Error ? err.message : String(err) };
  }

  return { ok: true, siteUrl: selectedSite, startDate, endDate, counts, aiReport };
}

/**
 * Resolves a GA4 property ID from env or Analytics Admin accountSummaries, then writes /data/ga4-*.csv.
 */
async function fetchGa4Data(accessToken, sourceDate) {
  let propertyId = (process.env.GA4_PROPERTY_ID || '').replace(/^properties\//, '').trim();

  if (!propertyId) {
    const adminRes = await googleApi(
      'https://analyticsadmin.googleapis.com/v1beta/accountSummaries',
      accessToken
    );
    if (adminRes.ok) {
      const summaries = adminRes.data.accountSummaries || [];
      const allProps = summaries.flatMap((acc) => acc.propertySummaries || []);
      const preferred =
        allProps.find((p) => /vine/i.test(p.displayName || '')) || allProps[0];
      if (preferred?.property) {
        propertyId = preferred.property.replace(/^properties\//, '');
      }
    }
  }

  if (!propertyId) {
    return {
      ok: false,
      error:
        'GA4 Property ID not found (set GA4_PROPERTY_ID in .env.local or grant Viewer access + enable Analytics Admin API).',
    };
  }

  const startDate = '90daysAgo';
  const endDate = 'today';
  const endpoint = `https://analyticsdata.googleapis.com/v1beta/properties/${propertyId}:runReport`;

  const streamsRes = await googleApi(
    `https://analyticsadmin.googleapis.com/v1beta/properties/${propertyId}/dataStreams`,
    accessToken
  );
  const streams = (streamsRes.data?.dataStreams || []).map((s) => ({
    name: s.displayName,
    measurementId: s.webStreamData?.measurementId || '',
    defaultUri: s.webStreamData?.defaultUri || '',
  }));

  const reports = [
    {
      file: 'ga4-pages.csv',
      dimensions: ['pagePath', 'pageTitle'],
      metrics: ['sessions', 'activeUsers', 'screenPageViews', 'engagementRate'],
      orderBy: [{ metric: { metricName: 'sessions' }, desc: true }],
    },
    {
      file: 'ga4-acquisition.csv',
      dimensions: ['sessionDefaultChannelGroup', 'sessionSourceMedium'],
      metrics: ['sessions', 'activeUsers', 'keyEvents'],
      orderBy: [{ metric: { metricName: 'sessions' }, desc: true }],
    },
  ];

  const counts = {};
  for (const rep of reports) {
    const res = await googleApi(endpoint, accessToken, {
      method: 'POST',
      body: JSON.stringify({
        dateRanges: [{ startDate, endDate }],
        dimensions: rep.dimensions.map((name) => ({ name })),
        metrics: rep.metrics.map((name) => ({ name })),
        orderBys: rep.orderBy,
        limit: 250,
      }),
    });

    if (!res.ok) {
      return {
        ok: false,
        propertyId,
        error: `GA4 runReport (${rep.file}) failed (${res.status}): ${JSON.stringify(res.data?.error || res.data)}`,
      };
    }

    const rows = (res.data.rows || []).map((r) => {
      const record = {};
      rep.dimensions.forEach((dim, idx) => {
        record[dim] = r.dimensionValues?.[idx]?.value ?? '';
      });
      rep.metrics.forEach((met, idx) => {
        const raw = Number(r.metricValues?.[idx]?.value ?? 0);
        record[met] = met === 'engagementRate' ? Number((raw * 100).toFixed(2)) : raw;
      });
      record.source_date = sourceDate;
      return record;
    });

    const headers = [...rep.dimensions, ...rep.metrics, 'source_date'];
    writeCsv(path.join(DATA_DIR, rep.file), headers, rows);
    counts[rep.file] = rows.length;
  }

  return { ok: true, propertyId, streams, counts };
}

/**
 * Fetches Bing Webmaster Tools query and page stats into /data/bing-*.csv when BING_WEBMASTER_API_KEY is set.
 */
async function fetchBingData(sourceDate) {
  const apiKey = (process.env.BING_WEBMASTER_API_KEY || '').trim();
  if (!apiKey) {
    return { ok: false, skipped: true, error: 'BING_WEBMASTER_API_KEY not set in .env.local.' };
  }

  const siteUrl = process.env.BING_SITE_URL || 'https://vinebdigital.com/';
  const base = 'https://ssl.bing.com/webmaster/api.svc/json';

  const fetchBingEndpoint = async (method) => {
    const url = `${base}/${method}?apikey=${encodeURIComponent(apiKey)}&siteUrl=${encodeURIComponent(siteUrl)}`;
    const res = await fetch(url);
    const data = await res.json().catch(() => ({}));
    return { ok: res.ok, status: res.status, data };
  };

  const queryRes = await fetchBingEndpoint('GetQueryStats');
  if (!queryRes.ok) {
    return {
      ok: false,
      error: `Bing GetQueryStats failed (${queryRes.status}): ${JSON.stringify(queryRes.data)}`,
    };
  }

  const queryRows = (queryRes.data?.d || []).map((r) => ({
    query: r.Query || '',
    clicks: r.Clicks ?? 0,
    impressions: r.Impressions ?? 0,
    avg_impression_pos: r.AvgImpressionPosition ?? 0,
    avg_click_pos: r.AvgClickPosition ?? 0,
    date: r.Date || '',
    source_date: sourceDate,
  }));
  writeCsv(
    path.join(DATA_DIR, 'bing-queries.csv'),
    ['query', 'clicks', 'impressions', 'avg_impression_pos', 'avg_click_pos', 'date', 'source_date'],
    queryRows
  );

  const pageRes = await fetchBingEndpoint('GetPageStats');
  const pageRows = (pageRes.data?.d || []).map((r) => ({
    page: r.Query || '',
    clicks: r.Clicks ?? 0,
    impressions: r.Impressions ?? 0,
    avg_impression_pos: r.AvgImpressionPosition ?? 0,
    date: r.Date || '',
    source_date: sourceDate,
  }));
  writeCsv(
    path.join(DATA_DIR, 'bing-pages.csv'),
    ['page', 'clicks', 'impressions', 'avg_impression_pos', 'date', 'source_date'],
    pageRows
  );

  return {
    ok: true,
    siteUrl,
    counts: { 'bing-queries.csv': queryRows.length, 'bing-pages.csv': pageRows.length },
  };
}

async function main() {
  loadEnvLocal();
  const keyArg = process.argv.find((a) => a.startsWith('--key='));
  const keyPath = keyArg ? keyArg.slice('--key='.length) : process.env.GOOGLE_APPLICATION_CREDENTIALS;

  if (!keyPath || !fs.existsSync(keyPath)) {
    console.error(
      'Missing or unreadable GOOGLE_APPLICATION_CREDENTIALS path. Pass --key=<path> or set it in .env.local.'
    );
    process.exit(1);
  }

  const serviceAccount = JSON.parse(fs.readFileSync(keyPath, 'utf8'));
  if (serviceAccount.type !== 'service_account' || !serviceAccount.private_key || !serviceAccount.client_email) {
    console.error('Provided JSON is not a valid Google Service Account key file.');
    process.exit(1);
  }

  const sourceDate = new Date().toISOString().slice(0, 10);
  const accessToken = await getAccessToken(serviceAccount, [
    'https://www.googleapis.com/auth/webmasters.readonly',
    'https://www.googleapis.com/auth/analytics.readonly',
  ]);

  console.log(`Authenticated service account: ${serviceAccount.client_email}`);

  const gscResult = await fetchGscData(accessToken, sourceDate);
  console.log('GSC result:', JSON.stringify(gscResult));

  const ga4Result = await fetchGa4Data(accessToken, sourceDate);
  console.log('GA4 result:', JSON.stringify(ga4Result));

  const bingResult = await fetchBingData(sourceDate);
  console.log('Bing result:', JSON.stringify(bingResult));

  if (!gscResult.ok && !ga4Result.ok && !bingResult.ok) {
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : err);
  process.exit(1);
});

const INDEXNOW_KEY = '083e4f8146d941a59ca4ac7c8e78dbbc';
const HOST = 'vinebdigital.com';
const SITEMAP_URL = `https://${HOST}/sitemap.xml`;
const KEY_LOCATION = `https://${HOST}/${INDEXNOW_KEY}.txt`;

/**
 * Fetches all URLs from the live sitemap.xml and submits them to Bing IndexNow.
 */
async function main() {
  const sitemapRes = await fetch(SITEMAP_URL);
  if (!sitemapRes.ok) {
    throw new Error(`Failed to fetch ${SITEMAP_URL} (${sitemapRes.status})`);
  }

  const xml = await sitemapRes.text();
  const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());

  if (urlList.length === 0) {
    throw new Error('No <loc> URLs found in sitemap.xml');
  }

  const payload = {
    host: HOST,
    key: INDEXNOW_KEY,
    keyLocation: KEY_LOCATION,
    urlList,
  };

  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(payload),
  });

  const body = await res.text();
  console.log(`IndexNow status: ${res.status} | URLs submitted: ${urlList.length}`);
  if (body) console.log('Response:', body);

  if (!res.ok) {
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : err);
  process.exit(1);
});

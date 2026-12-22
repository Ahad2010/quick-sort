#!/usr/bin/env node
/**
 * IndexNow submission - run by hand only (npm run indexnow / pnpm indexnow),
 * never automatically. Reads the live sitemap and POSTs every URL in it to
 * IndexNow in one batch, so Bing, Yandex and other participating search
 * engines get a direct ping instead of waiting for their next crawl.
 *
 * Key file: public/266cfa38fe5d44d1a31d1ceb8afab929.txt must already be
 * live at https://quicksort.site/266cfa38fe5d44d1a31d1ceb8afab929.txt
 * before this is run (IndexNow verifies the key there).
 */

const HOST = "quicksort.site";
const KEY = "266cfa38fe5d44d1a31d1ceb8afab929";
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const SITEMAP_URL = `https://${HOST}/sitemap.xml`;
const INDEXNOW_ENDPOINT = "https://api.indexnow.org/IndexNow";

async function main() {
  console.log(`Fetching sitemap: ${SITEMAP_URL}`);
  const sitemapRes = await fetch(SITEMAP_URL);
  if (!sitemapRes.ok) {
    console.error(`Failed to fetch sitemap: HTTP ${sitemapRes.status}`);
    process.exit(1);
  }
  const xml = await sitemapRes.text();

  const urlList = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) =>
    match[1].trim().replace(/&amp;/g, "&"),
  );

  if (urlList.length === 0) {
    console.error("No <loc> URLs found in the sitemap. Nothing to submit.");
    process.exit(1);
  }

  console.log(`Found ${urlList.length} URLs in the sitemap.`);

  const body = {
    host: HOST,
    key: KEY,
    keyLocation: KEY_LOCATION,
    urlList,
  };

  console.log(`Submitting ${urlList.length} URLs to ${INDEXNOW_ENDPOINT} ...`);
  const res = await fetch(INDEXNOW_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify(body),
  });

  const text = await res.text();
  console.log(`IndexNow responded: HTTP ${res.status} ${res.statusText}`);
  if (text) console.log(text);

  if (!res.ok) process.exit(1);
}

main().catch((error) => {
  console.error("IndexNow submission failed:", error);
  process.exit(1);
});

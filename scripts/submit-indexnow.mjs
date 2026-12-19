#!/usr/bin/env node
/**
 * scripts/submit-indexnow.mjs
 *
 * Submits new or updated canonical URLs for technaviatechnology.com to IndexNow
 * (notifies Bing and participating search engines; Google does not use IndexNow).
 *
 * Usage:
 *   npm run indexnow                           # Submit all URLs from live sitemap.xml
 *   npm run indexnow -- /pricing /blogs/foo    # Submit specific paths or full URLs
 *   node scripts/submit-indexnow.mjs --dry-run /pricing  # Preview payload without sending
 *   node scripts/submit-indexnow.mjs --dry-run           # Fetch live sitemap and preview payload
 */

const HOST = "technaviatechnology.com";
const BASE_URL = `https://${HOST}`;
const DEFAULT_KEY = "9772d711da824d9cb15ee57ff1a9f15d";
const KEY = (process.env.INDEXNOW_KEY || DEFAULT_KEY).trim();
const KEY_LOCATION = `${BASE_URL}/${KEY}.txt`;
const SITEMAP_URL = `${BASE_URL}/sitemap.xml`;
const ENDPOINT = "https://api.indexnow.org/indexnow";

const DISALLOWED_PREFIXES = ["/api/", "/private/", "/lp/", "/blogs/drafts/"];
const MAX_URLS_PER_REQUEST = 10000;

function normalizeUrl(input) {
  const trimmed = input.trim();
  if (!trimmed) return null;

  let parsed;
  if (trimmed.startsWith("/")) {
    parsed = new URL(trimmed, BASE_URL);
  } else {
    parsed = new URL(trimmed);
  }

  if (parsed.protocol !== "https:" || parsed.hostname !== HOST) {
    throw new Error(`Invalid URL host/protocol (must be ${BASE_URL}): ${input}`);
  }

  const pathname = parsed.pathname || "/";
  for (const prefix of DISALLOWED_PREFIXES) {
    if (pathname.startsWith(prefix)) {
      throw new Error(`Refusing to submit non-indexable path (${prefix}): ${parsed.toString()}`);
    }
  }

  parsed.hash = "";
  return parsed.toString();
}

async function fetchSitemapUrls() {
  const res = await fetch(SITEMAP_URL, {
    headers: { "User-Agent": "Technavia-IndexNow-Submitter/1.0" },
  });
  if (!res.ok) {
    throw new Error(`Failed to fetch sitemap (${res.status} ${res.statusText}) from ${SITEMAP_URL}`);
  }
  const xml = await res.text();
  const matches = [...xml.matchAll(/<loc>([^<]+)<\/loc>/gi)];
  const urls = [];
  for (const m of matches) {
    const raw = m[1].trim()
      .replace(/&amp;/g, "&")
      .replace(/&lt;/g, "<")
      .replace(/&gt;/g, ">")
      .replace(/&quot;/g, '"')
      .replace(/&apos;/g, "'");
    const parsed = new URL(raw);
    if (parsed.hostname !== HOST) continue;
    if (DISALLOWED_PREFIXES.some((prefix) => parsed.pathname.startsWith(prefix))) continue;
    parsed.hash = "";
    urls.push(parsed.toString());
  }
  return [...new Set(urls)];
}

function describeStatus(status) {
  switch (status) {
    case 200:
      return "OK — URLs submitted and key verified.";
    case 202:
      return "Accepted — URLs received; key validation is pending.";
    case 400:
      return "Bad Request — Invalid request format.";
    case 403:
      return `Forbidden — Key file not reachable or does not match at ${KEY_LOCATION}. Ensure latest build is deployed first.`;
    case 422:
      return `Unprocessable Entity — One or more URLs do not belong to ${HOST}.`;
    case 429:
      return "Too Many Requests — Rate limited by IndexNow. Wait and avoid resubmitting unchanged URLs.";
    default:
      return `Unexpected HTTP status ${status}.`;
  }
}

async function main() {
  if (!/^[a-zA-Z0-9-]{8,128}$/.test(KEY)) {
    throw new Error(`Invalid INDEXNOW_KEY format: "${KEY}"`);
  }

  const rawArgs = process.argv.slice(2);
  const dryRun = rawArgs.includes("--dry-run");
  const args = rawArgs.filter((arg) => arg !== "--dry-run" && arg !== "--sitemap");

  let urlList;
  if (args.length > 0) {
    urlList = [...new Set(args.map(normalizeUrl).filter(Boolean))];
  } else {
    console.log(`[IndexNow] Fetching live sitemap: ${SITEMAP_URL}`);
    urlList = await fetchSitemapUrls();
  }

  if (urlList.length === 0) {
    console.log("[IndexNow] No valid URLs found to submit.");
    return;
  }

  if (urlList.length > MAX_URLS_PER_REQUEST) {
    throw new Error(`Too many URLs (${urlList.length}); IndexNow allows up to ${MAX_URLS_PER_REQUEST} per request.`);
  }

  const payload = {
    host: HOST,
    key: KEY,
    keyLocation: KEY_LOCATION,
    urlList,
  };

  if (dryRun) {
    console.log("[IndexNow] Dry run — payload NOT sent:");
    console.log(JSON.stringify(payload, null, 2));
    return;
  }

  console.log(`[IndexNow] Submitting ${urlList.length} URL(s) to ${ENDPOINT}...`);
  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json; charset=utf-8",
    },
    body: JSON.stringify(payload),
  });

  const responseText = await res.text().catch(() => "");
  console.log(`[IndexNow] HTTP ${res.status}: ${describeStatus(res.status)}`);
  if (responseText.trim()) {
    console.log(`[IndexNow] Response body: ${responseText.trim()}`);
  }

  if (res.status !== 200 && res.status !== 202) {
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error(`[IndexNow] Error: ${err.message}`);
  process.exit(1);
});

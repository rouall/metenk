/*!
 * Push URLs to Baidu Search Resource Platform via 普通收录 (API 主动推送).
 * ---------------------------------------------------------------------------
 * The token is a PRIVATE credential. Keep it in a gitignored .env file:
 *   BAIDU_PUSH_TOKEN=你的token
 *   BAIDU_SITE=https://metenk.com   (optional, must match the verified site property)
 *
 * Usage:
 *   npm run baidu:push:dry                                # validate locally (no network, no token needed)
 *   npm run baidu:push                                    # default: newest 10 EN/ZH article pages (safe for daily quota)
 *   npm run baidu:push -- --url https://metenk.com/zh/blog/x.html
 *   npm run baidu:push -- --limit=20                      # newest 20 article pages
 *   npm run baidu:push -- --all                           # explicitly push all sitemap URLs (use with care)
 */

import { readSitemapUrls, selectUrls, loadDotEnv } from './seo-urls.mjs';

// Baidu's official push host only serves HTTP (its TLS cert does not cover data.zz.baidu.com).
// Never log the full request URL, because the private token is passed in the query string.
const ENDPOINT = 'http://data.zz.baidu.com/urls';

function batches(list, size) {
  const out = [];
  for (let i = 0; i < list.length; i += size) out.push(list.slice(i, i + size));
  return out;
}

async function main() {
  const dryRun = process.argv.includes('--dry-run');
  const dotenv = loadDotEnv();
  const token = process.env.BAIDU_PUSH_TOKEN || dotenv.BAIDU_PUSH_TOKEN || '';
  const site = process.env.BAIDU_SITE || dotenv.BAIDU_SITE || 'https://metenk.com';
  const batchArg = process.argv.find((a) => a.startsWith('--batch='));
  const batchSize = batchArg ? Number(batchArg.slice('--batch='.length)) : 20;

  if (!Number.isFinite(batchSize) || batchSize < 1 || batchSize > 2000) {
    throw new Error('--batch must be between 1 and 2000');
  }
  if (!dryRun && !token) {
    throw new Error('Missing BAIDU_PUSH_TOKEN. Add it to .env (gitignored) — never commit it to this public repo.');
  }

  const args = process.argv.slice(2);
  const hasExplicitSelection = args.some((a) => a === '--url' || a.startsWith('--url=') || a === '--blog' || a === '--zh' || !a.startsWith('--'));
  let urls;
  if (hasExplicitSelection) {
    urls = selectUrls(process.argv);
  } else if (args.includes('--all')) {
    urls = selectUrls(process.argv);
  } else {
    // Default to newest article detail pages only (never sitemap index pages or low-value policy pages).
    const articleUrls = readSitemapUrls().filter((u) =>
      /^https:\/\/metenk\.com\/(?:zh\/)?blog\/[^/]+\.html$/.test(u)
    );
    const limitArg = args.find((a) => a.startsWith('--limit='));
    const limit = limitArg ? Number(limitArg.slice('--limit='.length)) : 10;
    if (!Number.isFinite(limit) || limit < 1) throw new Error('--limit must be a positive integer');
    urls = [...new Set(articleUrls)].slice(0, limit);
  }

  if (!urls.length) {
    console.log('No URLs selected — nothing to submit.');
    return;
  }

  const groups = batches(urls, batchSize);
  if (dryRun) {
    console.log(JSON.stringify({
      mode: 'dry-run',
      site,
      tokenPresent: Boolean(token),
      endpoint: `${ENDPOINT}?site=${site}&token=***`,
      urlCount: urls.length,
      batches: groups.length,
      batchSize,
      sample: urls.slice(0, 5)
    }, null, 2));
    return;
  }

  for (let i = 0; i < groups.length; i++) {
    const batch = groups[i];
    const url = `${ENDPOINT}?site=${encodeURIComponent(site)}&token=${encodeURIComponent(token)}`;
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain' },
      body: batch.join('\n')
    });
    const text = await response.text();
    let result;
    try {
      result = JSON.parse(text);
    } catch {
      throw new Error(`Baidu returned non-JSON response (HTTP ${response.status}). Token hidden.`);
    }

    if (!response.ok || result.error) {
      throw new Error(
        `Baidu batch ${i + 1} rejected: HTTP ${response.status}, code=${result.error ?? 'unknown'}, message=${result.message || 'unknown'}`
      );
    }

    console.log(`Baidu batch ${i + 1}/${groups.length}: pushed=${result.success ?? batch.length}, remaining quota=${result.remain ?? 'unknown'}`);
    if (result.remain === 0) {
      if (i < groups.length - 1) {
        console.log('Daily quota exhausted — stopped before sending remaining batches.');
        break;
      }
    }
  }
}

main().catch((error) => {
  console.error(error.message || error);
  process.exit(1);
});

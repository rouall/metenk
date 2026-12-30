/*!
 * Submit URLs to IndexNow (Bing, Naver, Seznam.cz, Yandex, Yep — not Google/Baidu/Sogou).
 * ---------------------------------------------------------------------------
 * Usage:
 *   npm run indexnow -- --dry-run                         # validate payload locally
 *   npm run indexnow -- --url https://metenk.com/blog/x.html
 *   npm run indexnow -- --blog                            # push blog URLs
 *   npm run indexnow                                      # push all sitemap URLs
 *
 * The key file (<key>.txt at repo root) is public by design. Live submission
 * verifies that https://metenk.com/<key>.txt is already deployed before posting,
 * so pushing before `git push` deploys returns a clear instruction instead of a
 * confusing 403 from IndexNow.
 */

import fs from 'node:fs';
import path from 'node:path';
import { ROOT, SITE_ORIGIN, selectUrls } from './seo-urls.mjs';

const KEY = 'ed92dd8087bd15670c93cf874e6ade88';
const KEY_LOCATION = `${SITE_ORIGIN}/${KEY}.txt`;
const ENDPOINT = 'https://api.indexnow.org/indexnow';
const BATCH_SIZE = 10000;

async function main() {
  const dryRun = process.argv.includes('--dry-run');
  const localKey = fs.readFileSync(path.join(ROOT, `${KEY}.txt`), 'utf8').trim();
  if (localKey !== KEY) throw new Error(`Local ${KEY}.txt does not match expected IndexNow key`);

  const urls = selectUrls(process.argv);
  if (!urls.length) {
    console.log('No URLs selected — nothing to submit.');
    return;
  }

  if (dryRun) {
    console.log(JSON.stringify({
      mode: 'dry-run',
      endpoint: ENDPOINT,
      host: 'metenk.com',
      keyLocation: KEY_LOCATION,
      urlCount: urls.length,
      batches: Math.ceil(urls.length / BATCH_SIZE),
      sample: urls.slice(0, 5)
    }, null, 2));
    return;
  }

  const check = await fetch(KEY_LOCATION, { cache: 'no-store' });
  const body = check.ok ? await check.text() : '';
  if (!check.ok || body.trim() !== KEY) {
    console.error(
      `Key file is not live yet at ${KEY_LOCATION} (HTTP ${check.status}).\n` +
      'Commit and push the site to GitHub Pages first, wait until the key URL opens, then rerun.'
    );
    process.exit(1);
  }

  for (let i = 0; i < urls.length; i += BATCH_SIZE) {
    const batch = urls.slice(i, i + BATCH_SIZE);
    const response = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({
        host: 'metenk.com',
        key: KEY,
        keyLocation: KEY_LOCATION,
        urlList: batch
      })
    });
    if (!response.ok && response.status !== 202) {
      const text = await response.text();
      throw new Error(`IndexNow batch ${Math.floor(i / BATCH_SIZE) + 1} failed: HTTP ${response.status} ${text}`);
    }
    console.log(`IndexNow batch ${Math.floor(i / BATCH_SIZE) + 1}: HTTP ${response.status} — submitted ${batch.length} URLs.`);
  }
}

main().catch((error) => {
  console.error(error.message || error);
  process.exit(1);
});

/*!
 * Static blog build for the MeTenk site.
 * ---------------------------------------------------------------------------
 * Usage:
 *   node scripts/build-blog.mjs          # write blog index + article pages
 *   node scripts/build-blog.mjs --check  # verify the generated pages exist
 *
 * Outputs (English at root, Simplified Chinese under /zh/):
 *   /blog/index.html, /blog/<slug>.html
 *   /zh/blog/index.html, /zh/blog/<slug>.html
 *
 * Article content lives in content/blog/*.mjs; page markup and JSON-LD live in
 * scripts/blog-template.mjs.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import {
  ARTICLES,
  BLOG_LOCALES,
  blogIndexFile,
  blogArticleFile,
  localesForArticle
} from '../content/blog/index.mjs';
import { renderBlogIndex, renderArticle } from './blog-template.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CHECK = process.argv.includes('--check');

const outputs = [];

for (const locale of BLOG_LOCALES) {
  outputs.push({
    target: blogIndexFile(locale),
    html: renderBlogIndex({ locale }),
    expectedHreflang: BLOG_LOCALES.length + 1
  });

  for (const article of ARTICLES) {
    const articleLocales = localesForArticle(article);
    if (!articleLocales.some((item) => item.code === locale.code)) continue;

    outputs.push({
      target: blogArticleFile(locale, article.slug),
      html: renderArticle({ locale, article }),
      expectedHreflang: articleLocales.length + 1
    });
  }
}

function validate({ target, html, expectedHreflang }) {
  const problems = [];

  if (!/<title>[^<]+<\/title>/.test(html)) problems.push('missing <title>');
  if (!/<meta name="description" content="[^"]+">/.test(html)) problems.push('missing meta description');
  if (!/<link rel="canonical" href="https:\/\/metenk\.com\/[^"]+">/.test(html)) problems.push('missing canonical');
  if (!/application\/ld\+json/.test(html)) problems.push('missing JSON-LD');

  const canonical = /<link rel="canonical" href="([^"]+)">/.exec(html)?.[1];
  const hreflangCount = (html.match(/rel="alternate" hreflang="/g) || []).length;
  if (hreflangCount !== expectedHreflang) {
    problems.push(`expected ${expectedHreflang} hreflang links, found ${hreflangCount}`);
  }
  if (canonical && !html.includes(`property="og:url" content="${canonical}"`)) {
    problems.push('og:url does not match canonical');
  }
  if (/undefined|\[object Object\]/.test(html)) {
    problems.push('rendered output contains undefined or [object Object]');
  }

  if (problems.length) {
    console.error(`\n${target} failed validation:`);
    for (const problem of problems) console.error('  - ' + problem);
    process.exit(1);
  }
}

const drift = [];

for (const output of outputs) {
  validate(output);
  const absolute = path.join(ROOT, output.target);

  if (CHECK) {
    const current = fs.existsSync(absolute) ? fs.readFileSync(absolute, 'utf8') : null;
    if (current !== output.html) drift.push(output.target);
    continue;
  }

  fs.mkdirSync(path.dirname(absolute), { recursive: true });
  fs.writeFileSync(absolute, output.html, 'utf8');
}

if (CHECK) {
  if (drift.length) {
    console.error('Generated blog files are out of date:');
    for (const file of drift) console.error('  - ' + file);
    console.error('\nRun: npm run build');
    process.exit(1);
  }
  console.log(`OK — ${outputs.length} blog files are up to date.`);
} else {
  console.log(`Built ${outputs.length} blog files (${BLOG_LOCALES.length} index locales, ${ARTICLES.length} articles with per-article locales).`);
}

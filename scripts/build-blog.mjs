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

function validateArticleData() {
  const slugs = new Set(ARTICLES.map((article) => article.slug));
  const problems = [];

  if (slugs.size !== ARTICLES.length) problems.push('duplicate article slug in registry');

  for (const article of ARTICLES) {
    for (const slug of article.related || []) {
      if (!slugs.has(slug)) problems.push(`${article.slug}: unknown related slug "${slug}"`);
    }

    if (article.references === undefined) continue;

    const codes = localesForArticle(article).map((locale) => locale.code);
    if (!Array.isArray(article.references) || !article.references.length) {
      problems.push(`${article.slug}: references must be a non-empty array when provided`);
      continue;
    }

    article.references.forEach((ref, index) => {
      const valid =
        typeof ref.title === 'string' && ref.title.length > 0 &&
        typeof ref.authors === 'string' && ref.authors.length > 0 &&
        typeof ref.venue === 'string' && ref.venue.length > 0 &&
        /^\d{4}$/.test(ref.year) &&
        /^https:\/\//.test(ref.url) &&
        (!ref.fullTextUrl || /^https:\/\//.test(ref.fullTextUrl)) &&
        codes.every((code) => ref.note && typeof ref.note[code] === 'string' && ref.note[code].length > 0);
      if (!valid) problems.push(`${article.slug}: invalid reference #${index + 1}`);
    });

    for (const code of codes) {
      const cited = new Set(
        [...article.body[code].matchAll(/href="#ref-(\d+)"/g)].map((match) => Number(match[1]))
      );
      const invalid = [...cited].filter((n) => n < 1 || n > article.references.length);
      const uncited = article.references
        .map((_, index) => index + 1)
        .filter((n) => !cited.has(n));
      if (invalid.length) problems.push(`${article.slug} [${code}]: out-of-range citation refs ${invalid.join(', ')}`);
      if (uncited.length) problems.push(`${article.slug} [${code}]: uncited bibliography entries ${uncited.join(', ')}`);
    }
  }

  if (problems.length) {
    console.error('Article data validation failed:');
    for (const problem of problems) console.error('  - ' + problem);
    process.exit(1);
  }
}

validateArticleData();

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
      expectedHreflang: articleLocales.length + 1,
      referencesCount: article.references ? article.references.length : 0
    });
  }
}

function validate({ target, html, expectedHreflang, referencesCount = 0 }) {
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
  if (referencesCount > 0) {
    if (!html.includes(`id="ref-${referencesCount}"`)) problems.push('missing rendered bibliography item');
    if (!html.includes('"citation": [')) problems.push('missing JSON-LD citation array');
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

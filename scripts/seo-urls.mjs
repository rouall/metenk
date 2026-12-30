/*!
 * Shared URL selection and local .env parsing for search-engine push scripts.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const SITE_ORIGIN = 'https://metenk.com';

export function readSitemapUrls() {
  const xml = fs.readFileSync(path.join(ROOT, 'sitemap.xml'), 'utf8');
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)]
    .map((m) => m[1].replace(/&amp;/g, '&').trim())
    .filter(Boolean);
}

/**
 * CLI selection:
 *   --url <u1,u2>   (repeatable, or comma-separated); positional URLs also accepted
 *   --blog          restrict to /blog/ article/index URLs
 *   --zh            restrict to /zh/ URLs
 *   --limit=N       cap total URLs
 */
export function selectUrls(argv) {
  const args = argv.slice(2);
  const explicit = [];

  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    if (arg === '--url' && args[i + 1]) {
      explicit.push(...args[i + 1].split(',').map((s) => s.trim()).filter(Boolean));
      i++;
    } else if (arg.startsWith('--url=')) {
      explicit.push(...arg.slice('--url='.length).split(',').map((s) => s.trim()).filter(Boolean));
    } else if (!arg.startsWith('--')) {
      explicit.push(arg);
    }
  }

  let urls = explicit.length ? explicit : readSitemapUrls();
  if (args.includes('--blog')) urls = urls.filter((u) => u.includes('/blog/'));
  if (args.includes('--zh')) urls = urls.filter((u) => u.startsWith(SITE_ORIGIN + '/zh/'));

  const limitArg = args.find((a) => a.startsWith('--limit='));
  if (limitArg) {
    const limit = Number(limitArg.slice('--limit='.length));
    if (Number.isFinite(limit) && limit > 0) urls = urls.slice(0, limit);
  }

  const unique = [...new Set(urls)];
  for (const u of unique) {
    let parsed;
    try {
      parsed = new URL(u);
    } catch {
      throw new Error(`Invalid URL: ${u}`);
    }
    if (parsed.origin !== SITE_ORIGIN) {
      throw new Error(`Refusing URL outside ${SITE_ORIGIN}: ${u}`);
    }
  }

  return unique;
}

export function loadDotEnv(filePath = path.join(ROOT, '.env')) {
  if (!fs.existsSync(filePath)) return {};
  const out = {};
  for (const rawLine of fs.readFileSync(filePath, 'utf8').split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const eq = line.indexOf('=');
    if (eq <= 0) continue;
    const key = line.slice(0, eq).trim();
    let value = line.slice(eq + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    out[key] = value;
  }
  return out;
}

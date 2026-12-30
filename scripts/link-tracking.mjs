/*!
 * Link decoration for blog pages.
 * ---------------------------------------------------------------------------
 * - Outbound store links get per-article UTM tags so Chrome Web Store / store
 *   reports can attribute installs by article and placement.
 * - Internal links NEVER get UTM tags: internal UTM tags overwrite the
 *   visitor's original acquisition source in GA4. Internal link clicks are
 *   measured with custom events in assets/analytics.js instead.
 */

const STORE_HOSTS = new Set([
  'chromewebstore.google.com',
  'chrome.google.com',
  'microsoftedge.microsoft.com',
  'addons.mozilla.org'
]);

export function isStoreUrl(rawUrl) {
  try {
    const url = new URL(rawUrl);
    return STORE_HOSTS.has(url.hostname);
  } catch {
    return false;
  }
}

export function withStoreUtm(rawUrl, { medium = 'blog', campaign, content }) {
  if (!isStoreUrl(rawUrl)) return rawUrl;
  const url = new URL(rawUrl);
  ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content'].forEach((key) => url.searchParams.delete(key));
  url.searchParams.set('utm_source', 'metenk.com');
  url.searchParams.set('utm_medium', medium);
  if (campaign) url.searchParams.set('utm_campaign', campaign);
  if (content) url.searchParams.set('utm_content', content);
  return url.toString();
}

/** Decorate outbound store links inside an article's body HTML. */
export function decorateBodyLinks(html, slug) {
  return html.replace(/<a\b[^>]*\shref="[^"]+"[^>]*>/g, (tag) => {
    const match = tag.match(/\shref="([^"]+)"/);
    if (!match || match[1].startsWith('#')) return tag;
    let next = tag;
    if (isStoreUrl(match[1])) {
      const tagged = withStoreUtm(match[1], { medium: 'blog', campaign: slug, content: 'body' });
      next = next.replace(/\shref="[^"]+"/, ` href="${tagged.replace(/&/g, '&amp;')}"`);
      if (!/\starget=/.test(next)) next = next.slice(0, -1) + ' target="_blank">';
      if (!/\srel=/.test(next)) next = next.slice(0, -1) + ' rel="noopener noreferrer">';
    }
    if (/\sdata-track-placement=/.test(next)) return next;
    return next.slice(0, -1) + ' data-track-placement="body">';
  });
}

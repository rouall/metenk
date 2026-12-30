/*!
 * MeTenk website analytics (shared by homepages, product pages, and blog)
 * ---------------------------------------------------------------------------
 * Loads Google Analytics 4 (G-F1S7CQX7H6) and Baidu Tongji, then measures
 * outbound store clicks and internal product links via custom events.
 * Never touches or receives extension data (alarms, timers, tasks, mail).
 */
(function (global) {
  'use strict';

  var GA_ID = 'G-F1S7CQX7H6';
  var BAIDU_ID = 'e441137fbca45346db185da89d14a454';
  var STORE_HOSTS = {
    'chromewebstore.google.com': 'chrome',
    'chrome.google.com': 'chrome',
    'microsoftedge.microsoft.com': 'edge',
    'addons.mozilla.org': 'firefox'
  };

  // Never send development/preview traffic (localhost, file://, staging) to production analytics.
  var host = global.location.hostname;
  var isProduction = host === 'metenk.com' || host === 'www.metenk.com';

  global.dataLayer = global.dataLayer || [];
  global.gtag = global.gtag || function () { global.dataLayer.push(arguments); };
  global._hmt = global._hmt || [];

  if (!isProduction) return;

  if (!document.querySelector('script[src*="googletagmanager.com/gtag/js"]')) {
    global.gtag('js', new Date());
    global.gtag('config', GA_ID);
    var ga = document.createElement('script');
    ga.async = true;
    ga.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(ga);
  }

  if (!document.querySelector('script[src*="hm.baidu.com/hm.js"]')) {
    var hm = document.createElement('script');
    hm.async = true;
    hm.src = 'https://hm.baidu.com/hm.js?' + BAIDU_ID;
    var first = document.getElementsByTagName('script')[0];
    if (first && first.parentNode) first.parentNode.insertBefore(hm, first);
    else document.head.appendChild(hm);
  }

  function slugFromPath(pathname) {
    var match = pathname.match(/\/blog\/([^/]+)\.html$/);
    return match ? match[1] : '';
  }

  document.addEventListener('click', function (event) {
    var anchor = event.target && event.target.closest ? event.target.closest('a[href]') : null;
    if (!anchor) return;

    var url;
    try {
      url = new URL(anchor.href, global.location.href);
    } catch (e) {
      return;
    }

    var placement = anchor.getAttribute('data-track-placement') || 'unmarked';
    var slug = slugFromPath(global.location.pathname);
    var store = STORE_HOSTS[url.hostname];
    var cleanUrl = url.origin + url.pathname;

    if (store) {
      global.gtag('event', 'store_click', {
        store: store,
        link_domain: url.hostname,
        link_url: cleanUrl,
        link_location: placement,
        article_slug: slug
      });
      global._hmt.push(['_trackEvent', 'store_click', store, placement + (slug ? ':' + slug : '')]);
      return;
    }

    if (url.origin === global.location.origin && /\/(clockmax|gmailbell)\.html$/.test(url.pathname)) {
      global.gtag('event', 'product_link_click', {
        link_path: url.pathname,
        link_location: placement,
        article_slug: slug
      });
      global._hmt.push(['_trackEvent', 'product_link_click', url.pathname, placement]);
    }
  });
})(window);

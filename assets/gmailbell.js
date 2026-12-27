/*!
 * GmailBell — product page behaviour
 * ---------------------------------------------------------------------------
 * Store links live in one place. Chrome is live; once Firefox is published,
 * fill in its URL below and its install button switches from "Coming soon"
 * to a real link.
 */

(function () {
  'use strict';

  var STORE_LINKS = {
    chrome: 'https://chromewebstore.google.com/detail/jheooenhadecokpbhchcpadhflfpanmj?utm_source=item-share-cb',
    firefox: ''
  };

  function t(key, fallback) {
    if (window.MetiI18n && typeof window.MetiI18n.t === 'function') {
      return window.MetiI18n.t(key, fallback);
    }
    return fallback;
  }

  function setupStoreButtons() {
    var buttons = document.querySelectorAll('.js-store-btn');
    for (var i = 0; i < buttons.length; i++) {
      (function (btn) {
        var store = btn.getAttribute('data-store') || 'chrome';
        var url = STORE_LINKS[store] || '';

        if (url) {
          btn.classList.remove('is-coming-soon');
          btn.setAttribute('href', url);
          btn.removeAttribute('aria-disabled');
          btn.setAttribute('target', '_blank');
          btn.setAttribute('rel', 'noopener');
          btn.textContent = t(store === 'firefox' ? 'ctaFirefox' : 'ctaChrome', btn.textContent);
          return;
        }

        btn.classList.add('is-coming-soon');
        btn.setAttribute('href', '#');
        btn.setAttribute('aria-disabled', 'true');
        btn.addEventListener('click', function (event) {
          if (btn.classList.contains('is-coming-soon')) event.preventDefault();
        });
      })(buttons[i]);
    }
  }

  setupStoreButtons();
})();

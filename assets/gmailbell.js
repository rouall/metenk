/*!
 * GmailBell — product page behaviour
 * ---------------------------------------------------------------------------
 * Store links live in one place. Chrome, Edge, and Firefox are live; an
 * empty URL here falls back to the "coming soon" state if a store link is
 * ever removed again.
 */

(function () {
  'use strict';

  var STORE_LINKS = {
    chrome: 'https://chromewebstore.google.com/detail/jheooenhadecokpbhchcpadhflfpanmj?utm_source=metenk.com&utm_medium=product_page&utm_campaign=gmailbell',
    edge: 'https://microsoftedge.microsoft.com/addons/detail/gcipcniihbmlpabjipbfnpapkljkjbfa?utm_source=metenk.com&utm_medium=product_page&utm_campaign=gmailbell',
    firefox: 'https://addons.mozilla.org/firefox/addon/gmailbell-real-time-new-mail/?utm_source=metenk.com&utm_medium=product_page&utm_campaign=gmailbell'
  };

  function setupStoreButtons() {
    var buttons = document.querySelectorAll('.js-store-btn');
    for (var i = 0; i < buttons.length; i++) {
      (function (btn) {
        var store = btn.getAttribute('data-store') || 'chrome';
        var url = STORE_LINKS[store] || '';
        var isLink = btn.tagName === 'A';

        if (url) {
          btn.classList.remove('is-coming-soon');
          btn.removeAttribute('aria-disabled');
          if (isLink) {
            btn.setAttribute('href', url);
            btn.setAttribute('target', '_blank');
            btn.setAttribute('rel', 'noopener');
          }
          return;
        }

        btn.classList.add('is-coming-soon');
        btn.setAttribute('aria-disabled', 'true');
        if (isLink) {
          btn.setAttribute('href', '#');
          btn.addEventListener('click', function (event) {
            if (btn.classList.contains('is-coming-soon')) event.preventDefault();
          });
        }
      })(buttons[i]);
    }
  }

  setupStoreButtons();
})();

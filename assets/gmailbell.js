/*!
 * GmailBell — product page behaviour
 * ---------------------------------------------------------------------------
 * Store links live in one place. Chrome is live; once Edge and Firefox are
 * published, fill in their URLs below and their buttons switch from
 * "In review" to real links (and their markup from <span> to <a>).
 */

(function () {
  'use strict';

  var STORE_LINKS = {
    chrome: 'https://chromewebstore.google.com/detail/jheooenhadecokpbhchcpadhflfpanmj?utm_source=item-share-cb',
    edge: '',
    firefox: ''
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

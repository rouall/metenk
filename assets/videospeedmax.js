/*!
 * Video Speed Max — product page behaviour
 * ---------------------------------------------------------------------------
 * Store links live in one place. Once a browser listing is published, fill in
 * its URL below and the matching button becomes a real link automatically.
 */

(function () {
  'use strict';

  var STORE_LINKS = {
    chrome: 'https://chromewebstore.google.com/detail/video-speed-max-speed-vol/hhlmfppjdpdgjngiijddahfjoelkhghi?utm_source=metenk.com&utm_medium=product_page&utm_campaign=videospeedmax',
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
          btn.removeAttribute('title');
          btn.removeAttribute('data-i18n-attr');
          var badge = btn.querySelector('.store-badge');
          if (badge) badge.remove();
          if (isLink) {
            btn.setAttribute('href', url);
            btn.setAttribute('target', '_blank');
            btn.setAttribute('rel', 'noopener');
          } else {
            // Buttons start as <span> placeholders; make them act like links once live.
            btn.setAttribute('role', 'link');
            btn.tabIndex = 0;
            btn.style.cursor = 'pointer';
            btn.addEventListener('click', function () {
              window.open(url, '_blank', 'noopener');
            });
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

  /* ---------- Single-screen product showcase ---------- */
  function setupShowcase() {
    var root = document.querySelector('[data-showcase]');
    if (!root) return;

    var slides = Array.prototype.slice.call(root.querySelectorAll('[data-showcase-slide]'));
    var tabs = Array.prototype.slice.call(root.querySelectorAll('[data-showcase-tab]'));
    var prev = root.querySelector('[data-showcase-prev]');
    var next = root.querySelector('[data-showcase-next]');
    if (!slides.length) return;

    var index = 0;

    function show(nextIndex) {
      var total = slides.length;
      index = ((nextIndex % total) + total) % total;

      for (var i = 0; i < slides.length; i++) {
        var active = i === index;
        slides[i].classList.toggle('is-active', active);
        slides[i].setAttribute('aria-hidden', active ? 'false' : 'true');
      }
      for (var j = 0; j < tabs.length; j++) {
        var tabActive = j === index;
        tabs[j].classList.toggle('is-active', tabActive);
        tabs[j].setAttribute('aria-selected', tabActive ? 'true' : 'false');
        tabs[j].tabIndex = tabActive ? 0 : -1;
      }
    }

    for (var t = 0; t < tabs.length; t++) {
      (function (tabIndex) {
        tabs[tabIndex].addEventListener('click', function () { show(tabIndex); });
      })(t);
    }

    if (prev) prev.addEventListener('click', function () { show(index - 1); });
    if (next) next.addEventListener('click', function () { show(index + 1); });

    root.addEventListener('keydown', function (event) {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        show(index - 1);
        if (tabs[index]) tabs[index].focus();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        show(index + 1);
        if (tabs[index]) tabs[index].focus();
      }
    });

    show(0);
  }

  setupShowcase();
})();

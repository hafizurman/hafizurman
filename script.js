/* Hafizur Rahman — public homepage
   Static one-page site. This script only redirects legacy hash URLs to
   homepage anchors and keeps the skip link focusable. */

(function () {
  'use strict';

  function legacyTarget(hash) {
    if (!hash || hash.charAt(0) !== '#') return null;
    if (/^#\/experience(?:\/|\?|$)/i.test(hash)) return 'experience';
    if (/^#\/history(?:\/|\?|$)/i.test(hash)) return 'experience';
    if (/^#\/(?:projects?|about|work)(?:\/|\?|$)/i.test(hash)) return 'top';
    if (hash.indexOf('#/') === 0) return 'top';
    if (/^#(?:history|work|work-history)$/i.test(hash)) return 'experience';
    if (/^#(?:projects?|about)$/i.test(hash)) return 'top';
    return null;
  }

  function scrollToId(id) {
    var target = document.getElementById(id);
    if (target && typeof target.scrollIntoView === 'function') {
      target.scrollIntoView({ block: 'start' });
    }
  }

  function redirectLegacyHash() {
    var hash = window.location.hash || '';
    var targetId = legacyTarget(hash);
    if (!targetId) return;

    var nextHash = '#' + targetId;
    if (hash !== nextHash) {
      try {
        window.history.replaceState(null, '', nextHash);
      } catch (error) {
        window.location.hash = nextHash;
        return;
      }
    }
    scrollToId(targetId);
  }

  function init() {
    redirectLegacyHash();

    window.addEventListener('hashchange', redirectLegacyHash);

    document.addEventListener('click', function (event) {
      var target = event.target;
      if (!target || typeof target.closest !== 'function') return;
      var skip = target.closest('.skip-link');
      if (!skip) return;
      event.preventDefault();
      var main = document.getElementById('main-content');
      if (main) {
        if (typeof main.focus === 'function') main.focus();
        if (typeof main.scrollIntoView === 'function') main.scrollIntoView({ block: 'start' });
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

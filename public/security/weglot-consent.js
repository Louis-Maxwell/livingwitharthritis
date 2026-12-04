(function () {
  // Weglot translation switcher. Loads only after preferences consent, because it
  // sends page content to Weglot and stores the chosen language in the browser.
  var KEY = 'wg_292d072b0dbd669209c149d73f1b9f503'; // public client-side key
  var started = false;

  function hasConsent() {
    try {
      var raw = localStorage.getItem('lwa_cv3');
      if (raw !== null) {
        var c = JSON.parse(raw);
        return !!c && c.p === true;
      }
      return localStorage.getItem('cookie-consent') === 'accepted';
    } catch (e) { return false; }
  }

  function note(lang) {
    var id = 'lwa-machine-translated-note';
    var el = document.getElementById(id);
    if (!lang || lang === 'en') { if (el) el.remove(); return; }
    if (el) return;
    el = document.createElement('div');
    el.id = id;
    el.setAttribute('role', 'note');
    el.style.cssText = 'position:fixed;left:0;right:0;bottom:0;z-index:90;padding:8px 16px;font-size:13px;text-align:center;background:#f8f8f8;color:#222;border-top:1px solid #ddd';
    el.textContent = 'This page is machine translated and may contain errors. The English version is the original. For health decisions, check the English page or speak to your GP, pharmacist or other healthcare professional.';
    document.body.appendChild(el);
  }

  function start() {
    if (started || !hasConsent()) return;
    started = true;
    var s = document.createElement('script');
    s.src = 'https://cdn.weglot.com/weglot.min.js';
    s.async = true;
    s.onload = function () {
      try {
        Weglot.initialize({ api_key: KEY });
        Weglot.on('initialized', function () { note(Weglot.getCurrentLang()); });
        Weglot.on('languageChanged', function (l) { note(l); });
      } catch (e) {}
    };
    (document.head || document.documentElement).appendChild(s);
  }

  window.addEventListener('cookie-consent-accepted', start);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();

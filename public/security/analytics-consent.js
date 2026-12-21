      (function () {
        var GA_ID = 'G-ZLLSD3PXZ9';
        // The router reads this exact configured target, never a second ID literal.
        Object.defineProperty(window, '__LWA_GA4_ID__', { value: GA_ID, writable: false, configurable: false });
        var optionalLoaded = false;

        function readChoice() {
          try {
            var raw = localStorage.getItem('lwa_cv3');
            if (raw !== null) {
              var choice = JSON.parse(raw);
              if (!choice || typeof choice !== 'object') return null;
              return {
                a: choice.a === true,
                m: choice.m === true,
                stored: true
              };
            }
            if (localStorage.getItem('cookie-consent') === 'accepted') return { a: true, m: false, stored: true };
            if (localStorage.getItem('cookie-consent') === 'declined') return { a: false, m: false, stored: true };
            return null;
          } catch (e) { return null; }
        }

        function hasAnalyticsConsent() {
          var choice = readChoice();
          return !!(choice && choice.a);
        }

        // Google Consent Mode v2 (advanced). Defaults are denied and are queued
        // before js/config and before gtag.js is requested, so the first
        // cookieless ping can carry gcs=G100. Accept All stores analytics and
        // marketing, which updates both signals (gcs=G111). Essential Only
        // leaves them denied. Analytics without marketing is gcs=G101.
        function applyConsentUpdate() {
          var choice = readChoice();
          if (!choice) return;
          var ads = choice.m ? 'granted' : 'denied';
          window.gtag('consent', 'update', {
            analytics_storage: choice.a ? 'granted' : 'denied',
            ad_storage: ads,
            ad_user_data: ads,
            ad_personalization: ads
          });
        }

        window.dataLayer = window.dataLayer || [];
        window.gtag = function () { window.dataLayer.push(arguments); };
        window.gtag('consent', 'default', {
          ad_storage: 'denied',
          ad_user_data: 'denied',
          ad_personalization: 'denied',
          analytics_storage: 'denied',
          wait_for_update: 500,
          url_passthrough: false,
          ads_data_redaction: true
        });
        applyConsentUpdate();

        // Clarity runs only on public informational pages. Everything else
        // (chat, tools, quizzes, trackers, search, contact, donate, results,
        // unsubscribe, 404s, pages about children) is excluded because Clarity
        // can record rendered text and URLs, and must not run on sites or pages
        // aimed at under-18s. Anything not listed here is off by default.
        var CLARITY_ALLOW = ['/conditions/', '/guides/', '/blog/', '/library/', '/diet/', '/exercises/', '/supplements/', '/faq/', '/glossary/', '/myths/'];
        var CLARITY_ALLOW_EXACT = ['/', '/about', '/arthritis', '/symptoms', '/editorial-standards', '/clinical-governance', '/privacy', '/cookies', '/terms', '/accessibility', '/disclaimer', '/sources'];
        var clarityLoaded = false;
        var clarityStopped = false;

        function clarityRouteAllowed() {
          try {
            var u = new URL(window.location.href);
            if (u.hash) return false;
            var bad = false;
            u.searchParams.forEach(function (v, k) { if (!/^utm_(source|medium|campaign|content|term)$/.test(k)) bad = true; });
            if (bad) return false;
            var path = u.pathname.toLowerCase().replace(/\/+$/, '') || '/';
            if (/juvenile|child|kids|teen|young-people|under-18/.test(path)) return false;
            if (CLARITY_ALLOW_EXACT.indexOf(path) !== -1) return true;
            for (var i = 0; i < CLARITY_ALLOW.length; i++) {
              if (path.indexOf(CLARITY_ALLOW[i]) === 0 && path.length > CLARITY_ALLOW[i].length) return true;
            }
            return false;
          } catch (e) { return false; }
        }

        function syncClarity() {
          if (!hasAnalyticsConsent()) return;
          var ok = clarityRouteAllowed();
          if (!ok) {
            if (clarityLoaded && !clarityStopped && typeof window.clarity === 'function') {
              clarityStopped = true;
              try { window.clarity('stop'); } catch (e) {}
            }
            return;
          }
          if (clarityLoaded || clarityStopped) return;
          clarityLoaded = true;
          window.clarity = window.clarity || function () {
            (window.clarity.q = window.clarity.q || []).push(arguments);
          };
          window.clarity('consentv2', { ad_Storage: 'denied', analytics_Storage: 'granted' });
          var cl = document.createElement('script');
          cl.async = true;
          cl.src = 'https://www.clarity.ms/tag/zqk4l8tjvm';
          (document.head || document.documentElement).appendChild(cl);
        }

        function safePage() {
          var safeLocation = new URL(window.location.href);
          var campaign = [];
          ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'].forEach(function (k) {
            var v = safeLocation.searchParams.get(k);
            if (v && /^[a-z0-9][a-z0-9_.-]{0,59}$/i.test(v)) campaign.push(k + '=' + v);
          });
          safeLocation.username = ''; safeLocation.password = '';
          safeLocation.search = campaign.join('&'); safeLocation.hash = '';
          var privatePath = false;
          try {
            var decodedPath = decodeURIComponent(safeLocation.pathname);
            privatePath = /[^\s/@]+@[^\s/@]+\.[^\s/@]+/.test(decodedPath) || /\+?\d[\d ()-]{8,}\d/.test(decodedPath);
          } catch (e) { privatePath = true; }
          if (privatePath) safeLocation.pathname = '/';
          var safeReferrer = '';
          try { safeReferrer = new URL(document.referrer).origin + '/'; } catch (e) {}
          return { location: safeLocation.href, referrer: safeReferrer };
        }

        // GA4 loads on every page. Consent default is already queued.
        var page = safePage();
        window.gtag('js', new Date());
        window.gtag('config', GA_ID, {
          send_page_view: false,
          page_location: page.location,
          page_referrer: page.referrer
        });
        var ga = document.createElement('script');
        ga.async = true;
        ga.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
        (document.head || document.documentElement).appendChild(ga);

        function loadOptional() {
          if (optionalLoaded || !hasAnalyticsConsent()) return;
          optionalLoaded = true;

          window.evarist = window.evarist || function () {
            (window.evarist.q = window.evarist.q || []).push(arguments);
          };
          var ev = document.createElement('script');
          ev.src = 'https://app.evarist.ai/script.js';
          ev.setAttribute('data-evarist', '11C6BZx6hg');
          (document.head || document.documentElement).appendChild(ev);

          window.sa = window.sa || function () {
            (window.sa.q = window.sa.q || []).push(arguments);
          };
          var saScript = document.createElement('script');
          saScript.defer = true;
          saScript.src = 'https://tracker.searchableanalytics.com/s.js';
          saScript.setAttribute('data-domain', 'livingwitharthritis.org.uk');
          saScript.setAttribute('data-site-token', 'pst_ddc284b40b4fbac5ee4030fc');
          (document.head || document.documentElement).appendChild(saScript);

          syncClarity();
          if (window.history && !window.__LWA_CLARITY_NAV__) {
            window.__LWA_CLARITY_NAV__ = true;
            ['pushState', 'replaceState'].forEach(function (m) {
              var orig = window.history[m];
              if (typeof orig !== 'function') return;
              window.history[m] = function () {
                var r = orig.apply(this, arguments);
                syncClarity();
                return r;
              };
            });
            window.addEventListener('popstate', syncClarity);
          }

          window.__ANALYTICS_READY__ = true;
          window.dispatchEvent(new Event('analytics-ready'));
        }

        function onAccept() {
          applyConsentUpdate();
          loadOptional();
        }
        function onDecline() {
          // Customise can save analytics off with marketing on (or any other
          // mix). The banner stores the choice before dispatching, so honour
          // exactly what was stored instead of overriding it with all-denied.
          // Only hard-deny when there is no stored choice to honour.
          if (readChoice()) { applyConsentUpdate(); return; }
          window.gtag('consent', 'update', {
            analytics_storage: 'denied',
            ad_storage: 'denied',
            ad_user_data: 'denied',
            ad_personalization: 'denied'
          });
        }

        window.__loadAnalytics = loadOptional;
        window.addEventListener('cookie-consent-accepted', onAccept);
        window.addEventListener('cookie-consent-declined', onDecline);
        if (hasAnalyticsConsent()) loadOptional();
      })();

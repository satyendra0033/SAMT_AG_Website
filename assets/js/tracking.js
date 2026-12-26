/* SAMT AG — Structured GTM dataLayer User-Activity Tracking
   Works with Google Tag Manager (GTM-5FSXJ8QT), GA4, Google Ads, and Consent Mode v2.
   All tags fire through GTM based on consent state (cookie-consent.js). */
(function () {
  'use strict';

  window.dataLayer = window.dataLayer || [];

  var path = window.location.pathname || '/';
  var lang = (document.documentElement.lang || '').toLowerCase().indexOf('en') === 0 || /^\/en(\/|$)/.test(path) ? 'en' : 'de';

  function getPageSection(p) {
    var clean = p.replace(/^\/en(\/|$)/, '/').replace(/^\/+|\/+$/g, '').replace(/\/index\.html$/, '');
    if (!clean || clean === 'index.html') return 'home';
    var first = clean.split('/')[0];
    return first || 'home';
  }

  var pageSection = getPageSection(path);

  // Persist UTM & Google Ads click identifiers (gclid / gbraid / wbraid) in sessionStorage
  function getAttribution() {
    var keys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid', 'gbraid', 'wbraid'];
    var params = {};
    var stored = {};
    try { stored = JSON.parse(sessionStorage.getItem('samt_attribution_v1') || '{}'); } catch (e) {}
    try {
      var sp = new URLSearchParams(window.location.search);
      var hasNew = false;
      for (var i = 0; i < keys.length; i++) {
        var val = sp.get(keys[i]);
        if (val) {
          stored[keys[i]] = val;
          hasNew = true;
        }
      }
      if (hasNew) sessionStorage.setItem('samt_attribution_v1', JSON.stringify(stored));
    } catch (e) {}
    for (var j = 0; j < keys.length; j++) {
      if (stored[keys[j]]) params[keys[j]] = stored[keys[j]];
    }
    return params;
  }

  var attribution = getAttribution();

  function pushEvent(eventName, payload) {
    var data = {
      event: eventName,
      page_language: lang,
      page_section: pageSection,
      page_path: path
    };
    if (payload) {
      for (var k in payload) {
        if (Object.prototype.hasOwnProperty.call(payload, k) && payload[k] !== undefined && payload[k] !== '') {
          data[k] = payload[k];
        }
      }
    }
    window.dataLayer.push(data);
  }

  // 1. Page Context event (useful for GTM variables, GA4 custom dimensions & attribution)
  pushEvent('page_context', {
    page_title: document.title || '',
    utm_source: attribution.utm_source || '',
    utm_medium: attribution.utm_medium || '',
    utm_campaign: attribution.utm_campaign || '',
    utm_term: attribution.utm_term || '',
    utm_content: attribution.utm_content || '',
    gclid: attribution.gclid || ''
  });

  // Helper: identify where on the page a clicked element lives
  function getCtaLocation(el) {
    if (!el || !el.closest) return 'body';
    if (el.closest('#mobileMenu, .lux-mobile')) return 'mobile_menu';
    if (el.closest('header, .lux-header')) return 'header';
    if (el.closest('footer')) return 'footer';
    var sec = el.closest('section');
    if (sec) {
      if (sec.id) return 'section_' + sec.id;
      var sections = document.querySelectorAll('main section, body > section');
      if (sections.length && sections[0] === sec) return 'hero';
    }
    return 'content';
  }

  function cleanText(el) {
    return (el && (el.innerText || el.textContent || el.getAttribute('aria-label') || '')).replace(/\s+/g, ' ').trim().slice(0, 120);
  }

  // 2. Delegated Click Tracking (CTAs, Bookings, Courses, Login, Contact, Nav, Language, Outbound)
  document.addEventListener('click', function (e) {
    var target = e.target && e.target.closest ? e.target.closest('a, button') : null;
    if (!target) return;

    // Freshworks chat placeholder button click
    if (target.classList && target.classList.contains('lux-chat')) {
      pushEvent('chat_opened', { chat_trigger: 'button_click' });
      return;
    }

    if (target.tagName !== 'A') return;
    var href = target.getAttribute('href') || '';
    if (!href || href === '#') return;

    var text = cleanText(target);
    var location = getCtaLocation(target);

    // Primary Conversion: Google Calendar appointment booking
    if (/calendar\.app\.google/i.test(href)) {
      pushEvent('book_call_click', {
        cta_location: location,
        cta_text: text,
        destination_url: href
      });
      return;
    }

    // Contact: Email or Phone
    if (/^mailto:/i.test(href)) {
      pushEvent('contact_click', {
        contact_method: 'email',
        contact_value: href.replace(/^mailto:/i, '').split('?')[0],
        cta_location: location,
        cta_text: text
      });
      return;
    }
    if (/^tel:/i.test(href)) {
      pushEvent('contact_click', {
        contact_method: 'phone',
        contact_value: href.replace(/^tel:/i, ''),
        cta_location: location,
        cta_text: text
      });
      return;
    }

    // Akademie Course card click
    if (target.classList && target.classList.contains('lux-course')) {
      var titleEl = target.querySelector('.lux-course__title');
      pushEvent('course_click', {
        course_name: titleEl ? cleanText(titleEl) : text,
        destination_url: href,
        cta_location: location
      });
      return;
    }

    // Academy / LearnHouse Login click
    if (target.classList && target.classList.contains('lux-login')) {
      pushEvent('login_click', {
        cta_location: location,
        cta_text: text,
        destination_url: href
      });
      return;
    }

    // Language Switcher click
    if (target.closest && target.closest('.lux-lang')) {
      var toLang = (target.getAttribute('lang') || target.getAttribute('hreflang') || text).toLowerCase();
      pushEvent('language_switch', {
        from_lang: lang,
        to_lang: toLang,
        cta_location: location
      });
      return;
    }

    // Internal Navigation click
    if (target.closest && target.closest('.lux-nav, .lux-mobile__nav, footer')) {
      var isExternalNav = /^https?:\/\//i.test(href) && href.indexOf(window.location.hostname) === -1;
      if (!isExternalNav) {
        pushEvent('nav_click', {
          link_text: text,
          link_url: href,
          nav_location: location
        });
        return;
      }
    }

    // Other Outbound Links (LinkedIn, ProvenExpert, etc.)
    if (/^https?:\/\//i.test(href)) {
      try {
        var url = new URL(href);
        if (url.hostname && url.hostname !== window.location.hostname) {
          pushEvent('outbound_click', {
            link_domain: url.hostname,
            link_url: href,
            link_text: text,
            cta_location: location
          });
        }
      } catch (err) {}
    }
  }, true);

  // 3. Scroll Depth Milestones (25%, 50%, 75%, 90%)
  var scrollMilestones = [25, 50, 75, 90];
  var firedScroll = {};
  var scrollTicking = false;

  function checkScroll() {
    scrollTicking = false;
    var doc = document.documentElement;
    var scrollTop = window.pageYOffset || doc.scrollTop || 0;
    var scrollHeight = Math.max(doc.scrollHeight, document.body ? document.body.scrollHeight : 0) - window.innerHeight;
    if (scrollHeight <= 0) return;
    var pct = Math.round((scrollTop / scrollHeight) * 100);
    for (var i = 0; i < scrollMilestones.length; i++) {
      var m = scrollMilestones[i];
      if (pct >= m && !firedScroll[m]) {
        firedScroll[m] = true;
        pushEvent('scroll_milestone', { percent_scrolled: m });
      }
    }
  }

  window.addEventListener('scroll', function () {
    if (!scrollTicking) {
      scrollTicking = true;
      window.requestAnimationFrame(checkScroll);
    }
  }, { passive: true });

  // 4. Engaged Time Milestones (30s, 60s, 120s of active visible tab time)
  var engagedMilestones = [30, 60, 120];
  var firedEngaged = {};
  var activeSeconds = 0;

  setInterval(function () {
    if (document.visibilityState !== 'visible') return;
    activeSeconds += 5;
    for (var i = 0; i < engagedMilestones.length; i++) {
      var s = engagedMilestones[i];
      if (activeSeconds >= s && !firedEngaged[s]) {
        firedEngaged[s] = true;
        pushEvent('engaged_time', { seconds_engaged: s });
      }
    }
  }, 5000);
})();

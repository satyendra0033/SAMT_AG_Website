/* SAMT AG — Enhanced GTM dataLayer User-Activity, Attribution & Retargeting Tracking
   Works with Google Tag Manager (GTM-5FSXJ8QT), GA4 (G-BDFLN7CNQN), Google Ads (AW-18654406442),
   optional LinkedIn Insight Tag, and Consent Mode v2.
   All tags fire through GTM based on consent state (cookie-consent.js). */
(function () {
  'use strict';

  try {
    if (window.__SAMT_NO_TRACK === true || /(?:^|;\s*)samt_no_track=1(?:;|$)/.test(document.cookie || '')) {
      return;
    }
  } catch (e) {}

  window.dataLayer = window.dataLayer || [];

  var path = window.location.pathname || '/';
  var lang = (document.documentElement.lang || '').toLowerCase().indexOf('en') === 0 || /^\/en(\/|$)/.test(path) ? 'en' : 'de';

  function getPageSection(p) {
    var clean = p.replace(/^\/en(\/|$)/, '/').replace(/^\/+|\/+$/g, '').replace(/\/index\.html$/, '');
    if (!clean || clean === 'index.html') return 'home';
    return clean.split('/')[0] || 'home';
  }

  function getContentCategory(p) {
    var clean = p.replace(/^\/en(\/|$)/, '/').replace(/^\/+|\/+$/g, '').replace(/\/index\.html$/, '');
    if (!clean || clean === 'index.html') return 'home';
    if (clean === 'business-club') return 'business_club';
    if (clean === 'enterprise') return 'enterprise';
    if (clean === 'akademie') return 'akademie';
    if (clean === 'performance') return 'performance';
    if (clean.indexOf('case-studies') === 0) return 'case_studies';
    if (clean === 'wissen' || clean === 'insights') return 'wissen_hub';
    if (clean.indexOf('wissen/kurse/') === 0) return 'course_page';
    if (clean.indexOf('wissen/') === 0) return 'wissen_guide';
    if (clean === 'ueber-uns' || clean === 'about') return 'about';
    if (clean === 'kontakt' || clean === 'contact') return 'contact';
    if (clean === 'impressum' || clean === 'agb' || clean === 'datenschutz') return 'legal';
    return 'other';
  }

  var pageSection = getPageSection(path);
  var contentCategory = getContentCategory(path);

  // Persist Landing Page + UTM & Google Ads click IDs in sessionStorage
  function getAttribution() {
    var keys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid', 'gbraid', 'wbraid'];
    var stored = {};
    var landingPage = '';
    try {
      stored = JSON.parse(sessionStorage.getItem('samt_attribution_v1') || '{}');
      landingPage = sessionStorage.getItem('samt_landing_page_v1') || '';
      if (!landingPage) {
        landingPage = window.location.pathname + window.location.search;
        sessionStorage.setItem('samt_landing_page_v1', landingPage);
      }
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

    var params = { landing_page: landingPage || path };
    for (var j = 0; j < keys.length; j++) {
      if (stored[keys[j]]) params[keys[j]] = stored[keys[j]];
    }
    return params;
  }

  var attribution = getAttribution();
  window.SAMT_ATTRIBUTION = attribution;

  function pushEvent(eventName, payload) {
    var data = {
      event: eventName,
      page_language: lang,
      page_section: pageSection,
      content_category: contentCategory,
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

  // 1. Page Context event (GA4, Google Ads remarketing segments & LinkedIn audiences)
  pushEvent('page_context', {
    page_title: document.title || '',
    landing_page: attribution.landing_page || path,
    utm_source: attribution.utm_source || '',
    utm_medium: attribution.utm_medium || '',
    utm_campaign: attribution.utm_campaign || '',
    utm_term: attribution.utm_term || '',
    utm_content: attribution.utm_content || '',
    gclid: attribution.gclid || ''
  });

  function getCtaLocation(el) {
    if (!el || !el.closest) return 'body';
    if (el.getAttribute && el.getAttribute('data-cta-location')) return el.getAttribute('data-cta-location');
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

  // 2. Delegated Click Tracking
  document.addEventListener('click', function (e) {
    var target = e.target && e.target.closest ? e.target.closest('a, button') : null;
    if (!target) return;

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
        event_category: 'lead_generation',
        event_label: 'Google Schedule Click - ' + location,
        cta_location: location,
        cta_text: text,
        destination_url: href,
        utm_source: attribution.utm_source || '',
        utm_campaign: attribution.utm_campaign || ''
      });
      return;
    }

    if (/^mailto:/i.test(href)) {
      pushEvent('contact_click', {
        event_category: 'contact',
        event_label: 'Contact Click - email',
        contact_method: 'email',
        contact_value: href.replace(/^mailto:/i, '').split('?')[0],
        cta_location: location,
        cta_text: text
      });
      return;
    }
    if (/^tel:/i.test(href)) {
      pushEvent('contact_click', {
        event_category: 'contact',
        event_label: 'Contact Click - phone',
        contact_method: 'phone',
        contact_value: href.replace(/^tel:/i, ''),
        cta_location: location,
        cta_text: text
      });
      return;
    }

    if (target.classList && (target.classList.contains('lux-course') || target.hasAttribute('data-course-cta'))) {
      var titleEl = target.querySelector ? target.querySelector('.lux-course__title') : null;
      pushEvent('course_click', {
        event_category: 'engagement',
        course_name: titleEl ? cleanText(titleEl) : text,
        destination_url: href,
        cta_location: location
      });
      return;
    }

    if (target.classList && target.classList.contains('lux-login')) {
      pushEvent('login_click', {
        cta_location: location,
        cta_text: text,
        destination_url: href
      });
      return;
    }

    if (target.closest && target.closest('.lux-lang')) {
      var toLang = (target.getAttribute('lang') || target.getAttribute('hreflang') || text).toLowerCase();
      pushEvent('language_switch', {
        from_lang: lang,
        to_lang: toLang,
        cta_location: location
      });
      return;
    }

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

  // 4. Engaged Time Milestones (30s, 60s, 120s)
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

  // 5. Video Progress Milestones (25%, 50%, 75%) for retargeting & engagement
  function initVideoProgress() {
    var vids = document.querySelectorAll('video');
    vids.forEach(function (vid) {
      var fired = {};
      vid.addEventListener('timeupdate', function () {
        if (!vid.duration || vid.duration <= 0) return;
        var pct = Math.floor((vid.currentTime / vid.duration) * 100);
        var title = vid.getAttribute('data-video-title') || vid.getAttribute('aria-label') || document.title;
        [25, 50, 75].forEach(function (ms) {
          if (pct >= ms && !fired[ms]) {
            fired[ms] = true;
            pushEvent('video_progress', {
              event_category: 'video_engagement',
              video_title: title,
              percent_watched: ms
            });
          }
        });
      });
    });
  }

  // 6. Calculator Usage Tracking (ROAS calc & Performance budget slider, once per session per page)
  function initCalculatorTracking() {
    var firedCalc = false;
    function fireCalc(calcName) {
      if (firedCalc) return;
      firedCalc = true;
      pushEvent('calculator_used', {
        event_category: 'engagement',
        calculator_name: calcName
      });
    }
    var roas = document.getElementById('roasCalc');
    if (roas) {
      roas.addEventListener('input', function () { fireCalc('roas_breakeven_calculator'); }, { passive: true });
    }
    var slider = document.getElementById('budgetSlider');
    if (slider) {
      slider.addEventListener('input', function () { fireCalc('performance_budget_calculator'); }, { passive: true });
    }
  }

  function ready() {
    initVideoProgress();
    initCalculatorTracking();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ready);
  else ready();
})();

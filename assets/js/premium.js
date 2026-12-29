/* SAMT AG — premium theme behaviour: header state, mobile menu, image fallbacks, reveals. */
(function () {
  'use strict';
  var root = document.documentElement;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduce && 'IntersectionObserver' in window) root.classList.add('lux-js');

  /* Self-hosted images that fall back to typographic text until the file exists.
     Marked in markup with data-lux-img; CSS shows them only once loaded. */
  function markLoaded(img) {
    if (img.complete && img.naturalWidth > 0) img.classList.add('is-loaded');
    else img.addEventListener('load', function () { img.classList.add('is-loaded'); });
  }
  document.querySelectorAll('img[data-lux-img]').forEach(markLoaded);

  function ready(fn) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn);
    else fn();
  }

  ready(function () {
    /* Header: solid background once the page scrolls */
    var header = document.getElementById('siteHeader');
    if (header) {
      var onScroll = function () { header.classList.toggle('is-scrolled', window.scrollY > 12); };
      if (window.requestAnimationFrame) window.requestAnimationFrame(onScroll); else onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
    }

    /* Mobile menu */
    var burger = document.getElementById('menuToggle');
    var menu = document.getElementById('mobileMenu');
    if (burger && menu) {
      var setOpen = function (open) {
        burger.setAttribute('aria-expanded', open ? 'true' : 'false');
        menu.hidden = !open;
        document.body.style.overflow = open ? 'hidden' : '';
      };
      burger.addEventListener('click', function () { setOpen(menu.hidden); });
      menu.addEventListener('click', function (e) { if (e.target.closest('a')) setOpen(false); });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && !menu.hidden) { setOpen(false); burger.focus(); }
      });
      window.addEventListener('resize', function () { if (window.innerWidth >= 1024 && !menu.hidden) setOpen(false); });
    }

    /* Gentle reveal: explicit [data-reveal] plus common content blocks */
    if (!root.classList.contains('lux-js')) return;
    var targets = document.querySelectorAll(
      '[data-reveal], main section > div > .grid > *, main section .grid > div, .lux-pillar, .lux-col, .lux-fact, .lux-about__card'
    );
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add('is-in'); io.unobserve(entry.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    var seen = new Set();
    targets.forEach(function (el) {
      if (seen.has(el) || el.closest('.lux-reveal')) return;
      seen.add(el);
      var parent = el.parentElement;
      var idx = parent ? Array.prototype.indexOf.call(parent.children, el) : 0;
      el.style.transitionDelay = Math.min(idx, 4) * 80 + 'ms';
      el.classList.add('lux-reveal');
      io.observe(el);
    });
  });
})();

/* Footer copyright year, always current */
(function () {
  function setYear() { document.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = String(new Date().getFullYear()); }); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', setYear); else setYear();
})();

/* Anti-scraper contact protection: decodes XOR-73 byte arrays only on user click */
(function () {
  function decode(bytes) {
    var out = '';
    for (var i = 0; i < bytes.length; i++) out += String.fromCharCode(bytes[i] ^ 73);
    return out;
  }
  function getPageMeta() {
    var path = window.location.pathname || '/';
    var lang = (document.documentElement.lang || '').toLowerCase().indexOf('en') === 0 || /^\/en(\/|$)/.test(path) ? 'en' : 'de';
    var clean = path.replace(/^\/en(\/|$)/, '/').replace(/^\/+|\/+$/g, '').replace(/\/index\.html$/, '');
    var section = clean ? clean.split('/')[0] : 'home';
    return { lang: lang, section: section, path: path };
  }
  function initContactGuard() {
    var buttons = document.querySelectorAll('button[data-cg][data-cg-t]');
    if (!buttons.length) return;
    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var raw = btn.getAttribute('data-cg') || '';
        var type = btn.getAttribute('data-cg-t') || '';
        if (!raw || (type !== 'e' && type !== 'p')) return;
        var nums = raw.split(',').map(function (n) { return parseInt(n, 10); });
        if (nums.some(function (n) { return isNaN(n); })) return;
        var val = decode(nums);
        var link = document.createElement('a');
        link.href = '#';
        link.className = 'lux-cg-revealed';
        link.textContent = val;
        link.setAttribute('data-cg-active', type);
        var loc = btn.closest('header') ? 'header' : (btn.closest('footer') ? 'footer' : 'content');
        link.addEventListener('click', function (ev) {
          ev.preventDefault();
          var method = type === 'e' ? 'email' : 'phone';
          var meta = getPageMeta();
          window.dataLayer = window.dataLayer || [];
          window.dataLayer.push({
            event: 'contact_click',
            event_category: 'contact',
            event_label: 'Contact Click - ' + method,
            contact_method: method,
            contact_value: val,
            cta_location: loc,
            page_language: meta.lang,
            page_section: meta.section,
            page_path: meta.path
          });
          if (type === 'e') {
            window.location.href = 'mail' + 'to:' + val;
          } else {
            window.location.href = 'te' + 'l:' + val.replace(/\s+/g, '');
          }
        });
        btn.replaceWith(link);
        link.focus();
      });
    });
  }
  function initDropdowns() {
    var groups = document.querySelectorAll('.lux-nav__group');
    if (!groups.length) return;
    groups.forEach(function (g) {
      var btn = g.querySelector('button.lux-nav__trigger');
      if (!btn) return;
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        var open = g.classList.toggle('is-open');
        btn.setAttribute('aria-expanded', open ? 'true' : 'false');
        groups.forEach(function (other) {
          if (other !== g) {
            other.classList.remove('is-open');
            var ob = other.querySelector('button.lux-nav__trigger');
            if (ob) ob.setAttribute('aria-expanded', 'false');
          }
        });
      });
    });
    document.addEventListener('click', function (e) {
      groups.forEach(function (g) {
        if (!g.contains(e.target)) {
          g.classList.remove('is-open');
          var ob = g.querySelector('button.lux-nav__trigger');
          if (ob) ob.setAttribute('aria-expanded', 'false');
        }
      });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        groups.forEach(function (g) {
          g.classList.remove('is-open');
          var ob = g.querySelector('button.lux-nav__trigger');
          if (ob) ob.setAttribute('aria-expanded', 'false');
        });
      }
    });
  }
  function initTeaserVideoTracking() {
    document.querySelectorAll('video[data-video-title]').forEach(function (vid) {
      if (vid.id === 'homeVideo') return;
      var fired = false;
      vid.addEventListener('play', function () {
        if (fired) return;
        fired = true;
        var meta = getPageMeta();
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({
          event: 'course_teaser_play',
          event_category: 'video_engagement',
          video_title: vid.getAttribute('data-video-title') || document.title,
          page_language: meta.lang,
          page_section: meta.section,
          page_path: meta.path
        });
      });
    });
  }
  function initHomepageVideo() {
    var vid = document.getElementById('homeVideo');
    var playBtn = document.getElementById('homeVideoPlayBtn');
    if (!vid) return;

    var isMobile = (window.matchMedia && window.matchMedia('(max-width: 767px)').matches) ||
      (navigator.connection && navigator.connection.saveData);
    var srcMobile = vid.getAttribute('data-src-mobile') || '';
    var srcDesktop = vid.getAttribute('data-src-desktop') || '';
    var chosen = (isMobile && srcMobile) ? srcMobile : (srcDesktop || srcMobile);
    var variant = (isMobile && srcMobile) ? 'mobile_720p' : 'desktop_1080p';

    var sourceEl = vid.querySelector('source');
    var loaded = false;
    if (chosen && sourceEl && !sourceEl.getAttribute('src')) {
      sourceEl.setAttribute('src', chosen);
      if (typeof vid.load === 'function') {
        vid.load();
        loaded = true;
      }
    }

    function ensureLoaded() {
      if (loaded) return;
      loaded = true;
      if (chosen && sourceEl) sourceEl.setAttribute('src', chosen);
      if (typeof vid.load === 'function') vid.load();
    }

    var fired = false;
    function trackPlay() {
      if (fired) return;
      fired = true;
      var meta = getPageMeta();
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: 'video_play_homepage',
        event_category: 'video_engagement',
        video_title: vid.getAttribute('data-video-title') || 'SAMT AG Homepage Overview (DE)',
        video_variant: variant,
        page_language: meta.lang,
        page_section: meta.section || 'home',
        page_path: meta.path
      });
    }

    if (playBtn) {
      playBtn.addEventListener('click', function () {
        ensureLoaded();
        playBtn.classList.add('is-hidden');
        var p = vid.play();
        if (p && typeof p.catch === 'function') {
          p.catch(function () { playBtn.classList.remove('is-hidden'); });
        }
      });
    }

    vid.addEventListener('play', function () {
      if (playBtn) playBtn.classList.add('is-hidden');
      trackPlay();
    });
  }
  function boot() {
    initContactGuard();
    initDropdowns();
    initTeaserVideoTracking();
    initHomepageVideo();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();

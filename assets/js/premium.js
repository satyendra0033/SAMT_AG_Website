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
      onScroll();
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
        link.addEventListener('click', function (ev) {
          ev.preventDefault();
          var contactType = type === 'e' ? 'email' : 'phone';
          if (window.dataLayer && Array.isArray(window.dataLayer)) {
            window.dataLayer.push({ event: 'contact_click', contact_type: contactType });
          }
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
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initContactGuard);
  else initContactGuard();
})();

/* SAMT AG Akademie — live course list from the public LearnHouse API (samt.learnhouse.io).
   The endpoint returns only published, public courses and needs no token, so nothing secret
   ships in this file. All API text is inserted with textContent (never innerHTML). */
(function () {
  'use strict';
  var API = 'https://api.learnhouse.io/api/v1/courses/org_slug/samt/page/1/limit/50';
  var ORG_UUID = 'org_d6ecefad-a345-4725-8720-a4eea4fe5f38';
  var MEDIA = 'https://media.cdn.learnhouse.io/content/orgs/' + ORG_UUID + '/courses/';
  var SITE = 'https://samt.learnhouse.io';

  var root = document.getElementById('courseList');
  if (!root) return;
  var en = (root.getAttribute('data-lang') || document.documentElement.lang || '').indexOf('en') === 0;
  var T = en ? {
    loading: 'Loading courses …', error: 'The course list could not be loaded right now.',
    all: 'View all courses on samt.learnhouse.io', open: 'View course', minutes: 'min', lang: { de: 'German', en: 'English' }
  } : {
    loading: 'Kurse werden geladen …', error: 'Die Kursliste konnte gerade nicht geladen werden.',
    all: 'Alle Kurse auf samt.learnhouse.io ansehen', open: 'Zum Kurs', minutes: 'Min.', lang: { de: 'Deutsch', en: 'Englisch' }
  };

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function shorten(s, n) {
    s = String(s || '').replace(/\s+/g, ' ').trim();
    if (s.length <= n) return s;
    var cut = s.slice(0, n); return cut.slice(0, cut.lastIndexOf(' ')) + ' …';
  }
  function courseUrl(c) {
    var id = c.slug || String(c.course_uuid || '').replace(/^course_/, '');
    return SITE + '/course/' + encodeURIComponent(id);
  }
  function status(text, withLink) {
    root.textContent = '';
    var p = el('p', 'lux-courses__status', text);
    root.appendChild(p);
    if (withLink) {
      var a = el('a', 'lux-textlink lux-textlink--dark', T.all + ' →');
      a.href = SITE + '/'; a.target = '_blank'; a.rel = 'noopener';
      root.appendChild(a);
    }
  }

  function card(c) {
    var a = el('a', 'lux-course');
    a.href = courseUrl(c); a.target = '_blank'; a.rel = 'noopener';

    var media = el('div', 'lux-course__media');
    if (c.thumbnail_image) {
      var img = el('img');
      img.src = MEDIA + encodeURIComponent(c.course_uuid) + '/thumbnails/' + encodeURIComponent(c.thumbnail_image);
      img.alt = c.name || ''; img.loading = 'lazy'; img.decoding = 'async';
      img.addEventListener('error', function () { media.classList.add('is-empty'); img.remove(); });
      media.appendChild(img);
    } else { media.classList.add('is-empty'); }
    a.appendChild(media);

    var body = el('div', 'lux-course__body');
    var meta = el('div', 'lux-course__meta');
    var loc = (c.default_locale || '').slice(0, 2);
    if (T.lang[loc]) meta.appendChild(el('span', null, T.lang[loc]));
    var mins = c.seo && c.seo.workload_minutes;
    if (mins) meta.appendChild(el('span', null, '≈ ' + mins + ' ' + T.minutes));
    if (meta.childNodes.length) body.appendChild(meta);
    body.appendChild(el('h3', 'lux-course__title', c.name || ''));
    body.appendChild(el('p', 'lux-course__desc', shorten(c.description || c.about, 210)));
    var go = el('span', 'lux-course__link', T.open + ' →');
    body.appendChild(go);
    a.appendChild(body);
    return a;
  }

  // Pages carry a pre-rendered list (npm run prerender): keep it visible, refresh it silently,
  // and keep it if the API is unreachable.
  var pre = root.hasAttribute('data-prerendered');
  if (!pre) status(T.loading);
  fetch(API, { headers: { Accept: 'application/json' } })
    .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
    .then(function (list) {
      var courses = (Array.isArray(list) ? list : []).filter(function (c) { return c && c.public && c.published; });
      if (!courses.length) { if (!pre) status(T.error, true); return; }
      courses.sort(function (x, y) { return String(y.update_date).localeCompare(String(x.update_date)); });
      root.textContent = '';
      var grid = el('div', 'lux-courses__grid');
      courses.forEach(function (c) { grid.appendChild(card(c)); });
      root.appendChild(grid);
    })
    .catch(function () { if (!pre) status(T.error, true); });
})();

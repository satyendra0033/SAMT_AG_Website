// SAMT AG — Cloudflare Worker (Canonical 301 Redirects, Security Headers, Branded 404, Static Assets & Business Club Inquiry API)
const CALENDAR_URL = 'https://calendar.app.google/zPS2yERXuhWTopxi8';
const CANONICAL_HOST = 'samt.ag';

const SECURITY_HEADERS = {
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'X-Frame-Options': 'SAMEORIGIN',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
  'Content-Security-Policy': [
    "default-src 'self'",
    "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://*.googletagmanager.com https://www.google-analytics.com https://*.google-analytics.com https://googleads.g.doubleclick.net https://www.googleadservices.com https://pagead2.googlesyndication.com https://*.googlesyndication.com https://eu.fw-cdn.com https://*.freshchat.com https://*.freshworks.com https://www.clarity.ms https://*.clarity.ms",
    "style-src 'self' 'unsafe-inline' https://eu.fw-cdn.com https://*.freshchat.com https://*.freshworks.com",
    "img-src 'self' data: blob: https://media.cdn.learnhouse.io https://www.googletagmanager.com https://www.google-analytics.com https://*.google-analytics.com https://www.google.com https://*.google.com https://www.google.ch https://*.google.ch https://www.googleadservices.com https://pagead2.googlesyndication.com https://*.googlesyndication.com https://googleads.g.doubleclick.net https://*.doubleclick.net https://*.clarity.ms https://eu.fw-cdn.com https://*.freshchat.com https://*.freshworks.com",
    "font-src 'self' data: https://eu.fw-cdn.com https://*.freshchat.com https://*.freshworks.com",
    "media-src 'self' blob:",
    "connect-src 'self' https://api.learnhouse.io https://www.google-analytics.com https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com https://*.googletagmanager.com https://www.google.com https://*.google.com https://www.google.ch https://*.google.ch https://www.googleadservices.com https://pagead2.googlesyndication.com https://*.googlesyndication.com https://stats.g.doubleclick.net https://googleads.g.doubleclick.net https://*.doubleclick.net https://*.clarity.ms https://eu.fw-cdn.com https://*.freshchat.com https://*.freshworks.com https://*.freshmarketer.eu wss://*.freshchat.com",
    "frame-src 'self' https://www.googletagmanager.com https://eu.fw-cdn.com https://*.freshchat.com https://*.freshworks.com https://*.doubleclick.net",
    "object-src 'none'",
    "base-uri 'self'",
    "frame-ancestors 'self'",
    "form-action 'self'"
  ].join('; ')
};

const LEGACY_REDIRECTS = new Map([
  ['/index.html', '/'],
  ['/en/index.html', '/en/'],
  ['/consulting', '/business-club/'],
  ['/consulting/', '/business-club/'],
  ['/consulting.html', '/business-club/'],
  ['/en/consulting', '/en/business-club/'],
  ['/en/consulting/', '/en/business-club/'],
  ['/en/consulting.html', '/en/business-club/'],
  ['/agb.html', '/agb/'],
  ['/en/agb.html', '/en/agb/'],
  ['/akademie.html', '/akademie/'],
  ['/en/akademie.html', '/en/akademie/'],
  ['/datenschutz.html', '/datenschutz/'],
  ['/en/datenschutz.html', '/en/datenschutz/'],
  ['/enterprise.html', '/enterprise/'],
  ['/en/enterprise.html', '/en/enterprise/'],
  ['/impressum.html', '/impressum/'],
  ['/en/impressum.html', '/en/impressum/'],
  ['/performance.html', '/performance/'],
  ['/en/performance.html', '/en/performance/'],
  ['/ueber-uns.html', '/ueber-uns/'],
  ['/about', '/en/about/'],
  ['/about/', '/en/about/'],
  ['/about.html', '/en/about/'],
  ['/en/about.html', '/en/about/'],
  ['/kontakt.html', '/kontakt/'],
  ['/contact', '/en/contact/'],
  ['/contact/', '/en/contact/'],
  ['/contact.html', '/en/contact/'],
  ['/en/contact.html', '/en/contact/'],
  ['/insights', '/en/insights/'],
  ['/insights/', '/en/insights/'],
  ['/blog', '/wissen/'],
  ['/blog/', '/wissen/'],
  ['/wissen.html', '/wissen/'],
  ['/wissen/ki-vertrieb', '/wissen/ki-im-b2b-vertrieb/'],
  ['/wissen/ki-vertrieb/', '/wissen/ki-im-b2b-vertrieb/'],
  ['/wissen/vertriebsstrategie', '/wissen/b2b-vertrieb-aufbauen/'],
  ['/wissen/vertriebsstrategie/', '/wissen/b2b-vertrieb-aufbauen/'],
  ['/wissen/sales-funnel', '/wissen/b2b-sales-funnel/'],
  ['/wissen/sales-funnel/', '/wissen/b2b-sales-funnel/'],
  ['/club', '/business-club/'],
  ['/club/', '/business-club/'],
  ['/wissen/geo-ki-sichtbarkeit', '/wissen/geo-aeo-fuer-b2b/'],
  ['/wissen/geo-ki-sichtbarkeit/', '/wissen/geo-aeo-fuer-b2b/'],
  ['/wissen/linkedin-b2b-leadgenerierung', '/wissen/linkedin-profil-geschaeftsfuehrer/'],
  ['/wissen/linkedin-b2b-leadgenerierung/', '/wissen/linkedin-profil-geschaeftsfuehrer/'],
  ['/wissen/b2b-kaltakquise-leitfaden', '/wissen/b2b-kaltakquise-dach/'],
  ['/wissen/b2b-kaltakquise-leitfaden/', '/wissen/b2b-kaltakquise-dach/'],
  ['/wissen/b2b-vertriebsberatung-auswaehlen', '/wissen/b2b-vertriebsberatung/'],
  ['/wissen/b2b-vertriebsberatung-auswaehlen/', '/wissen/b2b-vertriebsberatung/']
]);

const CANONICAL_NO_SLASH_PATHS = new Set([
  '/en',
  '/akademie',
  '/business-club',
  '/enterprise',
  '/performance',
  '/case-studies',
  '/ueber-uns',
  '/kontakt',
  '/wissen',
  '/wissen/ki-im-b2b-vertrieb',
  '/wissen/b2b-vertrieb-aufbauen',
  '/wissen/geo-aeo-fuer-b2b',
  '/wissen/roas-berechnen',
  '/wissen/ki-sichtbarkeit-messen',
  '/wissen/einwandbehandlung',
  '/wissen/b2b-kaltakquise-dach',
  '/wissen/elevator-pitch',
  '/wissen/bedarfsanalyse',
  '/wissen/angebot-nachfassen',
  '/wissen/crm-kleine-unternehmen',
  '/wissen/linkedin-profil-geschaeftsfuehrer',
  '/wissen/setter-closer-aufbau',
  '/wissen/b2b-leadgenerierung',
  '/wissen/b2b-neukundenakquise',
  '/wissen/b2b-sales-funnel',
  '/wissen/vertriebskennzahlen',
  '/wissen/vertrieb-delegieren',
  '/wissen/positionierung',
  '/wissen/lead-nurturing',
  '/wissen/umsatz-steigern',
  '/wissen/key-account-management-b2b',
  '/wissen/b2b-vertriebsberatung',
  '/wissen/b2b-customer-journey-trust-marketing',
  '/wissen/automatische-lead-loops-ki-crm',
  '/wissen/crm-offline-conversions-ads',
  '/wissen/kurse/kaufbereite-kunden-erkennen',
  '/wissen/kurse/ki-sichtbarkeit',
  '/wissen/kurse/lead-friedhof',
  '/wissen/kurse/roas-mediaplanung',
  '/wissen/kurse/telefonakquise-b2b',
  '/wissen/kurse/seo-geo-kurs',
  '/impressum',
  '/agb',
  '/datenschutz',
  '/en/akademie',
  '/en/business-club',
  '/en/enterprise',
  '/en/performance',
  '/en/case-studies',
  '/en/about',
  '/en/contact',
  '/en/insights',
  '/en/impressum',
  '/en/agb',
  '/en/datenschutz'
]);

function redirectResponse(targetUrl) {
  return new Response(null, {
    status: 301,
    headers: {
      Location: targetUrl,
      'Cache-Control': 'public, max-age=86400',
      ...SECURITY_HEADERS
    }
  });
}

function jsonResponse(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      ...SECURITY_HEADERS
    }
  });
}

function clean(value, maxLen = 400) {
  if (typeof value !== 'string') return '';
  return value.replace(/[\r\n\t]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, maxLen);
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

function escapeHtml(str) {
  return str
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

async function maybeSendEmail(env, payload) {
  if (!env.EMAIL || typeof env.EMAIL.send !== 'function') {
    return { sent: false, reason: 'email_binding_not_configured' };
  }
  try {
    await env.EMAIL.send({
      from: { email: 'noreply@notify.samt.ag', name: 'SAMT AG Website' },
      to: 'th@samt.ag',
      replyTo: payload.replyTo || undefined,
      subject: payload.subject,
      text: payload.text,
      html: payload.html
    });
    return { sent: true };
  } catch (err) {
    console.error(JSON.stringify({ event: 'email_send_error', message: err instanceof Error ? err.message : String(err) }));
    return { sent: false, reason: 'email_send_failed' };
  }
}

async function handleInquiry(request, env) {
  let data;
  try {
    data = await request.json();
  } catch {
    return jsonResponse({ ok: false, error: 'invalid_json' }, 400);
  }

  // Honeypot anti-spam check
  if (clean(data.website_hp, 50)) {
    return jsonResponse({ ok: true, id: crypto.randomUUID(), calendarUrl: CALENDAR_URL });
  }

  const name = clean(data.name, 140);
  const company = clean(data.company, 200);
  const role = clean(data.role, 100);
  const email = clean(data.email, 180);
  const focus = clean(data.focus, 1200);
  const lang = data.lang === 'en' ? 'en' : 'de';

  if (!name || !company || !role) {
    return jsonResponse({ ok: false, error: 'missing_required_fields' }, 400);
  }
  if (email && !isValidEmail(email)) {
    return jsonResponse({ ok: false, error: 'invalid_email' }, 400);
  }

  const id = crypto.randomUUID();
  const timestamp = new Date().toISOString();

  console.log(JSON.stringify({
    event: 'business_club_inquiry',
    id,
    timestamp,
    lang,
    name,
    company,
    role,
    email: email || null,
    focus: focus || null
  }));

  const text = [
    `New SAMT Business Club Admission Inquiry (${lang.toUpperCase()})`,
    `ID: ${id}`,
    `Time: ${timestamp}`,
    `Name: ${name}`,
    `Company: ${company}`,
    `Role: ${role}`,
    email ? `Email: ${email}` : null,
    focus ? `Strategic Focus: ${focus}` : null
  ].filter(Boolean).join('\n');

  const html = `<h2>SAMT Business Club — Admission Inquiry (${lang.toUpperCase()})</h2>` +
    `<p><strong>ID:</strong> ${escapeHtml(id)}<br>` +
    `<strong>Name:</strong> ${escapeHtml(name)}<br>` +
    `<strong>Company:</strong> ${escapeHtml(company)}<br>` +
    `<strong>Role:</strong> ${escapeHtml(role)}<br>` +
    (email ? `<strong>Email:</strong> ${escapeHtml(email)}<br>` : '') +
    (focus ? `<strong>Strategic Focus:</strong> ${escapeHtml(focus)}<br>` : '') +
    `<strong>Submitted:</strong> ${escapeHtml(timestamp)}</p>`;

  const emailStatus = await maybeSendEmail(env, {
    subject: `[Business Club ${lang.toUpperCase()}] ${name} — ${company}`,
    replyTo: email || undefined,
    text,
    html
  });

  return jsonResponse({
    ok: true,
    id,
    emailSent: emailStatus.sent,
    calendarUrl: CALENDAR_URL
  });
}

async function handleContactInquiry(request, env) {
  let data;
  try {
    data = await request.json();
  } catch {
    return jsonResponse({ ok: false, error: 'invalid_json' }, 400);
  }

  // Honeypot anti-spam check
  if (clean(data.website_hp, 50)) {
    return jsonResponse({ ok: true, id: crypto.randomUUID(), calendarUrl: CALENDAR_URL });
  }

  const name = clean(data.name, 140);
  const company = clean(data.company, 200);
  const contact = clean(data.contact, 180);
  const topic = clean(data.topic, 80) || 'erstgespraech';
  const lang = data.lang === 'en' ? 'en' : 'de';

  if (!name || !company || !contact) {
    return jsonResponse({ ok: false, error: 'missing_required_fields' }, 400);
  }

  const rawAttr = data.attribution && typeof data.attribution === 'object' ? data.attribution : {};
  const attribution = {};
  for (const key of ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'gclid', 'landing_page', 'referrer']) {
    const val = clean(rawAttr[key], 300);
    if (val) attribution[key] = val;
  }

  const id = crypto.randomUUID();
  const timestamp = new Date().toISOString();

  console.log(JSON.stringify({
    event: 'contact_inquiry',
    id,
    timestamp,
    lang,
    name,
    company,
    contact,
    topic,
    attribution: Object.keys(attribution).length ? attribution : null
  }));

  const attrLines = Object.entries(attribution).map(([k, v]) => `${k}: ${v}`);
  const attrHtml = Object.entries(attribution)
    .map(([k, v]) => `<br><strong>${escapeHtml(k)}:</strong> ${escapeHtml(v)}`)
    .join('');

  const text = [
    `New SAMT AG Contact / Callback Inquiry (${lang.toUpperCase()})`,
    `ID: ${id}`,
    `Time: ${timestamp}`,
    `Name: ${name}`,
    `Company: ${company}`,
    `Contact: ${contact}`,
    `Topic: ${topic}`,
    ...attrLines
  ].join('\n');

  const html = `<h2>SAMT AG — Contact Inquiry (${lang.toUpperCase()})</h2>` +
    `<p><strong>ID:</strong> ${escapeHtml(id)}<br>` +
    `<strong>Name:</strong> ${escapeHtml(name)}<br>` +
    `<strong>Company:</strong> ${escapeHtml(company)}<br>` +
    `<strong>Contact:</strong> ${escapeHtml(contact)}<br>` +
    `<strong>Topic:</strong> ${escapeHtml(topic)}<br>` +
    `<strong>Submitted:</strong> ${escapeHtml(timestamp)}` +
    attrHtml +
    `</p>`;

  const subjectPrefix = lang === 'en' ? '[Contact EN]' : '[Kontakt DE]';
  const emailStatus = await maybeSendEmail(env, {
    subject: `${subjectPrefix} ${name} — ${company}`,
    replyTo: isValidEmail(contact) ? contact : undefined,
    text,
    html
  });

  return jsonResponse({
    ok: true,
    id,
    emailSent: emailStatus.sent,
    calendarUrl: CALENDAR_URL
  });
}

function cacheHeaderForPath(pathname) {
  if (/^\/assets\/(video|img|fonts|css|js)\//.test(pathname)) {
    return 'public, max-age=31536000, immutable';
  }
  if (pathname === '/favicon.ico') {
    return 'public, max-age=604800';
  }
  if (pathname === '/cookie-consent.js') {
    return 'public, max-age=86400';
  }
  if (pathname === '/robots.txt' || pathname === '/ads.txt' || pathname === '/sitemap.xml' || pathname === '/video-sitemap.xml' || pathname === '/llms.txt') {
    return 'public, max-age=3600';
  }
  return 'public, max-age=300';
}

const LEGACY_GONE_PATTERN = /^\/(dividenden-sammler|comments\/feed|feed|wp-admin|wp-login\.php|xmlrpc\.php|etf|saeule-3a|darf-man-als-deutscher|vermoegensverwaltung|kapitalanlage|geldanlage|bitcoin-futures|assets-under-management|handel-commodities|global-capital-investment|capital-asset-management|issuer-risk|behavioral-finance-theory|dividend|11-habits-of-successful-investors|real-estate-investing|what-are-emerging-markets|asset-backed-securities|investing-strategy)(\/|$|-|_)/i;

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const { pathname } = url;

    if (request.method === 'POST' && pathname === '/api/business-club-inquiry') {
      return handleInquiry(request, env);
    }

    if (request.method === 'POST' && pathname === '/api/contact-inquiry') {
      return handleContactInquiry(request, env);
    }

    if (pathname.startsWith('/api/') && request.method !== 'POST') {
      return new Response('Method Not Allowed', {
        status: 405,
        headers: {
          Allow: 'POST',
          'X-Robots-Tag': 'noindex, nofollow',
          'Cache-Control': 'no-store',
          ...SECURITY_HEADERS
        }
      });
    }

    if (request.method !== 'GET' && request.method !== 'HEAD') {
      return new Response('Method Not Allowed', { status: 405, headers: SECURITY_HEADERS });
    }

    const lowerPath = pathname.toLowerCase();

    // Return 410 Gone for retired legacy WordPress / wealth-management paths
    if (LEGACY_GONE_PATTERN.test(lowerPath)) {
      return new Response('Gone', {
        status: 410,
        headers: {
          'Content-Type': 'text/plain; charset=utf-8',
          'X-Robots-Tag': 'noindex, nofollow',
          'Cache-Control': 'public, max-age=86400',
          ...SECURITY_HEADERS
        }
      });
    }

    // 0. Legacy en.samt.ag subdomain -> canonical https://samt.ag/en/
    if (url.hostname === `en.${CANONICAL_HOST}` || url.hostname === `www.en.${CANONICAL_HOST}`) {
      return redirectResponse(`https://${CANONICAL_HOST}/en/`);
    }

    // 1. Canonical host & HTTPS enforcement (www.samt.ag -> samt.ag, http -> https)
    if (url.hostname === `www.${CANONICAL_HOST}` || (url.hostname === CANONICAL_HOST && url.protocol === 'http:')) {
      const legacyTarget = LEGACY_REDIRECTS.get(lowerPath);
      const nextPath = legacyTarget || (CANONICAL_NO_SLASH_PATHS.has(lowerPath) ? `${pathname}/` : pathname);
      return redirectResponse(`https://${CANONICAL_HOST}${nextPath}${url.search}`);
    }

    // 2. Explicit legacy .html and alias 301 redirects
    const legacyTarget = LEGACY_REDIRECTS.get(lowerPath);
    if (legacyTarget) {
      return redirectResponse(`https://${url.hostname}${legacyTarget}${url.search}`);
    }

    // 3. Canonical trailing-slash 301 redirects (eliminates Static Assets 307 redirects)
    if (CANONICAL_NO_SLASH_PATHS.has(lowerPath)) {
      return redirectResponse(`https://${url.hostname}${pathname}/${url.search}`);
    }

    // 4. Static asset fetch with security headers & branded HTML 404 fallback
    if (env.ASSETS && typeof env.ASSETS.fetch === 'function') {
      const assetResponse = await env.ASSETS.fetch(request);

      if (assetResponse.status === 404) {
        const contentType = assetResponse.headers.get('content-type') || '';
        if (!contentType.includes('text/html')) {
          const notFoundReq = new Request(new URL('/404.html', url.origin).toString(), { method: request.method });
          const notFoundRes = await env.ASSETS.fetch(notFoundReq);
          if (notFoundRes.status === 200) {
            const nfHeaders = new Headers(notFoundRes.headers);
            for (const [k, v] of Object.entries(SECURITY_HEADERS)) {
              nfHeaders.set(k, v);
            }
            nfHeaders.set('Content-Type', 'text/html; charset=utf-8');
            nfHeaders.set('Cache-Control', 'no-store');
            return new Response(notFoundRes.body, { status: 404, headers: nfHeaders });
          }
        }
      }

      const headers = new Headers(assetResponse.headers);
      for (const [k, v] of Object.entries(SECURITY_HEADERS)) {
        headers.set(k, v);
      }
      if (assetResponse.status === 200 || assetResponse.status === 206) {
        headers.set('Cache-Control', cacheHeaderForPath(pathname));
      } else if (assetResponse.status === 404) {
        headers.set('Cache-Control', 'no-store');
      }
      return new Response(assetResponse.body, {
        status: assetResponse.status,
        statusText: assetResponse.statusText,
        headers
      });
    }

    return new Response('Not Found', {
      status: 404,
      headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store', ...SECURITY_HEADERS }
    });
  }
};

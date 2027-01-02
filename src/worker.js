// SAMT AG — Cloudflare Worker (Canonical 301 Redirects, Security Headers, Branded 404, Static Assets & Business Club Inquiry API)
import { CANONICAL_NO_SLASH_PATHS } from './canonical-paths.generated.js';

const CALENDAR_URL = 'https://calendar.app.google/zPS2yERXuhWTopxi8';
const CANONICAL_HOST = 'samt.ag';
const EXCLUDED_TRACKING_COUNTRIES = new Set(['IN']);

const FRESHSALES_API_BASE = 'https://samtag.myfreshworks.com/crm/sales/api';
const FRESHSALES_UI_BASE = 'https://samtag.myfreshworks.com/crm/sales';
const FRESHSALES_OWNER_ID = 202000015982;
const FRESHSALES_PIPELINE_ID = 202000136929;
const FRESHSALES_STAGE_NEW_ID = 202000961841;
const FRESHSALES_SOURCE_WEB_FORM_ID = 202000133050;
const FRESHSALES_TASK_TYPE_ID = 202000066454;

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
    "img-src 'self' data: blob: https://i.ytimg.com https://media.cdn.learnhouse.io https://www.googletagmanager.com https://www.google-analytics.com https://*.google-analytics.com https://www.google.com https://*.google.com https://www.google.ch https://*.google.ch https://www.googleadservices.com https://pagead2.googlesyndication.com https://*.googlesyndication.com https://googleads.g.doubleclick.net https://*.doubleclick.net https://*.clarity.ms https://eu.fw-cdn.com https://*.freshchat.com https://*.freshworks.com",
    "font-src 'self' data: https://eu.fw-cdn.com https://*.freshchat.com https://*.freshworks.com",
    "media-src 'self' blob:",
    "connect-src 'self' https://api.learnhouse.io https://www.google-analytics.com https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com https://*.googletagmanager.com https://www.google.com https://*.google.com https://www.google.ch https://*.google.ch https://www.googleadservices.com https://pagead2.googlesyndication.com https://*.googlesyndication.com https://stats.g.doubleclick.net https://googleads.g.doubleclick.net https://*.doubleclick.net https://*.clarity.ms https://eu.fw-cdn.com https://*.freshchat.com https://*.freshworks.com https://*.freshmarketer.eu wss://*.freshchat.com",
    "frame-src 'self' https://www.youtube-nocookie.com https://www.googletagmanager.com https://eu.fw-cdn.com https://*.freshchat.com https://*.freshworks.com https://*.doubleclick.net",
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
  ['/wissen/b2b-vertriebsberatung-auswaehlen/', '/wissen/b2b-vertriebsberatung/'],
  ['/spots', '/videos/'],
  ['/spots/', '/videos/'],
  ['/werbespots', '/videos/'],
  ['/werbespots/', '/videos/'],
  ['/werbung', '/videos/'],
  ['/werbung/', '/videos/'],
  ['/termin', '/kontakt/'],
  ['/termin/', '/kontakt/'],
  ['/en/termin', '/en/contact/'],
  ['/en/termin/', '/en/contact/']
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

function splitFullName(fullName) {
  const s = clean(fullName, 140);
  if (!s) return { firstName: '', lastName: 'Web-Anfrage' };
  const parts = s.split(/\s+/);
  if (parts.length === 1) return { firstName: '', lastName: parts[0] };
  return { firstName: parts.slice(0, -1).join(' '), lastName: parts[parts.length - 1] };
}

function getZurichParts(date) {
  const fmt = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Zurich',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    weekday: 'short',
    hour12: false,
    timeZoneName: 'shortOffset'
  });
  const map = {};
  for (const p of fmt.formatToParts(date)) map[p.type] = p.value;
  const hour = map.hour === '24' ? 0 : parseInt(map.hour, 10);
  const minute = parseInt(map.minute, 10);
  const offsetMatch = (map.timeZoneName || '').match(/GMT([+-])(\d+)(?::(\d+))?/);
  const offsetStr = offsetMatch
    ? `${offsetMatch[1]}${String(offsetMatch[2]).padStart(2, '0')}:${String(offsetMatch[3] || '0').padStart(2, '0')}`
    : '+01:00';
  return {
    year: parseInt(map.year, 10),
    month: parseInt(map.month, 10),
    day: parseInt(map.day, 10),
    hour,
    minute,
    weekday: map.weekday,
    offsetStr
  };
}

function formatZurichIso(year, month, day, hour, minute, offsetStr) {
  return `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}T${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}:00${offsetStr}`;
}

function nextBusinessDayParts(date) {
  let d = new Date(date.getTime() + 24 * 3600 * 1000);
  let p = getZurichParts(d);
  while (p.weekday === 'Sat' || p.weekday === 'Sun') {
    d = new Date(d.getTime() + 24 * 3600 * 1000);
    p = getZurichParts(d);
  }
  return p;
}

function computeBusinessDueDate(baseDate, mode) {
  const nowP = getZurichParts(baseDate);
  if (mode === 'next_morning') {
    const nb = nextBusinessDayParts(baseDate);
    return formatZurichIso(nb.year, nb.month, nb.day, 9, 30, nb.offsetStr);
  }
  // +2h inside Mon-Fri 09:00-17:00 Europe/Zurich, otherwise next business morning 09:30
  if (nowP.weekday === 'Sat' || nowP.weekday === 'Sun' || nowP.hour >= 15) {
    const nb = nextBusinessDayParts(baseDate);
    return formatZurichIso(nb.year, nb.month, nb.day, 9, 30, nb.offsetStr);
  }
  if (nowP.hour < 9) {
    return formatZurichIso(nowP.year, nowP.month, nowP.day, 11, 0, nowP.offsetStr);
  }
  const plus2 = new Date(baseDate.getTime() + 2 * 3600 * 1000);
  const p2 = getZurichParts(plus2);
  if (p2.weekday === 'Sat' || p2.weekday === 'Sun' || p2.hour > 17 || (p2.hour === 17 && p2.minute > 0)) {
    const nb = nextBusinessDayParts(baseDate);
    return formatZurichIso(nb.year, nb.month, nb.day, 9, 30, nb.offsetStr);
  }
  return formatZurichIso(p2.year, p2.month, p2.day, p2.hour, p2.minute, p2.offsetStr);
}

async function fsRequest(apiKey, method, path, body) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  try {
    const res = await fetch(`${FRESHSALES_API_BASE}${path}`, {
      method,
      headers: {
        Authorization: `Token token=${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: body ? JSON.stringify(body) : undefined,
      signal: controller.signal
    });
    const text = await res.text();
    let data = null;
    try { data = JSON.parse(text); } catch { data = null; }
    return { status: res.status, ok: res.ok, data, raw: text.slice(0, 300) };
  } finally {
    clearTimeout(timer);
  }
}

async function syncInquiryToFreshsales(env, inquiry) {
  const apiKey = env.FRESHSALES_API_KEY;
  if (!apiKey) {
    return { synced: false, reason: 'missing_api_key' };
  }

  const baseDate = new Date();
  const { firstName, lastName } = splitFullName(inquiry.name);
  const email = inquiry.email && isValidEmail(inquiry.email) ? inquiry.email.toLowerCase() : null;
  const phone = inquiry.phone ? clean(inquiry.phone, 60) : null;
  const langLower = inquiry.lang === 'en' ? 'en' : 'de';
  const langUpper = langLower.toUpperCase();
  const baseTags = ['website-anfrage', 'termin-anfrage', 'samt-ag-inbound', 'worker-synced'];
  const dealTags = ['website-anfrage', 'termin-anfrage', 'prioritaet-sofort', 'worker-synced'];

  try {
    // 1. Account create or lookup
    let accountId = null;
    const accRes = await fsRequest(apiKey, 'POST', '/sales_accounts', {
      sales_account: {
        name: inquiry.company,
        owner_id: FRESHSALES_OWNER_ID,
        phone: phone || undefined
      }
    });
    if (accRes.ok && accRes.data?.sales_account?.id) {
      accountId = accRes.data.sales_account.id;
    } else {
      const searchAcc = await fsRequest(apiKey, 'POST', '/filtered_search/sales_account', {
        filter_rule: [{ attribute: 'name', operator: 'is_in', value: [inquiry.company] }]
      });
      if (searchAcc.ok && searchAcc.data?.sales_accounts?.length > 0) {
        accountId = searchAcc.data.sales_accounts[0].id;
      }
    }

    // 2. Contact create or update (preserve existing tags, omit auto-reply-sent so Freshsales workflow sends confirmation)
    let contactId = null;
    const contactPayload = {
      first_name: firstName,
      last_name: lastName,
      job_title: inquiry.role || undefined,
      mobile_number: phone || undefined,
      sales_account_id: accountId || undefined,
      owner_id: FRESHSALES_OWNER_ID,
      lead_source_id: FRESHSALES_SOURCE_WEB_FORM_ID,
      tags: baseTags,
      custom_field: { cf_language: langLower }
    };
    if (email) contactPayload.email = email;

    const conRes = await fsRequest(apiKey, 'POST', '/contacts', { contact: contactPayload });
    if (conRes.ok && conRes.data?.contact?.id) {
      contactId = conRes.data.contact.id;
    } else if (email) {
      const lookupRes = await fsRequest(apiKey, 'GET', `/lookup?q=${encodeURIComponent(email)}&f=email&entities=contact`);
      const existing = lookupRes.data?.contacts?.contacts?.[0];
      if (existing?.id) {
        contactId = existing.id;
        const mergedTags = Array.from(new Set([...(Array.isArray(existing.tags) ? existing.tags : []), ...baseTags]));
        await fsRequest(apiKey, 'PUT', `/contacts/${contactId}`, {
          contact: {
            owner_id: FRESHSALES_OWNER_ID,
            sales_account_id: accountId || undefined,
            mobile_number: phone || undefined,
            tags: mergedTags,
            custom_field: { cf_language: langLower }
          }
        });
      }
    }

    // 3. Deal in SAMT Pipeline -> New
    let dealId = null;
    const dealPrefix = inquiry.kind === 'business_club' ? '[BUSINESS-CLUB]' : '[WEBSITE-TERMIN]';
    const dealRes = await fsRequest(apiKey, 'POST', '/deals', {
      deal: {
        name: `${dealPrefix} ${inquiry.company} — ${inquiry.name}`,
        deal_pipeline_id: FRESHSALES_PIPELINE_ID,
        deal_stage_id: FRESHSALES_STAGE_NEW_ID,
        owner_id: FRESHSALES_OWNER_ID,
        sales_account_id: accountId || undefined,
        contacts_added_list: contactId ? [contactId] : undefined,
        tags: dealTags,
        custom_field: {
          cf_language: [langUpper],
          cf_email_id: email || undefined,
          cf_phone_number: phone || undefined
        }
      }
    });
    if (dealRes.ok && dealRes.data?.deal?.id) {
      dealId = dealRes.data.deal.id;
    }

    // 4. Structured note on Deal & Contact
    const attrLines = inquiry.attribution
      ? Object.entries(inquiry.attribution).map(([k, v]) => `${k}: ${v}`)
      : [];
    const noteLines = [
      `Neue Website-Anfrage (${inquiry.kind === 'business_club' ? 'Business Club' : 'Kontakt / Rückruf'}) — ${langUpper}`,
      `ID: ${inquiry.id} | Zeit: ${inquiry.timestamp}`,
      `Name: ${inquiry.name} | Firma: ${inquiry.company}`,
      inquiry.role ? `Rolle: ${inquiry.role}` : null,
      inquiry.topic ? `Schwerpunkt: ${inquiry.topic}` : null,
      email ? `E-Mail: ${email}` : null,
      phone ? `Telefon: ${phone}` : null,
      inquiry.focus ? `Fokus/Nachricht: ${inquiry.focus}` : null,
      email
        ? 'Bestätigungs-E-Mail: wird automatisch über Freshsales-Workflow (th@samt.ag) versendet.'
        : 'Bestätigungs-E-Mail: nicht möglich (nur Telefonnummer angegeben) — bitte sofort telefonisch melden!',
      ...attrLines
    ].filter(Boolean).join('\n');

    if (contactId) {
      await fsRequest(apiKey, 'POST', '/notes', {
        note: { description: noteLines, targetable_type: 'Contact', targetable_id: contactId }
      });
    }
    if (dealId) {
      await fsRequest(apiKey, 'POST', '/notes', {
        note: { description: noteLines, targetable_type: 'Deal', targetable_id: dealId }
      });
    }

    // 5. Create 2 Tasks with reminders assigned to active owner Thomas Hartmann
    const targetables = [];
    if (contactId) targetables.push({ id: contactId, type: 'Contact' });
    if (dealId) targetables.push({ id: dealId, type: 'Deal' });

    const due1 = computeBusinessDueDate(baseDate, 'plus_2h');
    const due2 = computeBusinessDueDate(baseDate, 'next_morning');
    const taskIds = [];

    if (targetables.length > 0) {
      const t1 = await fsRequest(apiKey, 'POST', '/tasks', {
        task: {
          title: `[SOFORT] Website-Terminanfrage klären: ${inquiry.name} (${inquiry.company})`,
          description: noteLines,
          owner_id: FRESHSALES_OWNER_ID,
          task_type_id: FRESHSALES_TASK_TYPE_ID,
          due_date: due1,
          targetables
        }
      });
      if (t1.data?.task?.id) taskIds.push(t1.data.task.id);

      const t2 = await fsRequest(apiKey, 'POST', '/tasks', {
        task: {
          title: `[REMINDER 24h] Prüfen: Anfrage ${inquiry.name} (${inquiry.company}) geklärt & Termin bestätigt?`,
          description: `Sicherheits-Reminder: Bitte prüfen, ob die Anfrage von ${inquiry.name} (${inquiry.company}) bearbeitet und der Termin bestätigt wurde.`,
          owner_id: FRESHSALES_OWNER_ID,
          task_type_id: FRESHSALES_TASK_TYPE_ID,
          due_date: due2,
          targetables
        }
      });
      if (t2.data?.task?.id) taskIds.push(t2.data.task.id);
    }

    console.log(JSON.stringify({ event: 'freshsales_sync_ok', id: inquiry.id, accountId, contactId, dealId, taskIds }));
    return { synced: !!(contactId || dealId), accountId, contactId, dealId, taskIds, due1, due2 };
  } catch (err) {
    console.error(JSON.stringify({ event: 'freshsales_sync_error', id: inquiry.id, message: err instanceof Error ? err.message : String(err) }));
    return { synced: false, reason: 'freshsales_sync_exception' };
  }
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

  const fsSync = await syncInquiryToFreshsales(env, {
    kind: 'business_club',
    id,
    timestamp,
    lang,
    name,
    company,
    role,
    email: email || null,
    phone: null,
    focus: focus || null,
    topic: null,
    attribution: null
  });

  const fsLines = fsSync.synced
    ? [
        `Freshsales Deal: ${fsSync.dealId ? `${FRESHSALES_UI_BASE}/deals/${fsSync.dealId}` : '—'}`,
        `Freshsales Kontakt: ${fsSync.contactId ? `${FRESHSALES_UI_BASE}/contacts/${fsSync.contactId}` : '—'}`,
        `Tasks erstellt: ${fsSync.taskIds.length} (IDs: ${fsSync.taskIds.join(', ')})`,
        `Fälligkeit Task 1: ${fsSync.due1} | Reminder 2: ${fsSync.due2}`
      ]
    : [`Freshsales Sync: FEHLGESCHLAGEN (${fsSync.reason || 'unknown'}) — bitte sofort manuell prüfen!`];

  const fsHtml = fsSync.synced
    ? `<br><strong>Freshsales Deal:</strong> ${fsSync.dealId ? `<a href="${FRESHSALES_UI_BASE}/deals/${fsSync.dealId}">Deal #${fsSync.dealId} öffnen</a>` : '—'}` +
      `<br><strong>Freshsales Kontakt:</strong> ${fsSync.contactId ? `<a href="${FRESHSALES_UI_BASE}/contacts/${fsSync.contactId}">Kontakt #${fsSync.contactId} öffnen</a>` : '—'}` +
      `<br><strong>Tasks erstellt:</strong> ${fsSync.taskIds.length} (IDs: ${escapeHtml(fsSync.taskIds.join(', '))})`
    : `<br><strong>Freshsales Sync:</strong> FEHLGESCHLAGEN (${escapeHtml(fsSync.reason || 'unknown')}) — bitte sofort manuell prüfen!`;

  const text = [
    `New SAMT Business Club Admission Inquiry (${lang.toUpperCase()})`,
    `ID: ${id}`,
    `Time: ${timestamp}`,
    `Name: ${name}`,
    `Company: ${company}`,
    `Role: ${role}`,
    email ? `Email: ${email}` : null,
    focus ? `Strategic Focus: ${focus}` : null,
    ...fsLines
  ].filter(Boolean).join('\n');

  const html = `<h2>SAMT Business Club — Admission Inquiry (${lang.toUpperCase()})</h2>` +
    `<p><strong>ID:</strong> ${escapeHtml(id)}<br>` +
    `<strong>Name:</strong> ${escapeHtml(name)}<br>` +
    `<strong>Company:</strong> ${escapeHtml(company)}<br>` +
    `<strong>Role:</strong> ${escapeHtml(role)}<br>` +
    (email ? `<strong>Email:</strong> ${escapeHtml(email)}<br>` : '') +
    (focus ? `<strong>Strategic Focus:</strong> ${escapeHtml(focus)}<br>` : '') +
    `<strong>Submitted:</strong> ${escapeHtml(timestamp)}` +
    fsHtml + `</p>`;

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
    freshsalesSynced: fsSync.synced,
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

  const contactIsEmail = isValidEmail(contact);
  const fsSync = await syncInquiryToFreshsales(env, {
    kind: 'contact',
    id,
    timestamp,
    lang,
    name,
    company,
    role: null,
    email: contactIsEmail ? contact : null,
    phone: contactIsEmail ? null : contact,
    focus: null,
    topic,
    attribution: Object.keys(attribution).length ? attribution : null
  });

  const attrLines = Object.entries(attribution).map(([k, v]) => `${k}: ${v}`);
  const attrHtml = Object.entries(attribution)
    .map(([k, v]) => `<br><strong>${escapeHtml(k)}:</strong> ${escapeHtml(v)}`)
    .join('');

  const fsLines = fsSync.synced
    ? [
        `Freshsales Deal: ${fsSync.dealId ? `${FRESHSALES_UI_BASE}/deals/${fsSync.dealId}` : '—'}`,
        `Freshsales Kontakt: ${fsSync.contactId ? `${FRESHSALES_UI_BASE}/contacts/${fsSync.contactId}` : '—'}`,
        `Tasks erstellt: ${fsSync.taskIds.length} (IDs: ${fsSync.taskIds.join(', ')})`,
        `Fälligkeit Task 1: ${fsSync.due1} | Reminder 2: ${fsSync.due2}`
      ]
    : [`Freshsales Sync: FEHLGESCHLAGEN (${fsSync.reason || 'unknown'}) — bitte sofort manuell prüfen!`];

  const fsHtml = fsSync.synced
    ? `<br><strong>Freshsales Deal:</strong> ${fsSync.dealId ? `<a href="${FRESHSALES_UI_BASE}/deals/${fsSync.dealId}">Deal #${fsSync.dealId} öffnen</a>` : '—'}` +
      `<br><strong>Freshsales Kontakt:</strong> ${fsSync.contactId ? `<a href="${FRESHSALES_UI_BASE}/contacts/${fsSync.contactId}">Kontakt #${fsSync.contactId} öffnen</a>` : '—'}` +
      `<br><strong>Tasks erstellt:</strong> ${fsSync.taskIds.length} (IDs: ${escapeHtml(fsSync.taskIds.join(', '))})`
    : `<br><strong>Freshsales Sync:</strong> FEHLGESCHLAGEN (${escapeHtml(fsSync.reason || 'unknown')}) — bitte sofort manuell prüfen!`;

  const text = [
    `New SAMT AG Contact / Callback Inquiry (${lang.toUpperCase()})`,
    `ID: ${id}`,
    `Time: ${timestamp}`,
    `Name: ${name}`,
    `Company: ${company}`,
    `Contact: ${contact}`,
    `Topic: ${topic}`,
    ...fsLines,
    ...attrLines
  ].join('\n');

  const html = `<h2>SAMT AG — Contact Inquiry (${lang.toUpperCase()})</h2>` +
    `<p><strong>ID:</strong> ${escapeHtml(id)}<br>` +
    `<strong>Name:</strong> ${escapeHtml(name)}<br>` +
    `<strong>Company:</strong> ${escapeHtml(company)}<br>` +
    `<strong>Contact:</strong> ${escapeHtml(contact)}<br>` +
    `<strong>Topic:</strong> ${escapeHtml(topic)}<br>` +
    `<strong>Submitted:</strong> ${escapeHtml(timestamp)}` +
    fsHtml +
    attrHtml +
    `</p>`;

  const subjectPrefix = lang === 'en' ? '[Contact EN]' : '[Kontakt DE]';
  const emailStatus = await maybeSendEmail(env, {
    subject: `${subjectPrefix} ${name} — ${company}`,
    replyTo: contactIsEmail ? contact : undefined,
    text,
    html
  });

  return jsonResponse({
    ok: true,
    id,
    emailSent: emailStatus.sent,
    freshsalesSynced: fsSync.synced,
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

const LEGACY_GONE_PATTERN = /^\/(dividenden-sammler|comments\/feed|en\/feed|feed|wp-admin|wp-login\.php|xmlrpc\.php|etf|saeule-3a|markowitz|11-most-important-behavioral-finance|finance-blog|blog-glossary|darf-man-als-deutscher|vermoegensverwaltung|kapitalanlage|geldanlage|bitcoin-futures|assets-under-management|handel-commodities|global-capital-investment|capital-asset-management|issuer-risk|behavioral-finance-theory|dividend|11-habits-of-successful-investors|real-estate-investing|what-are-emerging-markets|asset-backed-securities|investing-strategy)(\/|$|-|_)/i;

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

    // 4. Static asset fetch with security headers, geo-based tracking exclusion & branded HTML 404 fallback
    if (env.ASSETS && typeof env.ASSETS.fetch === 'function') {
      const cfCountry = (request.cf && typeof request.cf.country === 'string') ? request.cf.country.toUpperCase() : '';
      const isExcludedTrackingGeo = EXCLUDED_TRACKING_COUNTRIES.has(cfCountry);
      const cookieHeader = request.headers.get('cookie') || '';
      const hasStaleNoTrackCookie = /(?:^|;\s*)samt_no_track=1(?:;|$)/.test(cookieHeader);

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
      if (assetResponse.status === 200 && !headers.get('content-type')) {
        if (pathname.endsWith('.xml')) headers.set('Content-Type', 'application/xml; charset=utf-8');
        else if (pathname.endsWith('/') || pathname.endsWith('.html')) headers.set('Content-Type', 'text/html; charset=utf-8');
      }

      const finalContentType = (headers.get('content-type') || '').toLowerCase();
      const isHtml200 = assetResponse.status === 200 && finalContentType.includes('text/html');

      if (isHtml200 && isExcludedTrackingGeo) {
        headers.set('Cache-Control', 'private, no-store');
        headers.set('X-SAMT-Tracking', 'excluded-geo');
        headers.append('Set-Cookie', 'samt_no_track=1; Path=/; Max-Age=43200; SameSite=Lax; Secure');
        const baseRes = new Response(assetResponse.body, {
          status: assetResponse.status,
          statusText: assetResponse.statusText,
          headers
        });
        if (request.method === 'HEAD') return baseRes;
        return new HTMLRewriter()
          .on('head', {
            element(el) {
              el.prepend('<script>window.__SAMT_NO_TRACK=true;</script>', { html: true });
            }
          })
          .transform(baseRes);
      }

      if (assetResponse.status === 200 || assetResponse.status === 206) {
        headers.set('Cache-Control', cacheHeaderForPath(pathname));
      } else if (assetResponse.status === 404) {
        headers.set('Cache-Control', 'no-store');
      }
      if (isHtml200 && !isExcludedTrackingGeo && hasStaleNoTrackCookie) {
        headers.append('Set-Cookie', 'samt_no_track=; Path=/; Max-Age=0; SameSite=Lax; Secure');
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

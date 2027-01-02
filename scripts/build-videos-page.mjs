#!/usr/bin/env node
/**
 * SAMT AG — Generator for /videos/ (Ultra-Fast Direct-to-YouTube Gallery, SEO & GEO Optimized)
 * Source: Google Doc "SAMT - Links zu den YouTube-Videos (neue Serie und erste Serie)" (Stand 31.12.2026)
 * Output: public/videos/index.html
 *   - Shorts (Hochformat 9:16) on TOP, Querformat (16:9) FURTHER DOWN
 *   - Verbatim titles from Google Doc
 *   - Zero iframes, zero .mp4 uploads — direct YouTube links + native ?sub_confirmation=1 Subscribe CTAs
 *   - Slim DOM (< 1,100 nodes), native lazy WebP thumbnails, content-visibility: auto, GEO FAQ + VideoObject JSON-LD
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');

const YT_CHANNEL_URL = 'https://www.youtube.com/@samt-ag-schweiz';
const YT_SUBSCRIBE_URL = 'https://www.youtube.com/@samt-ag-schweiz?sub_confirmation=1';

// 0 & 0b: 7 Virale Shorts „Der Chef im Büro“ (jeweils Kurzfassung 0b + Fassung mit Abspann 0 — Titel verbatim aus Google Doc)
const VIRAL_SHORTS = [
  {
    code: 'V01',
    title: 'Der Chef kommt! 😂',
    desc: 'Alle tun beschäftigt, dabei ist der Warnende selbst der Chef.',
    shortId: 'iWURR9aFqf8',
    shortDur: '15 Sek.',
    fullId: 'fbSWcrCBAt8'
  },
  {
    code: 'V02',
    title: 'Wenn der Kunde Rabatt will 😅',
    desc: 'Rabatt hört der Kunde gut, die offene Rechnung nicht.',
    shortId: 'fRNAitkW46E',
    shortDur: '25 Sek.',
    fullId: 'zog4qihR9z0'
  },
  {
    code: 'V03',
    title: 'Wenn dein bester Kunde kündigen will',
    desc: 'Der beste Kunde darf alles, der nächste bekommt ein Nein.',
    shortId: 'lxMUnAPuEV4',
    shortDur: '29 Sek.',
    fullId: 'kOjvs9q2qWg'
  },
  {
    code: 'V04',
    title: 'Wenn der Kunde dich durch KI ersetzen will',
    desc: 'Der Kunde will alles mit KI machen und fragt dann doch wieder.',
    shortId: 'J8MLSclfVyM',
    shortDur: '27 Sek.',
    fullId: 'ZPSzEe51aJI'
  },
  {
    code: 'V05',
    title: 'Wenn du zu Kunden freundlicher sein sollst 😂',
    desc: 'Der Mitarbeiter soll mehr lachen, lehnt das Angebot aber ab.',
    shortId: '5ngDR_Vtluk',
    shortDur: '19 Sek.',
    fullId: 's7ULslReJ9M'
  },
  {
    code: 'V06',
    title: 'Wenn der Chef über die Verkaufszahlen reden will',
    desc: 'Der Chef will Zahlen besprechen: „Machen Sie bitte die Tür zu.“',
    shortId: 'PmizQmJIVM4',
    shortDur: '17 Sek.',
    fullId: 'afFALzxLJx8'
  },
  {
    code: 'V07',
    title: 'POV: Der Chef läuft kurz durchs Büro',
    desc: 'Der entspannte Chef im Büro, ganz ohne Worte.',
    shortId: 'hu5NKl2DOCE',
    shortDur: '16 Sek.',
    fullId: 'opXqUSHr-io'
  }
];

// 2: Neue Serie „Der Chef im Büro“, Hochformat (19 Shorts — Titel verbatim aus Google Doc)
const NEUE_SERIE_SHORTS = [
  { code: 'S01', id: 'IBz3hsXhu5w', title: 'Wenn der Chef sagt: „Es kommt immer irgendjemand“', desc: 'Chef ohne Geld für die Gehälter hofft auf den nächsten Auftrag.' },
  { code: 'S02', id: 'UPbUGFHXN3M', title: 'Wenn jeder Kunde ein Freund ist', desc: 'Chef gibt allen Kunden Freundschaftspreise.' },
  { code: 'S03', id: 's-PkZzIsnss', title: 'Wenn die Chefin die Preise erhöhen soll', desc: 'Chefin traut sich nach neun Jahren keine Preiserhöhung.' },
  { code: 'S04', id: 'x5e9GIyE1yw', title: 'Wenn der Chef sagen soll, was besser ist', desc: 'Chef findet nicht heraus, was seine Firma besser macht.' },
  { code: 'S05', id: '9092YIPPpFI', title: 'Wenn der Chef den Umsatz plant', desc: 'Umsatzplan: so wie letztes Jahr, nur mehr.' },
  { code: 'S06', id: 'yoDM-LygMiU', title: 'Wenn der Anwalt nichts verkauft', desc: 'Anwalt meint, er verkaufe nichts.' },
  { code: 'S07', id: 'QUYsHmlUhwY', title: 'Wenn die Steuerberaterin selbst keinen Plan hat', desc: 'Steuerberaterin plant für alle, nur nicht für sich.' },
  { code: 'S08', id: '6YuLwM6HloI', title: 'Wenn der Chef der ganze Vertrieb ist', desc: 'Der Chef ist die ganze Vertriebsabteilung.' },
  { code: 'S09', id: 'i4yjt5Ava78', title: 'Wenn der Chef nie nachfragt', desc: '14 offene Angebote, und niemand fragt nach.' },
  { code: 'S10', id: 'ofOCQL6vz4E', title: 'Wenn der Kunde nur schaut', desc: 'Kunde schaut nur, Verkäufer gibt gleich Rabatt.' },
  { code: 'S11', id: 'Y9d-d08r6n0', title: 'Wenn der Chef nächstes Jahr einstellt', desc: 'Chef verschiebt die Einstellung auf nächstes Jahr.' },
  { code: 'S12', id: 'LFkiKLG0pIs', title: 'Wenn der Chef voll ausgelastet ist', desc: 'Volle Auftragsbücher, aber nichts bleibt übrig.' },
  { code: 'S13', id: 'UCfA49wlHxQ', title: 'Wenn der Chef seine Webseite vorliest', desc: 'Chef liest seine eigene Webseite vor.' },
  { code: 'S14', id: 'CFjcm4rYySc', title: 'Wenn der Chef Kunden auf dem Golfplatz sucht', desc: 'Chef sucht Kunden auf dem Golfplatz.' },
  { code: 'S15', id: 'Xr5IUvGzb5s', title: 'Wenn der Chef die Firma verkaufen will', desc: 'Firma verkaufen, obwohl alles am Chef hängt.' },
  { code: 'S16', id: 'E_MxNW0kmsA', title: 'Wenn jedes Problem beim Chef landet', desc: 'Jedes Problem landet auf dem Tisch des Chefs.' },
  { code: 'S17', id: 'YOLFYdHnTds', title: 'Wenn der Inhaber gerade da war', desc: 'Freie Zeit im Betrieb, aber niemand spricht Kunden an.' },
  { code: 'S18', id: 'O9itHfOGWm4', title: 'Wenn der Mandant nur eine kurze Frage hat', desc: 'Mandant hat nur eine kurze Frage, die nichts kosten soll.' },
  { code: 'S19', id: 'cdxKIVukmLo', title: 'Wenn die Anwältin mit KI schneller ist', desc: 'Anwältin ist mit KI schneller und verdient dadurch weniger.' }
];

// 1: Neue Serie „Der Chef im Büro“, Querformat (19 öffentliche Videos — Titel verbatim aus Google Doc)
const NEUE_SERIE_WIDE = [
  { code: 'B01', id: '4a8SzaqIGuI', title: 'Kein Geld für die Gehälter? „Es kommt immer irgendjemand“', desc: 'Chef ohne Geld für die Gehälter hofft auf den nächsten Auftrag.' },
  { code: 'B02', id: 'BHyvGneXG20', title: 'Zwölf Kunden, zwölf Freundschaftspreise: So kommen Sie vom Rabatt weg', desc: 'Chef gibt allen Kunden Freundschaftspreise.' },
  { code: 'B03', id: 'QbRCiHyQELc', title: 'Preise erhöhen? „Um Gottes willen!“ So geht es ohne Entschuldigung', desc: 'Chefin traut sich nach neun Jahren keine Preiserhöhung.' },
  { code: 'B04', id: '-cXo9xzDtLg', title: '„Und wir sind nett“: Warum Kunden wirklich zu Ihnen kommen', desc: 'Chef findet nicht heraus, was seine Firma besser macht.' },
  { code: 'B05', id: 'IvtoumJfGBg', title: 'Umsatzplanung im Mittelstand: „So wie letztes Jahr, nur mehr“', desc: 'Umsatzplan: so wie letztes Jahr, nur mehr.' },
  { code: 'B06', id: 'Nqs3XUFewQ8', title: 'Anwalt: „Ich verkaufe doch nichts.“ Mandanten gewinnen mit klarem Angebot', desc: 'Anwalt meint, er verkaufe nichts.' },
  { code: 'B07', id: 'qcNBLFtzQmw', title: 'Die Steuerberaterin ohne Plan: Kanzlei wachsen lassen', desc: 'Steuerberaterin plant für alle, nur nicht für sich.' },
  { code: 'B08', id: 'xoK0sidg8rw', title: 'Der ganze Vertrieb sitzt hier: Wenn nur der Chef verkauft', desc: 'Der Chef ist die ganze Vertriebsabteilung.' },
  { code: 'B09', id: 'YpZLlP5juZM', title: '14 offene Angebote: Richtig nachfassen, ohne zu drängen', desc: '14 offene Angebote, und niemand fragt nach.' },
  { code: 'B10', id: 'uKrN2HJWE7A', title: 'Er hat nur geschaut: Warum Sie beim Preis zu früh nachgeben', desc: 'Kunde schaut nur, Verkäufer gibt gleich Rabatt.' },
  { code: 'B11', id: 'HfsO9byWC2k', title: '„Nächstes Jahr stellen wir ein“: Ab wann sich ein Mitarbeiter trägt', desc: 'Chef verschiebt die Einstellung auf nächstes Jahr.' },
  { code: 'B12', id: '1MQApLVs1sE', title: 'Voll ausgelastet, aber nichts auf dem Konto?', desc: 'Volle Auftragsbücher, aber nichts bleibt übrig.' },
  { code: 'B13', id: 'R1a-9MvBxqE', title: '„Herzlich willkommen“: Warum Ihre Webseite keine Kunden bringt', desc: 'Chef liest seine eigene Webseite vor.' },
  { code: 'B14', id: 'xX8fh7cvbWs', title: 'Neue Kunden vom Golfplatz: Wenn alles an einem Kontakt hängt', desc: 'Chef sucht Kunden auf dem Golfplatz.' },
  { code: 'B15', id: 'gvwKii_NkUs', title: 'Firma verkaufen in fünf Jahren? Der Käufer will mehr als Schreibtische', desc: 'Firma verkaufen, obwohl alles am Chef hängt.' },
  { code: 'B16', id: 'HAVSfDA2mNE', title: '„Chef, das ist Ihrer“: Wenn jedes Problem beim Chef landet', desc: 'Jedes Problem landet auf dem Tisch des Chefs.' },
  { code: 'B17', id: 'SPbFYZ5uFFQ', title: '„Es ruft ja keiner an“: Was Geschäftsführer bei wenig Umsatz tun können', desc: 'Freie Zeit im Betrieb, aber niemand spricht Kunden an.' },
  { code: 'B18', id: '71l8JHB6Tw4', title: 'Nur eine kurze Frage an den Steuerberater: 40 Minuten kostenlos?', desc: 'Mandant hat nur eine kurze Frage, die nichts kosten soll.' },
  { code: 'B19', id: 'zvhp6n5jIIM', title: 'Mit KI in 2 statt 8 Stunden: Warum Anwälte dann weniger verdienen', desc: 'Anwältin ist mit KI schneller und verdient dadurch weniger.' }
];

// 3: Erste Serie, Querformat (12 öffentliche Videos — Titel verbatim aus Google Doc)
const ERSTE_SERIE_WIDE = [
  { code: 'E01', id: 'qPE-gabrAVg', title: 'Sieben Angebote liegen offen: Wer ruft den Kunden an?', desc: 'Sieben Angebote liegen herum, keiner ruft an.' },
  { code: 'E02', id: 'eqvEWZALM98', title: 'Warum der Einkäufer bei einer anderen Firma unterschreibt', desc: 'Einkäufer hat eine Frage, bekommt keinen Anruf und kauft woanders.' },
  { code: 'E03', id: 'LsTz5Nfw1w8', title: 'Zwölf Mitarbeiter, und nur die Chefin verkauft', desc: 'Inhaberin schreibt sonntags allein die Angebote.' },
  { code: 'E04', id: 'rUyPCHuPck8', title: 'CRM aus Klebezetteln: So gehen bezahlte Anfragen verloren', desc: 'Anfragen kleben als Zettel am Bildschirm.' },
  { code: 'E05', id: 'uhiji27ldRQ', title: 'Neue Kunden suchen: KI prüft Firmen, bevor Sie anrufen', desc: 'Drei Stunden googeln und dann die falschen Firmen anrufen.' },
  { code: 'E06', id: '3oQmTbEmZRk', title: 'Monteur im Kundengespräch: Was hätte er sagen sollen?', desc: 'Monteur weiß beim Kunden nicht, was er sagen soll.' },
  { code: 'E07', id: '4mQC98o09L4', title: 'Ihre Assistentin könnte Ihre Angebote nachfassen', desc: 'Assistentin könnte nachfassen, wurde nur nie gefragt.' },
  { code: 'E08', id: 'NBdZl2FJWqw', title: 'Der Kunde wollte unterschreiben, aber niemand rief an', desc: 'Kunde wollte unterschreiben, aber niemand meldete sich.' },
  { code: 'E09', id: 'PLNQnPgrFB8', title: 'Zwei Angebote, fast gleicher Preis: Wer bekommt den Auftrag?', desc: 'Zwei gleiche Angebote: Wer anruft, bekommt den Auftrag.' },
  { code: 'E10', id: '3gq7361TLWY', title: 'Rückruf nach vier Wochen: Der Auftrag ist längst vergeben', desc: 'Rückruf kommt vier Wochen zu spät.' },
  { code: 'E11', id: '4E4URLDQGo0', title: 'Akquise ohne Vorbereitung: Büromöbel für den Hallenbauer', desc: 'Anrufer bietet dem Hallenbauer Büromöbel an.' },
  { code: 'E12', id: 'DLauuNPENjw', title: 'Der Kunde ruft an, und niemand kennt sein Angebot', desc: 'Kunde will bestellen, am Telefon kennt keiner sein Angebot.' }
];

// GEO & SEO FAQ (verbatim in HTML + FAQPage JSON-LD)
const FAQ_ITEMS = [
  {
    q: 'Worum geht es in der B2B-Videoserie „Der Chef im Büro“ der SAMT AG?',
    a: 'Die Videoserie der SAMT AG (Schaffhausen) greift typische Engpässe aus mittelständischen B2B-Unternehmen, Kanzleien und Agenturen mit einem Augenzwinkern auf: von ungenutzten Angeboten und Freundschaftspreisen über fehlende Umsatzplanung bis zum Einsatz von KI im Vertrieb. Insgesamt umfasst die Sammlung 64 Videos – aufgeteilt in 26 Hochformat-Shorts (inklusive 7 viraler Doppelfassungen) sowie 31 Querformat-Folgen der neuen und der ersten Serie.'
  },
  {
    q: 'Wie kann ich ein Video bewerten und den YouTube-Kanal der SAMT AG abonnieren?',
    a: 'Jede Karte auf dieser Seite verlinkt direkt zum Original-Video auf unserem YouTube-Kanal SAMT AG Switzerland. Tippen Sie auf das Vorschaubild oder auf „Auf YouTube liken“, geben Sie Ihrem Favoriten dort einen Daumen hoch und klicken Sie auf „YouTube-Kanal abonnieren“, um neue Folgen automatisch zu erhalten.'
  },
  {
    q: 'Was ist der Unterschied zwischen den Hochformat-Shorts oben und den Querformat-Videos weiter unten?',
    a: 'Im oberen Bereich finden Sie alle 9:16-Shorts für Smartphone und schnellen Einstieg: sieben virale Kurz-Szenen (15 bis 29 Sekunden, wahlweise als Kurzfassung oder mit SAMT-Abspann) sowie alle 19 Shorts der neuen Serie. Weiter unten folgen die 31 vollständigen 16:9-Querformat-Videos der neuen Serie (B01–B19) und der ersten Serie (E01–E12) mit vertiefter Einordnung.'
  },
  {
    q: 'Warum lädt diese Video-Übersichtsseite trotz 64 YouTube-Videos so schnell?',
    a: 'Auf dieser Seite werden bewusst weder schwere YouTube-Player (iframes) noch eigene Videodateien eingebettet. Stattdessen lädt der Browser nur leichte WebP-Vorschaubilder nach Bedarf (Lazy Loading) und öffnet beim Klick direkt die YouTube-App oder YouTube im neuen Tab. So bleibt die Ladezeit auch mobil extrem kurz und jedes Like zählt direkt auf YouTube.'
  },
  {
    q: 'Wie unterstützt die SAMT AG, wenn mich eine Szene an meinen eigenen Betrieb erinnert?',
    a: 'Hinter jeder humorvollen Szene steht eine konkrete Lösung aus der B2B-Vertriebspraxis: strukturierte Nachfassprozesse, klare Preis- und Positionierungsmodelle, CRM-Systeme ohne Zettelwirtschaft und KI-gestützte Kaufsignale. Über die SAMT Akademie, den SAMT Business Club oder ein unverbindliches Erstgespräch setzen wir diese Systeme gemeinsam mit Geschäftsführern um.'
  }
];

// Validate all 64 YouTube IDs strictly
const allIds = [
  ...VIRAL_SHORTS.flatMap(v => [v.shortId, v.fullId]),
  ...NEUE_SERIE_SHORTS.map(v => v.id),
  ...NEUE_SERIE_WIDE.map(v => v.id),
  ...ERSTE_SERIE_WIDE.map(v => v.id)
];
for (const id of allIds) {
  if (!/^[A-Za-z0-9_-]{11}$/.test(id)) {
    throw new Error(`Invalid YouTube ID: ${id}`);
  }
}
if (allIds.length !== 64 || new Set(allIds).size !== 64) {
  throw new Error(`Expected 64 unique YouTube IDs, got ${allIds.length} (${new Set(allIds).size} unique)`);
}

function esc(s) {
  return String(s)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

// Slim DOM card renderers (10-11 nodes per card -> total page DOM < 1,000 nodes, high plain-text ratio!)
function renderViralCard(v, idx) {
  const thumb = `https://i.ytimg.com/vi_webp/${v.shortId}/oardefault.webp`;
  const ytUrl = `https://www.youtube.com/shorts/${v.shortId}`;
  const fullUrl = `https://www.youtube.com/shorts/${v.fullId}`;
  const priority = idx < 2 ? ' fetchpriority="high"' : ' loading="lazy"';
  const t = esc(v.title);
  return `<article class="vid-card vid-card--short" data-viral-card data-code="${v.code}" data-short-id="${v.shortId}" data-full-id="${v.fullId}" data-short-dur="${esc(v.shortDur)}" data-short-url="${ytUrl}" data-full-url="${fullUrl}"><a href="${ytUrl}" target="_blank" rel="noopener noreferrer" class="vid-facade vid-facade--short" data-yt-open="${v.shortId}" data-yt-code="${v.code}" data-viral-thumb-link><img src="${thumb}" alt="${t}" title="${t}" width="405" height="720" decoding="async"${priority} data-yt-fallback="${v.shortId}"/><span class="vid-badge" data-viral-badge>${v.code} · ${esc(v.shortDur)}</span></a><div class="vid-body"><h3><a href="${ytUrl}" target="_blank" rel="noopener noreferrer" class="vid-title-link" data-yt-open="${v.shortId}" data-viral-title-link>${t}</a></h3><p>${esc(v.desc)}</p><div class="vid-actions"><a href="${ytUrl}" target="_blank" rel="noopener noreferrer" class="vid-like-btn" data-yt-like="${v.shortId}" data-viral-link>👍 Auf YouTube liken</a><button type="button" class="vid-copy-btn" data-copy-url="${ytUrl}" data-viral-copy title="YouTube-Link kopieren">Teilen</button></div></div></article>`;
}

function renderShortCard(v) {
  const thumb = `https://i.ytimg.com/vi_webp/${v.id}/oardefault.webp`;
  const ytUrl = `https://www.youtube.com/shorts/${v.id}`;
  const t = esc(v.title);
  return `<article class="vid-card vid-card--short"><a href="${ytUrl}" target="_blank" rel="noopener noreferrer" class="vid-facade vid-facade--short" data-yt-open="${v.id}" data-yt-code="${v.code}"><img src="${thumb}" alt="${t}" title="${t}" width="405" height="720" loading="lazy" decoding="async" data-yt-fallback="${v.id}"/><span class="vid-badge">${v.code} · Short</span></a><div class="vid-body"><h3><a href="${ytUrl}" target="_blank" rel="noopener noreferrer" class="vid-title-link" data-yt-open="${v.id}">${t}</a></h3><p>${esc(v.desc)}</p><div class="vid-actions"><a href="${ytUrl}" target="_blank" rel="noopener noreferrer" class="vid-like-btn" data-yt-like="${v.id}">👍 Auf YouTube liken</a><button type="button" class="vid-copy-btn" data-copy-url="${ytUrl}" title="YouTube-Link kopieren">Teilen</button></div></div></article>`;
}

function renderWideCard(v) {
  const thumb = `https://i.ytimg.com/vi_webp/${v.id}/mqdefault.webp`;
  const ytUrl = `https://youtu.be/${v.id}`;
  const t = esc(v.title);
  return `<article class="vid-card"><a href="${ytUrl}" target="_blank" rel="noopener noreferrer" class="vid-facade vid-facade--wide" data-yt-open="${v.id}" data-yt-code="${v.code}"><img src="${thumb}" alt="${t}" title="${t}" width="320" height="180" loading="lazy" decoding="async" data-yt-fallback="${v.id}"/><span class="vid-badge">${v.code} · 16:9</span></a><div class="vid-body"><h3><a href="${ytUrl}" target="_blank" rel="noopener noreferrer" class="vid-title-link" data-yt-open="${v.id}">${t}</a></h3><p>${esc(v.desc)}</p><div class="vid-actions"><a href="${ytUrl}" target="_blank" rel="noopener noreferrer" class="vid-like-btn" data-yt-like="${v.id}">👍 Auf YouTube liken</a><button type="button" class="vid-copy-btn" data-copy-url="${ytUrl}" title="YouTube-Link kopieren">Teilen</button></div></div></article>`;
}

// Structured data: Organization, WebSite, BreadcrumbList, CollectionPage + featured VideoObjects, FAQPage
const videoItems = [
  ...VIRAL_SHORTS.map((v, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    item: {
      '@type': 'VideoObject',
      name: v.title,
      description: v.desc,
      thumbnailUrl: `https://i.ytimg.com/vi/${v.shortId}/hqdefault.jpg`,
      contentUrl: `https://www.youtube.com/shorts/${v.shortId}`,
      uploadDate: '2026-12-31'
    }
  })),
  ...NEUE_SERIE_WIDE.slice(0, 6).map((v, i) => ({
    '@type': 'ListItem',
    position: VIRAL_SHORTS.length + i + 1,
    item: {
      '@type': 'VideoObject',
      name: v.title,
      description: v.desc,
      thumbnailUrl: `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`,
      contentUrl: `https://youtu.be/${v.id}`,
      uploadDate: '2026-12-31'
    }
  }))
];

const jsonLd = JSON.stringify({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': ['Organization', 'ProfessionalService'],
      '@id': 'https://samt.ag/#organization',
      name: 'SAMT AG',
      legalName: 'SAMT AG',
      url: 'https://samt.ag/',
      logo: { '@type': 'ImageObject', url: 'https://samt.ag/assets/img/favicon-192.png', width: 192, height: 192 },
      sameAs: [
        YT_CHANNEL_URL,
        'https://www.linkedin.com/company/samt-ag/',
        'https://www.provenexpert.com/samt-ag/'
      ]
    },
    {
      '@type': 'WebSite',
      '@id': 'https://samt.ag/#website',
      url: 'https://samt.ag/',
      name: 'SAMT AG',
      inLanguage: 'de',
      publisher: { '@id': 'https://samt.ag/#organization' }
    },
    {
      '@type': 'BreadcrumbList',
      '@id': 'https://samt.ag/videos/#breadcrumb',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Startseite', item: 'https://samt.ag/' },
        { '@type': 'ListItem', position: 2, name: 'B2B-Videos & Shorts', item: 'https://samt.ag/videos/' }
      ]
    },
    {
      '@type': 'CollectionPage',
      '@id': 'https://samt.ag/videos/#webpage',
      url: 'https://samt.ag/videos/',
      name: 'B2B-Videos & Shorts: „Der Chef im Büro“ | SAMT AG',
      description: 'Alle 64 B2B-Videos & YouTube-Shorts der SAMT AG („Der Chef im Büro“): Shorts & Querformat-Folgen direkt auf YouTube ansehen, liken & abonnieren.',
      inLanguage: 'de',
      isPartOf: { '@id': 'https://samt.ag/#website' },
      breadcrumb: { '@id': 'https://samt.ag/videos/#breadcrumb' },
      about: { '@id': 'https://samt.ag/#organization' },
      datePublished: '2027-01-01',
      dateModified: '2027-01-01',
      primaryImageOfPage: {
        '@type': 'ImageObject',
        url: 'https://samt.ag/assets/img/og-videos-chef-im-buero.jpg',
        width: 1200,
        height: 630
      },
      mainEntity: {
        '@type': 'ItemList',
        name: 'SAMT AG YouTube-Videos & Shorts',
        numberOfItems: videoItems.length,
        itemListElement: videoItems
      }
    },
    {
      '@type': 'FAQPage',
      '@id': 'https://samt.ag/videos/#faq',
      mainEntity: FAQ_ITEMS.map(item => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a }
      }))
    }
  ]
});

const html = `<!DOCTYPE html>
<html lang="de" class="scroll-smooth">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>B2B-Videos &amp; Shorts: „Der Chef im Büro“ | SAMT AG</title>
  <meta name="description" content="Alle 64 B2B-Videos &amp; YouTube-Shorts der SAMT AG („Der Chef im Büro“): Shorts &amp; Querformat-Folgen direkt auf YouTube ansehen, liken &amp; abonnieren.">
  <link rel="canonical" href="https://samt.ag/videos/">
  <meta name="theme-color" content="#0a141b">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="de_CH">
  <meta property="og:site_name" content="SAMT AG">
  <meta property="og:title" content="B2B-Videos &amp; Shorts: „Der Chef im Büro“ | SAMT AG">
  <meta property="og:description" content="Alle 64 satirischen B2B-Videos &amp; YouTube-Shorts der SAMT AG: Hochformat-Shorts oben, Querformat-Folgen unten – direkt auf YouTube ansehen, liken &amp; abonnieren.">
  <meta property="og:url" content="https://samt.ag/videos/">
  <meta property="og:image" content="https://samt.ag/assets/img/og-videos-chef-im-buero.jpg">
  <meta property="og:image:secure_url" content="https://samt.ag/assets/img/og-videos-chef-im-buero.jpg">
  <meta property="og:image:type" content="image/jpeg">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="Der Chef im Büro – Alle 64 B2B-Videos und Shorts der SAMT AG">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="B2B-Videos &amp; Shorts: „Der Chef im Büro“ | SAMT AG">
  <meta name="twitter:description" content="Kurze Büro-Videos &amp; YouTube-Shorts aus dem echten B2B-Alltag. Direkt auf YouTube ansehen, mit einem Like bewerten und Kanal abonnieren.">
  <meta name="twitter:image" content="https://samt.ag/assets/img/og-videos-chef-im-buero.jpg">
  <meta name="twitter:image:alt" content="Der Chef im Büro – Alle 64 B2B-Videos und Shorts der SAMT AG">
  <script type="application/ld+json" id="site-ld">${jsonLd}</script>

  <link rel="preconnect" href="https://i.ytimg.com" crossorigin>
  <link rel="icon" href="/assets/img/favicon-32.png" sizes="32x32" type="image/png" />
  <link rel="icon" href="/assets/img/favicon-192.png" sizes="192x192" type="image/png" />
  <link rel="apple-touch-icon" href="/assets/img/favicon-180.png" />
  <link rel="preload" href="/assets/fonts/poppins-600-latin.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="/assets/fonts/inter-var-latin.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="/assets/css/fonts.css">
  <link rel="stylesheet" href="/assets/css/tailwind.css">
  <link rel="stylesheet" href="/assets/css/premium.css?v=5">

  <style>
    /* Scoped styles for /videos/ — slim DOM, zero iframes, instant mobile scrolling */
    .vid-vote-bar {
      margin-top: 1.5rem;
      padding: 1.1rem 1.35rem;
      background: rgba(18, 34, 45, 0.85);
      border: 1px solid var(--gold-line);
      border-left: 3px solid var(--gold);
      border-radius: 4px;
      display: grid;
      gap: 0.75rem 1.5rem;
      grid-template-columns: 1fr;
      max-width: 62rem;
    }
    @media (min-width: 768px) { .vid-vote-bar { grid-template-columns: repeat(3, 1fr); } }
    .vid-vote-step { display: flex; align-items: flex-start; gap: 0.65rem; font-size: 0.86rem; line-height: 1.5; color: var(--text); }
    .vid-vote-step strong { color: var(--ivory); font-weight: 600; display: block; }
    .vid-vote-step span { color: var(--text-muted); font-size: 0.82rem; }
    .vid-vote-num {
      flex-shrink: 0;
      width: 1.55rem; height: 1.55rem;
      border-radius: 2px;
      background: var(--gold-soft);
      border: 1px solid var(--gold-line);
      color: var(--gold);
      font-family: var(--display);
      font-size: 0.78rem;
      font-weight: 600;
      display: inline-flex; align-items: center; justify-content: center;
      margin-top: 0.1rem;
    }

    .vid-sub-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 0.55rem;
      min-height: 46px;
      padding: 0.7rem 1.35rem;
      border-radius: 2px;
      background: #cc0000;
      border: 1px solid #e62117;
      color: #ffffff;
      text-decoration: none;
      font-family: var(--sans);
      font-size: 0.86rem;
      font-weight: 600;
      letter-spacing: 0.02em;
      transition: background-color 0.2s var(--ease), transform 0.2s var(--ease);
    }
    .vid-sub-btn:hover { background: #e00000; transform: translateY(-1px); color: #ffffff; }
    .vid-sub-btn svg { width: 1.15rem; height: 1.15rem; flex-shrink: 0; }

    .vid-sub-banner {
      margin: 2.5rem 0;
      padding: 1.5rem 1.75rem;
      background: linear-gradient(135deg, rgba(18, 40, 76, 0.92), rgba(10, 20, 27, 0.95));
      border: 1px solid var(--gold-line);
      border-radius: 4px;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 1.15rem 1.75rem;
    }
    .vid-sub-banner__copy { max-width: 40rem; }
    .vid-sub-banner__copy strong { display: block; color: var(--ivory); font-size: 1.1rem; font-family: var(--display); margin-bottom: 0.25rem; }
    .vid-sub-banner__copy p { margin: 0; color: var(--text-muted); font-size: 0.88rem; line-height: 1.55; }

    .vid-toolbar {
      position: sticky;
      top: 4.5rem;
      z-index: 30;
      background: rgba(10, 20, 27, 0.95);
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
      border-top: 1px solid var(--line);
      border-bottom: 1px solid var(--line);
      padding: 0.85rem 0;
    }
    .vid-toolbar__inner {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 0.7rem 1rem;
    }
    .vid-tabs {
      display: flex;
      flex-wrap: nowrap;
      overflow-x: auto;
      gap: 0.45rem;
      padding-bottom: 0.1rem;
      scrollbar-width: none;
      max-width: 100%;
    }
    .vid-tabs::-webkit-scrollbar { display: none; }
    .vid-tab {
      flex-shrink: 0;
      display: inline-flex;
      align-items: center;
      gap: 0.4rem;
      padding: 0.5rem 0.9rem;
      min-height: 40px;
      border-radius: 2px;
      border: 1px solid rgba(255, 255, 255, 0.14);
      background: var(--navy);
      color: var(--text-muted);
      font-family: var(--sans);
      font-size: 0.81rem;
      font-weight: 500;
      cursor: pointer;
      transition: border-color 0.2s, background-color 0.2s, color 0.2s;
    }
    .vid-tab:hover { color: var(--ivory); border-color: var(--gold-line); }
    .vid-tab[aria-selected="true"] {
      background: var(--gold);
      border-color: var(--gold);
      color: var(--ink);
      font-weight: 600;
    }

    .vid-search-wrap { position: relative; flex: 1 1 14rem; max-width: 19rem; }
    .vid-search {
      width: 100%;
      min-height: 40px;
      padding: 0.45rem 2.1rem 0.45rem 0.85rem;
      border-radius: 2px;
      border: 1px solid rgba(255, 255, 255, 0.16);
      background: var(--navy-2);
      color: var(--ivory);
      font-size: 0.84rem;
      font-family: var(--sans);
    }
    .vid-search::placeholder { color: var(--text-dim); }
    .vid-search:focus { outline: none; border-color: var(--gold); }
    .vid-search-clear {
      position: absolute;
      right: 0.4rem; top: 50%; transform: translateY(-50%);
      background: none; border: 0; color: var(--text-muted);
      cursor: pointer; padding: 0.25rem 0.4rem; font-size: 0.9rem;
    }
    .vid-search-clear[hidden] { display: none; }

    .vid-section {
      padding: 2.75rem 0;
      content-visibility: auto;
      contain-intrinsic-size: 1px 1100px;
    }
    .vid-section[hidden] { display: none; }
    .vid-section + .vid-section { border-top: 1px solid var(--line); }

    .vid-section__head {
      display: flex;
      flex-wrap: wrap;
      align-items: flex-end;
      justify-content: space-between;
      gap: 1rem 1.5rem;
      margin-bottom: 1.6rem;
    }
    .vid-section__head h2 { font-size: clamp(1.4rem, 2.5vw, 1.95rem); color: var(--ivory); margin: 0.35rem 0 0.35rem; }
    .vid-section__head p { font-size: 0.92rem; color: var(--text-muted); margin: 0; max-width: 46rem; line-height: 1.6; }

    .vid-cut-switch {
      display: inline-flex;
      border: 1px solid var(--gold-line);
      border-radius: 2px;
      overflow: hidden;
      background: var(--navy);
    }
    .vid-cut-btn {
      padding: 0.48rem 0.85rem;
      min-height: 38px;
      border: 0;
      background: transparent;
      color: var(--text-muted);
      font-size: 0.78rem;
      font-weight: 500;
      cursor: pointer;
      transition: background-color 0.2s, color 0.2s;
    }
    .vid-cut-btn[aria-pressed="true"] { background: var(--gold-soft); color: var(--gold); font-weight: 600; }

    .vid-grid { display: grid; gap: 1.3rem; }
    .vid-grid--wide { grid-template-columns: 1fr; }
    @media (min-width: 640px) { .vid-grid--wide { grid-template-columns: repeat(2, 1fr); } }
    @media (min-width: 1024px) { .vid-grid--wide { grid-template-columns: repeat(3, 1fr); } }

    .vid-grid--shorts { grid-template-columns: 1fr; }
    @media (min-width: 520px) { .vid-grid--shorts { grid-template-columns: repeat(2, 1fr); } }
    @media (min-width: 900px) { .vid-grid--shorts { grid-template-columns: repeat(3, 1fr); } }
    @media (min-width: 1200px) { .vid-grid--shorts { grid-template-columns: repeat(4, 1fr); } }

    .vid-card {
      background: var(--navy-2);
      border: 1px solid var(--line);
      border-radius: 4px;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      transition: border-color 0.22s var(--ease), transform 0.22s var(--ease);
    }
    .vid-card:hover { border-color: var(--gold-line); transform: translateY(-2px); }
    .vid-card[hidden] { display: none; }

    .vid-facade {
      position: relative;
      display: block;
      width: 100%;
      background: #050b0f;
      overflow: hidden;
      text-decoration: none;
    }
    .vid-facade--wide { aspect-ratio: 16 / 9; }
    .vid-facade--short { aspect-ratio: 9 / 16; max-height: 29rem; }
    @media (min-width: 520px) { .vid-facade--short { max-height: none; } }

    .vid-facade img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
      transition: transform 0.35s var(--ease);
    }
    .vid-facade:hover img { transform: scale(1.03); }
    /* Gradient overlay */
    .vid-facade::after {
      content: "";
      position: absolute;
      inset: 0;
      background: linear-gradient(180deg, rgba(10, 20, 27, 0.28) 0%, rgba(10, 20, 27, 0.08) 45%, rgba(10, 20, 27, 0.55) 100%);
      pointer-events: none;
    }
    /* Pure-CSS play badge (zero extra SVG DOM nodes!) */
    .vid-facade::before {
      content: "▶";
      position: absolute;
      top: 50%; left: 50%;
      transform: translate(-50%, -50%);
      z-index: 2;
      width: 3.35rem; height: 3.35rem;
      border-radius: 50%;
      background: rgba(10, 20, 27, 0.84);
      border: 1.5px solid var(--gold);
      color: var(--ivory);
      font-size: 1.1rem;
      line-height: 3.2rem;
      text-align: center;
      padding-left: 0.16rem;
      box-shadow: 0 10px 24px rgba(0, 0, 0, 0.45);
      transition: transform 0.22s var(--ease), background-color 0.22s var(--ease), color 0.22s var(--ease);
      pointer-events: none;
    }
    .vid-facade:hover::before, .vid-facade:focus-visible::before {
      transform: translate(-50%, -50%) scale(1.08);
      background: var(--gold);
      color: var(--ink);
    }

    .vid-badge {
      position: absolute;
      top: 0.6rem; left: 0.6rem; z-index: 2;
      padding: 0.2rem 0.5rem;
      border-radius: 2px;
      background: rgba(10, 20, 27, 0.86);
      border: 1px solid rgba(201, 169, 110, 0.4);
      color: var(--gold);
      font-family: var(--display);
      font-size: 0.72rem;
      font-weight: 600;
      letter-spacing: 0.05em;
    }

    .vid-body {
      padding: 1rem 1.1rem 1.1rem;
      display: flex;
      flex-direction: column;
      flex: 1;
    }
    .vid-body h3 {
      font-size: 0.96rem;
      line-height: 1.38;
      color: var(--ivory);
      margin: 0 0 0.4rem;
    }
    .vid-title-link { color: inherit; text-decoration: none; transition: color 0.2s; }
    .vid-title-link:hover { color: var(--gold); }
    .vid-body p {
      font-size: 0.82rem;
      line-height: 1.52;
      color: var(--text-muted);
      margin: 0 0 0.95rem;
      flex: 1;
    }
    .vid-actions {
      display: flex;
      align-items: center;
      gap: 0.45rem;
      padding-top: 0.75rem;
      border-top: 1px solid var(--line);
    }
    .vid-like-btn {
      flex: 1;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-height: 38px;
      padding: 0.4rem 0.65rem;
      border-radius: 2px;
      border: 1px solid var(--gold-line);
      background: var(--gold-soft);
      color: var(--ivory);
      text-decoration: none;
      font-size: 0.79rem;
      font-weight: 600;
      transition: background-color 0.2s, border-color 0.2s, color 0.2s;
    }
    .vid-like-btn:hover { background: var(--gold); border-color: var(--gold); color: var(--ink); }

    .vid-copy-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-height: 38px;
      padding: 0.4rem 0.65rem;
      border-radius: 2px;
      border: 1px solid rgba(255, 255, 255, 0.14);
      background: transparent;
      color: var(--text-muted);
      font-size: 0.75rem;
      font-weight: 500;
      cursor: pointer;
      transition: border-color 0.2s, color 0.2s;
    }
    .vid-copy-btn:hover { border-color: var(--gold-line); color: var(--ivory); }
    .vid-copy-btn.is-copied { border-color: var(--gold); color: var(--gold); }

    .vid-empty {
      padding: 2.5rem 1.5rem;
      text-align: center;
      color: var(--text-muted);
      border: 1px dashed var(--line);
      border-radius: 4px;
      margin: 2rem 0;
    }
    .vid-empty[hidden] { display: none; }

    /* GEO Overview & FAQ Section */
    .vid-geo {
      padding: 3rem 0;
      border-top: 1px solid var(--line);
    }
    .vid-geo__intro {
      display: grid;
      gap: 1.5rem;
      grid-template-columns: 1fr;
      margin-bottom: 2.25rem;
    }
    @media (min-width: 900px) { .vid-geo__intro { grid-template-columns: 1.35fr 1fr; align-items: start; } }
    .vid-geo__intro h2 { font-size: clamp(1.35rem, 2.3vw, 1.85rem); color: var(--ivory); margin: 0.35rem 0 0.75rem; }
    .vid-geo__intro p { font-size: 0.92rem; line-height: 1.7; color: var(--text-muted); margin: 0 0 0.85rem; }
    .vid-geo__facts {
      background: var(--navy-2);
      border: 1px solid var(--line);
      border-radius: 4px;
      padding: 1.25rem 1.4rem;
    }
    .vid-geo__facts h3 { font-size: 0.95rem; color: var(--gold); margin: 0 0 0.75rem; font-family: var(--display); }
    .vid-geo__facts ul { margin: 0; padding-left: 1.1rem; color: var(--text); font-size: 0.85rem; line-height: 1.7; }
    .vid-geo__facts li + li { margin-top: 0.3rem; }

    .vid-faq { display: grid; gap: 0.85rem; }
    .vid-faq details {
      background: var(--navy-2);
      border: 1px solid var(--line);
      border-radius: 4px;
      padding: 1rem 1.25rem;
    }
    .vid-faq summary {
      font-weight: 600;
      font-size: 0.94rem;
      color: var(--ivory);
      cursor: pointer;
      list-style: none;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
    }
    .vid-faq summary::-webkit-details-marker { display: none; }
    .vid-faq summary::after { content: "+"; color: var(--gold); font-size: 1.2rem; font-weight: 400; flex-shrink: 0; }
    .vid-faq details[open] summary::after { content: "−"; }
    .vid-faq details p { margin: 0.75rem 0 0; font-size: 0.88rem; line-height: 1.65; color: var(--text-muted); }
  </style>

  <!-- Consent Mode v2 (defaults before GTM) & Google Tag Manager (GTM-5FSXJ8QT) -->
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    (function() {
      var saved = null;
      try { saved = JSON.parse(localStorage.getItem('samt_cookie_consent_v1')); } catch(e) {}
      gtag('consent', 'default', {
        'ad_storage': saved && saved.marketing ? 'granted' : 'denied',
        'ad_user_data': saved && saved.marketing ? 'granted' : 'denied',
        'ad_personalization': saved && saved.marketing ? 'granted' : 'denied',
        'analytics_storage': saved && saved.analytics ? 'granted' : 'denied',
        'functionality_storage': 'granted',
        'security_storage': 'granted',
        'wait_for_update': 500
      });
    })();
  </script>
  <script>
    // GTM (GTM-5FSXJ8QT) is loaded strictly after explicit opt-in via /cookie-consent.js?v=5
  </script>
  <script src="/assets/js/tracking.js?v=4" defer></script>
  <script src="/assets/js/chat.js" defer></script>
  <script src="/assets/js/premium.js?v=5" defer></script>
</head>
<body class="bg-samt-navyDark text-slate-100 font-sans antialiased selection:bg-samt-blue selection:text-white">
<a class="lux-skip" href="#main">Zum Inhalt springen</a>

<header class="lux-header" id="siteHeader">
  <div class="lux-header__inner">
    <a href="/" class="lux-brand" aria-label="SAMT AG – Startseite">
      <img data-lux-img src="/assets/img/samt-ag-light-logo.png" alt="SAMT AG" title="SAMT AG" width="160" height="37" />
      <span class="lux-wordmark" aria-hidden="true">SAMT AG</span>
    </a>
    <nav class="lux-nav" aria-label="Hauptnavigation">
      <div class="lux-nav__group">
        <button type="button" class="lux-nav__trigger" aria-expanded="false">Leistungen<svg class="lux-nav__chev" aria-hidden="true" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg></button>
        <div class="lux-nav__menu" role="menu">
          <a href="/akademie/" role="menuitem">Akademie<small>Selbstlern-Kurse &amp; Team-Prüfung</small></a>
          <a href="/business-club/" role="menuitem">Business Club<small>Peer-Netzwerk, Videos &amp; IT-Support</small></a>
          <a href="/enterprise/" role="menuitem">Enterprise<small>Individuelle Beratung &amp; Umsetzung</small></a>
          <a href="/performance/" role="menuitem">Performance Ads<small>Full-Funnel Ads &amp; ROAS-Fokus</small></a>
        </div>
      </div>
      <a href="/case-studies/">Fallstudien</a>
      <div class="lux-nav__group">
        <a href="/wissen/" class="lux-nav__trigger">Wissen<svg class="lux-nav__chev" aria-hidden="true" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg></a>
        <div class="lux-nav__menu" role="menu">
          <a href="/wissen/" role="menuitem">Wissen-Übersicht<small>Alle 26 Leitfäden &amp; 6 Kurse</small></a>
          <div class="lux-nav__divider"></div>
          <a href="/wissen/ki-im-b2b-vertrieb/" role="menuitem">KI im B2B-Vertrieb<small>KI-Agenten &amp; Kaufsignale</small></a>
          <a href="/wissen/b2b-vertrieb-aufbauen/" role="menuitem">B2B-Vertrieb aufbauen<small>6-Stufen-System &amp; KPIs</small></a>
          <a href="/wissen/geo-aeo-fuer-b2b/" role="menuitem">GEO &amp; AEO für B2B<small>Sichtbar in KI-Antworten</small></a>
          <a href="/wissen/roas-berechnen/" role="menuitem">ROAS berechnen<small>Formeln &amp; Break-even-Rechner</small></a>
          <a href="/wissen/b2b-kaltakquise-dach/" role="menuitem">Kaltakquise: Recht &amp; Praxis<small>Wen darf ich anrufen?</small></a>
          <div class="lux-nav__divider"></div>
          <a href="/wissen/#kurse" role="menuitem">Alle 6 Kursseiten<small>Video-Teaser &amp; LearnHouse-Zugang</small></a>
          <a href="/videos/" role="menuitem">B2B-Videos &amp; Shorts<small>„Der Chef im Büro“ – 64 YouTube-Spots</small></a>
        </div>
      </div>
      <a href="/ueber-uns/">Über uns</a>
    </nav>
    <div class="lux-actions">
      <a href="https://samt.learnhouse.io/" target="_blank" rel="noopener" class="lux-login"><svg aria-hidden="true" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>Login</a>
      <div class="lux-lang" role="group" aria-label="Sprache">
        <a href="/videos/" hreflang="de" lang="de" aria-current="true">DE</a><span></span><a href="/en/" hreflang="en" lang="en">EN</a>
      </div>
      <a href="/kontakt/" class="lux-btn lux-btn--sm">Erstgespräch<svg aria-hidden="true" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg></a>
      <button type="button" class="lux-burger" id="menuToggle" aria-expanded="false" aria-controls="mobileMenu" aria-label="Menü öffnen"><span></span><span></span></button>
    </div>
  </div>
  <div class="lux-mobile" id="mobileMenu" hidden>
    <nav class="lux-mobile__nav" aria-label="Hauptnavigation">
      <div class="lux-mobile__label">Leistungen</div>
      <div class="lux-mobile__sub">
        <a href="/akademie/">Akademie</a>
        <a href="/business-club/">Business Club</a>
        <a href="/enterprise/">Enterprise</a>
        <a href="/performance/">Performance Ads</a>
      </div>
      <a href="/case-studies/">Fallstudien</a>
      <div class="lux-mobile__label">Wissen</div>
      <div class="lux-mobile__sub">
        <a href="/wissen/">Wissen-Übersicht (26 Leitfäden)</a>
        <a href="/wissen/ki-im-b2b-vertrieb/">KI im B2B-Vertrieb</a>
        <a href="/wissen/b2b-vertrieb-aufbauen/">B2B-Vertrieb aufbauen</a>
        <a href="/wissen/geo-aeo-fuer-b2b/">GEO &amp; AEO für B2B</a>
        <a href="/wissen/roas-berechnen/">ROAS berechnen</a>
        <a href="/wissen/b2b-kaltakquise-dach/">Kaltakquise: Recht &amp; Praxis</a>
        <a href="/wissen/#kurse">Alle 6 Kursseiten</a>
        <a href="/videos/">B2B-Videos &amp; Shorts</a>
      </div>
      <a href="/ueber-uns/">Über uns</a>
      <a href="/kontakt/">Kontakt</a>
    </nav>
    <div class="lux-mobile__meta">
      <a href="https://samt.learnhouse.io/" target="_blank" rel="noopener" class="lux-login"><svg aria-hidden="true" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>Login</a>
      <div class="lux-lang" role="group" aria-label="Sprache">
        <a href="/videos/" hreflang="de" lang="de" aria-current="true">DE</a><span></span><a href="/en/" hreflang="en" lang="en">EN</a>
      </div>
    </div>
    <a href="/kontakt/" class="lux-btn">Erstgespräch vereinbaren<svg aria-hidden="true" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg></a>
  </div>
</header>

<main id="main">
  <section class="ws-hero">
    <div class="lux-container">
      <nav class="ws-breadcrumb" aria-label="Breadcrumb"><a href="/">Startseite</a><span>/</span><span>B2B-Videos &amp; Shorts</span></nav>
      <span class="lux-eyebrow">SAMT AG · YouTube-Videos &amp; Shorts</span>
      <h1>B2B-Videos &amp; Shorts: „Der Chef im Büro“</h1>
      <p class="ws-hero__lede">Kurze, augenzwinkernde Werbespots aus dem echten B2B-Alltag: oben alle <strong>YouTube-Shorts im Hochformat</strong> für den schnellen Überblick, weiter unten alle <strong>Querformat-Folgen</strong> der neuen und der ersten Serie. Tippen Sie auf Ihren Favoriten, <strong>bewerten Sie ihn auf YouTube mit einem Like</strong> und abonnieren Sie gern unseren Kanal.</p>

      <div class="vid-vote-bar" role="note" aria-label="So bewerten Sie die Videos">
        <div class="vid-vote-step">
          <span class="vid-vote-num">1</span>
          <div><strong>Video antippen</strong><span>Jede Karte öffnet direkt das Original-Video auf YouTube – blitzschnell ohne schwere Player.</span></div>
        </div>
        <div class="vid-vote-step">
          <span class="vid-vote-num">2</span>
          <div><strong>Auf YouTube liken</strong><span>Geben Sie Ihren Favoriten auf YouTube ein Like 👍 und bestimmen Sie mit, was wir als Nächstes drehen.</span></div>
        </div>
        <div class="vid-vote-step">
          <span class="vid-vote-num">3</span>
          <div><strong>Kanal abonnieren &amp; teilen</strong><span>Abonnieren Sie SAMT AG Switzerland auf YouTube oder teilen Sie einzelne Folgen per Klick.</span></div>
        </div>
      </div>

      <div class="lux-hero__ctas" style="margin-top:1.65rem;">
        <a href="${YT_SUBSCRIBE_URL}" target="_blank" rel="noopener noreferrer" class="vid-sub-btn" data-yt-subscribe="hero"><svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1c.4-1.9.5-3.8.5-5.8s-.1-3.9-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z"/></svg>YouTube-Kanal abonnieren</a>
        <a href="#viral" class="lux-btn">Zu den Shorts (Hochformat)</a>
        <a href="#neue-serie" class="lux-btn lux-btn--ghost">Zu den Querformat-Videos</a>
      </div>
    </div>
  </section>

  <!-- Sticky Filter Tabs & Instant Topic Search -->
  <div class="vid-toolbar" id="galerie">
    <div class="lux-container">
      <div class="vid-toolbar__inner">
        <div class="vid-tabs" role="tablist" aria-label="Video-Ansicht filtern">
          <button type="button" class="vid-tab" role="tab" id="tab-alle" aria-selected="true" data-tab="alle">Alle (57)</button>
          <button type="button" class="vid-tab" role="tab" id="tab-shorts-alle" aria-selected="false" data-tab="shorts-alle">Shorts · Hochformat (26)</button>
          <button type="button" class="vid-tab" role="tab" id="tab-quer-alle" aria-selected="false" data-tab="quer-alle">Querformat (31)</button>
          <button type="button" class="vid-tab" role="tab" id="tab-viral" aria-selected="false" data-tab="viral">Virale Shorts (7)</button>
          <button type="button" class="vid-tab" role="tab" id="tab-neue-serie" aria-selected="false" data-tab="neue-serie">Neue Serie 16:9 (19)</button>
          <button type="button" class="vid-tab" role="tab" id="tab-erste-serie" aria-selected="false" data-tab="erste-serie">Erste Serie 16:9 (12)</button>
        </div>
        <div class="vid-search-wrap">
          <label for="vidSearch" class="sr-only">Videos nach Thema durchsuchen</label>
          <input type="search" id="vidSearch" class="vid-search" placeholder="Thema suchen (z. B. Rabatt, KI, Angebote)…" autocomplete="off" />
          <button type="button" id="vidSearchClear" class="vid-search-clear" hidden aria-label="Suche leeren">✕</button>
        </div>
      </div>
    </div>
  </div>

  <div class="lux-container">
    <div id="vidEmpty" class="vid-empty" hidden>
      Kein Video passt zu diesem Suchbegriff. <button type="button" id="vidResetBtn" style="color:var(--gold);background:none;border:0;text-decoration:underline;cursor:pointer;font-weight:600;">Filter zurücksetzen</button>
    </div>

    <!-- TOP SECTION 1: Virale Shorts (Hochformat 9:16) -->
    <section class="vid-section" id="viral" data-panel="viral" data-format="short" aria-labelledby="h-viral">
      <div class="vid-section__head">
        <div>
          <span class="lux-eyebrow">Hochformat (9:16) · 7 Virale Shorts · 15–29 Sekunden</span>
          <h2 id="h-viral">Virale Shorts „Der Chef im Büro“</h2>
          <p>Sieben schnelle, gespielte Büro-Szenen im Hochformat – ideal für zwischendurch. Rechts können Sie zwischen der knappen Kurzfassung und der Fassung mit SAMT-Abspann wechseln.</p>
        </div>
        <div class="vid-cut-switch" role="group" aria-label="Schnittfassung der viralen Shorts">
          <button type="button" class="vid-cut-btn" data-viral-mode="short" aria-pressed="true">Kurzfassung (15–29 Sek.)</button>
          <button type="button" class="vid-cut-btn" data-viral-mode="full" aria-pressed="false">Mit SAMT-Abspann</button>
        </div>
      </div>
      <div class="vid-grid vid-grid--shorts">
${VIRAL_SHORTS.map((v, i) => renderViralCard(v, i)).join('\n')}
      </div>
    </section>

    <!-- TOP SECTION 2: Neue Serie Shorts (Hochformat 9:16) -->
    <section class="vid-section" id="shorts" data-panel="shorts" data-format="short" aria-labelledby="h-shorts">
      <div class="vid-section__head">
        <div>
          <span class="lux-eyebrow">Hochformat (9:16) · 19 YouTube-Shorts</span>
          <h2 id="h-shorts">Neue Serie „Der Chef im Büro“ – Shorts</h2>
          <p>Alle neunzehn Geschichten der neuen Serie kompakt im Hochformat für Smartphone und YouTube Shorts. Mit einem Klick direkt auf YouTube ansehen und mit einem Like bewerten.</p>
        </div>
      </div>
      <div class="vid-grid vid-grid--shorts">
${NEUE_SERIE_SHORTS.map(v => renderShortCard(v)).join('\n')}
      </div>
    </section>

    <!-- Mid-Page YouTube Subscribe Banner (between Shorts & Querformat) -->
    <aside class="vid-sub-banner" aria-label="YouTube-Kanal abonnieren">
      <div class="vid-sub-banner__copy">
        <strong>Gefallen Ihnen die Shorts? Abonnieren Sie SAMT AG Switzerland auf YouTube.</strong>
        <p>Neue Folgen aus „Der Chef im Büro“ erscheinen laufend auf unserem YouTube-Kanal – kostenlos abonnieren und keine Episode mehr verpassen.</p>
      </div>
      <a href="${YT_SUBSCRIBE_URL}" target="_blank" rel="noopener noreferrer" class="vid-sub-btn" data-yt-subscribe="mid"><svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1c.4-1.9.5-3.8.5-5.8s-.1-3.9-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z"/></svg>Jetzt auf YouTube abonnieren</a>
    </aside>

    <!-- LOWER SECTION 3: Neue Serie Querformat (16:9) -->
    <section class="vid-section" id="neue-serie" data-panel="neue-serie" data-format="wide" aria-labelledby="h-neue-serie">
      <div class="vid-section__head">
        <div>
          <span class="lux-eyebrow">Querformat (16:9) · 19 öffentliche Folgen (B01–B19)</span>
          <h2 id="h-neue-serie">Neue Serie „Der Chef im Büro“ – Querformat</h2>
          <p>Neunzehn ausführlichere B2B-Werbespots im klassischen Querformat: von Freundschaftspreisen und 14 offenen Angeboten bis zu KI im Honorarmodell von Kanzleien und Agenturen.</p>
        </div>
      </div>
      <div class="vid-grid vid-grid--wide">
${NEUE_SERIE_WIDE.map(v => renderWideCard(v)).join('\n')}
      </div>
    </section>

    <!-- LOWER SECTION 4: Erste Serie Querformat (16:9) -->
    <section class="vid-section" id="erste-serie" data-panel="erste-serie" data-format="wide" aria-labelledby="h-erste-serie">
      <div class="vid-section__head">
        <div>
          <span class="lux-eyebrow">Querformat (16:9) · 12 öffentliche Folgen (E01–E12)</span>
          <h2 id="h-erste-serie">Erste Serie „Vertriebs-Alltag“ – Querformat</h2>
          <p>Die zwölf ersten B2B-Videos rund um vergessene Rückrufe, Klebezettel-CRM, verpasste Abschlüsse und einfache Hebel für planbaren Vertrieb.</p>
        </div>
      </div>
      <div class="vid-grid vid-grid--wide">
${ERSTE_SERIE_WIDE.map(v => renderWideCard(v)).join('\n')}
      </div>
    </section>

    <!-- GEO & SEO Editorial Context + FAQ -->
    <section class="vid-geo" id="faq" aria-labelledby="h-geo">
      <div class="vid-geo__intro">
        <div>
          <span class="lux-eyebrow">Hintergrund &amp; Häufige Fragen</span>
          <h2 id="h-geo">Warum wir B2B-Vertrieb mit Humor zeigen</h2>
          <p>Inhabergeführte B2B-Unternehmen, Kanzleien und Dienstleister kennen die Engpässe aus unseren Videos aus eigener Erfahrung: Angebote bleiben wochenlang liegen, Preise werden aus Gewohnheit nicht angepasst, der gesamte Verkauf hängt am Geschäftsführer oder neue KI-Werkzeuge sparen zwar Arbeitszeit, senken aber bei reiner Stundenabrechnung den Umsatz.</p>
          <p>Statt trockener Theorie bringt die Videoserie <strong>„Der Chef im Büro“</strong> der <strong>SAMT AG</strong> diese Alltagssituationen in unter einer Minute auf den Punkt. Wer tiefer einsteigen möchte, findet in unserem <a href="/wissen/" style="color:var(--gold);text-decoration:underline;">Wissensbereich</a> konkrete Leitfäden zu <a href="/wissen/b2b-vertrieb-aufbauen/" style="color:var(--gold);text-decoration:underline;">B2B-Vertriebsaufbau</a>, <a href="/wissen/ki-im-b2b-vertrieb/" style="color:var(--gold);text-decoration:underline;">KI im Vertrieb</a> und <a href="/wissen/geo-aeo-fuer-b2b/" style="color:var(--gold);text-decoration:underline;">GEO &amp; AEO für B2B</a>.</p>
        </div>
        <div class="vid-geo__facts">
          <h3>Die Sammlung auf einen Blick</h3>
          <ul>
            <li><strong>64 YouTube-Videos</strong> auf dem Kanal <a href="${YT_CHANNEL_URL}" target="_blank" rel="noopener noreferrer" style="color:var(--gold);">SAMT AG Switzerland</a></li>
            <li><strong>26 Hochformat-Shorts</strong> (7 virale Doppelfassungen + 19 Neue-Serie-Shorts)</li>
            <li><strong>31 Querformat-Videos</strong> (19 Neue Serie B01–B19 + 12 Erste Serie E01–E12)</li>
            <li><strong>100 % direkte YouTube-Links</strong> ohne schwere Player – maximale Ladegeschwindigkeit</li>
            <li><strong>Themen:</strong> Nachfassen, Preisdurchsetzung, Positionierung, CRM, KI-Vertrieb</li>
          </ul>
        </div>
      </div>

      <div class="vid-faq">
${FAQ_ITEMS.map((item, idx) => `        <details${idx === 0 ? ' open' : ''}>
          <summary>${esc(item.q)}</summary>
          <p>${esc(item.a)}</p>
        </details>`).join('\n')}
      </div>
    </section>
  </div>

  <!-- Classy Conversion Bridge -->
  <section class="lux-cta" style="margin-top:2rem;">
    <div class="lux-container">
      <span class="lux-eyebrow lux-eyebrow--center">Aus der Satire in die Praxis</span>
      <h2>Erkennen Sie Ihren eigenen Alltag wieder?</h2>
      <p>Wenn eine Szene zu nah an der Realität war – ob Nachfassen, Preise, Positionierung oder KI im Vertrieb – besprechen wir in 30 Minuten ruhig und konkret, welcher Schritt Ihnen zuerst hilft.</p>
      <div class="lux-hero__ctas" style="justify-content:center;">
        <a href="https://calendar.app.google/zPS2yERXuhWTopxi8" target="_blank" rel="noopener" class="lux-btn">Erstgespräch vereinbaren<svg aria-hidden="true" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg></a>
        <a href="${YT_SUBSCRIBE_URL}" target="_blank" rel="noopener noreferrer" class="vid-sub-btn" data-yt-subscribe="footer"><svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1c.4-1.9.5-3.8.5-5.8s-.1-3.9-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z"/></svg>YouTube-Kanal abonnieren</a>
        <a href="/business-club/" class="lux-btn lux-btn--ghost">SAMT Business Club ansehen</a>
      </div>
    </div>
  </section>
  <div class="lux-editorial-meta">Stand: Januar 2027 · Redaktion: <a href="/ueber-uns/#dr-ulbrich">Dr. Mirko C. Ulbrich</a> · SAMT AG, Schaffhausen</div>
</main>

<footer class="lux-footer">
  <div class="lux-footer__inner">
    <div class="lux-footer__top">
      <div>
        <a href="/" class="lux-brand" aria-label="SAMT AG – Startseite">
          <img data-lux-img src="/assets/img/samt-ag-light-logo.png" alt="SAMT AG" title="SAMT AG" width="160" height="37" />
          <span class="lux-wordmark" aria-hidden="true">SAMT AG</span>
        </a>
        <p class="lux-footer__claim">Systematische B2B-Vertriebsskalierung, CRM-Technologie &amp; Performance-Wachstum aus einer Hand.</p>
        <p class="lux-footer__address">SAMT AG · Windeggstr. 24 · 8203 Schaffhausen, Schweiz · <a href="/kontakt/">Kontakt &amp; Erstgespräch</a></p>
        <p class="lux-footer__note">Support via Chat-Widget auf der Website oder exklusive WhatsApp-Gruppe · <a href="https://samt.learnhouse.io/" target="_blank" rel="noopener">samt.learnhouse.io</a></p>
        <div class="lux-footer__social">
          <a href="https://www.linkedin.com/in/drulbrich/" target="_blank" rel="noopener noreferrer me"><svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>Dr. Mirko C. Ulbrich (LinkedIn)</a>
          <a href="https://www.linkedin.com/company/samt-ag/" target="_blank" rel="noopener noreferrer"><svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>SAMT AG (LinkedIn)</a>
          <a href="${YT_SUBSCRIBE_URL}" target="_blank" rel="noopener noreferrer"><svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1c.4-1.9.5-3.8.5-5.8s-.1-3.9-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z"/></svg>SAMT AG (YouTube abonnieren)</a>
        </div>
        <div class="lux-footer__cta"><a href="/kontakt/" class="lux-btn lux-btn--ghost lux-btn--sm" style="display:inline-flex">Erstgespräch vereinbaren<svg aria-hidden="true" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg></a></div>
      </div>
      <nav aria-label="Fußzeilen-Navigation">
        <h2>Leistungen</h2>
        <ul>
          <li><a href="/akademie/">Akademie</a></li>
          <li><a href="/business-club/">Business Club</a></li>
          <li><a href="/enterprise/">Enterprise</a></li>
          <li><a href="/performance/">Ads &amp; Performance</a></li>
        </ul>
      </nav>
      <div>
        <h2>Unternehmen</h2>
        <ul>
          <li><a href="/ueber-uns/">Über uns</a></li>
          <li><a href="/case-studies/">Fallstudien</a></li>
          <li><a href="/wissen/">Wissen</a></li>
          <li><a href="/videos/">B2B-Videos &amp; Shorts</a></li>
          <li><a href="/kontakt/">Kontakt</a></li>
          <li><a href="https://samt.learnhouse.io/" target="_blank" rel="noopener">Login</a></li>
        </ul>
      </div>
    </div>
    <div class="lux-footer__bottom">
      <div>© <span data-year>2027</span> SAMT AG. Alle Rechte vorbehalten. | B2B Consulting seit 2016</div>
      <div class="lux-footer__legal">
        <a href="/impressum/">Impressum</a>
        <a href="/agb/">AGB</a>
        <a href="/datenschutz/">Datenschutz</a>
        <button type="button" onclick="window.openCookieSettings &amp;&amp; window.openCookieSettings()">Cookie-Einstellungen</button>
      </div>
    </div>
  </div>
</footer>

<script>
(function () {
  'use strict';

  function pushEvent(name, detail) {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(Object.assign({ event: name, page_path: '/videos/' }, detail || {}));
  }

  // Fallback if a WebP thumbnail is unavailable
  document.addEventListener('error', function (e) {
    var img = e.target;
    if (!img || img.tagName !== 'IMG') return;
    var id = img.getAttribute('data-yt-fallback');
    if (id && !img.dataset.fallbackUsed) {
      img.dataset.fallbackUsed = '1';
      img.src = 'https://i.ytimg.com/vi/' + id + '/hqdefault.jpg';
    }
  }, true);

  // Track outbound clicks to YouTube (thumbnail, title, like, or subscribe)
  document.addEventListener('click', function (e) {
    var subLink = e.target.closest('[data-yt-subscribe]');
    if (subLink) {
      pushEvent('youtube_channel_subscribe_click', { placement: subLink.getAttribute('data-yt-subscribe') });
      return;
    }
    var openLink = e.target.closest('[data-yt-open]');
    if (openLink) {
      pushEvent('video_spot_youtube_open', {
        video_id: openLink.getAttribute('data-yt-open'),
        video_code: openLink.getAttribute('data-yt-code') || ''
      });
      return;
    }
    var likeLink = e.target.closest('[data-yt-like]');
    if (likeLink) {
      pushEvent('video_spot_youtube_like_click', { video_id: likeLink.getAttribute('data-yt-like') });
    }
  });

  // Copy direct YouTube link for sharing
  document.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-copy-url]');
    if (!btn) return;
    var url = btn.getAttribute('data-copy-url');
    if (!url) return;
    var done = function () {
      btn.classList.add('is-copied');
      btn.textContent = 'Kopiert';
      setTimeout(function () {
        btn.classList.remove('is-copied');
        btn.textContent = 'Teilen';
      }, 1800);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(done).catch(done);
    } else {
      var ta = document.createElement('textarea');
      ta.value = url;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); } catch (err) {}
      document.body.removeChild(ta);
      done();
    }
    pushEvent('video_spot_share_copy', { share_url: url });
  });

  // Filter tabs + instant topic search (default: alle, Shorts top -> Querformat bottom)
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.vid-tab'));
  var panels = Array.prototype.slice.call(document.querySelectorAll('[data-panel]'));
  var searchInput = document.getElementById('vidSearch');
  var searchClear = document.getElementById('vidSearchClear');
  var emptyBox = document.getElementById('vidEmpty');
  var resetBtn = document.getElementById('vidResetBtn');
  var currentTab = 'alle';

  function panelMatchesTab(panel, tabName) {
    var name = panel.getAttribute('data-panel');
    var fmt = panel.getAttribute('data-format');
    if (tabName === 'alle') return true;
    if (tabName === 'shorts-alle') return fmt === 'short';
    if (tabName === 'quer-alle') return fmt === 'wide';
    return name === tabName;
  }

  function applyView(tabName, updateHash) {
    currentTab = tabName;
    var query = (searchInput && searchInput.value ? searchInput.value : '').trim().toLowerCase();
    if (searchClear) searchClear.hidden = !query;

    tabs.forEach(function (t) {
      t.setAttribute('aria-selected', t.getAttribute('data-tab') === tabName ? 'true' : 'false');
    });

    var visibleCards = 0;
    panels.forEach(function (p) {
      var shouldShowPanel = query ? true : panelMatchesTab(p, tabName);
      var panelVisibleCount = 0;
      p.querySelectorAll('.vid-card').forEach(function (card) {
        var hay = (card.textContent || '').toLowerCase();
        var match = !query || hay.indexOf(query) !== -1;
        card.hidden = !match;
        if (match && shouldShowPanel) {
          panelVisibleCount++;
          visibleCards++;
        }
      });
      p.hidden = !(shouldShowPanel && panelVisibleCount > 0);
    });

    if (emptyBox) emptyBox.hidden = visibleCards > 0;
    if (updateHash && !query) {
      try { history.replaceState(null, '', '#' + tabName); } catch (err) {}
    }
  }

  tabs.forEach(function (t) {
    t.addEventListener('click', function () {
      if (searchInput && searchInput.value) searchInput.value = '';
      applyView(t.getAttribute('data-tab'), true);
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', function () { applyView(currentTab, false); });
  }
  if (searchClear) {
    searchClear.addEventListener('click', function () {
      searchInput.value = '';
      applyView(currentTab, false);
      searchInput.focus();
    });
  }
  if (resetBtn) {
    resetBtn.addEventListener('click', function () {
      if (searchInput) searchInput.value = '';
      applyView('alle', true);
    });
  }

  // Viral Shorts cut switcher (Kurzfassung 0b vs. Mit SAMT-Abspann 0)
  var cutBtns = Array.prototype.slice.call(document.querySelectorAll('[data-viral-mode]'));
  cutBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var mode = btn.getAttribute('data-viral-mode');
      cutBtns.forEach(function (b) {
        b.setAttribute('aria-pressed', b.getAttribute('data-viral-mode') === mode ? 'true' : 'false');
      });
      document.querySelectorAll('[data-viral-card]').forEach(function (card) {
        var code = card.getAttribute('data-code') || '';
        var id = mode === 'full' ? card.getAttribute('data-full-id') : card.getAttribute('data-short-id');
        var url = mode === 'full' ? card.getAttribute('data-full-url') : card.getAttribute('data-short-url');
        var dur = mode === 'full' ? 'Mit Abspann' : card.getAttribute('data-short-dur');
        var thumbLink = card.querySelector('[data-viral-thumb-link]');
        var titleLink = card.querySelector('[data-viral-title-link]');
        var img = card.querySelector('.vid-facade img');
        var badge = card.querySelector('[data-viral-badge]');
        var link = card.querySelector('[data-viral-link]');
        var copy = card.querySelector('[data-viral-copy]');
        if (thumbLink) { thumbLink.href = url; thumbLink.setAttribute('data-yt-open', id); }
        if (titleLink) { titleLink.href = url; titleLink.setAttribute('data-yt-open', id); }
        if (img) {
          delete img.dataset.fallbackUsed;
          img.setAttribute('data-yt-fallback', id);
          img.src = 'https://i.ytimg.com/vi_webp/' + id + '/oardefault.webp';
        }
        if (badge) badge.textContent = code + ' · ' + dur;
        if (link) {
          link.href = url;
          link.setAttribute('data-yt-like', id);
        }
        if (copy) copy.setAttribute('data-copy-url', url);
      });
    });
  });

  // Initial hash support
  var hash = (window.location.hash || '').replace('#', '').toLowerCase();
  if (['alle', 'shorts-alle', 'quer-alle', 'viral', 'shorts', 'neue-serie', 'erste-serie'].indexOf(hash) !== -1) {
    applyView(hash, false);
  }
})();
</script>
<script src="/cookie-consent.js?v=5" defer></script>
</body>
</html>
`;

// Automated brand & hygiene checks before writing
const allDocTitles = [
  ...VIRAL_SHORTS.map(v => v.title),
  ...NEUE_SERIE_SHORTS.map(v => v.title),
  ...NEUE_SERIE_WIDE.map(v => v.title),
  ...ERSTE_SERIE_WIDE.map(v => v.title)
];

// Full-page checks (regions, utm, plaintext email)
const globalChecks = [
  { name: 'Forbidden region mention', re: /\b(DACH|Deutschland|Österreich|Austria|Germany)\b/i },
  { name: 'UTM parameter on YouTube link', re: /youtu(\.be|be\.com)[^"']*utm_/i },
  { name: 'Plaintext email address', re: /[a-z0-9._%+-]+@samt\.ag/i }
];

const strippedBase = html
  .replaceAll('/wissen/b2b-kaltakquise-dach/', '')
  .replace(/<script[\s\S]*?<\/script>/gi, '')
  .replace(/<style[\s\S]*?<\/style>/gi, '');

for (const check of globalChecks) {
  const m = strippedBase.match(check.re);
  if (m) throw new Error(`Brand hygiene check failed (${check.name}): matched "${m[0]}"`);
}

// Check SAMT UI/copy/FAQ for strict formal German "Sie" (excluding verbatim Google Doc video titles)
let samtChromeText = strippedBase;
for (const title of allDocTitles) {
  samtChromeText = samtChromeText.replaceAll(esc(title), '').replaceAll(esc(title).toLowerCase(), '');
}
const informalMatch = samtChromeText.match(/\b(du|dir|dein|deine|deinen|deinem|deiner|dich)\b/i);
if (informalMatch) {
  throw new Error(`Brand hygiene check failed (Informal du/dir/dein/dich in SAMT copy): matched "${informalMatch[0]}"`);
}

// Verify approximate DOM element count stays well below 1,500
const tagCount = (html.match(/<[a-z][a-z0-9-]*\b/gi) || []).length;
console.log(`[build-videos-page] Estimated HTML elements: ${tagCount}`);
if (tagCount >= 1450) {
  throw new Error(`DOM element count too high (${tagCount} >= 1450)`);
}

const outDir = path.join(projectRoot, 'public', 'videos');
fs.mkdirSync(outDir, { recursive: true });
const outFile = path.join(outDir, 'index.html');
fs.writeFileSync(outFile, html, 'utf8');
console.log(`[build-videos-page] Wrote ${outFile} (${(Buffer.byteLength(html, 'utf8') / 1024).toFixed(1)} KB, ${allIds.length} unique YouTube video IDs, ${tagCount} elements, 0 iframes)`);

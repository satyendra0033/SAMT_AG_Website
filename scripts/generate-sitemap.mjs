#!/usr/bin/env node
/**
 * SAMT AG — Automatic Sitemap & Canonical Path Generator
 *
 * Automatically runs before every `npm run deploy` / `npm run deploy:dry` (via predeploy hooks).
 * 1. Scans all HTML pages in `public/` (or repo root when run from SAMT_AG_Website_repo).
 * 2. Skips 404.html and ANY page with `<meta name="robots" ... noindex ...>`.
 * 3. Extracts canonical URL, reciprocal DE/EN hreflang alternates, and accurate YYYY-MM-DD lastmod.
 * 4. Writes `sitemap.xml` (sorted cleanly: core bilingual pairs first, then `/wissen/`, then `/wissen/kurse/`).
 * 5. Syncs `src/canonical-paths.generated.js` so every uploaded page automatically gets a 301 trailing-slash redirect.
 * 6. Validates `video-sitemap.xml` entries point to live, indexable pages.
 */

import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');

const SITE_ORIGIN = 'https://samt.ag';
const publicDir = fs.existsSync(path.join(projectRoot, 'public'))
  ? path.join(projectRoot, 'public')
  : projectRoot;

const SKIP_DIRS = new Set([
  'node_modules',
  '.git',
  '.cloudflare',
  'assets',
  'cloudflare',
  'scripts',
  'screenshots',
  'src',
  'dist'
]);

function walkHtmlFiles(dir, results = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.')) continue;
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (SKIP_DIRS.has(entry.name)) continue;
      walkHtmlFiles(fullPath, results);
    } else if (entry.isFile() && entry.name === 'index.html') {
      results.push(fullPath);
    }
  }
  return results;
}

function getLastMod(filePath) {
  try {
    const gitDate = execSync(`git log -1 --format=%cs -- "${filePath}"`, {
      cwd: projectRoot,
      stdio: ['ignore', 'pipe', 'ignore']
    })
      .toString()
      .trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(gitDate)) {
      const mtimeDate = fs.statSync(filePath).mtime.toISOString().slice(0, 10);
      return mtimeDate > gitDate ? mtimeDate : gitDate;
    }
  } catch {
    // Fallback to filesystem mtime when outside a git repo (e.g. samt-ag-cloudflare)
  }
  return fs.statSync(filePath).mtime.toISOString().slice(0, 10);
}

function extractMeta(html, relPath) {
  const isNoindex = /<meta\s+[^>]*name=["']robots["'][^>]*content=["'][^"']*noindex/i.test(html) ||
    /<meta\s+[^>]*content=["'][^"']*noindex[^"']*["'][^>]*name=["']robots["']/i.test(html);

  const canonicalMatch =
    html.match(/<link\s+[^>]*rel=["']canonical["'][^>]*href=["']([^"']+)["']/i) ||
    html.match(/<link\s+[^>]*href=["']([^"']+)["'][^>]*rel=["']canonical["']/i);

  const urlPath = relPath === '/index.html'
    ? '/'
    : relPath.replace(/\/index\.html$/, '/');
  const fallbackUrl = `${SITE_ORIGIN}${urlPath}`;
  const canonical = canonicalMatch ? canonicalMatch[1].trim() : fallbackUrl;

  const hreflangs = [];
  const altRegex = /<link\s+[^>]*rel=["']alternate["'][^>]*>/gi;
  let m;
  while ((m = altRegex.exec(html)) !== null) {
    const tag = m[0];
    const hl = tag.match(/hreflang=["']([^"']+)["']/i);
    const href = tag.match(/href=["']([^"']+)["']/i);
    if (hl && href) {
      hreflangs.push({ lang: hl[1].trim(), href: href[1].trim() });
    }
  }

  return { urlPath, canonical, isNoindex, hreflangs };
}

function xmlEscape(str) {
  return str
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

const CORE_PAIR_ORDER = [
  ['/', '/en/'],
  ['/akademie/', '/en/akademie/'],
  ['/business-club/', '/en/business-club/'],
  ['/enterprise/', '/en/enterprise/'],
  ['/performance/', '/en/performance/'],
  ['/case-studies/', '/en/case-studies/'],
  ['/ueber-uns/', '/en/about/'],
  ['/wissen/', '/en/insights/'],
  ['/videos/', '/en/videos/'],
  ['/kontakt/', '/en/contact/'],
  ['/impressum/', '/en/impressum/'],
  ['/agb/', '/en/agb/'],
  ['/datenschutz/', '/en/datenschutz/']
];

function main() {
  const htmlFiles = walkHtmlFiles(publicDir);
  const allPages = new Map();
  const excludedNoindex = [];
  const allNoSlashPaths = [];

  for (const fullPath of htmlFiles) {
    const rel = '/' + path.relative(publicDir, fullPath).replaceAll('\\', '/');
    const html = fs.readFileSync(fullPath, 'utf8');
    const meta = extractMeta(html, rel);

    if (meta.urlPath !== '/') {
      allNoSlashPaths.push(meta.urlPath.replace(/\/$/, ''));
    }

    if (meta.isNoindex) {
      excludedNoindex.push(meta.canonical);
      continue;
    }

    if (!meta.canonical.startsWith(SITE_ORIGIN)) {
      continue;
    }

    allPages.set(meta.urlPath, {
      ...meta,
      lastmod: getLastMod(fullPath)
    });
  }

  // Only emit xhtml:link hreflang alternates when the target page reciprocally links back
  function getReciprocalAlternates(page) {
    if (!page.hreflangs.length) return [];
    const deEntry = page.hreflangs.find(h => h.lang === 'de');
    const enEntry = page.hreflangs.find(h => h.lang === 'en');
    if (!deEntry || !enEntry) return [];

    const dePath = deEntry.href.replace(SITE_ORIGIN, '');
    const enPath = enEntry.href.replace(SITE_ORIGIN, '');
    const deTarget = allPages.get(dePath);
    const enTarget = allPages.get(enPath);
    if (!deTarget || !enTarget) return [];

    const dePointsToEn = deTarget.hreflangs.some(h => h.lang === 'en' && h.href === enEntry.href);
    const enPointsToDe = enTarget.hreflangs.some(h => h.lang === 'de' && h.href === deEntry.href);
    if (!dePointsToEn || !enPointsToDe) return [];

    const xDef = page.hreflangs.find(h => h.lang === 'x-default') || { lang: 'x-default', href: deEntry.href };
    return [deEntry, enEntry, xDef];
  }

  const orderedPaths = [];
  const seen = new Set();

  for (const pair of CORE_PAIR_ORDER) {
    for (const p of pair) {
      if (allPages.has(p) && !seen.has(p)) {
        orderedPaths.push(p);
        seen.add(p);
      }
    }
  }

  const remaining = [...allPages.keys()].filter(p => !seen.has(p));
  const deGuides = remaining.filter(p => p.startsWith('/wissen/') && !p.startsWith('/wissen/kurse/')).sort();
  const deCourses = remaining.filter(p => p.startsWith('/wissen/kurse/')).sort();
  const enGuides = remaining.filter(p => p.startsWith('/en/insights/') && !p.startsWith('/en/insights/courses/')).sort();
  const enCourses = remaining.filter(p => p.startsWith('/en/insights/courses/')).sort();
  const others = remaining.filter(p => !p.startsWith('/wissen/') && !p.startsWith('/en/insights/')).sort();

  for (const p of [...others, ...deGuides, ...deCourses, ...enGuides, ...enCourses]) {
    orderedPaths.push(p);
  }

  const urlLines = orderedPaths.map(p => {
    const page = allPages.get(p);
    const alts = getReciprocalAlternates(page)
      .map(a => `<xhtml:link rel="alternate" hreflang="${xmlEscape(a.lang)}" href="${xmlEscape(a.href)}"/>`)
      .join('');
    return `  <url><loc>${xmlEscape(page.canonical)}</loc><lastmod>${page.lastmod}</lastmod>${alts}</url>`;
  });

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...urlLines,
    '</urlset>',
    ''
  ].join('\n');

  const sitemapPath = path.join(publicDir, 'sitemap.xml');
  fs.writeFileSync(sitemapPath, xml, 'utf8');

  // Auto-sync canonical no-slash redirect list for Cloudflare Worker (when src/ exists)
  const workerGenPath = path.join(projectRoot, 'src', 'canonical-paths.generated.js');
  const sortedNoSlash = [...new Set(allNoSlashPaths)].sort();
  if (fs.existsSync(path.join(projectRoot, 'src'))) {
    const genSource = [
      '// AUTO-GENERATED by scripts/generate-sitemap.mjs — do not edit by hand.',
      'export const CANONICAL_NO_SLASH_PATHS = new Set([',
      ...sortedNoSlash.map(p => `  ${JSON.stringify(p)},`),
      ']);',
      ''
    ].join('\n');
    fs.writeFileSync(workerGenPath, genSource, 'utf8');
  }

  // Validate video-sitemap.xml against indexable URLs
  const videoSitemapPath = path.join(publicDir, 'video-sitemap.xml');
  if (fs.existsSync(videoSitemapPath)) {
    const videoXml = fs.readFileSync(videoSitemapPath, 'utf8');
    const videoLocs = [...videoXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
    const brokenVideoLocs = videoLocs.filter(loc => !allPages.has(loc.replace(SITE_ORIGIN, '')));
    if (brokenVideoLocs.length) {
      console.warn('[generate-sitemap] WARNING: video-sitemap.xml references non-indexable or missing pages:', brokenVideoLocs);
    }
  }

  console.log(`[generate-sitemap] Wrote ${orderedPaths.length} indexable URLs to ${sitemapPath}`);
  if (excludedNoindex.length) {
    console.log(`[generate-sitemap] Excluded ${excludedNoindex.length} noindex page(s): ${excludedNoindex.join(', ')}`);
  }
  if (fs.existsSync(workerGenPath)) {
    console.log(`[generate-sitemap] Synced ${sortedNoSlash.length} canonical no-slash paths to ${workerGenPath}`);
  }
}

main();

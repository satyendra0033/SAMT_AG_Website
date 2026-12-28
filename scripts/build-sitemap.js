/* Writes sitemap.xml (DE + EN with hreflang alternates). Run: npm run sitemap */
const fs = require('fs'), path = require('path');
const root = path.resolve(__dirname, '..');
const SITE = 'https://samt.ag';   // replaced by https://samt.ag at launch (scripts/launch-switch.js)
const pages = ['', 'akademie/', 'business-club/', 'enterprise/', 'performance/', 'case-studies/', 'impressum/', 'agb/', 'datenschutz/'];
const prio = p => p === '' ? '1.0' : ['impressum/', 'agb/', 'datenschutz/'].includes(p) ? '0.3' : '0.8';
const lastmod = rel => { try { return fs.statSync(path.join(root, rel, 'index.html')).mtime.toISOString().slice(0, 10); } catch { return new Date().toISOString().slice(0, 10); } };
const alt = p => ['de', 'en'].map(l => `    <xhtml:link rel="alternate" hreflang="${l}" href="${SITE}/${l === 'en' ? 'en/' : ''}${p}"/>`).join('\n') +
  `\n    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE}/${p}"/>`;
const urls = pages.flatMap(p => ['', 'en/'].map(l => `  <url>\n    <loc>${SITE}/${l}${p}</loc>\n    <lastmod>${lastmod(l + p)}</lastmod>\n    <priority>${prio(p)}</priority>\n${alt(p)}\n  </url>`));
fs.writeFileSync(path.join(root, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`);
console.log('sitemap.xml:', urls.length, 'URLs');

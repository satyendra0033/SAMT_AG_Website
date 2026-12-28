/* Launch day (tracker T-39): switch the build from the preview domain to https://samt.ag.
   - replaces every https://new-claude.samt.ag URL (canonical, hreflang, OG, JSON-LD, sitemap, robots, llms.txt, scripts)
   - removes the preview-only noindex meta tag
   - writes CNAME = samt.ag
   Usage: node scripts/launch-switch.js        (then review `git diff`, test, commit)            */
const fs = require('fs'), path = require('path');
const root = path.resolve(__dirname, '..');
const FROM = 'https://new-claude.samt.ag', TO = 'https://samt.ag';
const skip = new Set(['node_modules', '.git']);
let files = 0, urls = 0, noindex = 0;
(function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (skip.has(e.name)) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) { walk(p); continue; }
    if (!/\.(html|xml|txt|js|json)$/.test(e.name) || e.name === 'package-lock.json' || p === __filename) continue;
    let s = fs.readFileSync(p, 'utf8'); const before = s;
    urls += s.split(FROM).length - 1; s = s.split(FROM).join(TO);
    const n0 = s.length; s = s.replace(/\r?\n\s*<meta name="robots" content="noindex, nofollow"><!-- preview only -->/g, ''); if (s.length !== n0) noindex++;
    if (s !== before) { fs.writeFileSync(p, s, 'utf8'); files++; }
  }
})(root);
fs.writeFileSync(path.join(root, 'CNAME'), 'samt.ag\n');
console.log(`files changed: ${files}, URLs replaced: ${urls}, noindex removed from ${noindex} pages, CNAME = samt.ag`);
console.log('Also on launch: robots.txt must be the production version (Allow), submit sitemap in Search Console + Bing.');

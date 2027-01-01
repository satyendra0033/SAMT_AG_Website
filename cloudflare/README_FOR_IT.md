# SAMT AG Website — Cloudflare Workers & IT Deployment Guide

This repository contains the live production website for **https://samt.ag/** (deployed on **Cloudflare Workers + Static Assets** with **Cloudflare Email Sending** on `notify.samt.ag`).

## Latest Release (January 1, 2027)

- **Full Bilingual DE ↔ EN Parity (`88` indexable URLs, `44` reciprocal `hreflang` pairs):**
  - Launched **32 new SEO/GEO-optimized English pages**: 26 guides under `/en/insights/<slug>/` (incl. translated interactive Break-Even ROAS Calculator), 5 course previews under `/en/insights/courses/<slug>/`, and `/en/videos/` (66 YouTube videos & Shorts).
  - Applied **DE SEO quick-wins**: 17 shortened Meta Titles (50–60 chars), 22 tightened Meta Descriptions (141–151 chars), `64` → `66 YouTube-Spots` across all 44 DE pages, `noindex` `hreflang` cleanup on `/wissen/kurse/lead-friedhof/`, and `video-sitemap.xml` duration alignment (`203s`).
  - Updated `sitemap.xml` (`88` URLs), `src/canonical-paths.generated.js` (`88` 301 trailing-slash paths), and `llms.txt` (all DE+EN links + video hub).
  - Live Cloudflare Worker Version ID: `d946abc8-fb30-4a4c-b77d-a787fc128642` (previous rollback: `f95a608a-41bb-437d-a48b-2558b10ecc6d`).

## 3-Level Backup & Rollback Strategy

1. **Ebene 1 — Cloudflare Workers Versions (5-Second Rollback):** Cloudflare automatically stores the last 10 deployments of `samt-ag-preview` (*Workers & Pages → `samt-ag-preview` → Deployments → Rollback*).
2. **Ebene 2 — Git / GitHub Annotated Release Tags:** `SAMT_AG_Website_repo` tracks every file with descriptive annotated tags named `release-YYYY-MM-DD_<kurzname>` (current: `release-2027-01-01_en-32-pages-de-seo-videos66`).
3. **Ebene 3 — Google Drive Off-Site Archive (`SAMT_AG_Website_Backups`):**
   - `Releases/` (`17gDDpakv212p8mkO9cx6-IkkIiHltG1L`): Rolling archive of the latest **5** code ZIPs (`samt-ag_YYYY-MM-DD_HHmm_<kurzname>.zip`, ~2–3 MB each, excl. `.mp4`).
   - `Media_Assets_Static/` (`1j0qejtRpx1bi_q13EShlyug1pFM_2uCI`): One-time archive of all 9 static `.mp4` videos + 1 `.vtt` subtitle file (~151 MB).
   - Generate snapshot before every deploy: `node scripts/backup-to-drive.mjs --label=<kurzname> --zip-only --out=<dir>` then upload via `gdrive mutate upload <zip> --parent 17gDDpakv212p8mkO9cx6-IkkIiHltG1L`.

## Key Updates (December 29, 2026)

1. **New Knowledge Hub (`/wissen/` & `/en/insights/`):**
   - 14 in-depth B2B guides (`Article` + `Speakable` + `FAQPage` JSON-LD, incl. interactive Break-even ROAS Calculator at `/wissen/roas-berechnen/`).
   - 5 live Cloudflare-hosted video course teaser pages under `/wissen/kurse/` (zero YouTube embeds; all MP4s strictly `< 25 MiB` with HTTP `206` Range support). Draft course `/wissen/kurse/lead-friedhof/` is set to `noindex, follow` and excluded from `sitemap.xml` until its videos are produced.
2. **Homepage Video & English Subtitles (`/` & `/en/`):**
   - Cloudflare-hosted `5:41` homepage overview video (`samt-homepage-1080p.mp4` desktop & `samt-homepage-mobile-720p.mp4` mobile, `preload="none"`, WebP/JPG poster, `VideoObject` JSON-LD).
   - Timed English WebVTT subtitles (`assets/video/samt-homepage-en.vtt`, `Content-Type: text/vtt; charset=utf-8`) enabled on `/en/#video`.
3. **New Contact Pages & Live Inquiry API (`/kontakt/` & `/en/contact/`):**
   - Direct Google Calendar booking plus callback form wired to `POST /api/contact-inquiry` (`notify.samt.ag` → `th@samt.ag`) with honeypot spam protection and UTM/`gclid`/`landing_page` attribution forwarding.
4. **Upgraded Core Money Pages & Tracking:**
   - Updated `/business-club/`, `/akademie/` (incl. local thumbnail `course-ki-sichtbarkeit.jpg`), `/performance/`, `/enterprise/`, `/case-studies/`, and `/datenschutz/`.
   - Consent Mode v2 + live `GTM-5FSXJ8QT` deployed across all 44 content pages (firing `G-BDFLN7CNQN` and Google Ads Remarketing `AW-18654406442`), paired with updated CSP rules in `cloudflare/src/worker.js`.
5. **SEO, AI Discovery & Canonical 301 Redirects:**
   - Expanded `sitemap.xml` (43 indexable URLs), `video-sitemap.xml` (8 Cloudflare videos), `robots.txt` (incl. AI crawlers), and `llms.txt`.
   - Added canonical `301` trailing-slash and alias redirects (`/blog`, `/contact`, `/insights`, `/wissen`, `/kontakt`, all guide & course paths) in `cloudflare/src/worker.js`.
   - Anti-scraper XOR-73 contact protection (`data-cg`) preserved everywhere; zero plaintext email addresses or phone numbers in HTML/XML/JSON-LD.

## Previous Release (December 27–28, 2026)

- Dedicated About Us / Leadership pages (`/ueber-uns/`, `/en/about/`) for Dr. Mirko C. Ulbrich with LinkedIn integration.
- Redesigned Business Club pages with Cloudflare-hosted 1080p captioned MP4 videos and `POST /api/business-club-inquiry`.
- Branded bilingual `404.html`, security headers, and removal of all legacy `.html` meta-refresh stub files.

## Deploying to Cloudflare Workers

Inside `cloudflare/` (or the standalone `samt-ag-cloudflare/` project):

```bash
npm install
npx cf deploy
```

Note: `cloudflare.config.ts` binds `env.ASSETS` and `env.EMAIL` (`noreply@notify.samt.ag` → `th@samt.ag`). Root `samt.ag` MX/SPF/DKIM records (IONOS) remain untouched.

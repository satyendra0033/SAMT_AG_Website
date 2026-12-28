# SAMT AG Website — Cloudflare Workers & IT Deployment Guide

This repository contains the live production website for **https://samt.ag/** (deployed on **Cloudflare Workers + Static Assets** with **Cloudflare Email Sending** on `notify.samt.ag`).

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

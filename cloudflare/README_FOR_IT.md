# SAMT AG Website — Cloudflare Workers & IT Deployment Guide

This repository contains the live production website for **https://samt.ag/** (deployed on **Cloudflare Workers + Static Assets** with **Cloudflare Email Sending** on `notify.samt.ag`).

## Key Updates (December 2026)

1. **New Dedicated About Us / Leadership Pages (DE & EN):**
   - `/ueber-uns/` and `/en/about/` with leadership dossier for **Dr. Mirko C. Ulbrich** (`CEO & Member of the Board of Directors`), swap-ready `MU` portrait monogram slot, restrained LinkedIn profile integration (`https://www.linkedin.com/in/drulbrich/`, `rel="noopener noreferrer me"`), corporate governance table, and `AboutPage` + `Person` JSON-LD (`Organization.founder`, `Person.sameAs`).
2. **Upgraded Homepages (`/` & `/en/`):**
   - Added Executive Leadership Signature Card (`.exec-sig`) inside `#ueber-uns` (DE) and `#about-us` (EN).
   - Updated Pillar 2 (Business Club) copy to match the live club pages.
   - Made ProvenExpert rating badge clickable.
3. **Redesigned Business Club Pages (`/business-club/` & `/en/business-club/`):**
   - Optimized 1080p captioned MP4 videos hosted on Cloudflare (`preload="none"` + WebP posters), 2-tier CTA structure, Tier-1 inquiry API (`POST /api/business-club-inquiry` → `notify.samt.ag` → `th@samt.ag`).
   - Zero internal PDFs or dossier links; zero prices.
4. **Cloudflare Redirects, Security Headers & Branded 404 (`cloudflare/src/worker.js`):**
   - Server-side `301` redirects for `www.samt.ag` → `samt.ag`, `http://` → `https://`, all legacy `.html` stubs and aliases (`/consulting.html`, `/about/`, etc.), and non-slash canonical paths (`/en` → `/en/`).
   - Removed all 14 legacy `.html` meta-refresh stub files.
   - Enforced `Strict-Transport-Security`, `Content-Security-Policy`, `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, and `Permissions-Policy`.
   - Branded bilingual HTML `404.html`.
5. **Anti-Scraper Contact Protection (`data-cg`):**
   - Zero plaintext email addresses or phone numbers in HTML, XML, JSON-LD, or `llms.txt`.
   - All contact links on `/impressum/`, `/datenschutz/`, `/agb/`, `/ueber-uns/`, and `/en/about/` use click-to-reveal XOR-73 decoding in `assets/js/premium.js`.
6. **Legal, SEO & Copy Hygiene:**
   - Updated `/datenschutz/` & `/en/datenschutz/` (removed `new-claude.samt.ag` and `GitHub Pages`; disclosed Cloudflare Workers, Cloudflare Email Sending `notify.samt.ag`, Google Calendar, Microsoft Clarity with consent, and self-hosted fonts/CSS).
   - Removed all target-region mentions (`DACH`, `Germany`, `Austria`, `DE · AT · CH`, `areaServed`, `regionsAllowed`) while keeping legally required Swiss domicile, commercial register, governing law, and VAT clauses.
   - Updated `robots.txt` (includes `video-sitemap.xml`), `sitemap.xml` (`lastmod 2026-12-27`, includes `/ueber-uns/` & `/en/about/`), `video-sitemap.xml`, and `llms.txt`.
   - Removed dead `langDropdownContainer` JS and broken `/en/` trailing-slash stripper script; fixed lowercase `finma` → `FINMA`.

## Deploying to Cloudflare Workers

Inside `cloudflare/` (or the standalone `samt-ag-cloudflare/` project):

```bash
npm install
npx cf deploy
```

Note: `cloudflare.config.ts` binds `env.ASSETS` and `env.EMAIL` (`noreply@notify.samt.ag` → `th@samt.ag`). Root `samt.ag` MX/SPF/DKIM records (IONOS) remain untouched.

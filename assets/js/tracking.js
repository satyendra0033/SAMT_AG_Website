/* SAMT AG — additional marketing tags. Loaded right after the GA4 + Consent Mode block in every page.
   Consent Mode v2 defaults (set in each page head, updated by cookie-consent.js) apply to every tag here.

   Google Ads: paste the conversion ID to activate it site-wide, e.g. 'AW-123456789'.
   Looker Studio (Data Studio) needs no tag: it reads GA4 (G-N2728P1L1K) and Google Ads directly. */
(function () {
  var GOOGLE_ADS_ID = ''; // ← e.g. 'AW-123456789'
  if (GOOGLE_ADS_ID && typeof window.gtag === 'function') window.gtag('config', GOOGLE_ADS_ID);
})();

(function () {
  'use strict';

  var STORAGE_KEY = 'samt_cookie_consent_v1';
  var isEn = (document.documentElement.lang || '').toLowerCase().startsWith('en') ||
             /^\/en(\/|$)/.test(window.location.pathname); // not "/enterprise.html"

  var privacyUrl = isEn ? '/en/datenschutz/' : '/datenschutz/';
  var imprintUrl = isEn ? '/en/impressum/' : '/impressum/';

  var copy = isEn ? {
    badge: 'Privacy & Cookies (FADP / GDPR)',
    title: 'We respect your privacy',
    desc: 'We use technically necessary cookies to operate this website securely. With your consent, we also use analytics and functional cookies (e.g., Google Analytics 4) to continuously optimize our B2B offerings. You can adjust or withdraw your consent at any time.',
    descShort: 'We use necessary cookies and, with consent, analytics (GA4) to improve samt.ag.',
    acceptAll: 'Accept All',
    essentialOnly: 'Essential Only',
    customize: 'Settings',
    privacyLink: 'Privacy Policy',
    imprintLink: 'Imprint',
    modalTitle: 'Cookie Preferences',
    modalSubtitle: 'Manage your privacy preferences for samt.ag. Changes take effect immediately.',
    savePrefs: 'Save Selection',
    alwaysActive: 'Always Active',
    catNecessaryTitle: 'Technically Necessary Cookies',
    catNecessaryDesc: 'Essential for core website functionality, security, language preferences, and saving your cookie consent status.',
    catAnalyticsTitle: 'Analytics & Performance (Google Analytics 4)',
    catAnalyticsDesc: 'Helps us understand anonymously how visitors interact with our B2B pages so we can improve content and usability (IP anonymization enabled).',
    catMarketingTitle: 'Functional & Marketing Cookies',
    catMarketingDesc: 'Used for campaign attribution, ROAS measurement, and external tools such as appointment booking and CRM chat support.'
  } : {
    badge: 'Datenschutz & Cookies (nDSG / DSGVO)',
    title: 'Wir respektieren Ihre Privatsphäre',
    desc: 'Wir verwenden technisch notwendige Cookies für den sicheren Betrieb dieser Website. Mit Ihrer Einwilligung setzen wir zusätzlich Analyse- und Funktions-Cookies (z. B. Google Analytics 4) ein, um unser B2B-Angebot laufend zu optimieren. Sie können Ihre Auswahl jederzeit anpassen oder widerrufen.',
    descShort: 'Wir nutzen notwendige Cookies und mit Einwilligung Analyse (GA4).',
    acceptAll: 'Alle akzeptieren',
    essentialOnly: 'Nur notwendige',
    customize: 'Einstellungen',
    privacyLink: 'Datenschutz',
    imprintLink: 'Impressum',
    modalTitle: 'Cookie-Einstellungen',
    modalSubtitle: 'Verwalten Sie Ihre Datenschutzeinstellungen für samt.ag. Änderungen werden sofort wirksam.',
    savePrefs: 'Auswahl speichern',
    alwaysActive: 'Immer aktiv',
    catNecessaryTitle: 'Technisch notwendige Cookies',
    catNecessaryDesc: 'Erforderlich für den Betrieb der Grundfunktionen der Website, Sicherheit, Sprachauswahl und Speicherung Ihrer Cookie-Einwilligung.',
    catAnalyticsTitle: 'Analyse & Statistik (Google Analytics 4)',
    catAnalyticsDesc: 'Hilft uns anonymisiert zu verstehen, wie Besucher unsere B2B-Seiten nutzen, um Inhalte und Nutzerführung zu verbessern (inkl. IP-Anonymisierung).',
    catMarketingTitle: 'Funktionale & Marketing-Cookies',
    catMarketingDesc: 'Ermöglichen Kampagnen-Attribution, ROAS-Messung sowie die optimale Einbindung externer Dienste wie Terminbuchung und CRM-Chat-Support.'
  };

  function getSavedConsent() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      return JSON.parse(raw);
    } catch (e) {
      return null;
    }
  }

  var GTM_ID = 'GTM-5FSXJ8QT';
  var gtmLoaded = false;

  function isTrackingExcluded() {
    try {
      if (window.__SAMT_NO_TRACK === true) return true;
      return /(?:^|;\s*)samt_no_track=1(?:;|$)/.test(document.cookie || '');
    } catch (e) {
      return false;
    }
  }

  function loadGTM() {
    if (isTrackingExcluded()) return;
    if (gtmLoaded || document.getElementById('samt-gtm-script')) return;
    gtmLoaded = true;
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
    var s = document.createElement('script');
    s.id = 'samt-gtm-script';
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtm.js?id=' + GTM_ID;
    var first = document.getElementsByTagName('script')[0];
    if (first && first.parentNode) first.parentNode.insertBefore(s, first);
    else document.head.appendChild(s);
  }

  function applyConsent(prefs) {
    if (isTrackingExcluded()) {
      if (typeof window.gtag === 'function') {
        window.gtag('consent', 'update', {
          'ad_storage': 'denied',
          'ad_user_data': 'denied',
          'ad_personalization': 'denied',
          'analytics_storage': 'denied',
          'functionality_storage': 'granted',
          'security_storage': 'granted'
        });
      }
      return;
    }
    if (typeof window.gtag === 'function') {
      window.gtag('consent', 'update', {
        'ad_storage': prefs.marketing ? 'granted' : 'denied',
        'ad_user_data': prefs.marketing ? 'granted' : 'denied',
        'ad_personalization': prefs.marketing ? 'granted' : 'denied',
        'analytics_storage': prefs.analytics ? 'granted' : 'denied',
        'functionality_storage': 'granted',
        'security_storage': 'granted'
      });
    }
    if (prefs) {
      loadGTM();
    }
  }

  function saveConsent(analytics, marketing, action) {
    var prefs = {
      necessary: true,
      analytics: !!analytics,
      marketing: !!marketing,
      timestamp: new Date().toISOString(),
      version: '1.0'
    };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
    } catch (e) {}
    applyConsent(prefs);
    if (!isTrackingExcluded()) {
      // Notify GTM dataLayer so consent-gated tags can fire immediately
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: 'consent_updated',
        consent_action: action || (analytics && marketing ? 'accept_all' : (!analytics && !marketing ? 'essential_only' : 'custom')),
        analytics_granted: !!analytics,
        marketing_granted: !!marketing
      });
    }
    // Let other scripts (e.g. the consent-aware chat loader) react to the new choice
    try { window.dispatchEvent(new CustomEvent('samt:consent', { detail: prefs })); } catch (e) {}
    hideBanner();
    hideModal();
  }

  function injectStyles() {
    if (document.getElementById('samt-cookie-styles')) return;
    var style = document.createElement('style');
    style.id = 'samt-cookie-styles';
    style.textContent = [
      '.samt-cookie-toggle { position: relative; display: inline-flex; align-items: center; cursor: pointer; }',
      '.samt-cookie-toggle input { position: absolute; opacity: 0; width: 0; height: 0; }',
      '.samt-cookie-slider { width: 44px; height: 24px; background: #0d1a22; border: 1px solid rgba(255,255,255,0.18); border-radius: 9999px; transition: all 0.2s ease; position: relative; }',
      '.samt-cookie-slider::after { content: ""; position: absolute; top: 2px; left: 2px; width: 18px; height: 18px; background: #94a3b8; border-radius: 50%; transition: all 0.2s ease; }',
      '.samt-cookie-toggle input:checked + .samt-cookie-slider { background: rgba(201, 169, 110, 0.25); border-color: #c9a96e; }',
      '.samt-cookie-toggle input:checked + .samt-cookie-slider::after { transform: translateX(20px); background: #c9a96e; }',
      '@keyframes samtSlideUp { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: translateY(0); } }',
      '.samt-cookie-animate { animation: samtSlideUp 0.28s ease-out forwards; }',
      '.samt-cb-desc-mobile { display: none; }',
      '.samt-cb-inline-btn { background: none; border: 0; padding: 0; font: inherit; color: #93c5fd; text-decoration: underline; cursor: pointer; }',
      '@media (max-width: 639px) {',
      '  #samtCookieBanner { bottom: 0 !important; left: 0 !important; right: 0 !important; max-width: none !important; border-radius: 14px 14px 0 0 !important; border-left: 0 !important; border-right: 0 !important; border-bottom: 0 !important; padding: 11px 14px calc(11px + env(safe-area-inset-bottom, 0px)) !important; }',
      '  #samtCookieBanner .samt-cb-header { display: none !important; }',
      '  #samtCookieBanner .samt-cb-desc-desktop { display: none !important; }',
      '  #samtCookieBanner .samt-cb-desc-mobile { display: block !important; font-size: 11.5px !important; line-height: 1.38 !important; color: #cbd5e1 !important; margin: 0 0 9px !important; }',
      '  #samtCookieBanner .samt-cb-actions { display: grid !important; grid-template-columns: 1fr 1fr !important; gap: 8px !important; }',
      '  #samtCookieBanner .samt-cb-actions button { padding: 9px 10px !important; min-height: 38px !important; font-size: 12px !important; line-height: 1.2 !important; border-radius: 10px !important; }',
      '  #samtCookieBanner #samtBtnCustomize { display: none !important; }',
      '}',
      '@media (max-width: 767px) { footer { padding-bottom: 5.5rem !important; } }'
    ].join('\n');
    document.head.appendChild(style);
  }

  function buildBanner() {
    if (document.getElementById('samtCookieBanner')) return;
    var banner = document.createElement('div');
    banner.id = 'samtCookieBanner';
    banner.setAttribute('role', 'dialog');
    banner.setAttribute('aria-label', copy.title);
    banner.className = 'hidden fixed bottom-5 left-4 right-4 sm:left-6 sm:right-auto sm:max-w-[540px] z-[90] bg-[#0f1d27]/95 backdrop-blur-xl border border-[#c9a96e]/25 rounded-2xl shadow-2xl p-6 text-slate-100 samt-cookie-animate';

    banner.innerHTML =
      '<div class="samt-cb-header flex items-start justify-between gap-4 mb-3">' +
        '<div>' +
          '<div class="inline-flex items-center space-x-1.5 text-[11px] font-bold uppercase tracking-wider text-[#c9a96e] font-poppins mb-1">' +
            '<svg class="w-3.5 h-3.5 text-[#c9a96e]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path></svg>' +
            '<span>' + copy.badge + '</span>' +
          '</div>' +
          '<h3 class="text-base sm:text-lg font-bold text-white font-poppins">' + copy.title + '</h3>' +
        '</div>' +
      '</div>' +
      '<p class="samt-cb-desc-desktop text-xs sm:text-[13px] text-slate-300 leading-relaxed mb-5">' +
        copy.desc + ' ' +
        '<a href="' + privacyUrl + '" class="text-[#2ea3f2] hover:underline font-medium">' + copy.privacyLink + '</a>' +
        ' · ' +
        '<a href="' + imprintUrl + '" class="text-[#2ea3f2] hover:underline font-medium">' + copy.imprintLink + '</a>' +
      '</p>' +
      '<p class="samt-cb-desc-mobile">' +
        copy.descShort + ' ' +
        '<a href="' + privacyUrl + '" style="color:#93c5fd;text-decoration:underline;">' + copy.privacyLink + '</a>' +
        ' · ' +
        '<a href="' + imprintUrl + '" style="color:#93c5fd;text-decoration:underline;">' + copy.imprintLink + '</a>' +
        ' · ' +
        '<button type="button" id="samtBtnCustomizeMobile" class="samt-cb-inline-btn">' + copy.customize + '</button>' +
      '</p>' +
      '<div class="samt-cb-actions flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">' +
        '<button type="button" id="samtBtnAcceptAll" class="flex-1 bg-[#0f6cb6] hover:bg-[#0c5a99] text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-lg shadow-[#0f6cb6]/25 transition-all font-poppins cursor-pointer">' +
          copy.acceptAll +
        '</button>' +
        '<button type="button" id="samtBtnEssentialOnly" class="flex-1 bg-white/10 hover:bg-white/15 text-white font-semibold text-xs px-4 py-2.5 rounded-xl border border-white/15 transition-all font-poppins cursor-pointer">' +
          copy.essentialOnly +
        '</button>' +
        '<button type="button" id="samtBtnCustomize" class="bg-transparent hover:bg-white/10 text-slate-300 hover:text-white font-semibold text-xs px-3.5 py-2.5 rounded-xl border border-white/10 transition-all font-poppins cursor-pointer">' +
          copy.customize +
        '</button>' +
      '</div>';

    document.body.appendChild(banner);

    document.getElementById('samtBtnAcceptAll').addEventListener('click', function () {
      saveConsent(true, true, 'accept_all');
    });
    document.getElementById('samtBtnEssentialOnly').addEventListener('click', function () {
      saveConsent(false, false, 'essential_only');
    });
    document.getElementById('samtBtnCustomize').addEventListener('click', function () {
      openModal();
    });
    var mobCust = document.getElementById('samtBtnCustomizeMobile');
    if (mobCust) mobCust.addEventListener('click', function () { openModal(); });
  }

  function buildModal() {
    if (document.getElementById('samtCookieModal')) return;
    var modal = document.createElement('div');
    modal.id = 'samtCookieModal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-label', copy.modalTitle);
    modal.className = 'hidden fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm';

    modal.innerHTML =
      '<div class="bg-[#0f1d27] border border-[#c9a96e]/25 rounded-3xl shadow-2xl max-w-xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 text-slate-100 samt-cookie-animate">' +
        '<div class="flex items-start justify-between gap-4 border-b border-white/10 pb-4 mb-5">' +
          '<div>' +
            '<h3 class="text-xl font-bold text-white font-poppins">' + copy.modalTitle + '</h3>' +
            '<p class="text-xs text-slate-400 mt-1">' + copy.modalSubtitle + '</p>' +
          '</div>' +
          '<button type="button" id="samtModalClose" aria-label="Close" class="text-slate-400 hover:text-white p-1.5 rounded-lg hover:bg-white/10 transition">' +
            '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>' +
          '</button>' +
        '</div>' +

        '<div class="space-y-4 mb-6">' +
          // Category 1: Necessary
          '<div class="bg-[#0a141b]/80 border border-white/10 rounded-2xl p-4">' +
            '<div class="flex items-center justify-between gap-3 mb-1.5">' +
              '<span class="text-sm font-bold text-white font-poppins">' + copy.catNecessaryTitle + '</span>' +
              '<span class="text-[11px] font-bold text-[#c9a96e] bg-[#c9a96e]/15 border border-[#c9a96e]/30 px-2.5 py-0.5 rounded-full">' + copy.alwaysActive + '</span>' +
            '</div>' +
            '<p class="text-xs text-slate-400 leading-relaxed">' + copy.catNecessaryDesc + '</p>' +
          '</div>' +

          // Category 2: Analytics
          '<div class="bg-[#0a141b]/80 border border-white/10 rounded-2xl p-4">' +
            '<div class="flex items-center justify-between gap-3 mb-1.5">' +
              '<label for="samtToggleAnalytics" class="text-sm font-bold text-white font-poppins cursor-pointer">' + copy.catAnalyticsTitle + '</label>' +
              '<label class="samt-cookie-toggle">' +
                '<input type="checkbox" id="samtToggleAnalytics">' +
                '<span class="samt-cookie-slider"></span>' +
              '</label>' +
            '</div>' +
            '<p class="text-xs text-slate-400 leading-relaxed">' + copy.catAnalyticsDesc + '</p>' +
          '</div>' +

          // Category 3: Functional & Marketing
          '<div class="bg-[#0a141b]/80 border border-white/10 rounded-2xl p-4">' +
            '<div class="flex items-center justify-between gap-3 mb-1.5">' +
              '<label for="samtToggleMarketing" class="text-sm font-bold text-white font-poppins cursor-pointer">' + copy.catMarketingTitle + '</label>' +
              '<label class="samt-cookie-toggle">' +
                '<input type="checkbox" id="samtToggleMarketing">' +
                '<span class="samt-cookie-slider"></span>' +
              '</label>' +
            '</div>' +
            '<p class="text-xs text-slate-400 leading-relaxed">' + copy.catMarketingDesc + '</p>' +
          '</div>' +
        '</div>' +

        '<div class="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5 pt-4 border-t border-white/10">' +
          '<button type="button" id="samtModalEssential" class="bg-white/10 hover:bg-white/15 text-white font-semibold text-xs px-4 py-2.5 rounded-xl border border-white/15 transition font-poppins cursor-pointer">' +
            copy.essentialOnly +
          '</button>' +
          '<div class="flex flex-col sm:flex-row gap-2.5">' +
            '<button type="button" id="samtModalSave" class="bg-white/10 hover:bg-white/15 text-[#2ea3f2] font-bold text-xs px-4 py-2.5 rounded-xl border border-[#2ea3f2]/40 transition font-poppins cursor-pointer">' +
              copy.savePrefs +
            '</button>' +
            '<button type="button" id="samtModalAcceptAll" class="bg-[#2ea3f2] hover:bg-[#1b87d2] text-white font-bold text-xs px-5 py-2.5 rounded-xl shadow-lg shadow-[#2ea3f2]/25 transition font-poppins cursor-pointer">' +
              copy.acceptAll +
            '</button>' +
          '</div>' +
        '</div>' +
      '</div>';

    document.body.appendChild(modal);

    modal.addEventListener('click', function (e) {
      if (e.target === modal) hideModal();
    });
    document.getElementById('samtModalClose').addEventListener('click', hideModal);
    document.getElementById('samtModalEssential').addEventListener('click', function () {
      saveConsent(false, false, 'essential_only');
    });
    document.getElementById('samtModalAcceptAll').addEventListener('click', function () {
      saveConsent(true, true, 'accept_all');
    });
    document.getElementById('samtModalSave').addEventListener('click', function () {
      var a = document.getElementById('samtToggleAnalytics').checked;
      var m = document.getElementById('samtToggleMarketing').checked;
      saveConsent(a, m, 'custom');
    });
  }

  function showBanner() {
    var b = document.getElementById('samtCookieBanner');
    if (b) b.classList.remove('hidden');
  }

  function hideBanner() {
    var b = document.getElementById('samtCookieBanner');
    if (b) b.classList.add('hidden');
  }

  function openModal() {
    buildModal();
    var saved = getSavedConsent();
    var aEl = document.getElementById('samtToggleAnalytics');
    var mEl = document.getElementById('samtToggleMarketing');
    if (aEl) aEl.checked = saved ? !!saved.analytics : false;
    if (mEl) mEl.checked = saved ? !!saved.marketing : false;
    var modal = document.getElementById('samtCookieModal');
    if (modal) modal.classList.remove('hidden');
  }

  function hideModal() {
    var modal = document.getElementById('samtCookieModal');
    if (modal) modal.classList.add('hidden');
  }

  window.openCookieSettings = openModal;

  function init() {
    injectStyles();
    buildBanner();
    buildModal();
    var saved = getSavedConsent();
    if (saved) {
      applyConsent(saved);
    } else {
      showBanner();
      loadGTM();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

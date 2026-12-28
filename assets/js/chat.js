/* SAMT AG — Freshworks chat, consent-aware (GDPR/nDSG).
   The Freshworks script is NOT loaded on page view. It loads only when
   (a) the visitor accepted "Functional & Marketing" cookies, or
   (b) the visitor clicks the chat button (explicit request), which then opens the chat.
   No visitor identity is preset. */
(function () {
  'use strict';
  var SRC = 'https://eu.fw-cdn.com/12873460/840461.js';
  var KEY = 'samt_cookie_consent_v1';
  var isEn = (document.documentElement.lang || '').toLowerCase().indexOf('en') === 0;
  var loaded = false, openWhenReady = false, btn = null;

  function consentGiven() {
    try { var c = JSON.parse(localStorage.getItem(KEY)); return !!(c && c.marketing); } catch (e) { return false; }
  }

  // Widget appearance: header in the site's text grey with ink text.
  var look = { headerProperty: { backgroundColor: '#c3c7c9', foregroundColor: '#0a141b' } };
  window.fcWidgetMessengerConfig = { config: look };
  var chatTracked = false;
  function trackChatOpen(trigger) {
    if (chatTracked) return;
    chatTracked = true;
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: 'chat_opened',
      chat_trigger: trigger || 'button_click',
      page_language: isEn ? 'en' : 'de',
      page_path: window.location.pathname
    });
  }

  window.fcSettings = {
    open: false,
    config: look,
    onInit: function () {
      if (!window.fcWidget) return;
      try {
        window.fcWidget.user.setProperties({
          source_site: 'SAMT AG Website',
          page_url: window.location.href,
          language: isEn ? 'EN' : 'DE'
        });
        window.fcWidget.on('widget:opened', function () {
          trackChatOpen('widget_opened');
        });
      } catch (e) {}
      if (openWhenReady) { try { window.fcWidget.open(); } catch (e) {} }
      if (btn) btn.remove();
    }
  };

  function load(open) {
    openWhenReady = openWhenReady || !!open;
    if (loaded) { if (open && window.fcWidget) { try { window.fcWidget.open(); } catch (e) {} } return; }
    loaded = true;
    if (btn) { btn.setAttribute('aria-busy', 'true'); btn.classList.add('is-loading'); }
    var s = document.createElement('script');
    s.src = SRC; s.async = true; s.setAttribute('chat', 'true');
    document.body.appendChild(s);
  }

  function button() {
    btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'lux-chat';
    btn.setAttribute('aria-label', isEn ? 'Open chat' : 'Chat öffnen');
    btn.title = isEn ? 'Chat with SAMT AG' : 'Chat mit SAMT AG';
    btn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6"><path stroke-linecap="round" stroke-linejoin="round" d="M8 10h8M8 14h5m-9 6l2.6-2.6A2 2 0 0 1 8 17h10a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v14z"/></svg>';
    btn.addEventListener('click', function () { load(true); });
    document.body.appendChild(btn);
  }

  function init() {
    if (consentGiven()) load(false); else button();
    // React to consent given later in the cookie banner (event from cookie-consent.js)
    window.addEventListener('samt:consent', function (e) { if (e.detail && e.detail.marketing) load(false); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();

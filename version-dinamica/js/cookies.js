// ===== Banner de cookies (consentimiento) =====
// Copia del banner del sitio real (cstravelgroup, public/js/main.js) para la
// version dinamica. Usa la MISMA clave (cst_cookie_consent), asi que quien ya
// decidio en el sitio real no vuelve a ver el aviso. Trae su propio CSS para no
// depender de styles.css. La decision tambien se le pasa al gestor de
// consentimiento de Wix cuando la pagina corre dentro de Wix.
(function () {
  var KEY = 'cst_cookie_consent';

  function applyToWix(choice) {
    try {
      var cpm = window.consentPolicyManager;
      if (!cpm || typeof cpm.setConsentPolicy !== 'function') return;
      var yes = choice === 'accepted';
      cpm.setConsentPolicy(
        { essential: true, functional: true, analytics: yes, advertising: yes, dataToThirdParty: yes },
        function () {},
        function () {}
      );
    } catch (e) {}
  }

  function resync(choice) {
    try {
      var cpm = window.consentPolicyManager;
      var current = cpm && cpm.getCurrentConsentPolicy && cpm.getCurrentConsentPolicy();
      if (current && current.defaultPolicy) applyToWix(choice);
    } catch (e) {}
  }

  var CSS =
    '.cookie-banner{position:fixed;left:50%;bottom:18px;transform:translate(-50%,160%);width:min(960px,calc(100% - 28px));z-index:9999;background:#082b4b;border:1px solid rgba(255,255,255,.14);border-radius:16px;box-shadow:0 18px 50px rgba(0,0,0,.35);opacity:0;transition:transform .35s ease,opacity .35s ease;font-family:Inter,system-ui,sans-serif}' +
    '.cookie-banner.is-visible{transform:translate(-50%,0);opacity:1}' +
    '.cookie-banner__inner{display:flex;align-items:center;gap:18px;padding:15px 20px;flex-wrap:wrap}' +
    '.cookie-banner__text{flex:1 1 320px;margin:0;color:rgba(255,255,255,.82);font-size:13.5px;line-height:1.45}' +
    '.cookie-banner__text a{color:#ffd322;text-decoration:underline}' +
    '.cookie-banner__actions{display:flex;gap:10px;flex-shrink:0}' +
    '.cookie-banner__btn{min-height:42px;padding:0 22px;border-radius:999px;font:800 14px Inter,system-ui,sans-serif;cursor:pointer;border:1px solid transparent;transition:filter .15s ease,background .15s ease}' +
    '.cookie-banner__btn--accept{background:linear-gradient(90deg,#ffd322 0%,#ffcf24 100%);color:#082b4b}' +
    '.cookie-banner__btn--accept:hover{filter:brightness(1.05)}' +
    '.cookie-banner__btn--ghost{background:transparent;color:#fff;border-color:rgba(255,255,255,.28)}' +
    '.cookie-banner__btn--ghost:hover{background:rgba(255,255,255,.08)}' +
    '@media (max-width:560px){.cookie-banner{bottom:12px}.cookie-banner__inner{flex-direction:column;align-items:stretch;flex-wrap:nowrap;gap:12px;padding:16px}.cookie-banner__text{flex:none}.cookie-banner__btn{flex:1}}' +
    '@media (prefers-reduced-motion:reduce){.cookie-banner{transition:none}}';

  function ready(fn) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn);
    else fn();
  }

  ready(function () {
    var stored = null;
    try { stored = localStorage.getItem(KEY); } catch (e) { return; }
    if (stored) { resync(stored); return; }

    var lang = 'es';
    try { lang = localStorage.getItem('cs_lang') || 'es'; } catch (e) {}
    var policy = 'https://www.cstravelgroup.com/cookies';

    var t = lang === 'en'
      ? { text: 'We use our own and third-party cookies to improve your experience and analyze traffic. <a href="' + policy + '">Cookie policy</a>', accept: 'Accept', reject: 'Reject' }
      : { text: 'Usamos cookies propias y de terceros para mejorar tu experiencia y analizar el tráfico. <a href="' + policy + '">Política de cookies</a>', accept: 'Aceptar', reject: 'Rechazar' };

    var style = document.createElement('style');
    style.textContent = CSS;
    document.head.appendChild(style);

    var banner = document.createElement('div');
    banner.className = 'cookie-banner';
    banner.setAttribute('role', 'dialog');
    banner.setAttribute('aria-label', lang === 'en' ? 'Cookie notice' : 'Aviso de cookies');
    banner.innerHTML =
      '<div class="cookie-banner__inner">' +
        '<p class="cookie-banner__text">' + t.text + '</p>' +
        '<div class="cookie-banner__actions">' +
          '<button type="button" class="cookie-banner__btn cookie-banner__btn--ghost" data-cookie="reject">' + t.reject + '</button>' +
          '<button type="button" class="cookie-banner__btn cookie-banner__btn--accept" data-cookie="accept">' + t.accept + '</button>' +
        '</div>' +
      '</div>';

    document.body.appendChild(banner);
    requestAnimationFrame(function () { banner.classList.add('is-visible'); });

    function close(choice) {
      try { localStorage.setItem(KEY, choice); } catch (e) {}
      applyToWix(choice);
      try { window.dispatchEvent(new CustomEvent('cst:consent', { detail: choice })); } catch (e) {}
      banner.classList.remove('is-visible');
      setTimeout(function () { if (banner.parentNode) banner.parentNode.removeChild(banner); }, 300);
    }

    banner.querySelector('[data-cookie="accept"]').addEventListener('click', function () { close('accepted'); });
    banner.querySelector('[data-cookie="reject"]').addEventListener('click', function () { close('rejected'); });
  });
})();

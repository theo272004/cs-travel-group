/* CS Travel Group · Ventana emergente unificada de cotización (Inicio, Empresas, Médicos y Eventos).
   Sin dependencias. Usa los estilos .qmod de css/sistema.css y envía al endpoint /api/leads en producción. */
(() => {
  const MONTHS = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
  const fmtDate = (iso) => {
    if (!iso) return '';
    const [y, m, day] = iso.split('-').map(Number);
    return day && m ? `${day} ${MONTHS[m - 1]} ${y}` : iso;
  };
  const fmtRange = (d1, d2) => {
    const a = fmtDate(d1), b = fmtDate(d2);
    if (a && b) return `${a} – ${b}`;
    if (a) return `Ida: ${a}`;
    if (b) return `Regreso: ${b}`;
    return 'Fechas flexibles';
  };

  function ensureModal() {
    let modal = document.getElementById('quoteModal');
    if (modal) return modal;
    const wrap = document.createElement('div');
    wrap.innerHTML = `
<div class="qmod" id="quoteModal" role="dialog" aria-modal="true" aria-labelledby="qm-title" aria-hidden="true">
  <div class="qm-box">
    <button class="qm-x" type="button" aria-label="Cerrar" data-qm-close>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>
    </button>
    <div class="qm-step qm-form-step">
      <div class="qm-ticket" aria-label="Resumen de tu solicitud">
        <div class="qm-route">
          <span class="qm-city" data-qm="left">Barranquilla</span>
          <span class="qm-plane" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M2.5 13.5l19-6-2-2-7.5 2.5L6 4 4.5 5l4.5 4-4 1.5L3 9.5l-1 1z"/></svg></span>
          <span class="qm-city" data-qm="right">Destino</span>
        </div>
        <div class="qm-chips" data-qm="chips"></div>
      </div>
      <div class="qm-body">
        <p class="qm-badge"><i class="live" aria-hidden="true"></i> <span data-qm="badge">Cotización en preparación</span></p>
        <h3 id="qm-title">Te enviaremos la respuesta lo más pronto posible</h3>
        <p class="qm-sub" data-qm="sub">Déjanos tu correo electrónico o número de contacto para enviarte las mejores opciones y registrar tu solicitud en nuestro panel.</p>
        <form class="qm-form" id="quoteForm" novalidate>
          <label class="qm-f">
            <span>Nombre o empresa</span>
            <input name="name" type="text" placeholder="Ej. Camila Gómez · Empresa S.A.S." autocomplete="name" required>
          </label>
          <div class="qm-row">
            <label class="qm-f">
              <span>Correo electrónico</span>
              <input name="email" type="email" placeholder="nombre@empresa.com" autocomplete="email">
            </label>
            <label class="qm-f">
              <span>WhatsApp o teléfono</span>
              <input name="phone" type="tel" placeholder="+57 300 000 0000" autocomplete="tel">
            </label>
          </div>
          <label class="qm-chk">
            <input type="checkbox" name="consent" checked required>
            <span>Autorizo el <a href="https://www.cstravelgroup.com/privacidad" target="_blank" rel="noopener">tratamiento de mis datos</a> y acepto los <a href="https://www.cstravelgroup.com/terminos" target="_blank" rel="noopener">Términos y Condiciones</a>.</span>
          </label>
          <p class="qm-err" role="alert" hidden></p>
          <button class="btn btn-y qm-submit" type="submit">
            <span class="qm-lbl">Solicitar mi cotización <i class="arr" aria-hidden="true"></i></span>
            <span class="qm-spin" aria-hidden="true"></span>
          </button>
        </form>
      </div>
    </div>
    <div class="qm-step qm-ok-step" hidden>
      <div class="qm-ok-ic" aria-hidden="true">
        <svg viewBox="0 0 96 96">
          <circle class="qm-ring" cx="48" cy="48" r="40" pathLength="1"/>
          <circle class="qm-fill" cx="48" cy="48" r="32"/>
          <path class="qm-check" pathLength="1" d="M34 49l10 10 19-21"/>
        </svg>
      </div>
      <h3>¡Listo! Ya recibimos tu solicitud</h3>
      <p class="qm-sub">En breve un asesor de CS Travel Group te enviará la respuesta a <b data-qm="contacto">tu contacto</b>.</p>
      <div class="qm-ref">
        <div><span>Referencia</span><b data-qm="ref">COT-2026-0001</b></div>
        <div><span>Solicitud</span><b data-qm="resumen">Cotización</b></div>
      </div>
      <div class="qm-ok-acts">
        <button class="btn btn-y" type="button" data-qm-close>Listo, volver a la página</button>
        <a class="qm-wa" data-qm="wa" href="#" target="_blank" rel="noopener">¿Es urgente? Escribir por WhatsApp</a>
      </div>
    </div>
  </div>
</div>`;
    modal = wrap.firstElementChild;
    document.body.appendChild(modal);
    return modal;
  }

  let wired = false;
  let currentCfg = null;

  function wire(modal) {
    if (wired) return;
    wired = true;
    const qForm = modal.querySelector('#quoteForm');
    const formStep = modal.querySelector('.qm-form-step');
    const okStep = modal.querySelector('.qm-ok-step');
    const errEl = modal.querySelector('.qm-err');
    const submitBtn = modal.querySelector('.qm-submit');
    const setQm = (k, val) => { const el = modal.querySelector(`[data-qm="${k}"]`); if (el) el.textContent = val; };
    const showErr = (msg) => { errEl.textContent = msg; errEl.hidden = !msg; };

    const closeModal = () => {
      modal.classList.remove('open');
      modal.setAttribute('aria-hidden', 'true');
    };

    modal.addEventListener('click', (e) => {
      if (e.target === modal || e.target.closest('[data-qm-close]')) closeModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
    });

    qForm.addEventListener('submit', async (ev) => {
      ev.preventDefault();
      showErr('');
      qForm.querySelectorAll('.qm-f.bad').forEach(el => el.classList.remove('bad'));

      const name = qForm.elements.name.value.trim();
      const email = qForm.elements.email.value.trim();
      const phone = qForm.elements.phone.value.trim();
      const consent = qForm.elements.consent.checked;

      if (!name) {
        qForm.elements.name.closest('.qm-f')?.classList.add('bad');
        showErr('Por favor indícanos tu nombre o el de tu empresa.');
        qForm.elements.name.focus();
        return;
      }
      if (!email && !phone) {
        qForm.elements.email.closest('.qm-f')?.classList.add('bad');
        qForm.elements.phone.closest('.qm-f')?.classList.add('bad');
        showErr('Déjanos al menos tu correo electrónico o un número de contacto.');
        qForm.elements.email.focus();
        return;
      }
      if (email && !/^[^@\s<>]+@[^@\s<>]+\.[^@\s<>]+$/.test(email)) {
        qForm.elements.email.closest('.qm-f')?.classList.add('bad');
        showErr('Revisa el formato de tu correo electrónico.');
        qForm.elements.email.focus();
        return;
      }
      if (!consent) {
        showErr('Para enviar tu solicitud debes autorizar el tratamiento de datos y aceptar los Términos.');
        return;
      }

      submitBtn.classList.add('loading');
      submitBtn.disabled = true;

      const cfg = currentCfg || {};
      const payload = {
        name,
        email: email || '',
        phone: phone || '',
        source: cfg.source || 'cotizador-web',
        language: 'es',
        travel_kind: cfg.travel_kind || '',
        origin: cfg.origin || '',
        destination: cfg.destination || '',
        date_in: cfg.date_in || '',
        date_out: cfg.date_out || '',
        travelers: cfg.travelers || '',
        budget: cfg.budget || '',
        message: cfg.message || '',
        data_consent: true,
        terms_consent: true,
        consent_version: '2026-12',
        page: location.pathname,
        landing_page: location.href,
        referrer: document.referrer || '',
      };

      const isProdOrigin = /(^|\.)cstravelgroup\.com$/i.test(location.hostname);
      let refCode = `COT-${new Date().getFullYear()}-${String(Math.floor(1000 + Math.random() * 9000))}`;

      try {
        if (isProdOrigin) {
          const res = await fetch('/api/leads', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
          });
          const data = await res.json().catch(() => ({}));
          if (!res.ok || data.ok === false) {
            throw new Error(data.message || 'No pudimos registrar tu solicitud en este momento.');
          }
          if (data.itemId) refCode = `COT-${String(data.itemId).slice(0, 8).toUpperCase()}`;
        } else {
          await new Promise(r => setTimeout(r, 650));
          console.info('[CS Travel · Solicitud lista para /api/leads]', payload);
        }

        const waLines = [
          cfg.waIntro || 'Hola, acabo de solicitar una cotización en la web.',
          `Referencia: ${refCode}`,
          `Nombre: ${name}`,
          email && `Correo: ${email}`,
          phone && `Teléfono: ${phone}`,
          ...(cfg.waExtra || []),
        ].filter(Boolean);

        setQm('contacto', [email, phone].filter(Boolean).join(' y '));
        setQm('ref', refCode);
        setQm('resumen', cfg.summaryShort || `${cfg.left || ''} → ${cfg.right || ''}`);
        const waLink = modal.querySelector('[data-qm="wa"]');
        if (waLink) waLink.href = 'https://wa.me/573146103599?text=' + encodeURIComponent(waLines.join('\n'));

        formStep.hidden = true;
        okStep.hidden = false;
        modal.classList.add('is-done');
        if (typeof cfg.onDone === 'function') cfg.onDone();
      } catch (err) {
        showErr(err && err.message ? err.message : 'Ocurrió un error al enviar. Intenta de nuevo.');
      } finally {
        submitBtn.classList.remove('loading');
        submitBtn.disabled = false;
      }
    });
  }

  window.CSQuote = {
    fmtDate,
    fmtRange,
    open(cfg) {
      const modal = ensureModal();
      wire(modal);
      currentCfg = cfg || {};
      const qForm = modal.querySelector('#quoteForm');
      const formStep = modal.querySelector('.qm-form-step');
      const okStep = modal.querySelector('.qm-ok-step');
      const errEl = modal.querySelector('.qm-err');
      const setQm = (k, val) => { const el = modal.querySelector(`[data-qm="${k}"]`); if (el) el.textContent = val; };

      modal.classList.remove('is-done');
      formStep.hidden = false;
      okStep.hidden = true;
      errEl.textContent = '';
      errEl.hidden = true;
      qForm.querySelectorAll('.qm-f.bad').forEach(el => el.classList.remove('bad'));

      const routeEl = modal.querySelector('.qm-route');
      const planeEl = modal.querySelector('.qm-plane');
      const rightEl = modal.querySelector('[data-qm="right"]');
      setQm('left', cfg.left || 'CS Travel Group');
      if (cfg.right) {
        setQm('right', cfg.right);
        planeEl.hidden = false;
        rightEl.hidden = false;
        routeEl.classList.remove('single');
      } else {
        planeEl.hidden = true;
        rightEl.hidden = true;
        routeEl.classList.add('single');
      }

      const chipsEl = modal.querySelector('[data-qm="chips"]');
      chipsEl.innerHTML = '';
      (cfg.chips || []).filter(Boolean).forEach(txt => {
        const s = document.createElement('span');
        s.textContent = txt;
        chipsEl.appendChild(s);
      });

      setQm('badge', cfg.badge || 'Cotización en preparación');
      modal.querySelector('#qm-title').textContent = cfg.title || 'Te enviaremos la respuesta lo más pronto posible';
      setQm('sub', cfg.sub || 'Déjanos tu correo electrónico o número de contacto para enviarte las mejores opciones y registrar tu solicitud en nuestro panel.');

      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');
      setTimeout(() => qForm.elements.name?.focus(), 220);
    },
  };
})();

/* CS Travel Group · Empresas, Médicos y Eventos. Sin dependencias.
   Comparte con el inicio: titulares que suben, menú, conectores, cierre y panel «Hablemos hoy». */
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const wa = t => window.open('https://wa.me/573146103599?text=' + encodeURIComponent(t), '_blank', 'noopener');

  /* ---------- Titulares por palabras y apariciones */
  $$('.split').forEach(el => {
    let i = 0;
    const walk = node => [...node.childNodes].forEach(n => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(part => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.append(' '); return; }
          const w = document.createElement('span'), s = document.createElement('span');
          w.className = 'w'; s.textContent = part; s.style.setProperty('--d', i++); w.append(s); frag.append(w);
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1 && n.tagName !== 'BR') walk(n);
    });
    walk(el);
  });
  const see = (els, cls, opt) => {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add(cls); io.unobserve(e.target); } }), opt);
    els.forEach(el => io.observe(el));
  };
  $$('.reveal').forEach((el, k) => el.style.setProperty('--rd', (k % 3) * 120 + 'ms'));
  see($$('.reveal,.split,.clip-in'), 'in', { threshold: .15, rootMargin: '0px 0px -5% 0px' });
  see($$('[data-on]'), 'on', { threshold: .35 });
  requestAnimationFrame(() => $('.ph .split')?.classList.add('in'));
  /* ---------- Piezas 3D animadas: una sola vez, al llegar a ellas. Sin video o con menos movimiento queda la imagen final */
  const alLlegar = (els, fn, t) => { const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting && fn(e.target) !== false) io.unobserve(e.target); }), { threshold: t }); els.forEach(el => io.observe(el)); };
  const oculto = v => v.closest('.duo-p:not(.ve),.plan-v>div:not(.on)');
  const juega = v => {
    if (!v || v.dataset.ya || oculto(v)) return false;
    const r = v.getBoundingClientRect();
    if (r.top > innerHeight * .75 || r.bottom < innerHeight * .25) return false;
    v.dataset.ya = 1;
    v.play().catch(() => { v.poster = v.dataset.fin; v.load(); });
  };
  const unas = reduce ? [] : $$('video[data-una]');
  unas.forEach(v => { v.dataset.fin = v.poster; v.poster = v.dataset.inicio; });
  if (unas.length) {
    const cerca = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.preload = 'auto'; cerca.unobserve(e.target); } }), { rootMargin: '900px' });
    unas.forEach(v => cerca.observe(v));
    alLlegar(unas, juega, [.6, .8]);
  }
  const revisa = () => unas.forEach(juega);

  /* ---------- Chats: los mensajes van llegando uno por uno, una sola vez */
  const espera = ms => new Promise(ok => setTimeout(ok, ms));
  if (!reduce) {
    const chats = $$('[data-chat]'); chats.forEach(c => c.classList.add('vivo'));
    alLlegar(chats, async c => {
      const k = chats.indexOf(c), caja = $('.cel-m', c);
      await espera(350 + (innerWidth > 800 ? k * 900 : 0));
      for (const g of $$('.gl', c)) {
        if (g.classList.contains('r')) {
          const d = document.createElement('span'); d.className = 'cel-d'; d.setAttribute('aria-hidden', 'true'); d.innerHTML = '<i></i><i></i><i></i>';
          caja.append(d); await espera(1150); d.remove();
        }
        g.classList.add('ya'); await espera(g.classList.contains('q') ? 750 : 1700);
      }
    }, .45);
  }
  /* ---------- Menú */
  const nav = $('#nav'), burger = $('.burger'), dark = $('[data-oscura]');
  burger.addEventListener('click', () => burger.setAttribute('aria-expanded', nav.classList.toggle('open')));
  $$('.nav-links a').forEach(a => a.addEventListener('click', () => { nav.classList.remove('open'); burger.setAttribute('aria-expanded', false); }));

  /* ---------- Pestañas: dos soluciones (Empresas) y listas que se abren con su foto */
  const duo = $('.duo-t');
  if (duo) {
    const tabs = $$('button', duo), pans = $$('.duo-p');
    const go = i => {
      tabs.forEach((t, k) => { t.setAttribute('aria-selected', k === i); t.tabIndex = k === i ? 0 : -1; });
      pans.forEach((p, k) => {
        p.classList.toggle('ve', k === i);
      });
      revisa();
    };
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => go(i));
      t.addEventListener('keydown', e => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { const n = (i + 1) % 2; go(n); tabs[n].focus(); } });
    });
  }
  const plans = $$('.plan-i'), views = $$('.plan-v:not(.mapa)>div'), mapa = $('.mapa');
  if (plans.length) {
    const type = $('#evf select[name=tipo]');
    // Mapa: la ruta se dibuja con el punto que avanza. Paso 2: aeropuerto → hotel; 4: hotel → consulta; 5: todo de vuelta
    const r1 = $('.r1'), r2 = $('.r2'), via = $('.via'); let turno = 0;
    const suave = u => u < .5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
    const tramo = (p, atras, ms, yo) => new Promise(ok => {
      const L = p.getTotalLength(), t0 = performance.now();
      const paso = t => {
        if (yo !== turno) return ok();
        const u = reduce ? 1 : clamp((t - t0) / ms), e = suave(u), q = p.getPointAtLength(L * (atras ? 1 - e : e));
        p.style.strokeDashoffset = atras ? e - 1 : 1 - e; p.style.opacity = 1; via.setAttribute('transform', `translate(${q.x} ${q.y})`);
        u < 1 ? requestAnimationFrame(paso) : ok();
      };
      requestAnimationFrame(paso);
    });
    const ruta = async i => {
      const yo = ++turno; [r1, r2].forEach(p => { p.style.opacity = 0; }); via.classList.toggle('on', i === 2 || i === 4 || i === 5);
      if (i === 2) await tramo(r1, false, 2000, yo);
      if (i === 4) await tramo(r2, false, 1500, yo);
      if (i === 5) { await tramo(r2, true, 1000, yo); if (yo === turno) await tramo(r1, true, 1600, yo); }
    };
    const go = i => {
      plans.forEach((p, k) => { p.classList.toggle('ab', k === i); $('button', p).setAttribute('aria-expanded', k === i); });
      views.forEach((v, k) => v.classList.toggle('on', k === i));
      revisa();
      if (mapa) { mapa.dataset.paso = i; $$('.mapa-q span', mapa).forEach((s, k) => s.classList.toggle('on', k === i)); ruta(i); }
    };
    // el plan que eliges queda puesto en el formulario de la portada
    let solo = !!mapa && !reduce;
    plans.forEach((p, i) => $('button', p).addEventListener('click', () => { solo = false; go(i); if (type) type.selectedIndex = i; }));
    // al llegar, el mapa hace el viaje completo una vez; si tocas un paso, mandas tú
    if (solo) alLlegar([mapa], async () => {
      for (let i = 1; i < plans.length; i++) { await espera(i === 1 ? 1300 : i === 3 || i === 5 ? 2900 : 2300); if (!solo) return; go(i); }
    }, .5);
  }

  /* ---------- Calculadora de retorno (Empresas)
     Trabaja con rangos, en pesos. El valor del retorno NO se calcula aquí: con una fórmula en la página
     se podrían despejar las condiciones del convenio. Cuando CS entregue los rangos aprobados, se escriben
     en RETORNO como texto, uno por combinación: { '6-15|1-3': 'entre $X y $Y al mes' }. */
  const ret = $('#retorno');
  if (ret) {
    const RETORNO = {};
    const viajes = { '1-5': [1, 5], '6-15': [6, 15], '16-30': [16, 30], '30+': [30, 0] }, valor = { '0-1': [0, 1], '1-3': [1, 3], '3-6': [3, 6], '6+': [6, 0] };
    const m = n => `$${n.toLocaleString('es-CO')} ${n === 1 ? 'millón' : 'millones'}`;
    const texto = n => $(`[name=${n}]:checked`, ret).closest('label').textContent.trim().replace(/\s+/g, ' ');
    const calc = () => {
      const [a, b] = viajes[ret.elements.viajes.value], [c, d] = valor[ret.elements.valor.value], lo = a * c, hi = b * d;
      $('.ret-v', ret).textContent = hi ? (lo ? `Entre ${m(lo)} y ${m(hi)}` : `Hasta ${m(hi)}`) : lo ? `Más de ${m(lo)}` : 'Más de 30 viajes al mes';
      $('.ret-b', ret).style.setProperty('--b', clamp(Math.log10(1 + (hi || Math.max(lo, 30) * 1.6)) / Math.log10(300), .1, 1).toFixed(3));
      const r = RETORNO[`${ret.elements.viajes.value}|${ret.elements.valor.value}`];
      if (r) $('.ret-n', ret).innerHTML = `<b>Tu retorno estimado: ${r}.</b> Estimado ilustrativo. El retorno real depende de las reservas confirmadas de tu comunidad y de las condiciones de tu convenio.`;
    };
    ret.addEventListener('change', calc); calc();
    ret.addEventListener('submit', e => {
      e.preventDefault();
      wa(['Hola, quiero un estimado del retorno para mi empresa.', `Viajes al mes de mi comunidad: ${texto('viajes')}`, `Valor promedio por viaje: ${texto('valor')}`].join('\n'));
    });
  }
  /* ---------- Cotizar mi evento: arma la solicitud y la envía por WhatsApp */
  const evf = $('#evf');
  if (evf) {
    const f = evf.elements, d = new Date(Date.now() + 864e5);
    f.fecha.min = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    evf.addEventListener('submit', e => {
      e.preventDefault();
      const v = n => f[n].value.trim();
      wa(['Hola, quiero cotizar mi evento.', `Plan: ${v('tipo')}`, `Destino: ${v('destino')}`, v('fecha') && `Fecha: ${v('fecha').split('-').reverse().join('/')}`, `Viajeros: ${v('viajeros')}`, v('presupuesto') && `Presupuesto aproximado: ${v('presupuesto')}`].filter(Boolean).join('\n'));
    });
  }

  /* ---------- Scroll: barra, menú y piezas que crecen */
  const bar = $('.progress'), grow = $$('[data-grow]'), now = new Map();
  let busy = false;
  const frame = () => {
    busy = false; let more = false;
    const vh = innerHeight;
    const soft = (k, to, f) => { const a = now.get(k) ?? to, v = Math.abs(to - a) < .0008 ? to : a + (to - a) * f; now.set(k, v); if (v !== to) more = true; return v; };
    const over = !!dark && dark.getBoundingClientRect().bottom > 80;
    const goals = reduce ? [] : grow.map(el => {
      const top = el.matches('.final-in') ? el.parentElement.getBoundingClientRect().top + el.offsetTop : el.getBoundingClientRect().top;
      return [el, 1 - Math.pow(1 - clamp((vh - top) / (vh * (parseFloat(el.dataset.grow) || .8))), 1.5)];
    });
    bar.style.setProperty('--sp', (scrollY / Math.max(1, document.documentElement.scrollHeight - vh)).toFixed(4));
    nav.classList.toggle('scrolled', scrollY > 10); nav.classList.toggle('on-photo', over);
    goals.forEach(([el, to]) => el.style.setProperty('--g', soft(el, to, .13).toFixed(4)));
    if (more) ask();
  };
  const ask = () => { if (!busy) { busy = true; requestAnimationFrame(frame); } };
  addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask); addEventListener('load', ask); frame();

  /* ---------- Panel «Hablemos hoy», copiar correo y Trustpilot */
  const talk = $('#talk'); let back;
  const close = () => { if (talk.classList.contains('open')) { talk.classList.remove('open'); back?.focus(); } };
  $$('[data-talk]').forEach(b => b.addEventListener('click', e => { e.preventDefault(); back = b; nav.classList.remove('open'); talk.classList.add('open'); $('.talk-x', talk).focus(); }));
  talk.addEventListener('click', e => { if (e.target === talk || e.target.closest('[data-close]')) close(); });
  addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  const copy = (btn, el, done) => {
    const t = el.textContent;
    btn.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText('reservas@cstravelgroup.com'); el.textContent = done; } catch { el.textContent = 'reservas@cstravelgroup.com'; }
      setTimeout(() => { el.textContent = t; }, 2000);
    });
  };
  copy($('#talkMail'), $('#talkMail span'), 'Correo copiado');
  $$('[data-copy]').forEach(b => copy(b, b, 'Copiado'));
  $$('[data-tp]').forEach(a => { a.href = 'https://www.trustpilot.com/review/cstravelgroup.com'; a.hidden = false; });
  const fab = $('.talk-fab'), acts = $('.final .hero-actions');
  if (fab && acts) new IntersectionObserver(([e]) => fab.classList.toggle('aparte', e.isIntersecting)).observe(acts);

  /* ---------- Garantías en celular: puntos bajo el carrusel */
  const gar = $('.gar');
  if (gar) {
    const li = [...gar.children], dots = document.createElement('div'); dots.className = 'gar-dots';
    const left = x => x.offsetLeft - li[0].offsetLeft;
    const btn = li.map(x => { const b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', $('h3', x).textContent); b.addEventListener('click', () => gar.scrollTo({ left: left(x), behavior: reduce ? 'auto' : 'smooth' })); dots.append(b); return b; });
    gar.after(dots);
    const mark = () => {
      const i = li.reduce((m, x, n) => Math.abs(left(x) - gar.scrollLeft) < Math.abs(left(li[m]) - gar.scrollLeft) ? n : m, 0);
      li.forEach((x, n) => x.classList.toggle('ve', n === i));
      btn.forEach((b, n) => n === i ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current'));
    };
    gar.addEventListener('scroll', mark, { passive: true }); mark();
  }
})();

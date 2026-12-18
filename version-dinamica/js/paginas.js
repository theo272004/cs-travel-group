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
  // listas cuyos dibujos se arman uno tras otro (en celular, cada uno al llegar a él)
  $$('[data-fila]').forEach(ul => {
    if (innerWidth <= 800) { see([...ul.children], 'on', { threshold: .5 }); return; }
    new IntersectionObserver(([e], o) => {
      if (!e.isIntersecting) return; o.disconnect();
      [...ul.children].forEach((li, i) => setTimeout(() => li.classList.add('on'), reduce ? 0 : i * 420));
    }, { threshold: .3 }).observe(ul);
  });

  /* ---------- Menú */
  const nav = $('#nav'), burger = $('.burger'), dark = $('[data-oscura]');
  burger.addEventListener('click', () => burger.setAttribute('aria-expanded', nav.classList.toggle('open')));
  $$('.nav-links a').forEach(a => a.addEventListener('click', () => { nav.classList.remove('open'); burger.setAttribute('aria-expanded', false); }));

  /* ---------- Conectores medidos sobre las piezas: se dibujan una vez, por tramos.
     links() devuelve [desde, hasta, tramo, vertical, clase] */
  const wires = ({ root, links, light, N, step = 700 }) => {
    const svg = $('.rt-lines', root), NS = 'http://www.w3.org/2000/svg';
    const box = el => { let x = 0, y = 0, e = el; while (e && e !== root) { x += e.offsetLeft; y += e.offsetTop; e = e.offsetParent; } return { x, y, w: el.offsetWidth, h: el.offsetHeight }; };
    const elbow = (a, b, vert) => {
      const A = box(a), B = box(b), back = !vert && B.x < A.x;
      const [m1, c1, m2, c2] = vert ? [A.y + A.h, A.x + A.w / 2, B.y, B.x + B.w / 2] : [back ? A.x : A.x + A.w, A.y + A.h / 2, back ? B.x + B.w : B.x, B.y + B.h / 2];
      const mid = (m1 + m2) / 2, d = Math.abs(c2 - c1), u = Math.sign(m2 - m1), s = Math.sign(c2 - c1);
      const r = Math.min(16, d / 2, Math.abs(mid - m1)), xy = (m, c) => vert ? `${c} ${m}` : `${m} ${c}`;
      return d < 8 ? `M${xy(m1, c2)}L${xy(m2, c2)}` : `M${xy(m1, c1)}L${xy(mid - u * r, c1)}Q${xy(mid, c1)} ${xy(mid, c1 + s * r)}L${xy(mid, c2 - s * r)}Q${xy(mid, c2)} ${xy(mid + u * r, c2)}L${xy(m2, c2)}`;
    };
    let at = reduce ? N : 0, started = reduce;
    const lit = () => $$('.rl', svg).forEach(p => p.classList.toggle('on', +p.dataset.k < at));
    const draw = () => {
      svg.replaceChildren(); svg.setAttribute('viewBox', `0 0 ${root.offsetWidth} ${root.offsetHeight}`);
      const add = (cls, d, k) => { const e = document.createElementNS(NS, 'path'); e.setAttribute('class', cls); e.setAttribute('d', d); if (k !== undefined) { e.setAttribute('pathLength', 1); e.dataset.k = k; } svg.append(e); };
      const ds = links().map(([a, b, k, v, c = '']) => [elbow(a, b, v), k, c]);
      ds.forEach(([d]) => add('rb', d)); ds.forEach(([d, k, c]) => add('rl ' + c, d, k)); lit();
    };
    draw(); light(at);
    document.fonts?.ready.then(draw);
    let size = '';
    new ResizeObserver(() => { const s = root.offsetWidth + 'x' + root.offsetHeight; if (s !== size) { size = s; draw(); } }).observe(root);
    new IntersectionObserver(async ([e]) => {
      if (!e.isIntersecting || started) return; started = true;
      for (let n = 1; n <= N; n++) { at = n; lit(); await new Promise(r => setTimeout(r, step * .55)); light(n); await new Promise(r => setTimeout(r, step * .45)); }
    }, { threshold: .3 }).observe(root);
  };

  // Empresas: el organigrama se completa con el área de viajes
  const org = $('.org');
  if (org) {
    const top = $('.uno .org-n', org), areas = $$('.org-f:not(.uno) .org-n', org), hole = $('.org-v', org), kids = $$('.org-s', org);
    wires({
      root: org, N: 3, step: 900,
      links: () => [...areas.map(a => [top, a, 0, true]), [top, hole, 1, true, 'ya'], ...kids.map(k => [hole, k, 2, true, 'ya'])],
      light: n => { top.classList.add('on'); areas.forEach(a => a.classList.toggle('on', n > 0)); hole.classList.toggle('on', n > 1); kids.forEach(k => k.classList.toggle('on', n > 2)); }
    });
  }
  // Eventos: desde cada ciudad, todos llegan
  const conv = $('.conv');
  if (conv) {
    const inv = $('.inv', conv), from = $$('.conv-c>div', conv), num = $('.inv-n', conv), bar = $('.inv-b', conv);
    const all = from.map(f => +f.dataset.v), total = all.reduce((a, b) => a + b, 0);
    let shown = 0, raf = 0;
    wires({
      root: conv, N: from.length, step: 620,
      links: () => from.map((f, k) => innerWidth > 800 ? [f, inv, k, false] : k < 3 ? [f, inv, k, true] : [inv, f, k, true]),
      light: n => {
        from.forEach((f, k) => f.classList.toggle('on', k < n));
        const to = all.slice(0, n).reduce((a, b) => a + b, 0), a = shown, t0 = performance.now();
        bar.style.setProperty('--b', to / total); cancelAnimationFrame(raf); shown = to;
        const tick = t => { const p = reduce ? 1 : clamp((t - t0) / 420); num.textContent = Math.round(a + (to - a) * p); if (p < 1) raf = requestAnimationFrame(tick); };
        tick(t0);
      }
    });
  }

  /* ---------- Pestañas: dos soluciones (Empresas), líneas y planes (Eventos) */
  const duo = $('.duo-t');
  if (duo) {
    const tabs = $$('button', duo), pans = $$('.duo-p');
    const go = i => {
      tabs.forEach((t, k) => { t.setAttribute('aria-selected', k === i); t.tabIndex = k === i ? 0 : -1; });
      pans.forEach((p, k) => {
        p.classList.toggle('ve', k === i);
        const li = $$('.st4>li', p); li.forEach(x => x.classList.remove('on'));
        if (k === i) li.forEach((x, n) => setTimeout(() => { if (p.classList.contains('ve')) x.classList.add('on'); }, reduce ? 0 : 120 + n * 380));
      });
    };
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => go(i));
      t.addEventListener('keydown', e => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { const n = (i + 1) % 2; go(n); tabs[n].focus(); } });
    });
    new IntersectionObserver(([e], o) => { if (e.isIntersecting) { o.disconnect(); go(tabs.findIndex(t => t.getAttribute('aria-selected') === 'true')); } }, { threshold: .15 }).observe($('.duo'));
  }
  const doors = $$('.puertas li');
  doors.forEach(d => {
    const open = () => doors.forEach(x => { x.classList.toggle('ab', x === d); $('button', x).setAttribute('aria-expanded', x === d); });
    $('button', d).addEventListener('click', open);
    if (matchMedia('(hover:hover)').matches) d.addEventListener('mouseenter', () => { if (innerWidth > 800) open(); });
  });
  const plans = $$('.plan-i'), views = $$('.plan-v>div');
  if (plans.length) {
    const type = $('#evf select[name=tipo]');
    const go = i => {
      plans.forEach((p, k) => { p.classList.toggle('ab', k === i); $('button', p).setAttribute('aria-expanded', k === i); });
      views.forEach((v, k) => v.classList.toggle('on', k === i));
    };
    // el plan que eliges queda puesto en el formulario de la portada
    plans.forEach((p, i) => $('button', p).addEventListener('click', () => { go(i); type.selectedIndex = i; }));
    new IntersectionObserver(([e], o) => { if (e.isIntersecting) { o.disconnect(); go(plans.findIndex(p => p.classList.contains('ab'))); } }, { threshold: .35 }).observe($('.plan-v'));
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

  /* ---------- Itinerario de la portada de Médicos */
  $$('.med-i li').forEach((li, i) => setTimeout(() => li.classList.add('on'), reduce ? 0 : 1000 + i * 650));

  /* ---------- Scroll: barra, menú, camino del paciente y piezas que crecen */
  const bar = $('.progress'), hilo = $('.hilo'), grow = $$('[data-grow]'), now = new Map();
  const line = hilo && $('.h1', hilo), dot = hilo && $('.hilo-p', hilo), stops = hilo ? $$('.hilo-l li', hilo) : [], pts = hilo ? $$('.hp', hilo) : [];
  const len = line ? line.getTotalLength() : 0;
  let busy = false;
  const frame = () => {
    busy = false; let more = false;
    const vh = innerHeight, small = innerWidth <= 800;
    const soft = (k, to, f) => { const a = now.get(k) ?? to, v = Math.abs(to - a) < .0008 ? to : a + (to - a) * f; now.set(k, v); if (v !== to) more = true; return v; };
    const over = !!dark && dark.getBoundingClientRect().bottom > 80;
    const goals = reduce ? [] : grow.map(el => {
      const top = el.matches('.final-in') ? el.parentElement.getBoundingClientRect().top + el.offsetTop : el.getBoundingClientRect().top;
      return [el, 1 - Math.pow(1 - clamp((vh - top) / (vh * (parseFloat(el.dataset.grow) || .8))), 1.5)];
    });
    const hr = hilo && (small ? $('.hilo-l', hilo) : hilo).getBoundingClientRect(), lb = line && line.ownerSVGElement.getBoundingClientRect();
    bar.style.setProperty('--sp', (scrollY / Math.max(1, document.documentElement.scrollHeight - vh)).toFixed(4));
    nav.classList.toggle('scrolled', scrollY > 10); nav.classList.toggle('on-photo', over);
    goals.forEach(([el, to]) => el.style.setProperty('--g', soft(el, to, .13).toFixed(4)));
    if (hilo) {
      const p = soft('hilo', reduce ? 1 : small ? clamp((vh * .72 - hr.top) / hr.height) : clamp((vh * .3 - hr.top) / (hr.height - vh * .85)), .14);
      hilo.style.setProperty('--p', p.toFixed(4));
      if (!small && !reduce) { const q = line.getPointAtLength(p * len); dot.style.transform = `translate(${q.x * lb.width / 1200}px,${q.y * lb.height / 150}px)`; }
      [stops, pts].forEach(l => l.forEach((s, i) => s.classList.toggle('on', p >= (i + (small ? .3 : .45)) / 6)));
    }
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

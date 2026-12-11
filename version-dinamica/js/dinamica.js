/* CS Travel Group · Versión dinámica. JS sin dependencias.
   Un solo bucle de scroll (rAF) escribe variables CSS; el CSS hace el resto. */
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const ease = t => 1 - Math.pow(1 - t, 3);

  /* ---------- Titulares: partir en palabras para que suban */
  $$('.split').forEach(el => {
    let i = 0;
    const walk = node => {
      [...node.childNodes].forEach(n => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(part => {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.append(' '); return; }
            const w = document.createElement('span'); w.className = 'w';
            const s = document.createElement('span'); s.textContent = part; s.style.setProperty('--d', i++);
            w.append(s); frag.append(w);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1 && n.tagName !== 'BR') walk(n);
      });
    };
    walk(el);
  });

  /* ---------- Aparecer al entrar en pantalla */
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in');
    e.target.querySelectorAll?.('[data-count]').forEach(count);
    if (e.target.matches('[data-count]')) count(e.target);
    io.unobserve(e.target);
  }), { threshold: .2, rootMargin: '0px 0px -6% 0px' });
  $$('.reveal').forEach((el, k) => { el.style.setProperty('--rd', (k % 3) * 90 + 'ms'); io.observe(el); });
  $$('.split').forEach(el => io.observe(el));
  $$('[data-count]').forEach(el => io.observe(el));
  // el titular del hero entra de una vez
  requestAnimationFrame(() => $('.hero-copy .split')?.classList.add('in'));

  function count(el) {
    if (el.dataset.done) return; el.dataset.done = 1;
    const to = +el.dataset.count;
    if (reduce) { el.textContent = to; return; }
    const t0 = performance.now(), dur = 1600;
    const tick = t => { const p = clamp((t - t0) / dur); el.textContent = Math.round(ease(p) * to); if (p < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  }

  /* ---------- Menú */
  const nav = $('#nav'), burger = $('.burger');
  burger.addEventListener('click', () => {
    const open = nav.classList.toggle('open'); burger.setAttribute('aria-expanded', open);
  });
  $$('.nav-links a').forEach(a => a.addEventListener('click', () => { nav.classList.remove('open'); burger.setAttribute('aria-expanded', false); }));

  /* ---------- Galería: retraso de cada tile según su distancia al centro */
  const tiles = $$('.xgrid .tile');
  const setDelays = () => {
    const vis = tiles.filter(t => t.offsetParent !== null);
    const main = $('.tile-main');
    const cx = main.offsetLeft + main.offsetWidth / 2, cy = main.offsetTop + main.offsetHeight / 2;
    const ds = vis.map(t => Math.hypot(t.offsetLeft + t.offsetWidth / 2 - cx, t.offsetTop + t.offsetHeight / 2 - cy));
    const max = Math.max(...ds) || 1;
    vis.forEach((t, k) => t.style.setProperty('--td', (.12 + ds[k] / max * .38).toFixed(3)));
  };
  // escala inicial: el portal central ocupa ~40% del ancho y asoma debajo del texto
  const grid = $('.xgrid');
  const setStart = () => {
    const main = $('.tile-main');
    const w = main.offsetWidth, h = main.offsetHeight;
    const vw = innerWidth, vh = innerHeight;
    const sitio = document.documentElement.dataset.paleta === 'sitio';
    // sitio: el panel empieza grande (como la imagen principal de la portada) y se encoge hasta su lugar en la galería
    const s0 = sitio ? Math.max(1.2, Math.min((vw < 800 ? .92 * vw : Math.min(1080, vw * .8)) / w, (vh * .8) / h, 5))
                     : Math.max(1.2, Math.min((vw < 800 ? .82 : .4) * vw / w, 3.2));
    grid.style.setProperty('--s0', s0.toFixed(3));
    if (sitio) {
      // centrar el panel en pantalla aunque no esté en la columna del medio (en celular la galería tiene 2 columnas)
      const gcx = grid.offsetLeft + grid.offsetWidth / 2, gcy = grid.offsetTop + grid.offsetHeight / 2;
      const dx = main.offsetLeft + w / 2 - grid.offsetWidth / 2, dy = main.offsetTop + h / 2 - grid.offsetHeight / 2;
      grid.style.setProperty('--tx', (vw / 2 - gcx - dx * s0).toFixed(1) + 'px');
      grid.style.setProperty('--ty', (vh / 2 - gcy - dy * s0).toFixed(1) + 'px');
      setDelays(); return;
    }
    // que el borde de arriba del panel quede justo debajo de los botones del hero
    const copy = $('.hero-copy');
    const top = copy.offsetTop + copy.offsetHeight + (vw < 800 ? 28 : 40);
    const ty = top - vh / 2 + (h * s0) / 2;
    grid.style.setProperty('--ty', ty + 'px');
    setDelays();
  };

  /* ---------- Servicios: pestañas + carrusel */
  const track = $('.svc-track'), cards = $$('.svc'), tabs = $$('.tabs button'), desc = $('.svc-desc');
  let cur = 0;
  const select = (i, scroll = true) => {
    cur = (i + cards.length) % cards.length;
    cards.forEach((c, k) => c.classList.toggle('on', k === cur));
    tabs.forEach((t, k) => t.setAttribute('aria-selected', k === cur));
    desc.style.opacity = 0;
    setTimeout(() => { desc.textContent = cards[cur].dataset.desc; desc.style.opacity = 1; }, 180);
    if (scroll) {
      const pad = parseFloat(getComputedStyle(track).paddingLeft);
      track.scrollTo({ left: cards[cur].offsetLeft - pad, behavior: reduce ? 'auto' : 'smooth' });
    }
  };
  tabs.forEach((t, k) => t.addEventListener('click', () => select(k)));
  $('.arw.prev').addEventListener('click', () => select(cur - 1));
  $('.arw.next').addEventListener('click', () => select(cur + 1));
  cards.forEach((c, k) => c.addEventListener('click', e => { if (!e.target.closest('a') && !dragged) select(k); }));
  let st;
  track.addEventListener('scroll', () => {
    clearTimeout(st);
    st = setTimeout(() => {
      const pad = parseFloat(getComputedStyle(track).paddingLeft);
      let best = 0, bd = Infinity;
      cards.forEach((c, k) => { const d = Math.abs(c.offsetLeft - pad - track.scrollLeft); if (d < bd) { bd = d; best = k; } });
      if (best !== cur) select(best, false);
    }, 120);
  }, { passive: true });

  /* ---------- Arrastrar con el mouse en los carruseles */
  let dragged = false;
  const dragScroll = el => {
    let down = false, x0 = 0, s0 = 0;
    el.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') return; down = true; dragged = false; x0 = e.clientX; s0 = el.scrollLeft; });
    addEventListener('pointermove', e => {
      if (!down) return; const dx = e.clientX - x0;
      if (Math.abs(dx) > 5) { dragged = true; el.classList.add('drag'); }
      el.scrollLeft = s0 - dx;
    });
    addEventListener('pointerup', () => { if (!down) return; down = false; el.classList.remove('drag'); setTimeout(() => dragged = false, 0); });
    el.addEventListener('click', e => { if (dragged) { e.preventDefault(); e.stopPropagation(); } }, true);
    el.addEventListener('dragstart', e => e.preventDefault());
  };
  dragScroll(track); dragScroll($('.vtrack'));

  /* ---------- Video de bienvenida */
  const vFrame = $('.video-frame'), vEl = $('.video-el'), vBtn = $('.video-play');
  vBtn.addEventListener('click', () => {
    vEl.controls = true; vEl.preload = 'auto';
    vEl.play().then(() => vFrame.classList.add('playing')).catch(() => { vFrame.classList.add('playing'); });
  });
  vEl.addEventListener('ended', () => { vFrame.classList.remove('playing'); vEl.controls = false; vEl.load(); });
  // pausa si sale de la pantalla
  new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting && !vEl.paused) vEl.pause(); }), { threshold: .15 }).observe(vFrame);

  /* ---------- El portal: la pantalla cambia según el paso */
  const pfSteps = $$('.pf-steps li'), pfImgs = $$('.pf-img');
  const pfIo = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const k = pfSteps.indexOf(e.target);
    pfSteps.forEach((s, i) => s.classList.toggle('on', i === k));
    pfImgs.forEach((im, i) => im.classList.toggle('on', i === k));
  }), { rootMargin: '-45% 0px -45% 0px' });
  pfSteps.forEach(s => pfIo.observe(s));

  /* ---------- Bucle de scroll */
  const explode = $('.explode'), stage = $('.explode-stage'), heroCopy = $('.hero-copy');
  const flowMap = $('.flow-map'), steps = $$('.steps li');
  const stks = $$('.stk');
  const bar = $('.progress');
  const darks = $$(document.documentElement.dataset.paleta === 'sitio' ? '.dark, .stats, .final-in' : '.explode, .logos, .dark, .stats, .final-in');

  const prog = (el, start = 0, extra = 0) => {
    const r = el.getBoundingClientRect();
    const total = r.height - innerHeight + extra;
    return clamp((-r.top + start) / (total || 1));
  };

  let ticking = false;
  const frame = () => {
    ticking = false;
    // Primero todas las lecturas de layout, después todas las escrituras.
    const y = scrollY, vh = innerHeight, narrow = innerWidth < 800;
    const maxY = document.documentElement.scrollHeight - vh;
    // menú oscuro sobre secciones oscuras
    const onDark = darks.some(d => { const r = d.getBoundingClientRect(); return r.top < 40 && r.bottom > 40; });
    const pe = prog(explode);
    const rv = vFrame.getBoundingClientRect();
    const rf = flowMap ? flowMap.getBoundingClientRect() : null;

    bar.style.setProperty('--sp', (y / maxY).toFixed(4));
    nav.classList.toggle('scrolled', y > 10);
    nav.classList.toggle('on-dark', onDark);
    if (reduce) return;

    // galería
    const pz = clamp(pe / .92);
    stage.style.setProperty('--e', (pz < .5 ? 4 * pz * pz * pz : 1 - Math.pow(-2 * pz + 2, 3) / 2).toFixed(4));
    heroCopy.classList.toggle('off', pz > .42);

    // el video crece al entrar
    vFrame.style.setProperty('--vs', clamp((vh - rv.top) / (vh * .75)).toFixed(4));

    // flujo
    if (rf) {
      const fl = clamp((vh * .85 - rf.top) / (vh * .5));
      flowMap.style.setProperty('--fl', fl.toFixed(4));
      steps.forEach((s, k) => s.classList.toggle('on', fl >= k / (steps.length - 1) - .02 || narrow && rf.top < vh * .8));
    }
    // perfiles apilados: la tarjeta de atrás se encoge un poco cuando la siguiente la cubre
    stks.forEach((c, k) => {
      const nx = stks[k + 1]; if (!nx) return;
      const a = c.getBoundingClientRect().top, b = nx.getBoundingClientRect().top;
      const cover = clamp(1 - (b - a) / (c.offsetHeight || 1));
      c.style.setProperty('--sc', (1 - cover * .05).toFixed(4));
    });
  };
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } };
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', () => { setStart(); onScroll(); });
  addEventListener('load', () => { setStart(); onScroll(); });
  if (document.fonts) document.fonts.ready.then(() => { setStart(); onScroll(); });
  setStart(); frame();

  /* ---------- Así funciona: la tarjeta del viaje se arma sola, paso a paso */
  const how = $('.how');
  if (how) {
    const stage = $('.how-stage', how), items = $$('.how-steps li', how), label = $('.hc-state', how);
    const names = ['Solicitud enviada', 'Cotización enviada', 'Aprobada', 'En gestión', 'Finalizada'];
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let cur = 0, timer = 0, visible = false;
    const show = (n) => {
      cur = n;
      for (let k = 1; k <= 4; k++) stage.classList.toggle('s' + k, k === n || (k < n && false));
      stage.className = 'how-stage s' + n;
      items.forEach((li, k) => { li.classList.toggle('on', k === n); li.classList.toggle('done', k < n); });
      label.textContent = names[n];
    };
    const next = () => { show((cur + 1) % 5); plan(); };
    const plan = () => { clearTimeout(timer); if (visible && !still) timer = setTimeout(next, cur === 4 ? 4200 : 2900); };
    items.forEach((li, k) => $('button', li).addEventListener('click', () => { show(k); plan(); }));
    new IntersectionObserver((es) => { visible = es[0].isIntersecting; plan(); }, { threshold: .35 }).observe(stage);
    show(still ? 4 : 0);
  }
})();

// Botón «Copiar» del correo en el cierre (manual de copy v4).
document.querySelectorAll('[data-copy]').forEach((btn) => btn.addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(btn.dataset.copy); btn.textContent = 'Copiado'; }
  catch { btn.textContent = btn.dataset.copy; }
  setTimeout(() => { btn.textContent = 'Copiar'; }, 2000);
}));


// Buscador de la portada: arma la solicitud y la envía por WhatsApp (mientras llega el buscador en vivo).
{
  const f = document.getElementById('hsearch');
  if (f) {
    const ida = f.elements.ida;
    const d = new Date(); d.setDate(d.getDate() + 1);
    ida.min = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    f.addEventListener('submit', (ev) => {
      ev.preventDefault();
      const v = (n) => (f.elements[n].value || '').trim();
      if (!v('destino')) { f.elements.destino.focus(); return; }
      const lines = [
        'Hola, quiero cotizar un viaje.',
        `Servicio: ${v('servicio')}`,
        v('origen') && `Origen: ${v('origen')}`,
        `Destino: ${v('destino')}`,
        v('ida') && `Fecha de ida: ${v('ida').split('-').reverse().join('/')}`,
        `Viajeros: ${v('viajeros') || 1}`,
        v('codigo') && `Código de empresa: ${v('codigo')}`,
      ].filter(Boolean);
      window.open('https://wa.me/573146103599?text=' + encodeURIComponent(lines.join('\n')), '_blank', 'noopener');
      f.classList.add('sent');
    });
  }
}

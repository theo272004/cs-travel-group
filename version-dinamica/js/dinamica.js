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
  let driftMax = 0;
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
      // al final también queda el portal en el centro (la galería tiene filas extra arriba y abajo)
      grid.style.setProperty('--cx', (vw / 2 - gcx - dx).toFixed(1) + 'px');
      grid.style.setProperty('--cy', (vh / 2 - gcy - dy).toFixed(1) + 'px');
      // cuánto sube la galería después, para que se vean las filas de abajo
      driftMax = Math.max(0, grid.offsetHeight - (main.offsetTop + h / 2) - vh / 2 + 40);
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



  /* ---------- Bucle de scroll */
  const explode = $('.explode'), stage = $('.explode-stage'), heroCopy = $('.hero-copy');
  const flowMap = $('.flow-map'), steps = $$('.steps li');
  const stks = $$('.stk');
  const bar = $('.progress');
  const heroTop = $('.hero-top');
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
    // menú oscuro mientras está encima de la foto de la portada
    const photoUnderNav = heroTop && heroTop.getBoundingClientRect().bottom > 40;

    bar.style.setProperty('--sp', (y / maxY).toFixed(4));
    nav.classList.toggle('scrolled', y > 10);
    nav.classList.toggle('on-dark', onDark || photoUnderNav);
    if (reduce) return;

    // galería
    // antes de 0 y hasta .16: el panel se queda quieto y grande; al asomar bajo la portada arranca su animación (corre sola)
    // .16 → .6: el portal se encoge hasta su lugar y aparecen las fotos alrededor
    // .6 → 1: la galería sigue subiendo y entran más fotos
    const B = .16, Z = .6;
    const rx = explode.getBoundingClientRect(), lead = vh * .8;
    const build = clamp((lead - rx.top) / (lead + B * (rx.height - vh)));
    if (window.lpSet) window.lpSet(build);
    const pz = clamp((pe - B) / (Z - B));
    stage.style.setProperty('--e', (pz < .5 ? 4 * pz * pz * pz : 1 - Math.pow(-2 * pz + 2, 3) / 2).toFixed(4));
    heroCopy.classList.toggle('off', pz > .42);
    const pd = clamp((pe - Z) / (1 - Z));
    grid.style.setProperty('--dy', (-driftMax * (pd < .5 ? 2 * pd * pd : 1 - Math.pow(-2 * pd + 2, 2) / 2)).toFixed(1) + 'px');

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

  /* ---------- Portal: el sistema completo explicado en una pantalla (5 escenas) */
  const scr = $('#sys-screen');
  if (scr) {
    const scenes = $$('.sc', scr), items = $$('.sys-steps li'), live = $('.sc2', scr);
    const names = ['Solicitud enviada', 'Cotización enviada', 'Aprobada', 'En gestión', 'Finalizada'];
    const dur = [5600, 4600, 5200, 4400, 4600];
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let k = 0, timer = 0, tick = 0, seen = false;
    const track = (st) => {
      live.className = live.className.replace(/\bs\d\b/g, '').trim() + ' s' + st;
      $$('.lv-track li', live).forEach((li, i) => { li.classList.toggle('done', i < st); li.classList.toggle('cur', i === st); });
      $('.lv-chip', live).textContent = names[st];
    };
    const go = (n, auto) => {
      k = n; clearTimeout(timer); clearInterval(tick);
      scr.dataset.k = n;
      scenes.forEach(s => s.classList.remove('on')); void scr.offsetWidth;
      scenes[n].classList.add('on');
      items.forEach((li, i) => { li.classList.toggle('on', i === n); li.classList.remove('run'); });
      if (n === 2) {
        let st = still ? 4 : 0; track(st);
        if (!still) tick = setInterval(() => { if (st < 4) track(++st); }, 900);
      }
      if (still || !seen) return;
      void items[n].offsetWidth;
      items[n].style.setProperty('--dur', dur[n] + 'ms'); items[n].classList.add('run');
      timer = setTimeout(() => go((k + 1) % scenes.length, true), dur[n]);
    };
    items.forEach((li, i) => $('button', li).addEventListener('click', () => go(i)));
    new IntersectionObserver(es => {
      const v = es[0].isIntersecting;
      if (v && !seen) { seen = true; go(k); }
      else if (!v && seen) { seen = false; clearTimeout(timer); clearInterval(tick); items.forEach(li => li.classList.remove('run')); }
    }, { threshold: .4 }).observe(scr);
    go(0);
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
      const v = (n) => ((f.elements[n] && f.elements[n].value) || '').trim();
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

/* ---------- Panel «Hablemos hoy» */
(() => {
  const talk = document.getElementById('talk');
  if (!talk) return;
  const open = () => { document.getElementById('nav').classList.remove('open'); talk.classList.add('open'); talk.querySelector('.talk-x').focus(); };
  const close = () => talk.classList.remove('open');
  document.querySelectorAll('[data-talk]').forEach(b => b.addEventListener('click', e => { e.preventDefault(); open(); }));
  talk.addEventListener('click', e => { if (e.target === talk || e.target.closest('[data-close]')) close(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  const tm = document.getElementById('talkMail');
  if (tm) {
    const t = tm.querySelector('span'), base = t.textContent;
    tm.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText('reservas@cstravelgroup.com'); t.textContent = 'Correo copiado'; } catch (e) {}
      setTimeout(() => { t.textContent = base; }, 1800);
    });
  }
})();

/* ---------- Trustpilot
   Perfil reclamado (sep 2026) con el dominio cstravelgroup.com. Se muestran la invitación a
   reseñar y el enlace del pie. Las estrellas de la portada esperan a que haya reseñas reales:
   cuando las haya, poner SHOW_RATING = true. */
(() => {
  const TRUSTPILOT_DOMAIN = 'cstravelgroup.com';
  const SHOW_RATING = false;
  if (!TRUSTPILOT_DOMAIN) return;
  const profile = 'https://www.trustpilot.com/review/' + TRUSTPILOT_DOMAIN;
  const review = 'https://www.trustpilot.com/evaluate/' + encodeURIComponent(TRUSTPILOT_DOMAIN);
  document.querySelectorAll('[data-tp]').forEach(a => {
    a.href = a.hasAttribute('data-tp-review') ? review : profile;
    a.hidden = a.hasAttribute('data-tp-stars') && !SHOW_RATING;
  });
  document.querySelectorAll('[data-tp-box]').forEach(b => { b.hidden = false; });
})();

/* ---------- Huella de carbono
   Factores DEFRA 2022 del Reino Unido, en kg de CO2e por pasajero-km (con el efecto de volar en altura)
   y por km recorrido en carro. Distancia del vuelo: línea recta entre aeropuertos + 8 %. */
(() => {
  const box = document.getElementById('calc');
  if (!box) return;
  const AP = [
    ['Colombia', [
      ['BAQ', 'Barranquilla', 10.889, -74.781], ['BOG', 'Bogotá', 4.702, -74.147], ['MDE', 'Medellín', 6.165, -75.423],
      ['CLO', 'Cali', 3.543, -76.382], ['CTG', 'Cartagena', 10.442, -75.513], ['SMR', 'Santa Marta', 11.120, -74.231],
      ['BGA', 'Bucaramanga', 7.127, -73.185], ['PEI', 'Pereira', 4.813, -75.739], ['CUC', 'Cúcuta', 7.928, -72.512],
      ['MTR', 'Montería', 8.824, -75.826], ['VUP', 'Valledupar', 10.435, -73.250], ['ADZ', 'San Andrés', 12.584, -81.711]]],
    ['América', [
      ['PTY', 'Ciudad de Panamá', 9.071, -79.383], ['MIA', 'Miami', 25.795, -80.287], ['FLL', 'Fort Lauderdale', 26.072, -80.153],
      ['MCO', 'Orlando', 28.431, -81.308], ['JFK', 'Nueva York', 40.641, -73.778], ['LAX', 'Los Ángeles', 33.942, -118.408],
      ['MEX', 'Ciudad de México', 19.436, -99.072], ['CUN', 'Cancún', 21.037, -86.877], ['PUJ', 'Punta Cana', 18.567, -68.363],
      ['UIO', 'Quito', -0.129, -78.358], ['LIM', 'Lima', -12.022, -77.114], ['SCL', 'Santiago de Chile', -33.393, -70.786],
      ['EZE', 'Buenos Aires', -34.822, -58.536], ['GRU', 'São Paulo', -23.435, -46.473]]],
    ['Europa', [
      ['MAD', 'Madrid', 40.472, -3.561], ['BCN', 'Barcelona', 41.297, 2.078], ['CDG', 'París', 49.010, 2.548],
      ['LHR', 'Londres', 51.470, -0.454], ['FRA', 'Fráncfort', 50.033, 8.571], ['IST', 'Estambul', 41.262, 28.742]]],
  ];
  const byCode = {};
  const fill = (sel, def) => {
    sel.innerHTML = AP.map(([g, l]) => `<optgroup label="${g}">` + l.map(([c, n, la, lo]) => {
      byCode[c] = { n, la, lo, co: g === 'Colombia' };
      return `<option value="${c}"${c === def ? ' selected' : ''}>${n} (${c})</option>`;
    }).join('') + '</optgroup>').join('');
  };
  const form = box.querySelector('form'), out = box.querySelector('.calc-out');
  fill(form.elements.desde, 'BAQ'); fill(form.elements.hasta, 'BOG');

  let mode = 'vuelo';
  const tabs = box.querySelectorAll('[role=tab]');
  tabs.forEach(t => t.addEventListener('click', () => {
    mode = t.dataset.m;
    tabs.forEach(x => x.setAttribute('aria-selected', String(x === t)));
    box.querySelectorAll('.calc-m').forEach(m => { m.hidden = m.dataset.m !== mode; });
    out.hidden = true;
  }));

  const km = (a, b) => {
    const r = Math.PI / 180, dLa = (b.la - a.la) * r, dLo = (b.lo - a.lo) * r;
    const h = Math.sin(dLa / 2) ** 2 + Math.cos(a.la * r) * Math.cos(b.la * r) * Math.sin(dLo / 2) ** 2;
    return 2 * 6371 * Math.asin(Math.sqrt(h));
  };
  const FLY = { dom: { eco: .24587, bus: .24587 }, short: { eco: .15102, bus: .22652 }, long: { eco: .14787, bus: .42882 } };
  const CAR = { gas: .17048, die: .17082, hib: .11558, ele: .04690 };
  const fmt = n => Math.round(n).toLocaleString('es-CO');
  const set = (k, v) => { box.querySelector(`[data-o="${k}"]`).textContent = v; };
  const num = (n, min, max, d) => { const v = parseInt(form.elements[n].value, 10); return Math.min(max, Math.max(min, isNaN(v) ? d : v)); };

  form.addEventListener('submit', e => {
    e.preventDefault();
    let total, sub;
    if (mode === 'vuelo') {
      const a = byCode[form.elements.desde.value], b = byCode[form.elements.hasta.value];
      if (a === b) { form.elements.hasta.focus(); return; }
      const pax = num('pax', 1, 500, 1), rt = form.elements.rt.checked ? 2 : 1, cls = form.elements.clase.value;
      const d = km(a, b) * 1.08;
      const band = a.co && b.co ? 'dom' : d < 3700 ? 'short' : 'long';
      total = d * FLY[band][cls] * pax * rt;
      sub = `${fmt(d * rt)} km de vuelo${rt === 2 ? ' (ida y regreso)' : ''} · ${fmt(total / pax)} kg por viajero`;
    } else {
      const k = num('km', 1, 20000, 1), p = num('pcar', 1, 9, 1);
      total = k * CAR[form.elements.motor.value];
      sub = `${fmt(k)} km en carro${p > 1 ? ` · ${fmt(total / p)} kg por pasajero` : ''}`;
    }
    set('total', fmt(total));
    set('sub', sub);
    // un árbol absorbe unos 22 kg de CO2 al año (cifra de referencia común; solo para dar una idea)
    const trees = total / 22;
    set('eq', trees >= 1 ? `Es lo que absorben unos ${fmt(trees)} árboles en un año.` : 'Menos de lo que absorbe un árbol en un año.');
    out.hidden = false;
  });
})();

/* ---------- Panel vivo de la galería
   window.lpSet(b) recibe el avance del armado (0 → 1) desde el bucle de scroll y enciende
   cada parte del panel en su paso. Al devolverse, las partes se apagan otra vez. */
(() => {
  const lp = document.querySelector('.lp');
  if (!lp) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fmt = n => n.toLocaleString('es-CO');
  const nums = [...lp.querySelectorAll('em[data-n]')];
  const at = [...lp.querySelectorAll('[data-at]')];
  const flips = [...lp.querySelectorAll('[data-flip]')];
  const toasts = [...lp.querySelectorAll('.lp-toast')];
  const STEPS = 12;
  const anim = new Map();
  // cuenta de un número a otro en ~0,9 s
  const run = (el, to) => {
    const from = +(el.dataset.cur || 0);
    if (from === to) return;
    cancelAnimationFrame(anim.get(el));
    const t0 = performance.now(), dur = from ? 700 : 950;
    const tick = t => {
      const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3);
      const v = Math.round(from + (to - from) * e);
      el.textContent = fmt(v); el.dataset.cur = v;
      if (p < 1) anim.set(el, requestAnimationFrame(tick));
    };
    anim.set(el, requestAnimationFrame(tick));
    if (from && to > from) { el.classList.add('bump'); setTimeout(() => el.classList.remove('bump'), 900); }
  };
  if (reduce) {
    nums.forEach(el => { el.textContent = fmt(+(el.dataset.n2 || el.dataset.n)); });
    window.lpSet = () => {};
    return;
  }
  lp.classList.add('anim');
  const stage = lp.closest('.explode-stage');
  let last = -1;
  const show = s => {
    if (s === last) return;
    last = s;
    // las burbujas de vidrio salen cuando el panel terminó de armarse
    if (stage) stage.style.setProperty('--hv', s >= STEPS ? 1 : 0);
    at.forEach(el => el.classList.toggle('on', s >= +el.dataset.at));
    nums.forEach(el => {
      const host = el.closest('[data-at]');
      const on = s >= +host.dataset.at;
      const to = !on ? 0 : (el.dataset.at2 && s >= +el.dataset.at2 ? +el.dataset.n2 : +el.dataset.n);
      if (!on) { cancelAnimationFrame(anim.get(el)); el.textContent = '0'; el.dataset.cur = 0; return; }
      run(el, to);
    });
    flips.forEach(el => {
      el.classList.toggle('f1', s >= +el.dataset.flip && s < +el.dataset.flip2);
      el.classList.toggle('f2', s >= +el.dataset.flip2);
    });
    // con tres avisos, el más viejo se va
    toasts.forEach((t, k) => t.classList.toggle('old', k === 0 && s >= 11));
  };
  // El scroll solo lo activa: al pasar el punto de arranque, el panel se arma solo, paso a paso.
  // Si se vuelve a subir hasta la portada, se reinicia para que se vea otra vez.
  // Pausa antes de cada paso (ms): menú, saludo, cifras, cifras, cola, barras, medidor, tabla,
  // aviso 1, aviso 2 + cambio de estado, aviso 3 + aprobada, burbujas
  const WAIT = [0, 380, 380, 420, 480, 520, 480, 480, 650, 1100, 1100, 700];
  const START = .1;
  let step = 0, timer = 0, running = false;
  const next = () => {
    show(++step);
    timer = step < STEPS ? setTimeout(next, WAIT[step]) : 0;
  };
  window.lpSet = b => {
    if (!running && b >= START) { running = true; step = 0; timer = setTimeout(next, WAIT[0]); }
    else if (running && b <= 0) { running = false; clearTimeout(timer); step = 0; show(0); }
  };
  show(0);
})();

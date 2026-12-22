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
  $$('.reveal').forEach((el, k) => { el.style.setProperty('--rd', (k % 3) * 170 + 'ms'); io.observe(el); });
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
      // cuánto sube la galería después; la última fila queda cortada por el borde, sin franja blanca debajo
      driftMax = Math.max(0, grid.offsetHeight - (main.offsetTop + h / 2) - vh / 2 - h * .3);
      setDelays(); return;
    }
    // que el borde de arriba del panel quede justo debajo de los botones del hero
    const copy = $('.hero-copy');
    const top = copy.offsetTop + copy.offsetHeight + (vw < 800 ? 28 : 40);
    const ty = top - vh / 2 + (h * s0) / 2;
    grid.style.setProperty('--ty', ty + 'px');
    setDelays();
  };

  /* ---------- Conectores: líneas medidas sobre las piezas; se dibujan una vez, por tramos.
     links(vertical) devuelve [desde, hasta, tramo, dónde dobla (0 a 1)]; "desde" puede ser [borde, renglón] */
  const wires = ({ root, links, light, N, step = 760 }) => {
    const svg = $('.rt-lines', root), NS = 'http://www.w3.org/2000/svg';
    const box = el => { let x = 0, y = 0, e = el; while (e && e !== root) { x += e.offsetLeft; y += e.offsetTop; e = e.offsetParent; } return { x, y, w: el.offsetWidth, h: el.offsetHeight }; };
    const get = a => { if (!Array.isArray(a)) return box(a); const e = box(a[0]), r = box(a[1]); return { x: e.x, w: e.w, y: r.y, h: r.h }; };
    const elbow = (a, b, vert, f = .5) => {
      const A = get(a), B = get(b), back = !vert && B.x < A.x;
      const [m1, c1, m2, c2] = vert ? [A.y + A.h, A.x + A.w / 2, B.y, B.x + B.w / 2] : [back ? A.x : A.x + A.w, A.y + A.h / 2, back ? B.x + B.w : B.x, B.y + B.h / 2];
      const mid = m1 + (m2 - m1) * f, d = Math.abs(c2 - c1), u = Math.sign(m2 - m1), s = Math.sign(c2 - c1);
      const r = Math.min(16, d / 2, Math.abs(mid - m1), Math.abs(m2 - mid)), xy = (m, c) => vert ? `${c} ${m}` : `${m} ${c}`;
      return d < 8 ? `M${xy(m1, c2)}L${xy(m2, c2)}` : `M${xy(m1, c1)}L${xy(mid - u * r, c1)}Q${xy(mid, c1)} ${xy(mid, c1 + s * r)}L${xy(mid, c2 - s * r)}Q${xy(mid, c2)} ${xy(mid + u * r, c2)}L${xy(m2, c2)}`;
    };
    let built = reduce, started = false;
    const lit = n => { $$('.rl', svg).forEach(p => p.classList.toggle('on', +p.dataset.k < n)); light(n); };
    const draw = () => {
      const vert = innerWidth < 1100;
      svg.replaceChildren();
      svg.setAttribute('viewBox', `0 0 ${root.offsetWidth} ${root.offsetHeight}`);
      const add = (tag, cls, at) => { const e = document.createElementNS(NS, tag); e.setAttribute('class', cls); for (const k in at) e.setAttribute(k, at[k]); svg.append(e); return e; };
      const ds = links(vert).map(([a, b, s, f, v = vert]) => [elbow(a, b, v, f), s]);
      ds.forEach(([d]) => add('path', 'rb', { d }));
      ds.forEach(([d, s]) => add('path', 'rl', { d, pathLength: 1, 'data-k': s }));
      if (built && !reduce) ds.forEach(([d, s]) => add('path', 'rp', { d, pathLength: 1, style: `--k:${s}` }));
      lit(built ? N : 0);
    };
    const build = async () => {
      for (let n = 1; n <= N; n++) {
        $$(`.rl[data-k="${n - 1}"]`, svg).forEach(p => p.classList.add('on'));
        await new Promise(r => setTimeout(r, step * .56));
        light(n);
        await new Promise(r => setTimeout(r, step * .44));
      }
      built = true; draw();
    };
    draw();
    document.fonts?.ready.then(() => { if (!started) draw(); });
    let rz, size = '';
    new ResizeObserver(() => {
      const now = root.offsetWidth + 'x' + root.offsetHeight; if (now === size) return; size = now;
      clearTimeout(rz); rz = setTimeout(() => { if (!started || built) draw(); }, 150);
    }).observe(root);
    new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !started && !reduce) { started = true; build(); }
    }, { rootMargin: '-22% 0px -22% 0px' }).observe(root);
    return svg;
  };
  const onFor = els => n => els.forEach((x, k) => x.classList.toggle('on', k < n));

  // la ruta de una solicitud
  const route = $('.route');
  if (route) {
    const ins = $$('.rt-in span', route), li = $$('.rs', route), t = $$('.rt-tile', route), mids = $$('.rs-4 .rt-chips span', route);
    const last = t[3], cap = n => $('.rc', li[n]);
    wires({
      root: route, N: 5, light: onFor(li),
      links: v => v
        ? [...ins.map(c => [c, t[0], 0]), [cap(0), t[1], 1], [cap(1), t[2], 2], [cap(2), $('.rn', li[3]), 3], ...mids.map(c => [cap(3), c, 3]), ...mids.map(c => [c, last, 4])]
        : [...ins.map(c => [c, t[0], 0]), [t[0], t[1], 1], [t[1], t[2], 2], ...mids.map(c => [t[2], c, 3]), ...mids.map(c => [c, last, 4])]
    });
  }
  /* ---------- Piezas que crecen al llegar: --g va de 0 (asoma) a 1 (en su sitio) */
  const grow = reduce ? [] : $$('[data-grow]');
  if (grow.length) {
    // cada pieza persigue su destino un poco en cada cuadro: el movimiento queda fluido aunque la rueda salte
    const now = new Map();
    let on = false;
    const goal = el => {
      // se mide el padre cuando la propia pieza se transforma
      const own = el.matches('.route, .final-in'), r = el.getBoundingClientRect();
      const top = own ? el.parentElement.getBoundingClientRect().top + el.offsetTop : r.top;
      const run = el.dataset.grow === 'alto' ? r.height : innerHeight * (parseFloat(el.dataset.grow) || .86);
      return 1 - Math.pow(1 - clamp((innerHeight - top) / run), 1.5);
    };
    const paint = () => {
      let more = false;
      grow.map(el => [el, goal(el)]).forEach(([el, to]) => {
        const was = now.get(el) ?? to, d = to - was, v = Math.abs(d) < .0008 ? to : was + d * .13;
        if (v !== to) more = true;
        if (v !== now.get(el)) { now.set(el, v); el.style.setProperty('--g', v.toFixed(4)); }
      });
      on = more; if (more) requestAnimationFrame(paint);
    };
    const ask = () => { if (!on) { on = true; requestAnimationFrame(paint); } };
    addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask); addEventListener('load', ask);
    paint();
  }

  /* ---------- Servicios: los cinco siempre a la vista; gira solo, también con el mouse encima; flechas, puntos o un clic traen uno al centro */
  const cf = $('.cf');
  if (cf) {
    const cards = $$('.cf-c', cf), dots = $$('.cf-dots button', cf), [prev, next] = $$('.cf-ar', cf), n = cards.length;
    let mid = 2;
    const go = k => {
      mid = (k + n) % n;
      cards.forEach((c, i) => {
        const d = (i - mid + n + 2) % n - 2;
        // la que da la vuelta de un extremo al otro se apaga mientras cruza
        if (!reduce && Math.abs(d - c.dataset.d) > 2) c.animate({ opacity: [1, 0, 0, 1], offset: [0, .2, .7, 1] }, 800);
        c.dataset.d = d;
      });
      dots.forEach((d, i) => i === mid ? d.setAttribute('aria-current', 'true') : d.removeAttribute('aria-current'));
    };
    prev.addEventListener('click', () => { go(mid - 1); run(); }); next.addEventListener('click', () => { go(mid + 1); run(); });
    dots.forEach((d, i) => d.addEventListener('click', () => { go(i); run(); }));
    cards.forEach((c, i) => c.addEventListener('click', () => { if (innerWidth > 800 && i !== mid) { go(i); run(); } }));
    const list = $('.cf-list', cf), hold = new Set(['fuera', 'mazo']);
    cards.forEach((c, i) => c.style.setProperty('--i', i));
    let turn = 0, rest = 0;
    const tick = () => { if (innerWidth > 800) go(mid + 1); }; // en celular lo lleva el carrusel de dedo, al final del archivo
    const run = () => {
      clearInterval(turn); cf.classList.remove('auto');
      if (reduce || hold.size || innerWidth <= 800) return;
      void cf.offsetWidth; cf.classList.add('auto'); turn = setInterval(tick, 6500);
    };
    const stop = (why, on) => { on ? hold.add(why) : hold.delete(why); run(); };
    cf.addEventListener('focusin', e => { if (e.target.matches(':focus-visible')) stop('foco', true); });
    cf.addEventListener('focusout', () => stop('foco', false));
    cf.addEventListener('touchstart', () => { stop('dedo', true); clearTimeout(rest); rest = setTimeout(() => stop('dedo', false), 5000); }, { passive: true });
    // empieza como un mazo; al llegar se reparte y, ya abierto, empieza a girar
    let open = 0;
    const spread = yes => {
      clearTimeout(open); cf.classList.toggle('abre', yes); cf.classList.toggle('abriendo', yes);
      if (yes) open = setTimeout(() => { cf.classList.remove('abriendo'); stop('mazo', false); }, 1600);
      else stop('mazo', true);
    };
    if (reduce) cf.classList.add('abre');
    else new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { if (!cf.classList.contains('abre')) spread(true); }
      else if (e.boundingClientRect.top > 0 && innerWidth > 800) spread(false); // en celular se abre una sola vez
    }, { rootMargin: '0px 0px -42% 0px' }).observe(cf);
    new IntersectionObserver(([e]) => stop('fuera', !e.isIntersecting), { threshold: .1 }).observe(cf);
  }

  /* ---------- Entradas con recorte y luz que sigue al mouse en los testimonios */
  const clipIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); clipIO.unobserve(e.target); } }), { threshold: .25 });
  $$('.clip-in').forEach(el => clipIO.observe(el));
  $$('.vcard').forEach(c => c.addEventListener('pointermove', e => {
    const r = c.getBoundingClientRect();
    c.style.setProperty('--mx', e.clientX - r.left + 'px'); c.style.setProperty('--my', e.clientY - r.top + 'px');
  }));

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
    addEventListener('pointerup', () => { if (!down) return; down = false; setTimeout(() => dragged = false, 0);
      if (!el.classList.contains('drag')) return;
      // al soltar llega suave a la tarjeta más cercana
      const c0 = el.children[0].offsetLeft, to = [...el.children].map(c => c.offsetLeft - c0).reduce((m, x) => Math.abs(x - el.scrollLeft) < Math.abs(m - el.scrollLeft) ? x : m);
      el.scrollTo({ left: to, behavior: 'smooth' }); setTimeout(() => el.classList.remove('drag'), 450);
    });
    el.addEventListener('click', e => { if (dragged) { e.preventDefault(); e.stopPropagation(); } }, true);
    el.addEventListener('dragstart', e => e.preventDefault());
  };
  ['.vtrack', '.gar', '.cf-list'].forEach(s => dragScroll($(s)));

  /* ---------- Video de bienvenida */
  const vFrame = $('.video-frame'), vEl = $('.video-el'), vBtn = $('.video-play'), vStage = $('.video-stage');
  // al reproducir, las tarjetas se echan a los lados; al pausar vuelven, con el botón amarillo
  const vPlaying = on => { vEl.controls = on; vFrame.classList.toggle('playing', on); vStage.classList.toggle('is-playing', on); };
  vBtn.addEventListener('click', () => {
    vEl.preload = 'auto';
    if (vEl.currentTime < .1) vEl.volume = .5; // siempre arranca a medio volumen
    vEl.play().catch(() => {});
  });
  vEl.addEventListener('play', () => vPlaying(true));
  // al mover la barra de tiempo el navegador también avisa una pausa: solo cuenta si sigue pausado
  vEl.addEventListener('pause', () => setTimeout(() => { if (vEl.paused && !vEl.seeking) vPlaying(false); }, 120));
  vEl.addEventListener('ended', () => { vPlaying(false); vEl.load(); });
  // las tarjetas salen del video la primera vez que se ve
  new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { vStage.classList.add('seen'); o.disconnect(); } }), { threshold: .35 }).observe(vFrame);
  // pausa si sale de la pantalla
  new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting && !vEl.paused) vEl.pause(); }), { threshold: .15 }).observe(vFrame);



  /* ---------- Bucle de scroll */
  const explode = $('.explode'), stage = $('.explode-stage'), heroCopy = $('.hero-copy');
  // lo que depende del scroll persigue su destino en vez de saltar con cada giro de la rueda
  const soft = {};
  const chase = (k, v) => { const a = k in soft ? soft[k] : v, n = a + (v - a) * .16; soft[k] = Math.abs(v - n) < .0004 ? v : n; if (soft[k] !== v) onScroll(); return soft[k]; };
  const pars = $$('.about-ph, .fin-ph, .voices-bg');
  const bar = $('.progress'), heroTop = $('.hero-top');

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
    const peNow = prog(explode), pe = reduce ? peNow : chase('pe', peNow);
    // menú transparente mientras está encima de la foto de la portada
    const overPhoto = !!heroTop && heroTop.getBoundingClientRect().bottom > 80;
    const rv = vFrame.getBoundingClientRect();
    const drift = pars.map(b => [b, b.getBoundingClientRect()]);

    bar.style.setProperty('--sp', (y / maxY).toFixed(4));
    nav.classList.toggle('scrolled', y > 10);
    nav.classList.toggle('on-photo', overPhoto);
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
    // la galería se disuelve abajo en el blanco de la sección que sigue
    stage.style.setProperty('--fade', clamp(pd * 1.8).toFixed(3));
    grid.style.setProperty('--dy', (-driftMax * (pd < .5 ? 2 * pd * pd : 1 - Math.pow(-2 * pd + 2, 2) / 2)).toFixed(1) + 'px');

    // dos fotos se mueven apenas dentro de su marco
    drift.forEach(([box, r], n) => box.style.setProperty('--par', chase('par' + n, clamp((vh - r.top) / (vh + r.height))).toFixed(4)));

    // el video crece al entrar
    vFrame.style.setProperty('--vs', clamp((vh - rv.top) / (vh * .75)).toFixed(4));
  };
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } };
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', () => { setStart(); onScroll(); });
  addEventListener('load', () => { setStart(); onScroll(); });
  if (document.fonts) document.fonts.ready.then(() => { setStart(); onScroll(); });
  setStart(); frame();

  /* ---------- Portal: el sistema completo explicado en una pantalla (4 escenas), con el mismo paso en el celular */
  const scr = $('#sys-screen');
  if (scr) {
    const scenes = $$('.sc', scr), items = $$('.sys-steps li'), live = $('.sc2', scr), mobs = $$('.ms');
    const names = ['Solicitud enviada', 'Cotización enviada', 'Aprobada', 'En gestión', 'Finalizada'];
    const dur = [5600, 4600, 5200, 4400];
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let k = 0, timer = 0, tick = 0, seen = false;
    const track = (st) => {
      live.className = live.className.replace(/\bs\d\b/g, '').trim() + ' s' + st;
      $$('.lv-track li', live).forEach((li, i) => { li.classList.toggle('done', i < st); li.classList.toggle('cur', i === st); });
      $$('.ms-t li').forEach((li, i) => { li.classList.toggle('done', i < st || st === 4); li.classList.toggle('cur', i === st && st < 4); });
      $('.lv-chip', live).textContent = names[st];
    };
    const go = (n, auto) => {
      k = n; clearTimeout(timer); clearInterval(tick);
      scr.dataset.k = n;
      [...scenes, ...mobs].forEach(s => s.classList.remove('on')); void scr.offsetWidth;
      scenes[n].classList.add('on'); mobs[n].classList.add('on');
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


// Buscador de la portada: abre la ventana emergente para capturar contacto, registrar en el panel y notificar.
{
  const f = document.getElementById('hsearch');
  const modal = document.getElementById('quoteModal');
  const qForm = document.getElementById('quoteForm');
  if (f && modal && qForm) {
    const ida = f.elements.ida;
    const d = new Date(); d.setDate(d.getDate() + 1);
    ida.min = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

    const formStep = modal.querySelector('.qm-form-step');
    const okStep = modal.querySelector('.qm-ok-step');
    const errEl = modal.querySelector('.qm-err');
    const submitBtn = modal.querySelector('.qm-submit');
    const setQm = (k, val) => { const el = modal.querySelector(`[data-qm="${k}"]`); if (el) el.textContent = val; };

    const MONTHS = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
    const fmtDate = (iso) => {
      if (!iso) return 'Fecha flexible';
      const [y, m, day] = iso.split('-').map(Number);
      return day && m ? `${day} ${MONTHS[m - 1]} ${y}` : iso;
    };

    let currentTrip = null;

    const showErr = (msg) => {
      errEl.textContent = msg;
      errEl.hidden = !msg;
    };

    const openModal = (trip) => {
      currentTrip = trip;
      modal.classList.remove('is-done');
      formStep.hidden = false;
      okStep.hidden = true;
      showErr('');
      qForm.querySelectorAll('.qm-f.bad').forEach(el => el.classList.remove('bad'));

      setQm('origen', trip.origen || 'Por definir');
      setQm('destino', trip.destino);
      setQm('servicio', trip.servicio);
      setQm('ida', fmtDate(trip.ida));
      setQm('viajeros', `${trip.viajeros} ${Number(trip.viajeros) === 1 ? 'viajero' : 'viajeros'}`);

      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');
      setTimeout(() => qForm.elements.name?.focus(), 220);
    };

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

    f.addEventListener('submit', (ev) => {
      ev.preventDefault();
      const v = (n) => ((f.elements[n] && f.elements[n].value) || '').trim();
      if (!v('destino')) {
        const field = f.elements.destino.closest('.hs-f');
        if (field) {
          field.classList.remove('hs-shake');
          void field.offsetWidth;
          field.classList.add('hs-shake');
          setTimeout(() => field.classList.remove('hs-shake'), 500);
        }
        f.elements.destino.focus();
        return;
      }
      openModal({
        servicio: v('servicio') || 'Vuelo',
        origen: v('origen') || 'Barranquilla',
        destino: v('destino'),
        ida: v('ida'),
        viajeros: v('viajeros') || '1',
      });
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
        showErr('Para enviar tu cotización debes autorizar el tratamiento de datos y aceptar los Términos.');
        return;
      }

      submitBtn.classList.add('loading');
      submitBtn.disabled = true;

      const trip = currentTrip || {};
      const payload = {
        name,
        email: email || '',
        phone: phone || '',
        source: 'cotizador-portada',
        language: 'es',
        travel_kind: trip.servicio,
        origin: trip.origen,
        destination: trip.destino,
        date_in: trip.ida || '',
        travelers: trip.viajeros,
        message: `Cotización desde portada: ${trip.servicio} · ${trip.origen} → ${trip.destino} · ${fmtDate(trip.ida)} · ${trip.viajeros} viajero(s).`,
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
          // Vista previa estática (GitHub Pages / local): simula el envío y deja el payload listo para /api/leads
          await new Promise(r => setTimeout(r, 650));
          console.info('[CS Travel · Cotización lista para /api/leads]', payload);
        }

        const waLines = [
          'Hola, acabo de solicitar una cotización en la web.',
          `Referencia: ${refCode}`,
          `Nombre: ${name}`,
          email && `Correo: ${email}`,
          phone && `Teléfono: ${phone}`,
          `Servicio: ${trip.servicio}`,
          `Ruta: ${trip.origen} → ${trip.destino}`,
          trip.ida && `Fecha de ida: ${fmtDate(trip.ida)}`,
          `Viajeros: ${trip.viajeros}`,
        ].filter(Boolean);

        setQm('contacto', [email, phone].filter(Boolean).join(' y '));
        setQm('ref', refCode);
        setQm('resumen', `${trip.servicio} · ${trip.origen} → ${trip.destino}`);
        const waLink = modal.querySelector('[data-qm="wa"]');
        if (waLink) waLink.href = 'https://wa.me/573146103599?text=' + encodeURIComponent(waLines.join('\n'));

        formStep.hidden = true;
        okStep.hidden = false;
        modal.classList.add('is-done');
        f.classList.add('sent');
      } catch (err) {
        showErr(err && err.message ? err.message : 'Ocurrió un error al enviar. Intenta de nuevo.');
      } finally {
        submitBtn.classList.remove('loading');
        submitBtn.disabled = false;
      }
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
    // las burbujas de vidrio salen temprano, mientras el panel todavía se arma
    if (stage) { stage.style.setProperty('--hv1', s >= 3 ? 1 : 0); stage.style.setProperty('--hv2', s >= 5 ? 1 : 0); }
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
  const WAIT = [0, 240, 260, 320, 360, 400, 380, 380, 480, 950, 1000, 400];
  const START = .04;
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

/* ---------- Carruseles de dedo en celular (garantías, servicios y comentarios): puntos, pasan solos y nunca pelean con el dedo */
(() => {
  const small = matchMedia('(max-width:800px)'), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // mientras alguien toca o desplaza la página, nada se mueve solo
  let touching = false, quiet = 0;
  const wait = ms => { quiet = Math.max(quiet, Date.now() + ms); };
  addEventListener('touchstart', () => { touching = true; }, { passive: true });
  ['touchend', 'touchcancel'].forEach(t => addEventListener(t, e => { touching = e.touches.length > 0; wait(1500); }, { passive: true }));
  addEventListener('scroll', () => wait(900), { passive: true });

  ['.gar', '.cf-list', '.vtrack'].forEach(sel => {
    const list = document.querySelector(sel);
    if (!list) return;
    const items = [...list.children], dots = document.createElement('div');
    dots.className = 'gar-dots';
    let at = -1, dir = 1, seen = false, next = 0;
    const left = li => li.offsetLeft - items[0].offsetLeft;
    const go = i => list.scrollTo({ left: left(items[i]), behavior: calm ? 'auto' : 'smooth' });
    const btns = items.map((li, i) => {
      const b = document.createElement('button');
      b.type = 'button'; b.setAttribute('aria-label', li.querySelector('h3, figcaption b').textContent);
      b.addEventListener('click', () => { next = Date.now() + 8000; go(i); });
      dots.append(b); return b;
    });
    list.after(dots);
    const mark = () => {
      const off = li => Math.abs(left(li) - list.scrollLeft);
      const i = items.reduce((m, li, n) => off(li) < off(items[m]) ? n : m, 0);
      if (i === at) return;
      at = i;
      items.forEach((li, n) => li.classList.toggle('ve', n === i));
      btns.forEach((b, n) => n === i ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current'));
    };
    list.addEventListener('scroll', mark, { passive: true }); addEventListener('resize', mark); mark();
    ['touchstart', 'pointerdown'].forEach(t => list.addEventListener(t, () => { next = Date.now() + 8000; }, { passive: true }));
    new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) next = Math.max(next, Date.now() + 3000); }, { threshold: .6 }).observe(list);
    if (!calm) setInterval(() => {
      const now = Date.now();
      if (!small.matches || !seen || touching || document.hidden || now < next || now < quiet) return;
      // al llegar al final vuelve de a una, no de golpe
      if (at + dir < 0 || at + dir >= items.length) dir = -dir;
      next = now + 7500; go(at + dir);
    }, 300);
  });
})();

/* ---------- El botón flotante no tapa los botones del cierre en celular */
(() => {
  const fab = document.querySelector('.talk-fab'), acts = document.querySelector('.final .hero-actions');
  if (fab && acts) new IntersectionObserver(([e]) => fab.classList.toggle('aparte', e.isIntersecting)).observe(acts);
})();

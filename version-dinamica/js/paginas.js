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
  $$('.reveal').forEach((el, k) => el.style.setProperty('--rd', (k % 3) * 70 + 'ms'));
  see($$('.reveal,.split'), 'in', { rootMargin: '0px 0px -3% 0px' });
  see($$('.clip-in'), 'in', { threshold: .15, rootMargin: '0px 0px -5% 0px' });
  see($$('[data-on]'), 'on', { threshold: .35 });
  $('.ph .split')?.classList.add('in');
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
  if (reduce) $$('video[data-una]').forEach(v => { v.poster = v.dataset.fin; });
  const unas = reduce ? [] : $$('video[data-una]');
  if (unas.length) {
    const cerca = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.preload = 'auto'; cerca.unobserve(e.target); } }), { rootMargin: '1800px' });
    unas.forEach(v => cerca.observe(v));
    alLlegar(unas, juega, [.6, .8]);
  }
  const revisa = () => unas.forEach(juega);
  // al tocarlas se repiten; si la pieza tiene una vuelta completa (data-otra), se usa esa, que empieza y termina igual
  if (!reduce) $$('video[data-una]:not([data-quieta])').forEach(v => {
    const caja = v.parentElement; let otra = null, giro = false;
    caja.classList.add('toca-v'); caja.tabIndex = 0; caja.setAttribute('role', 'button'); caja.setAttribute('aria-label', `${v.getAttribute('aria-label')}. ${v.dataset.dice || 'Repetir la animación'}`);
    const va = async () => {
      if (giro || (v.dataset.ya && !v.paused && !v.ended)) return;
      if (!v.dataset.ya) { v.dataset.ya = 1; v.play().catch(() => {}); return; }
      if (!v.dataset.otra) { await v.animate([{ opacity: 1 }, { opacity: 0 }], 160).finished; v.currentTime = 0; v.play(); v.animate([{ opacity: 0 }, { opacity: 1 }], 260); return; }
      giro = true;
      if (!otra) { otra = document.createElement('video'); otra.className = 'otra'; otra.muted = otra.playsInline = true; otra.setAttribute('aria-hidden', 'true'); otra.src = v.dataset.otra; caja.append(otra); otra.addEventListener('ended', () => { otra.classList.remove('on'); giro = false; }); }
      otra.currentTime = 0; otra.play().then(() => otra.classList.add('on')).catch(() => { giro = false; });
    };
    caja.addEventListener('click', va); caja.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); va(); } });
  });

  /* ---------- Piezas que se abren al bajar: arrancan a medio abrir y el scroll las termina (cuadros sueltos en un canvas) */
  if (!reduce) $$('img[data-abre]').forEach(img => {
    const n = +img.dataset.abre, ruta = k => img.dataset.cuadros.replace('#', String(k).padStart(2, '0')), caja = img.parentElement;
    const c = document.createElement('canvas'); c.setAttribute('aria-hidden', 'true');
    c.width = 1130; c.height = 960;
    const ctx = c.getContext('2d'), fotos = [];
    let va = 0, raf = 0, puesto = -1;
    const meta = () => { const r = caja.getBoundingClientRect(), fin = innerHeight * .24, ini = innerHeight * .64; return clamp((ini - r.top) / Math.max(1, ini - fin)) * (n - 1); };
    const pinta = () => {
      let k = Math.round(va); while (k > 0 && !fotos[k]) k--;
      if (k !== puesto && fotos[k]) { ctx.drawImage(fotos[k], 0, 0, c.width, c.height); puesto = k; }
    };
    const paso = () => { const m = meta(); va += (m - va) * .16; if (Math.abs(m - va) < .05) va = m; pinta(); raf = va === m ? 0 : requestAnimationFrame(paso); };
    const mueve = () => { if (!raf) raf = requestAnimationFrame(paso); };
    const carga = k => { const f = new Image(); f.src = ruta(k); return f.decode().then(() => { fotos[k] = f; mueve(); }).catch(() => {}); };
    const io = new IntersectionObserver(es => {
      if (!es.some(e => e.isIntersecting)) return; io.disconnect();
      carga(0).then(() => {
        if (!fotos[0]) return;
        va = meta(); pinta(); caja.append(c); img.style.visibility = 'hidden';
        for (let k = 1; k < n; k++) carga(k);
        addEventListener('scroll', mueve, { passive: true }); addEventListener('resize', mueve);
      });
    }, { rootMargin: '1200px' });
    io.observe(caja);
  });

  /* ---------- Carrusel de especialidades: flechas, arrastre con el mouse y entrada una vez */
  $$('[data-carr]').forEach(c => {
    const sec = c.closest('section'), l = c.querySelector('ul'), ant = sec.querySelector('.esp-n .ant'), sig = sec.querySelector('.esp-n .sig');
    const paso = () => { const li = l.children[0], g = parseFloat(getComputedStyle(l).columnGap) || 0; return li ? li.offsetWidth + g : 300; };
    const estado = () => { if (!ant) return; ant.disabled = l.scrollLeft < 4; sig.disabled = l.scrollLeft > l.scrollWidth - l.clientWidth - 4; };
    ant && ant.addEventListener('click', () => l.scrollBy({ left: -paso(), behavior: reduce ? 'auto' : 'smooth' }));
    sig && sig.addEventListener('click', () => l.scrollBy({ left: paso(), behavior: reduce ? 'auto' : 'smooth' }));
    l.addEventListener('scroll', estado, { passive: true }); addEventListener('resize', estado); estado();
    let x0 = 0, s0 = 0, abajo = false;
    l.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse' || sec.classList.contains('fija')) return; abajo = true; x0 = e.clientX; s0 = l.scrollLeft; });
    addEventListener('pointermove', e => { if (!abajo) return; const d = e.clientX - x0; if (Math.abs(d) > 4) l.classList.add('arrastra'); l.scrollLeft = s0 - d; });
    addEventListener('pointerup', () => { if (!abajo) return; abajo = false; if (!l.classList.contains('arrastra')) return; const p = paso(), s = l.scrollLeft; l.classList.remove('arrastra'); l.scrollLeft = s; l.scrollTo({ left: Math.round(s / p) * p, behavior: 'smooth' }); });
    see([c], 'on', { threshold: .3 });

    /* En computador la sección se queda quieta y el scroll pasa las tarjetas; al ver la última, sigue bajando */
    const w = sec.querySelector('.wrap'), mq = matchMedia('(min-width: 801px)');
    let dist = 0, arriba = 0, pad = 0;
    const medir = () => {
      sec.style.height = ''; sec.classList.toggle('fija', mq.matches && !reduce);
      if (!sec.classList.contains('fija')) { dist = 0; return; }
      dist = Math.max(0, l.scrollWidth - l.clientWidth);
      const nav = document.querySelector('.nav'), hn = nav ? nav.offsetHeight : 0;
      pad = parseFloat(getComputedStyle(sec).paddingTop) || 0;
      arriba = Math.max(hn + 12, (innerHeight + hn - w.offsetHeight) / 2);
      w.style.top = arriba + 'px';
      sec.style.height = (sec.offsetHeight + dist) + 'px';
      mover();
    };
    const mover = () => {
      if (!dist) return;
      const y = arriba - (sec.getBoundingClientRect().top + pad);
      l.scrollLeft = Math.min(dist, Math.max(0, y));
    };
    addEventListener('scroll', mover, { passive: true });
    addEventListener('resize', medir); mq.addEventListener('change', medir);
    addEventListener('load', medir); medir();
    const pasar = d => { if (!dist) return false; const r = sec.getBoundingClientRect().top + pad; const yAct = arriba - r; const obj = Math.min(dist, Math.max(0, Math.round((yAct + d) / paso()) * paso())); scrollBy({ top: obj - yAct, behavior: reduce ? 'auto' : 'smooth' }); return true; };
    ant && ant.addEventListener('click', e => { if (pasar(-paso())) e.stopImmediatePropagation(); }, true);
    sig && sig.addEventListener('click', e => { if (pasar(paso())) e.stopImmediatePropagation(); }, true);
  });

  /* ---------- Proveedores: la fila de logos pasa sin fin */
  const prov = $('.marcas ul');
  if (prov && !reduce) {
    const v = document.createElement('div'); v.className = 'marcas-v'; prov.before(v); v.append(prov);
    const base = [...prov.children]; for (let k = 0; k < 3; k++) base.forEach(li => { const c = li.cloneNode(true); c.setAttribute('aria-hidden', 'true'); prov.append(c); });
    $$('img', prov).forEach(i => { i.loading = 'eager'; });
  }

  const espera = ms => new Promise(ok => setTimeout(ok, ms));
  /* ---------- Médicos: cada celular muestra su conversación, uno después del otro */
  const dudas = reduce ? [] : $$('.duda'); dudas.forEach(d => d.classList.add('vivo'));
  alLlegar(dudas, async d => { await espera(200 + (innerWidth > 800 ? dudas.indexOf(d) * 500 : 0)); d.classList.add('ya'); }, .4);

  /* ---------- Eventos: una pieza va de un sitio a otro levantándose un poco a mitad de camino */
  const mueve = (el, a, b, z) => {
    const n = q => `translate(${q[0]}cqw,${q[1]}cqw) rotate(${q[2] || 0}deg) scale(${q[3] || 1})`, m = [(a[0] + b[0]) / 2, Math.min(a[1], b[1]) - 9, ((a[2] || 0) + (b[2] || 0)) / 2, 1.14];
    el.style.transform = n(b); if (z !== undefined) setTimeout(() => { el.style.zIndex = z; }, reduce ? 0 : 420);
    if (!reduce) el.animate([{ transform: n(a) }, { transform: n(m) }, { transform: n(b) }], { duration: 950, easing: 'cubic-bezier(.4,0,.2,1)' });
  };

  /* ---------- Eventos, staff: el pase se corta */
  const pase = $('.pase');
  if (pase && $('.c2', pase)) {
    const c = $('.c2', pase), a = $('.c1', pase), d = $('.toca', pase); let roto = 0;
    c.addEventListener('click', () => { roto ^= 1; const x = [0, 0, 0], y = [5.5, 2, 9], z = [-1.4, 0, -2]; mueve(c, roto ? x : y, roto ? y : x); mueve(a, roto ? x : z, roto ? z : x); d.textContent = roto ? 'Listo: todo tu staff, con una sola solicitud' : 'Toca la parte amarilla para cortar el pase'; });
  }

  /* ---------- Eventos, ver a quien quieres ver: la conversación la armas tú y sigue en WhatsApp */
  const charla = $('.charla');
  if (charla) {
    const m = $('.wa-m', charla), o = $('.wa-o', charla); let turno = 0;
    const di = (t, q) => { const p = document.createElement('p'); p.className = q; p.textContent = t; m.append(p); while (m.scrollHeight > m.clientHeight + 2 && m.children.length > 2) m.firstElementChild.remove(); };
    const cs = async (t, yo) => { const d = document.createElement('span'); d.className = 'cel-d'; d.setAttribute('aria-hidden', 'true'); d.innerHTML = '<i></i><i></i><i></i>'; m.append(d); await espera(reduce ? 0 : 950); d.remove(); if (yo === turno) di(t, 'cs'); };
    const boton = (t, fn, c) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = t; if (c) b.className = c; b.addEventListener('click', fn); return b; };
    const elige = (ops, yo) => new Promise(ok => { o.replaceChildren(...ops.map(t => boton(t, () => { if (yo !== turno) return; o.replaceChildren(); di(t, 'yo'); ok(t); }))); });
    const empieza = async () => {
      const yo = ++turno; m.replaceChildren(); o.replaceChildren();
      await espera(reduce ? 0 : 500); if (yo !== turno) return; di('Hola, quiero ir a un concierto con mis amigos.', 'yo');
      await cs('¡Qué buen plan! ¿Cuántos viajan?', yo); if (yo !== turno) return;
      const n = await elige(['Somos 2', 'Somos 4', 'Somos más de 6'], yo);
      await cs('Listo. ¿Qué necesitan?', yo); if (yo !== turno) return;
      const q = await elige(['Vuelos y hotel', 'Solo hotel', 'Todo el viaje'], yo);
      await cs({ 'Vuelos y hotel': 'Te cotizamos los vuelos y un hotel cerca del recinto.', 'Solo hotel': 'Te cotizamos un hotel cerca del recinto.', 'Todo el viaje': 'Te cotizamos vuelos, hotel cerca del recinto y traslados.' }[q] + ' Lo único que te ocupa es el show.', yo); if (yo !== turno) return;
      o.replaceChildren(boton('Seguir en WhatsApp', () => wa(`Hola, quiero ir a un concierto. ${n}. Necesitamos: ${q.toLowerCase()}.`), 'fin'), boton('Empezar de nuevo', empieza));
    };
    let ya = false; new MutationObserver(() => { if (charla.classList.contains('on') && !ya) { ya = true; empieza(); } }).observe(charla, { attributes: true, attributeFilter: ['class'] });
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
    // la lista reserva el alto de su paso más largo: al avanzar sola no empuja lo que sigue
    const lista = $('.plan-l');
    const reserva = () => {
      if (!lista) return; lista.style.minHeight = '';
      const alto = plans.map(p => { const d = $('.plan-d', p); return d ? [d.offsetHeight, d.scrollHeight] : [0, 0]; });
      const base = lista.offsetHeight - alto.reduce((t, x) => t + x[0], 0);
      lista.style.minHeight = Math.ceil(base + Math.max(...alto.map(x => x[1]))) + 'px';
    };
    if (mapa) { reserva(); let an = innerWidth; addEventListener('resize', () => { if (innerWidth !== an) { an = innerWidth; reserva(); } }); }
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
      if (r) $('.ret-n', ret).innerHTML = `<b>Tu cashback estimado: ${r}.</b> Estimado ilustrativo. El cashback real depende de las reservas confirmadas de tu comunidad y de las condiciones de tu convenio.`;
    };
    ret.addEventListener('change', calc); calc();
    ret.addEventListener('submit', e => {
      e.preventDefault();
      const vTxt = texto('viajes'), valTxt = texto('valor'), est = $('.ret-v', ret).textContent.trim();
      if (window.CSQuote) {
        window.CSQuote.open({
          source: 'calculadora-cashback-empresas',
          left: 'Estimado de cashback',
          chips: [`${vTxt} viajes/mes`, `Promedio ${valTxt}`, est],
          badge: 'Estimado en preparación',
          title: 'Te enviaremos tu estimado de cashback lo más pronto posible',
          sub: 'Déjanos tu correo electrónico o número de contacto para compartirte el estimado y las condiciones del convenio.',
          travel_kind: 'Convenio / Cashback empresarial',
          message: `Estimado de cashback: ${vTxt} viajes/mes · Valor promedio ${valTxt} · Volumen estimado: ${est}.`,
          summaryShort: `Cashback · ${vTxt} viajes/mes`,
          waIntro: 'Hola, acabo de pedir un estimado de cashback en la web.',
          waExtra: [`Viajes al mes: ${vTxt}`, `Valor promedio: ${valTxt}`, `Volumen estimado: ${est}`],
        });
      } else {
        wa(['Hola, quiero un estimado del cashback para mi empresa.', `Viajes al mes de mi comunidad: ${vTxt}`, `Valor promedio por viaje: ${valTxt}`].join('\n'));
      }
    });
  }
  /* ---------- Cotizar mi evento: abre el mismo modal animado y registra la solicitud */
  const evf = $('#evf');
  if (evf) {
    const f = evf.elements, d = new Date(Date.now() + 864e5);
    f.fecha.min = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    evf.addEventListener('submit', e => {
      e.preventDefault();
      const v = n => f[n].value.trim();
      if (!v('destino')) { f.destino.focus(); return; }
      const tipo = v('tipo'), destino = v('destino'), fecha = v('fecha'), viajeros = v('viajeros') || '2', presupuesto = v('presupuesto');
      const fechaFmt = window.CSQuote && fecha ? window.CSQuote.fmtDate(fecha) : (fecha || 'Fecha por definir');
      if (window.CSQuote) {
        window.CSQuote.open({
          source: 'cotizador-eventos',
          left: tipo,
          right: destino,
          chips: [fechaFmt, `${viajeros} ${Number(viajeros) === 1 ? 'viajero' : 'viajeros'}`, presupuesto && `Presupuesto: ${presupuesto}`].filter(Boolean),
          badge: 'Propuesta de evento en preparación',
          title: 'Te enviaremos la propuesta de tu evento lo más pronto posible',
          sub: 'Déjanos tu correo electrónico o número de contacto para enviarte opciones y registrar tu evento en nuestro panel.',
          travel_kind: tipo,
          destination: destino,
          date_in: fecha,
          travelers: viajeros,
          budget: presupuesto,
          message: `Evento: ${tipo} · Destino: ${destino} · Fecha: ${fechaFmt} · Viajeros: ${viajeros}${presupuesto ? ` · Presupuesto: ${presupuesto}` : ''}.`,
          summaryShort: `${tipo} · ${destino}`,
          waIntro: 'Hola, acabo de solicitar la cotización de un evento en la web.',
          waExtra: [
            `Plan: ${tipo}`,
            `Destino: ${destino}`,
            `Fecha: ${fechaFmt}`,
            `Viajeros: ${viajeros}`,
            presupuesto && `Presupuesto: ${presupuesto}`,
          ].filter(Boolean),
        });
      } else {
        wa(['Hola, quiero cotizar mi evento.', `Plan: ${tipo}`, `Destino: ${destino}`, fecha && `Fecha: ${fecha.split('-').reverse().join('/')}`, `Viajeros: ${viajeros}`, presupuesto && `Presupuesto aproximado: ${presupuesto}`].filter(Boolean).join('\n'));
      }
    });
  }

  /* ---------- Cotizar viaje para paciente (Médicos) */
  $$('[data-quote-med]').forEach(btn => btn.addEventListener('click', () => {
    if (!window.CSQuote) return;
    const isEn = document.documentElement.lang === 'en';
    window.CSQuote.open({
      source: 'cotizador-medicos',
      left: isEn ? 'Patient travel' : 'Viaje para paciente',
      chips: isEn ? ['Flight + hotel + transfers', 'HIPAA / BAA'] : ['Vuelo + hotel + traslados', 'HIPAA / BAA'],
      badge: isEn ? 'Medical Partner Program' : 'Programa de Médicos Aliados',
      title: isEn ? "We'll send your patient's quote as soon as possible" : 'Te enviaremos la cotización de tu paciente lo más pronto posible',
      sub: isEn ? 'Leave your email or phone number and our team will prepare the travel options under your clinic brand.' : 'Déjanos tu correo electrónico o número de contacto y preparamos las opciones de viaje bajo el nombre de tu consulta.',
      travel_kind: 'Viaje para paciente',
      message: 'Solicitud de cotización desde página de Médicos Aliados.',
      summaryShort: isEn ? 'Medical travel quote' : 'Cotización viaje médico',
      waIntro: 'Hola, soy médico y acabo de solicitar la cotización del viaje de un paciente.',
    });
  }));

  /* ---------- El carné que se coge (Empresas): cinta = cuerda de puntos, carné = péndulo rígido.
     Todo se mide sobre el dibujo de 900 × 1650: el giro está en la argolla (399, 116) y el borde de abajo en 1601. */
  const conv = $('#convenio'), hueco = $('.cnv-c');
  if (conv && hueco) {
    const capa = document.createElement('div'), lz = document.createElement('canvas'), pz = document.createElement('div'), cx = lz.getContext('2d');
    const foto = new Image(), cinta = new Image(); foto.src = '../assets/mockups/carne-solo.webp'; cinta.src = '../assets/mockups/carne-cinta.webp'; foto.alt = ''; foto.draggable = false;
    capa.className = 'cuelga'; capa.style.position = 'absolute'; capa.setAttribute('aria-hidden', 'true'); pz.append(foto); capa.append(pz, lz); lz.style.pointerEvents = 'none';
    const N = 9, DT = 1 / 120, VM = 2400 * DT, pts = [];           // pts[0] fijo … pts[N] = argolla; pts[N+1] = peso del carné
    let k, L, D, ax, W, lado, on = false, vis = false, t0 = 0, resto = 0, mano = null, tocado = false, quieto = 0, luego = 0, gy = 0, est = 1, baja = 0, alto0 = 0;
    const mide = () => {
      const s = conv.getBoundingClientRect(), h = hueco.getBoundingClientRect(), ancho = innerWidth > 1080;
      const alto = ancho ? s.height + Math.min(78, s.height * .11) : h.bottom - s.top - 8;
      k = Math.min(alto * .77 / 1601, h.width * (ancho ? 1.16 : .9) / 678); L = alto - 1485 * k; D = 900 * k; ax = h.left - s.left + h.width / 2 + 43 * k * .5; W = 186 * k;
      pz.style.width = 900 * k + 'px'; pz.style.transformOrigin = `${399 * k}px ${116 * k}px`;
      const dpr = Math.min(devicePixelRatio || 1, 1.5); lado = L * 2 + W * 2; lz.width = lado * dpr; lz.height = (L * 2.1 + W) * dpr; lz.style.width = lado + 'px'; lz.style.height = L * 2.1 + W + 'px'; lz.style.left = ax - lado / 2 + 'px'; cx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const cuelga = () => { pts.length = 0; for (let i = 0; i <= N; i++) pts.push({ x: ax, y: L * i / N }); pts.push({ x: ax, y: L + D }); pts.forEach(p => { p.px = p.x; p.py = p.y; }); };
    // entra ya colgado, un poco ladeado: lo que baja es el punto de donde cuelga, hasta el borde de lo azul
    const arriba = () => { cuelga(); baja = .0001; alto0 = L + 1500 * k; pts.forEach(p => { const d = p.y; p.x = p.px = ax + d * .13; p.y = p.py = d * .991 - alto0; }); };
    const une = (a, b, d, wa, wb, f) => { const x = b.x - a.x, y = b.y - a.y, l = Math.hypot(x, y) || 1e-6, c = (l - d) / l * f / (wa + wb); a.x += x * c * wa; a.y += y * c * wa; b.x -= x * c * wb; b.y -= y * c * wb; };
    const paso = () => {
      const A = pts[N], B = pts[N + 1], C = pts[0];
      if (baja) { baja = Math.min(1, baja + DT / 1.15); C.y = -alto0 * (1 - baja * baja * (3 - 2 * baja)); if (baja === 1) baja = 0; }
      est = mano ? Math.max(1, Math.hypot(A.x - ax, A.y - C.y) / L) : 1 + (est - 1) * .965; const s = L / N * est; // al soltar, la cinta se recoge sin golpe
      for (let i = 1; i < pts.length; i++) { const p = pts[i], r = mano ? .97 : i > N ? .9945 : .97, vx = (p.x - p.px) * r, vy = (p.y - p.py) * r; const v = Math.hypot(vx, vy), f = v > VM ? VM / v : 1; p.px = p.x; p.py = p.y; p.x += vx * f; p.y += vy * f + 3000 * DT * DT; }
      for (let q = 0; q < 14; q++) {
        for (let i = 0; i < N; i++) une(pts[i], pts[i + 1], s, i ? 1 : 0, i === N - 1 ? .25 : 1, mano ? .55 : .9);
        une(A, B, D, 1, .35, 1);
        if (mano) { // el punto agarrado sigue a la mano; la cinta cede un poco, como un resorte
          const ux = (B.x - A.x) / D, uy = (B.y - A.y) / D, gx = A.x + ux * mano.t * D - uy * mano.u, gyy = A.y + uy * mano.t * D + ux * mano.u, wa = 1 - mano.t, wb = mano.t, m = .5 / (wa * wa + wb * wb), dx = mano.x - gx, dy = mano.y - gyy;
          A.x += dx * wa * m; A.y += dy * wa * m; B.x += dx * wb * m; B.y += dy * wb * m;
        }
      }
      const l = Math.hypot(A.x - ax, A.y - C.y), M = L * 1.22; if (l > M) { const ex = (A.x - ax) * (1 - M / l), ey = (A.y - C.y) * (1 - M / l); A.x -= ex; A.y -= ey; B.x -= ex; B.y -= ey; }
      if (!mano && !baja && l > L * .96) { const nx = (A.x - ax) / l, ny = (A.y - C.y) / l; [A, B].forEach(p => { const v = (p.x - p.px) * nx + (p.y - p.py) * ny; p.px += nx * v * .92; p.py += ny * v * .92; }); } // llega al tope sin rebotar
    };
    // la mano no lo lleva más allá de donde llega la cinta, ni por encima del borde
    const alcance = (x, y) => { const R = L * 1.16 + mano.t * D, dx = x - ax, dy = Math.max(y, (L * .45 + mano.t * D * .55)), tope = dy * 1.05, d = clamp(dx, -tope, tope), l = Math.hypot(d, dy), f = l > R ? R / l : 1; return [ax + d * f, dy * f]; };
    const pinta = () => {
      const A = pts[N], B = pts[N + 1], o = lado / 2 - ax;
      const g = Math.atan2(B.x - A.x, B.y - A.y), v = (B.x - B.px) / DT; gy += (clamp(v * .022, -26, 26) - gy) * .12;
      pz.style.transform = `translate(${(A.x - 399 * k).toFixed(2)}px,${(A.y - 116 * k).toFixed(2)}px) rotate(${(-g).toFixed(4)}rad) perspective(1400px) rotateY(${gy.toFixed(2)}deg)`;
      cx.clearRect(0, 0, lado, L * 2.1 + W);
      if (!cinta.naturalWidth) return;
      const R = pts.slice(0, N + 1), c = (a, b, d, e, t) => .5 * (2 * b + (d - a) * t + (2 * a - 5 * b + 4 * d - e) * t * t + (3 * b - a - 3 * d + e) * t * t * t), C = [];
      R.forEach((p, i) => { if (i === N) return; const a = R[i - 1] || p, d = R[i + 1], e = R[i + 2] || { x: d.x + (B.x - A.x) / D * L / N, y: d.y + (B.y - A.y) / D * L / N }; for (let j = 0; j < 6; j++) C.push([c(a.x, p.x, d.x, e.x, j / 6) + o, c(a.y, p.y, d.y, e.y, j / 6)]); });
      C.push([A.x + o, A.y]);
      { const [x, y] = C[C.length - 1], [u, w] = C[C.length - 5], l = Math.hypot(x - u, y - w) || 1; C.push([x + (x - u) / l * 13 * k, y + (y - w) / l * 13 * k]); } // remate derecho, sobre la argolla
      { const [x, y] = C[0], [u, w] = C[3], l = Math.hypot(u - x, w - y) || 1; C.unshift([x - (u - x) / l * W, y - (w - y) / l * W]); } // la cinta viene de más arriba: nunca se ve el corte
      // silueta de una sola pieza (no se abre en las curvas) y adentro, la tela de la foto
      const giro = C.map((p, i) => { const a = C[Math.max(0, i - 2)], b = C[Math.min(C.length - 1, i + 2)]; return Math.atan2(b[1] - a[1], b[0] - a[0]) - Math.PI / 2; });
      const orilla = q => C.map(([x, y], i) => [x + Math.cos(giro[i]) * q * W / 2, y + Math.sin(giro[i]) * q * W / 2]);
      cx.save(); cx.beginPath(); [...orilla(-1), ...orilla(1).reverse()].forEach(([x, y], i) => i ? cx.lineTo(x, y) : cx.moveTo(x, y)); cx.closePath(); cx.fillStyle = '#0B55BD'; cx.fill(); cx.clip();
      const H = cinta.naturalHeight, K = cinta.naturalWidth; let y = 0;
      for (let i = 0; i < C.length - 1; i++) {
        const [x1, y1] = C[i], l = Math.hypot(C[i + 1][0] - x1, C[i + 1][1] - y1), h = Math.min(l / k, H * .5); if (y + h > H) y = 0;
        cx.save(); cx.translate(x1, y1); cx.rotate(giro[i]); cx.drawImage(cinta, 6, y, K - 12, Math.max(h, 1), -W / 2 - 1, -1, W + 2, l + 3); cx.restore(); y += h;
      }
      cx.restore();
    };
    const cuadro = t => {
      if (!on) return;
      resto = Math.min(resto + (t - t0) / 1000, .05); t0 = t; while (resto >= DT) { paso(); resto -= DT; } pinta();
      const B = pts[N + 1]; quieto = !mano && Math.hypot(B.x - B.px, B.y - B.py) < .012 ? quieto + 1 : 0;
      if (quieto > 40) { on = false; if (!tocado && !reduce) { clearTimeout(luego); luego = setTimeout(toque, 3200); } return; }
      requestAnimationFrame(cuadro);
    };
    const corre = () => { if (!on && vis) { on = true; quieto = 0; t0 = performance.now(); resto = 0; requestAnimationFrame(cuadro); } };
    // mientras nadie lo toque, se mueve solo de vez en cuando para que se note que se puede coger
    const toque = () => { if (tocado || !vis) return; pts[N + 1].px -= 2.6; corre(); };
    const donde = e => { const s = conv.getBoundingClientRect(); return [e.clientX - s.left, e.clientY - s.top]; };
    pz.addEventListener('pointerdown', e => {
      if (e.button) return; e.preventDefault(); const [x, y] = donde(e), A = pts[N], B = pts[N + 1], ux = (B.x - A.x) / D, uy = (B.y - A.y) / D;
      baja = 0; pts[0].y = 0; mano = { x, y, t: clamp(((x - A.x) * ux + (y - A.y) * uy) / D, .05, 1.7), u: (y - A.y) * ux - (x - A.x) * uy, id: e.pointerId }; tocado = true; clearTimeout(luego); pz.setPointerCapture(e.pointerId); pz.classList.add('cogido'); corre();
    });
    pz.addEventListener('pointermove', e => { if (mano && e.pointerId === mano.id) [mano.x, mano.y] = alcance(...donde(e)); });
    const suelta = () => { mano = null; pz.classList.remove('cogido'); };
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(n => pz.addEventListener(n, suelta));
    Promise.all([foto.decode(), cinta.decode()]).then(() => {
      conv.append(capa); hueco.classList.add('vivo'); mide(); cuelga(); if (!reduce) arriba(); pinta();
      let cayo = false;
      new IntersectionObserver(([e]) => { vis = e.isIntersecting; if (!vis) { on = false; clearTimeout(luego); return; } if (e.intersectionRatio > .3 || cayo) { cayo = true; corre(); } }, { threshold: [0, .05, .32, .6] }).observe(conv);
      new ResizeObserver(() => { mide(); if (cayo || reduce) { cuelga(); pinta(); } else arriba(); }).observe(conv);
    }).catch(() => capa.remove());
  }

  /* ---------- Scroll: barra, menú y piezas que crecen */
  const resp = reduce ? null : $('.hue-f.resp'), bar = $('.progress'), grow = $$('[data-grow]'), now = new Map();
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
    if (resp) { const b = resp.getBoundingClientRect(); resp.style.setProperty('--z', clamp((vh - b.top) / (vh + b.height)).toFixed(4)); }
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

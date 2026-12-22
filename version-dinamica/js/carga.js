/* CS Travel Group · Carga fluida, común a las cuatro páginas.
   1) Las fotos y videos se piden bastante antes de llegar a ellos, y cuando la página ya cargó se traen las demás de a poco.
   2) Las animaciones de las secciones que no se ven quedan en pausa. */
(() => {
  const ahorra = navigator.connection && navigator.connection.saveData;
  const ya = i => { if (i.loading === 'lazy') i.loading = 'eager'; };
  const fotos = [...document.querySelectorAll('img[loading=lazy]')];
  const cerca = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { ya(e.target); cerca.unobserve(e.target); } }), { rootMargin: '1800px 600px' });
  fotos.forEach(i => cerca.observe(i));
  if (!ahorra) addEventListener('load', () => setTimeout(async () => {
    for (const i of fotos) {
      if (i.loading !== 'lazy' || (innerWidth <= 800 && !i.offsetParent)) continue;
      ya(i);
      if (!i.complete) await Promise.race([new Promise(r => { i.onload = i.onerror = r; }), new Promise(r => setTimeout(r, 1500))]);
    }
  }, 600));
  const vista = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('quieta', !e.isIntersecting)), { rootMargin: '150px' });
  document.querySelectorAll('main > section, footer').forEach(s => vista.observe(s));
})();

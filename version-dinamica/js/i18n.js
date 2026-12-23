/* CS Travel Group · Cambio de idioma en vivo Español ⇄ English para Inicio, Empresas, Médicos y Eventos.
   Sin dependencias. Persiste en localStorage ('cs_lang') y también cambia los subtítulos del video. */
(() => {
  const KEY = 'cs_lang';
  const PAGE = /\/empresas(\/|$)/i.test(location.pathname) ? 'empresas'
    : /\/medicos(\/|$)/i.test(location.pathname) ? 'medicos'
    : /\/eventos(\/|$)/i.test(location.pathname) ? 'eventos' : 'inicio';

  // Diccionario exacto ES -> EN para textos, placeholders, títulos, botones y modales.
  const EN = {
    // Menú y acciones globales
    'Inicio': 'Home',
    'Empresas': 'Companies',
    'Médicos': 'Doctors',
    'Eventos': 'Events',
    'Pagos': 'Payments',
    'Portal': 'Portal',
    'Hablemos hoy': "Let's talk",
    'Español': 'English',
    'Todos los servicios': 'All services',
    'Viajes corporativos': 'Corporate travel',
    'Viajes para pacientes': 'Patient travel',
    'Bodas, conciertos y staff': 'Weddings, concerts & staff',
    'Desliza': 'Scroll',

    // Pago en cuotas
    "Paga en cuotas": "Pay in installments",
    "Viaja ahora y págalo en 4 cuotas sin intereses": "Travel now and pay in 4 installments interest-free",
    "Con Compra y paga después de Bancolombia. Lo eliges al pagar y sabes en el momento si te lo aprueban.": "With Bancolombia's Compra y paga después. Choose it at checkout and find out right away if you're approved.",
    "Pagar con mi código": "Pay with my code",
    "Cotizar un viaje": "Get a quote",
    "Pago seguro con": "Secure payment with",
    "Ejemplo de viaje": "Sample trip",
    "Mes 1": "Month 1",
    "Mes 2": "Month 2",
    "Mes 3": "Month 3",
    "Mes 4": "Month 4",
    "Para compras desde $100.000. Crédito de Bancolombia para sus clientes, sujeto a cupo y aprobación del banco, que puede cobrar una comisión por el préstamo. También puedes pagar en cuotas con SU+ Pay o tarjeta de crédito, según sus condiciones.": "For purchases from COP $100,000. Credit from Bancolombia for its customers, subject to available credit and bank approval; the bank may charge a loan fee. You can also pay in installments with SU+ Pay or a credit card, under their terms.",

    // Portada Inicio
    'Convierte los viajes de tu empresa en beneficios': 'Turn your company travel into benefits',
    'Cotizamos, reservamos y facturamos los viajes de empresas, pymes, médicos y clínicas — y cada reserva confirmada de tu equipo o comunidad genera cashback para tu empresa.': 'We quote, book, and invoice travel for companies, SMBs, doctors, and clinics — and every confirmed booking from your team or community earns cashback for your company.',
    'Servicio': 'Service',
    'Vuelo': 'Flight',
    'Hotel': 'Hotel',
    'Vuelo + hotel': 'Flight + hotel',
    'Evento o grupo': 'Event or group',
    'Origen': 'Origin',
    'Destino': 'Destination',
    '¿A dónde viajan?': 'Where are you flying?',
    'Fechas': 'Dates',
    'Viajeros': 'Travelers',
    'Cotizar': 'Get quote',
    'Comienza a generar cashback ahora.': 'Start earning cashback now.',
    'Regístrate gratis': 'Sign up free',
    '¿Prefieres hablarlo?': 'Prefer to talk?',
    'Agendar una llamada': 'Book a call',
    'Sin mínimos': 'No minimums',
    'de viajes': 'on trips',
    'Más de 30': '30+ direct',
    'proveedores directos': 'travel providers',
    'Sede en': 'Based in',
    'Barranquilla, Colombia': 'Barranquilla, Colombia',
    'Garantizado': 'Guaranteed',
    'por contrato': 'by contract',
    '¿Viajaste con nosotros?': 'Traveled with us?',
    'Califícanos': 'Rate us',

    // Video y perfiles Inicio
    'Elige tu perfil': 'Choose your profile',
    '¿Con quién trabajamos?': 'Who we work with',
    'Conoce a nuestro equipo y cómo trabajamos detrás de cada viaje.': 'Meet our team and see how we operate behind every trip.',
    'Leer la transcripción': 'Read transcript',
    'Ver el video': 'Watch video',
    'Organizamos los viajes de trabajo de tu equipo, sin mínimos, y les damos a tus colaboradores tarifas preferenciales en sus viajes personales.': 'We manage your team’s business trips with no minimums and give your employees preferential rates on personal travel.',
    'Conoce cómo funciona': 'See how it works',
    'Médicos y clínicas': 'Doctors & clinics',
    'Nos encargamos del viaje de tus pacientes y sus acompañantes, para que tú te dediques a atenderlos.': 'We coordinate travel for your patients and companions so you can focus on their care.',
    'Conoce el programa': 'Explore the program',
    'Bodas en destino, viajes a conciertos y la logística de viaje del staff de tus eventos.': 'Destination weddings, concert trips, and full travel logistics for your event staff.',
    'Cotiza tu evento': 'Quote your event',

    // Quiénes somos Inicio
    'Quiénes somos': 'About us',
    'Un solo contacto': 'One point of contact',
    'De la solicitud a la factura': 'From request to invoice',
    'Somos el área de viajes de las empresas que no tienen una propia': 'We are the travel department for companies that don’t have one',
    'CS Travel Group Colombia S.A.S. es una agencia de viajes intermediaria con sede en Barranquilla. Trabajamos con empresas, pymes e instituciones de salud.': 'CS Travel Group Colombia S.A.S. is a travel management agency based in Barranquilla, serving companies, SMBs, and healthcare institutions.',
    'Cada solicitud tiene seguimiento desde la primera conversación hasta el regreso del viajero. Trabajamos con más de 30 proveedores directos, protegemos los datos de salud bajo estándar internacional HIPAA (acuerdo BAA) y cada alianza queda por contrato, con garantías por escrito.': 'Every request is tracked from the first message until the traveler returns. We work with 30+ direct providers, protect health data under international HIPAA standards (with BAA), and formalize every partnership by contract with written guarantees.',
    'Tarifas preferenciales': 'Preferential rates',
    'Más de 30 proveedores directos y tarifas preferenciales para cada viaje de tu equipo.': '30+ direct providers and preferential rates for every trip your team takes.',
    'Garantizado por contrato': 'Guaranteed by contract',
    'Control del gasto': 'Spend control',
    'Ves cuánto se gasta en viajes, en qué área y quién viaja, con la factura y los soportes de cada servicio.': 'See how much is spent on travel, by department and traveler, with invoices and accounting receipts for every service.',
    'Registro Nacional de Turismo': 'National Tourism Registry (RNT)',
    'Matrícula mercantil, Cámara de Comercio de Barranquilla': 'Commercial Registry, Barranquilla Chamber of Commerce',
    'Protección de datos': 'Data protection',
    'Protección HIPAA con acuerdo BAA': 'HIPAA protection with BAA',
    'Soporte': 'Support',

    // Garantías
    'Lo que garantizamos': 'What we guarantee',
    'Las mismas garantías de todos nuestros servicios': 'The same guarantees across all our services',
    'Reserva verificable': 'Verifiable booking',
    'Antes de emitir tu voucher verificamos que la confirmación del proveedor coincida con tu solicitud. Y tú puedes comprobarla con tu localizador.': 'Before issuing your voucher, we verify that the provider confirmation matches your request. You can verify it directly with your booking code.',
    'Servicio respaldado por escrito': 'Backed in writing',
    'Las condiciones de nuestra gestión, los tiempos de respuesta y el acompañamiento quedan por escrito.': 'Our service terms, response times, and ongoing support are documented in writing.',
    'Novedades del proveedor': 'Provider updates',
    'Si el proveedor informa un cambio que afecte tu viaje, te lo comunicamos de inmediato y gestionamos una solución dentro de las 24 horas siguientes.': 'If a provider reports a change affecting your trip, we notify you right away and manage a solution within 24 hours.',
    'Contingencias gestionadas por nosotros': 'We handle contingencies',
    'Cualquier contingencia, cambio o cancelación la gestionamos nosotros con el proveedor.': 'We handle any disruption, itinerary change, or cancellation directly with the provider.',
    'Soporte 24/7 y soportes del viaje': '24/7 support & travel receipts',
    'Nuestra operación y soporte funcionan las 24 horas, todos los días, con facturación electrónica y soportes contables listos de cada servicio.': 'Our operations and support run 24/7, with electronic invoicing and accounting receipts ready for every service.',

    // Servicios Inicio
    'Un servicio para cada tipo de viaje': 'A service for every kind of trip',
    'Desde los viajes de tu empresa y de tus pacientes hasta tu boda en destino o tu concierto. Con acompañamiento y las mismas garantías en todos.': 'From corporate and patient travel to destination weddings and concerts — with dedicated support and written guarantees on every trip.',
    'Tu equipo, grupos, eventos de empresa e incentivos.': 'Your team, groups, corporate events, and incentive trips.',
    'Ver más': 'Learn more',
    'Eventos y bodas en destino': 'Events & destination weddings',
    'Bodas en destino, conciertos y logística de staff.': 'Destination weddings, concerts, and event staff logistics.',
    'Logística para pacientes y acompañantes.': 'End-to-end logistics for patients and companions.',
    'Fidelización': 'Loyalty',
    'Tarifas preferenciales de viaje para tu comunidad y cashback para tu empresa.': 'Preferential travel rates for your community and cashback for your company.',
    'Académico': 'Academic',
    'Salidas académicas, intercambios y delegaciones estudiantiles.': 'Academic trips, exchanges, and student delegations.',

    // Huella de carbono
    'Viajes corporativos más responsables': 'More responsible corporate travel',
    'Calcula la huella de carbono de tu viaje': 'Calculate your trip’s carbon footprint',
    'Estima en segundos las emisiones de tu vuelo o traslado terrestre. Te sirve para comparar rutas antes de reservar o llevar el dato a los reportes de sostenibilidad de tu empresa.': 'Estimate emissions for your flight or ground transfer in seconds. Use it to compare routes before booking or include the data in your company’s sustainability reports.',
    'Carro': 'Car',
    'Desde': 'From',
    'Hasta': 'To',
    'Clase': 'Cabin',
    'Económica': 'Economy',
    'Ejecutiva': 'Business',
    'Kilómetros': 'Kilometers',
    'Pasajeros': 'Passengers',
    'Tipo de carro': 'Vehicle type',
    'Gasolina': 'Gasoline',
    'Diésel': 'Diesel',
    'Híbrido': 'Hybrid',
    'Eléctrico': 'Electric',
    'Calcular la huella de mi viaje': 'Calculate my trip footprint',
    'Cotizar esta ruta': 'Quote this route',
    'Estimado con los factores públicos de emisión del Gobierno del Reino Unido (DEFRA), que incluyen el efecto de volar en altura y suman un 8 % a la distancia en línea recta. Sirve para comparar opciones, no es una medición exacta.': 'Estimated using UK Government (DEFRA) public emission factors, including radiative forcing at altitude and an 8% uplift to great-circle distance. For comparison purposes, not an exact measurement.',

    // Portal y Flujo Inicio
    'Tu portal de viajes corporativos': 'Your corporate travel portal',
    'Cada solicitud queda registrada, con su estado, su cotización y sus soportes. Tu equipo ve lo mismo que nosotros en tiempo real, en el computador y en el celular.': 'Every request is logged with its status, quote, and receipts. Your team sees the exact same updates in real time on desktop and mobile.',
    'Pide tu viaje en minutos': 'Request a trip in minutes',
    'Ruta, fechas y viajeros en un formulario. La solicitud llega a tu asesor al instante.': 'Route, dates, and travelers in one form. Your advisor receives it instantly.',
    'Aprueba la cotización con un clic': 'Approve quotes in one click',
    'Ves el detalle de tu cotización antes de aprobar.': 'Review every detail of your quote before approving.',
    'Sigue cada viaje paso a paso': 'Track every trip step by step',
    'Enviado, cotizado, aprobado, en gestión y finalizado: siempre sabes en qué va.': 'Submitted, quoted, approved, in progress, and completed — always transparent.',
    'Todo tu equipo en un tablero': 'Your whole team on one board',
    'Las solicitudes de todas tus áreas, ordenadas por estado.': 'Requests from every department, organized by status.',
    'De la solicitud a la factura, sin perder el hilo': 'From request to invoice, without losing track',
    'Solicitud enviada': 'Request sent',
    'Nos cuentas a dónde, cuándo y quién viaja.': 'Tell us where, when, and who is traveling.',
    'Cotización enviada': 'Quote sent',
    'Opciones claras con tarifas corporativas.': 'Clear options with corporate rates.',
    'Aprobada': 'Approved',
    'Apruebas desde tu portal, en un clic.': 'Approve from your portal in one click.',
    'En gestión': 'In progress',
    'Reservamos, emitimos y te acompañamos.': 'We book, issue tickets, and support you.',
    'Finalizada': 'Completed',
    'Factura y soportes contables listos.': 'Invoice and accounting receipts ready.',

    // Testimonios y Cierre
    'Lo que nuestros clientes dicen': 'What our clients say',
    '¿Ya viajaste con nosotros?': 'Already traveled with us?',
    'Cuéntanos cómo te fue. Tu opinión en Trustpilot nos ayuda a mejorar.': 'Tell us how it went. Your review on Trustpilot helps us improve.',
    '¿Hablamos de los viajes de tu empresa?': "Let's talk about your company's travel",
    'Elige el día y la hora. Te explicamos cómo funciona y te preparamos una propuesta a la medida.': 'Pick a day and time. We will walk you through how it works and prepare a tailored proposal.',
    'Copiar': 'Copy',

    // Empresas
    'Agencia de viajes empresariales en Colombia': 'Corporate travel agency in Colombia',
    'Los viajes de tu empresa, organizados. Y convertidos en un beneficio para tu equipo.': 'Your company travel, organized. And turned into a benefit for your team.',
    'Organizamos los viajes de trabajo de tu equipo con trazabilidad. Sin costo y sin mínimos.': 'We organize your team’s business travel with full traceability. No upfront cost and no minimums.',
    'Solicitar propuesta': 'Request a proposal',
    'Reservamos con proveedores como': 'We book with leading providers such as',
    'Dos soluciones, juntas o por separado': 'Two solutions, together or separately',
    'Gestión de viajes': 'Travel management',
    'Bienestar empresarial': 'Employee wellness',
    'Todo lo que hacemos para tu empresa': 'Everything we do for your company',
    'Un beneficio de viajes para tu equipo y sus familias': 'A travel benefit for your team and their families',
    'Quiero el convenio sin costo': 'Get the free partnership',
    'Los viajes de tu comunidad también le dan cashback a tu empresa': 'Your community’s travel also earns cashback for your company',
    'Quiero un estimado para mi empresa': 'Get an estimate for my company',
    '¿Listo para organizar mejor los viajes de tu empresa?': 'Ready to streamline your company travel?',
    'Preguntas frecuentes': 'Frequently asked questions',

    // Médicos
    'Para médicos y clínicas con pacientes que viajan': 'For doctors and clinics with traveling patients',
    'Tu paciente viaja para tratarse contigo. Nosotros nos encargamos del viaje.': 'Your patient travels to see you. We take care of the trip.',
    'Somos el área de viajes de tu consulta. Coordinamos vuelos, hospedaje, traslados y asistencia de tus pacientes nacionales e internacionales, bajo tu marca. Tú ganas tiempo y tu servicio se vuelve más completo.': 'We act as your practice’s travel department — coordinating flights, hotels, transfers, and assistance for domestic and international patients under your brand.',
    'Registrarme como médico aliado': 'Join as a partner doctor',
    'Escribir por WhatsApp': 'Message on WhatsApp',
    'Tus pacientes ya van a viajar. Acompáñalos también en eso.': 'Your patients are already traveling. Support them along the way too.',
    'De su casa a tu consulta, y de vuelta': 'From their home to your clinic, and back',
    'Así funciona el Programa de Médicos Aliados': 'How the Partner Doctors Program works',
    'Pedir una cotización': 'Request a quote',
    'Tú atiendes. Nosotros nos encargamos del viaje.': 'You care for them. We handle the travel.',
    'Especialidades para las que está pensado el programa': 'Specialties designed for this program',
    'Lo que piensa tu paciente antes de viajar': 'What your patient thinks before traveling',
    'Cuando tu paciente viaja, tu prestigio también viaja': 'When your patient travels, your reputation travels too',
    'Hablemos del viaje de tus pacientes': "Let's talk about your patients' travel",

    // Eventos
    'Bodas en destino, conciertos y eventos': 'Destination weddings, concerts & events',
    'Tú solo vive el plan. Nosotros nos encargamos.': 'You enjoy the moment. We handle the logistics.',
    'Coordinamos el viaje de tu boda en destino, tu concierto o tu evento: vuelos, hospedaje y traslados de todo tu grupo y de tu staff, con el estado de cada solicitud a la vista y las mismas garantías que el resto de nuestros servicios.': 'We coordinate flights, hotels, and transfers for your destination wedding, concert, or event — including your guests and staff, with real-time tracking and written guarantees.',
    'Cotizar mi evento': 'Quote my event',
    'Cada uno sale de su ciudad. Todos llegan a tu evento.': 'Everyone departs from their city. Everyone arrives at your event.',
    'Elige tu plan': 'Choose your plan',
    'Cotizar este plan': 'Quote this plan',
    'Así de simple': 'As simple as this',
    'Cuéntanos tu evento': 'Tell us about your event',

    // Pie y modal Hablemos hoy
    'Logística de viajes para empresas, pacientes y eventos, gestionada de principio a fin.': 'End-to-end travel logistics for companies, patients, and events.',
    'Navegación': 'Navigation',
    'Centro Legal': 'Legal Center',
    'Contacto': 'Contact',
    'Entrar a mi portal': 'Log in to portal',
    'Pagar': 'Pay',
    '¿Cómo prefieres hablar con nosotros?': 'How would you like to reach us?',
    'Escribir por correo': 'Send an email',
    'Dejar mis datos': 'Leave my details',
    'Nombre y teléfono, y te contactamos.': 'Name and phone, and we will reach out.',

    // Modal de cotización
    'Cotización en preparación': 'Quote in progress',
    'Te enviaremos la respuesta lo más pronto posible': "We'll send your quote as soon as possible",
    'Déjanos tu correo electrónico o número de contacto para enviarte las mejores opciones y registrar tu solicitud en nuestro panel.': 'Leave your email or phone number so we can send you the best options and log your request in our panel.',
    'Nombre o empresa': 'Name or company',
    'Correo electrónico': 'Email address',
    'WhatsApp o teléfono': 'WhatsApp or phone',
    'Solicitar mi cotización': 'Request my quote',
    '¡Listo! Ya recibimos tu solicitud': 'Done! We received your request',
    'Listo, volver a la página': 'Done, return to page',
    '¿Es urgente? Escribir por WhatsApp': 'Urgent? Message us on WhatsApp',
    'Referencia': 'Reference',
    'Solicitud': 'Request',
  };

  // Guarda el texto original en español en cada nodo la primera vez
  const originals = new WeakMap();
  const norm = s => s.replace(/\u00ad/g, '').replace(/\s+/g, ' ').trim();

  function translateTextNodes(root, toEn) {
    // Primero titulares .split (guardamos su HTML/texto limpio antes o traducimos bloque)
    root.querySelectorAll('.split').forEach(el => {
      if (!originals.has(el)) originals.set(el, el.innerHTML);
      if (!toEn) {
        el.innerHTML = originals.get(el);
        return;
      }
      const txt = norm(el.textContent);
      if (EN[txt]) {
        // Si tiene .hl, mantenemos el acento en la última parte si es posible
        const hl = el.querySelector('.hl');
        if (hl) {
          const parts = EN[txt].split(/(?<=\.)\s+|(?=\s+into benefits$)|(?=\s+interest-free$)/);
          if (parts.length === 2) {
            el.innerHTML = `${parts[0]} <span class="hl">${parts[1].trim()}</span>`;
            return;
          }
        }
        el.textContent = EN[txt];
      }
    });

    // Nodos de texto normales (evitando .split ya procesados, scripts, styles)
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(n) {
        const p = n.parentElement;
        if (!p || p.closest('script,style,.split,.lp,.sys-screen,.mob')) return NodeFilter.FILTER_REJECT;
        return norm(n.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      }
    });
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(n => {
      if (!originals.has(n)) originals.set(n, n.nodeValue);
      const orig = originals.get(n);
      const key = norm(orig);
      if (toEn && EN[key]) {
        const lead = orig.match(/^\s*/)[0], trail = orig.match(/\s*$/)[0];
        n.nodeValue = lead + EN[key] + trail;
      } else if (!toEn) {
        n.nodeValue = orig;
      }
    });

    // Placeholders
    root.querySelectorAll('input[placeholder]').forEach(inp => {
      if (!originals.has(inp)) originals.set(inp, inp.placeholder);
      const orig = originals.get(inp);
      inp.placeholder = toEn && EN[orig] ? EN[orig] : orig;
    });
  }

  function setVideoTrack(lang) {
    const v = document.querySelector('.video-el');
    if (!v || !v.textTracks) return;
    [...v.textTracks].forEach(t => {
      t.mode = t.language === lang ? 'showing' : 'disabled';
    });
  }

  function applyLang(lang) {
    const toEn = lang === 'en';
    document.documentElement.lang = lang;
    try { localStorage.setItem(KEY, lang); } catch {}
    translateTextNodes(document.body, toEn);
    document.querySelectorAll('[data-lang-toggle]').forEach(btn => {
      const sp = btn.querySelector('span');
      if (sp) sp.textContent = toEn ? 'English' : 'Español';
      btn.setAttribute('aria-label', toEn ? 'Switch language to Spanish' : 'Cambiar idioma a inglés');
    });
    setVideoTrack(lang);
    if (window.listo) window.listo();
  }

  // Botón en menú móvil también
  const navLinks = document.querySelector('.nav-links');
  if (navLinks && !navLinks.querySelector('[data-lang-toggle]')) {
    const mobBtn = document.createElement('button');
    mobBtn.type = 'button';
    mobBtn.className = 'btn btn-ghost m-only lang';
    mobBtn.setAttribute('data-lang-toggle', '');
    mobBtn.innerHTML = '<span>Español</span>';
    navLinks.appendChild(mobBtn);
  }

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-lang-toggle]');
    if (!btn) return;
    const next = document.documentElement.lang === 'en' ? 'es' : 'en';
    applyLang(next);
  });

  // Traduce también el modal cuando se abra si el idioma activo es EN
  const origOpen = window.CSQuote && window.CSQuote.open;
  if (origOpen) {
    window.CSQuote.open = function(cfg) {
      origOpen.call(this, cfg);
      if (document.documentElement.lang === 'en') {
        const m = document.getElementById('quoteModal');
        if (m) translateTextNodes(m, true);
      }
    };
  }

  // Aplicar preferencia guardada al cargar (esperando un tick para que .split ya haya corrido)
  let saved = 'es';
  try { saved = localStorage.getItem(KEY) || 'es'; } catch {}
  if (saved === 'en') {
    applyLang('en');
  }
})();

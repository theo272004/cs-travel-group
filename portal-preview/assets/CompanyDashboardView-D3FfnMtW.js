import{ak as i,al as o,am as c,an as l,ao as d,ap as p,T as u,c as v,e as t,aq as m,ar as g,as as y,at as f,au as h,av as b,aw as S}from"./index-CIoCc3HP.js";import{r as C}from"./referralService-BFP1KMU-.js";import{c as w}from"./codeService-Cc2I51yL.js";import{S as T}from"./StatusBadge-DVU-j1Es.js";import{g as $}from"./greeting-xDkM479h.js";const E={async render(){const s=u.getCompanyId();let e=null;try{s&&(e=await v.getById(s))}catch{e=null}if(!e)return`
        <div class="page-header">
          <div>
            <h1 class="page-title">Bienvenido a CS Travel Group</h1>
            <p class="page-subtitle"><span class="chip">Cuenta de empresa</span></p>
          </div>
        </div>
        <section class="panel" style="text-align:center; padding:48px 24px;">
          <h2 class="panel__title" style="justify-content:center;">Tu cuenta aún no está vinculada a una empresa</h2>
          <p class="muted" style="max-width:460px; margin:10px auto 22px;">
            Un asesor de CS Travel Group debe asociar tu cuenta a tu empresa para activar tu panel.
            Si crees que es un error, contáctanos y lo resolvemos enseguida.
          </p>
          <div style="display:flex; gap:10px; justify-content:center; flex-wrap:wrap;">
            <a class="btn btn--primary" href="https://wa.me/573146103599?text=${encodeURIComponent("Hola CS Travel Group, mi cuenta de empresa no está vinculada y no puedo ver mi panel.")}" target="_blank" rel="noopener noreferrer">Escribir a CS Travel Group</a>
            <button type="button" class="btn btn--ghost" data-action="logout">Cerrar sesión</button>
          </div>
        </section>
      `;let a=[];try{a=await C.getByCompany(e.id)}catch{a=[]}let r=[];try{r=await w.getByOwner("company",e.id)}catch{r=[]}return`
      <!-- Encabezado: saludo, nombre y estado de la empresa. -->
      <div class="page-header">
        <div>
          <h1 class="page-title"><span class="page-title__greet">${$()},</span> ${t(e.name)}</h1>
          <p class="page-subtitle">
            ${T(e.status)}
            <span class="chip">Alianza: ${t(e.sharedCode)}</span>
            <span class="chip chip--level">Nivel 1 · Directivo ${m("empresa-niveles")}</span>
          </p>
        </div>
        <!-- Acciones del header retiradas: el botón flotante "+" (abajo a la
             derecha) ya crea solicitudes. "Servicios y solicitudes" sigue OCULTO
             (add-on fuera de cotización: Aportes Empresariales, Seguros, Talleres);
             para reactivarlo, agrega \${renderServicesDrawerTrigger()} aquí. -->
      </div>

      <!-- Módulo 1: Analítica de retornos (protagonista). Números reales: la
           operación propia (company) + el programa de referidos (refs manuales). -->
      ${g(a,e)}

      <!-- Módulo 2: Tracking en vivo de clientes referidos (reales). -->
      ${y(a)}

      <!-- Módulos 4+5: beneficios e incentivos lado a lado. -->
      <div class="av-mid-grid">
        ${f(e.sharedCode,r)}
        ${h(a)}
      </div>

      <!-- El nivel de convenio ahora vive en el encabezado (chip "Nivel 1" con "?"). -->

      <!-- Módulo 6: soporte CST + enlace de referidos (igual que médicos). -->
      ${b(e)}

      <!-- El pago NO va en el dashboard: la empresa gana retorno, no paga. El
           pago aparece de forma contextual cuando hay un viaje corporativo
           propio que liquidar (cotización directa del drawer). -->

      <!-- Módulo 3: drawer de servicios y cotización directa. -->
      ${S()}
    `},async afterRender(){i(),o(),c(),l(),d(),p()}};export{E as CompanyDashboardView};

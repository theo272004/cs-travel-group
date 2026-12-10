import{f as _,e as a,l as h,a as T,T as I,r as w,o as x}from"./index-CIoCc3HP.js";import{S,s as j}from"./StatusBadge-DVU-j1Es.js";import{renderStatusChart as q}from"./DoctorDashboardView-CtmSQgMd.js";import"./codeService-Cc2I51yL.js";import"./referralService-BFP1KMU-.js";import"./feedback-D8MccAI0.js";import"./greeting-xDkM479h.js";import"./payLink-D1tvtBC5.js";import"./ConfirmDialog-Budl7xlM.js";const z={"solicitud enviada":["wait","CS Travel Group prepara tu cotización"],"cotizacion enviada":["action","Te toca: aprobar la cotización"],aprobada:["action","Te toca: pagar para confirmar"],"en gestion":["wait","CS Travel Group gestiona tu viaje"]};function M(t,s){const e=z[t.status],d=Number(t.estimatedCost)>0?_(t.estimatedCost):"Por cotizar";return`
    <a href="${a(s)}/${a(t.id)}" class="request-card">
      <div class="request-card__top">
        <span class="request-card__code">${a(t.requestCode)}</span>
        ${S(t.status)}
      </div>

      <h3 class="request-card__route">
        ${a(t.origin)} <span class="arrow">→</span> ${a(t.destination)}
      </h3>

      <div class="request-card__meta">
        <span>${h("calendar")} ${T(t.travelDate)}</span>
        <span>${h("users")} ${a(t.peopleCount)}</span>
        <span>${h("seat")} ${a(t.travelClass==="ejecutiva"?"Ejecutiva":"Turista")}</span>
      </div>

      <div class="request-card__cost">
        <span class="request-card__cost-label">Costo estimado</span>
        <span class="request-card__cost-value">${d}</span>
      </div>
      ${e?`<p class="request-card__next request-card__next--${a(e[0])}">${e[1]}</p>`:""}
    </a>
  `}let i=[],n=1;const b=8,B={vuelo:"Vuelo",hotel:"Hotel",tour:"Tour",paquete:"Paquete","paquete completo":"Paquete",traslado:"Traslado",sim:"SIM",evento:"Evento",otro:"Otro"},A=t=>t?t.charAt(0).toUpperCase()+t.slice(1):"",R=t=>String(t||"").split(/[,\s]+/).map(s=>s.trim()).filter(Boolean).map(s=>B[s]||A(s)).join(", ")||"Paquete";function H(t){return t.length?`
    <div class="table-wrapper">
      <table class="data-table">
        <thead>
          <tr>
            <th>Código</th>
            <th>Tipo</th>
            <th>Ruta</th>
            <th>Fecha</th>
            <th>Personas</th>
            <th>Estado</th>
            <th class="text-right">Costo est.</th>
            <th>Ahorro</th>
          </tr>
        </thead>
        <tbody>${t.map(e=>`
    <tr class="clickable-row" data-href="#/company/requests/${a(e.id)}">
      <td><strong>${a(e.requestCode)}</strong></td>
      <td>${a(R(e.requestType))}</td>
      <td class="muted">${a(e.origin)} → ${a(e.destination)}</td>
      <td>${T(e.travelDate)}</td>
      <td>${a(String(e.peopleCount))}</td>
      <td>${S(e.status)}</td>
      <td class="text-right"><strong>${Number(e.estimatedCost)>0?_(e.estimatedCost):'<span class="muted">Por cotizar</span>'}</strong></td>
      <td class="text-green">${Number(e.estimatedSavings)>0?_(e.estimatedSavings):'<span class="muted">—</span>'}</td>
    </tr>
  `).join("")}</tbody>
      </table>
    </div>
    <div class="request-cards">${t.map(e=>M(e,"#/company/requests")).join("")}</div>
  `:i.length?'<div class="empty-block"><strong>Ningún resultado con estos filtros</strong><span>Prueba con otra búsqueda o</span><button type="button" class="btn btn--ghost btn--sm" data-clear-filters>Limpiar filtros</button></div>':'<div class="empty-block"><strong>Aún no has pedido viajes</strong><span>Cuéntanos a dónde va tu equipo y te enviamos la cotización.</span><button type="button" class="btn btn--primary btn--sm" data-action="open-quick-create">Crear mi primera solicitud</button></div>'}const Z={async render(){const t=I.getCompanyId();i=await w.getByCompany(t),n=1;const s=i.filter(c=>c.status==="solicitud enviada").length,e=i.filter(c=>!["finalizada","cancelada"].includes(c.status)).length,d=i.length,p=x.map(c=>`<option value="${a(c)}">${j(c)}</option>`).join("");return`
      <!-- Hero -->
      <div class="cr-page-hero">
        <div class="cr-page-hero__left">
          <h1 class="page-title">Mis solicitudes</h1>
          <p class="page-subtitle">Consulta y gestiona el estado de tus viajes corporativos.</p>
        </div>
        <div class="cr-page-hero__kpis">
          <div class="cr-kpi">
            <strong>${d}</strong>
            <span>Total</span>
          </div>
          <div class="cr-kpi cr-kpi--sep">
            <strong class="cr-kpi--amber">${s}</strong>
            <span>Pendientes</span>
          </div>
          <div class="cr-kpi cr-kpi--sep">
            <strong class="cr-kpi--blue">${e}</strong>
            <span>Activas</span>
          </div>
        </div>
      </div>

      <!-- Gráfico "por estado" (igual que en Mis casos del médico). -->
      <section class="doctor-status-floating cases-status">
        <div class="doctor-status-floating__head">
          <h2 class="panel__title">Mis solicitudes por estado</h2>
          <span class="muted" id="cr-status-total">${i.length} en total</span>
        </div>
        <div id="cr-status-chart">${q(i,{label:"Solicitudes"})}</div>
      </section>

      <!-- Tabla -->
      <section class="panel cr-table-panel">
        <div class="table-toolbar">
          <input id="cr-search" class="form__input table-toolbar__search" type="search"
            placeholder="Buscar código, origen, destino..." />
          <select id="cr-status" class="form__input table-toolbar__select">
            <option value="todas">Estado: todos</option>
            ${p}
          </select>
          <select id="cr-type" class="form__input table-toolbar__select">
            <option value="todos">Tipo: todos</option>
            ${Object.entries(B).map(([c,u])=>`<option value="${a(c)}">${u}</option>`).join("")}
          </select>
          <div class="table-toolbar__spacer"></div>
          <span class="table-toolbar__count" id="cr-count"></span>
          <div class="decision-pager" id="cr-pager" hidden>
            <button type="button" class="decision-pager__btn" id="cr-prev">‹</button>
            <span id="cr-page-lbl">1 de 1</span>
            <button type="button" class="decision-pager__btn" id="cr-next">›</button>
          </div>
        </div>
        <div id="cr-table"></div>
      </section>
    `},async afterRender(){const t=document.getElementById("cr-search"),s=document.getElementById("cr-status"),e=document.getElementById("cr-type"),d=document.getElementById("cr-count"),p=document.getElementById("cr-table"),c=document.getElementById("cr-pager"),u=document.getElementById("cr-prev"),$=document.getElementById("cr-next"),k=document.getElementById("cr-page-lbl");let f=!1;function r({resetPage:m=!1}={}){const g=t.value.trim().toLowerCase(),y=s.value,E=e.value;let l=i.filter(o=>{const P=[o.requestCode,o.origin,o.destination,o.requestType].join(" ").toLowerCase();return(!g||P.includes(g))&&(y==="todas"||o.status===y)&&(E==="todos"||String(o.requestType||"").includes(E))});m&&(n=1);const v=Math.max(1,Math.ceil(l.length/b));n=Math.min(n,v);const L=l.slice((n-1)*b,n*b);if(d.textContent=`${l.length} de ${i.length} solicitud(es)`,p.innerHTML=H(L),p.querySelectorAll(".clickable-row[data-href]").forEach(o=>{o.addEventListener("click",()=>{window.location.hash=o.dataset.href})}),f){const o=document.getElementById("cr-status-chart");o&&(o.innerHTML=q(l,{animate:!1,label:"Solicitudes"}))}const C=document.getElementById("cr-status-total");C&&(C.textContent=l.length===i.length?`${i.length} en total`:`${l.length} de ${i.length}`),c.hidden=v<=1,k.textContent=`${n} de ${v}`,u.disabled=n<=1,$.disabled=n>=v}t.addEventListener("input",()=>r({resetPage:!0})),s.addEventListener("change",()=>r({resetPage:!0})),e.addEventListener("change",()=>r({resetPage:!0})),u.addEventListener("click",()=>{n>1&&(n--,r())}),$.addEventListener("click",()=>{n++,r()}),p.addEventListener("click",m=>{m.target.closest("[data-clear-filters]")&&(t.value="",s.value="",e.value="",[s,e].forEach(g=>g.dispatchEvent(new Event("change",{bubbles:!0}))),r({resetPage:!0}))}),r({resetPage:!0}),f=!0}};export{Z as CompanyRequestsView};

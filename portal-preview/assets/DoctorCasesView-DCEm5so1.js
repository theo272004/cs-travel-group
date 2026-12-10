import{e,q as f,a as S,f as T,T as w,d as A,m as E,M as N}from"./index-CIoCc3HP.js";import{S as B,s as z}from"./StatusBadge-DVU-j1Es.js";import{renderStatusChart as I}from"./DoctorDashboardView-CtmSQgMd.js";import"./codeService-Cc2I51yL.js";import"./referralService-BFP1KMU-.js";import"./feedback-D8MccAI0.js";import"./greeting-xDkM479h.js";import"./payLink-D1tvtBC5.js";import"./ConfirmDialog-Budl7xlM.js";const x=[{bg:"rgba(29,111,216,0.12)",color:"#1456a0"},{bg:"rgba(0, 88, 193, 0.14)",color:"#0058c1"},{bg:"rgba(240,185,15,0.18)",color:"#b8870f"},{bg:"rgba(214,69,61,0.12)",color:"#c0392d"},{bg:"rgba(124,92,214,0.14)",color:"#7c5cd6"},{bg:"rgba(20,168,184,0.14)",color:"#0e8694"}];function V(a){let s=0;for(let n=0;n<a.length;n+=1)s=s*31+a.charCodeAt(n)|0;return x[Math.abs(s)%x.length]}function D(a){return a.split(/\s+/).filter(Boolean).slice(0,2).map(s=>{var n;return((n=s[0])==null?void 0:n.toUpperCase())||""}).join("")||"·"}function H(a,{detailBase:s,showDoctor:n=!1,doctorsMap:d={}}={}){if(!a||a.length===0)return'<p class="empty-state">No hay casos médicos para mostrar.</p>';const c=a.map(t=>{const r=n?`<td>${e(d[t.doctorId]||"Médico #"+t.doctorId)}</td>`:"",u=t.patientName||(f(t)?"Solicitud interna":"—"),v=V(u),h=`
        <span class="patient-avatar" style="background:${e(v.bg)};color:${e(v.color)}">
          ${e(D(u))}
        </span>`,p=f(t)?' <span class="tag-internal">Interna</span>':"";return`
        <tr class="clickable-row" data-href="${e(s)}/${e(t.id)}">
          <td><strong>${e(t.caseCode)}</strong></td>
          ${r}
          <td>
            <div class="patient-cell">
              ${h}
              <div>
                <strong>${e(u)}${p}</strong>
                <span class="muted-block">${e(t.procedure)}</span>
              </div>
            </div>
          </td>
          <td>${e(t.origin)} → ${e(t.destination)}</td>
          <td>${S(t.travelDate)}</td>
          <td>${B(t.status)}</td>
          <td><strong>${T(t.finalPatientValue)}</strong></td>
        </tr>
      `}).join("");return`
    <div class="table-wrapper">
      <table class="data-table">
        <thead>
          <tr>
            <th>Código</th>
            ${n?"<th>Médico</th>":""}
            <th>Paciente / Procedimiento</th>
            <th>Ruta</th>
            <th>Fecha</th>
            <th>Estado</th>
            <th>Valor final</th>
          </tr>
        </thead>
        <tbody>${c}</tbody>
      </table>
    </div>
    <div class="case-cards">${a.map(t=>G(t,s,n?d[t.doctorId]:"")).join("")}</div>
  `}const R={"solicitud enviada":["wait","CS Travel Group prepara la cotización"],aprobada:["action","Te toca: pagar para poner en marcha el viaje"],"en gestion":["wait","CS Travel Group gestiona el viaje"]};function G(a,s,n){const d=a.patientName||(f(a)?"Solicitud interna":"—");let c=R[a.status];a.status==="cotizacion enviada"&&(c=(a.doctorMargin||0)>0?["wait","Esperando que el paciente apruebe"]:["action","Te toca: fijar tu margen"]);const t=Number(a.finalPatientValue)>0?T(a.finalPatientValue):"Por cotizar";return`
    <a href="${e(s)}/${e(a.id)}" class="request-card case-card">
      <div class="request-card__top">
        <span class="request-card__code">${e(a.caseCode)}</span>
        ${B(a.status)}
      </div>
      <h3 class="request-card__route">${e(d)}</h3>
      <p class="case-card__proc">${e(a.procedure||"")}${n?` · ${e(n)}`:""}</p>
      <div class="request-card__meta">
        <span>${e(a.origin||"")} → ${e(a.destination||"")}</span>
        <span>${S(a.travelDate)}</span>
      </div>
      <div class="request-card__cost">
        <span class="request-card__cost-label">Valor final</span>
        <span class="request-card__cost-value">${t}</span>
      </div>
      ${c?`<p class="request-card__next request-card__next--${e(c[0])}">${c[1]}</p>`:""}
    </a>`}const F=(a,s)=>a===s?`${s} en total`:`${a} de ${s}`,_={cases:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 7h8"/><path d="M8 11h8"/><path d="M8 15h5"/></svg>',active:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-3.86 3.58-7 8-7s8 3.14 8 7"/></svg>',hourglass:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/></svg>'},$=5;let l=[],o=1;const aa={async render(){const a=w.getDoctorId(),[s,n]=await Promise.all([A.getById(a),E.getByDoctor(a)]);l=n;const d=E.getActive(l),c=l.filter(r=>r.status==="cotizacion enviada").length,t='<option value="todos">Estado: todos</option>'+N.map(r=>`<option value="${e(r)}">${z(r)}</option>`).join("");return`
      <div class="page-header">
        <div>
          <h1 class="page-title">Mis casos médicos</h1>
          <p class="page-subtitle">Consulta tus pacientes, ajusta cotizaciones y revisa el rendimiento de cada caso.</p>
        </div>
        <button type="button" class="btn btn--primary" data-action="open-quick-create">+ Nuevo caso</button>
      </div>

      <section class="cases-hero">
        <div class="cases-hero__kpis">
          <article class="cases-kpi-card">
            <div class="cases-kpi-card__icon" aria-hidden="true">${_.cases}</div>
            <div class="cases-kpi-card__body">
              <span>Total casos</span>
              <strong>${l.length}</strong>
              <small>Registrados en tu portal</small>
            </div>
          </article>
          <article class="cases-kpi-card">
            <div class="cases-kpi-card__icon" aria-hidden="true">${_.active}</div>
            <div class="cases-kpi-card__body">
              <span>Casos activos</span>
              <strong>${d.length}</strong>
              <small>Hoy en gestión</small>
            </div>
          </article>
          <article class="cases-kpi-card cases-kpi-card--alert">
            <div class="cases-kpi-card__icon" aria-hidden="true">${_.hourglass}</div>
            <div class="cases-kpi-card__body">
              <span>Esperando decisión</span>
              <strong>${c}</strong>
              <small>Cotizaciones por revisar</small>
            </div>
          </article>
        </div>
      </section>

      <section class="doctor-status-floating cases-status">
        <div class="doctor-status-floating__head">
          <h2 class="panel__title">Mis casos por estado</h2>
          <span class="muted" id="cases-status-total">${l.length} en total</span>
        </div>
        <div id="cases-status-chart">${I(l)}</div>
      </section>

      <section class="panel cases-table-panel">
        <div class="table-toolbar">
          <input id="case-search" class="form__input table-toolbar__search" type="search"
            placeholder="Buscar código, paciente o destino..." />
          <select id="status-filter" class="form__input table-toolbar__select">${t}</select>
          <div class="table-toolbar__spacer"></div>
          <span class="table-toolbar__count" id="cases-count"></span>
          <div class="decision-pager" id="cases-pager" hidden>
            <button type="button" class="decision-pager__btn" id="cases-prev" aria-label="Página anterior">‹</button>
            <span class="decision-pager__label">Página <strong id="cases-page-current">1</strong> de <span id="cases-page-total">1</span></span>
            <button type="button" class="decision-pager__btn" id="cases-next" aria-label="Página siguiente">›</button>
          </div>
        </div>
        <div id="cases-table"></div>
      </section>
    `},async afterRender(){const a=document.getElementById("status-filter"),s=document.getElementById("case-search"),n=document.getElementById("cases-table"),d=document.getElementById("cases-count"),c=document.getElementById("cases-pager"),t=document.getElementById("cases-prev"),r=document.getElementById("cases-next"),u=document.getElementById("cases-page-current"),v=document.getElementById("cases-page-total");let h=!1;const p=({resetPage:P=!1}={})=>{const m=s.value.trim().toLowerCase(),y=a.value,g=l.filter(i=>{const q=[i.caseCode,i.patientName,i.procedure,i.origin,i.destination].join(" ").toLowerCase(),L=!m||q.includes(m),j=y==="todos"||i.status===y;return L&&j}),b=Math.max(1,Math.ceil(g.length/$));P&&(o=1),o=Math.min(o,b);const C=(o-1)*$,M=g.slice(C,C+$);if(d.textContent=`${g.length} de ${l.length} caso(s)`,n.innerHTML=H(M,{detailBase:"#/doctor/cases"}),h){const i=document.getElementById("cases-status-chart");i&&(i.innerHTML=I(g,{animate:!1}))}const k=document.getElementById("cases-status-total");k&&(k.textContent=F(g.length,l.length)),c.hidden=b<=1,u.textContent=String(o),v.textContent=String(b),t.disabled=o<=1,r.disabled=o>=b};s.addEventListener("input",()=>p({resetPage:!0})),a.addEventListener("change",()=>p({resetPage:!0})),t.addEventListener("click",()=>{o>1&&(o-=1,p())}),r.addEventListener("click",()=>{o+=1,p()}),p({resetPage:!0}),h=!0}};export{aa as DoctorCasesView};

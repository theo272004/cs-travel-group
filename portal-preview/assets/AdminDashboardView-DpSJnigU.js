import{c as G,r as T,d as O,m as q,u as X,f as m,e as c,C as Y,S as Z,a as C}from"./index-CIoCc3HP.js";import{R as ee}from"./RequestTable-DdSlx87c.js";import{S}from"./StatusBadge-DVU-j1Es.js";import{o as z}from"./Drawer-sRguWB-g.js";import{g as te}from"./greeting-xDkM479h.js";function s(e,t){const i=t===0||t?String(t):"";return i?`<div><dt>${c(e)}</dt><dd>${c(i)}</dd></div>`:""}function k(e){return`<div class="drawer-summary__group">${c(e)}</div>`}function ae(e,t){const i=[e.travelDate?C(e.travelDate):"",e.returnDate?"→ "+C(e.returnDate):""].filter(Boolean).join(" ");return`
    <div class="drawer-summary">
      <div class="drawer-summary__badges">
        ${S(e.status)}
        ${t!=null&&t.stage?`<span class="drawer-summary__stage" style="color:${H[t.stage]||"#667386"}">${c(t.stage)}</span>`:""}
      </div>
      <dl class="drawer-summary__list">
        ${s("Código",e.requestCode)}
        ${s("Empresa",t==null?void 0:t.who)}
        ${s("Tipo de solicitud",e.requestType)}
        ${s("Ruta",`${e.origin||""} → ${e.destination||""}`)}
        ${s("Fechas",i)}
        ${s("Personas",e.peopleCount)}
        ${s("Clase",e.travelClass==="ejecutiva"?"Ejecutiva / Business":e.travelClass?"Turista":"")}
        ${s("Viajero principal",e.fullName)}
        ${s("Documento",e.documentNumber)}
        ${s("Nacionalidad",e.nationality)}
        ${e.estimatedCost||e.estimatedSavings||e.estimatedReturn?k("Costos y beneficios"):""}
        ${e.estimatedCost?`<div><dt>Costo estimado</dt><dd><strong>${m(e.estimatedCost)}</strong></dd></div>`:""}
        ${e.estimatedSavings?`<div><dt>Ahorro estimado</dt><dd class="text-green">${m(e.estimatedSavings)}</dd></div>`:""}
        ${e.estimatedReturn?`<div><dt>Retorno estimado</dt><dd class="text-amber">${m(e.estimatedReturn)}</dd></div>`:""}
        ${e.quoteDetails||e.clientNotes||e.observations?k("Detalle y notas"):""}
        ${s("Detalle de cotización",e.quoteDetails)}
        ${s("Notas de CS Travel Group",e.clientNotes)}
        ${s("Observaciones",e.observations)}
      </dl>
    </div>`}function ie(e,t){const i=[e.travelDate?C(e.travelDate):"",e.returnDate?"→ "+C(e.returnDate):""].filter(Boolean).join(" "),n=e.caseKind==="interna";return`
    <div class="drawer-summary">
      <div class="drawer-summary__badges">
        ${S(e.status)}
        ${n?'<span class="tag-internal">Interna</span>':""}
        ${t!=null&&t.stage?`<span class="drawer-summary__stage" style="color:${H[t.stage]||"#667386"}">${c(t.stage)}</span>`:""}
      </div>
      <dl class="drawer-summary__list">
        ${s("Código",e.caseCode)}
        ${s("Clínica / médico",t==null?void 0:t.who)}
        ${s(n?"Referencia":"Paciente",e.patientName)}
        ${s("Procedimiento / motivo",e.procedure)}
        ${s("Ruta",`${e.origin||""} → ${e.destination||""}`)}
        ${s("Fechas",i)}
        ${s("Personas",e.peopleCount)}
        ${s("Nacionalidad",e.nationality)}
        ${e.finalPatientValue||e.doctorMargin?k("Cotización"):""}
        ${e.finalPatientValue?`<div><dt>Valor final paciente</dt><dd><strong>${m(e.finalPatientValue)}</strong></dd></div>`:""}
        ${e.doctorMargin?`<div><dt>Margen del médico</dt><dd class="text-green">${m(e.doctorMargin)}</dd></div>`:""}
        ${e.quoteDetails||e.clientNotes||e.observations?k("Detalle y notas"):""}
        ${s("Detalle de cotización",e.quoteDetails)}
        ${s("Notas para el médico",e.clientNotes)}
        ${s("Observaciones",e.observations)}
      </dl>
    </div>`}async function se(e){if(!e)return;const t=String(e.href).includes("/requests/"),i=String(e.href).split("/").pop(),n={label:"Ir a operación →",onClick:()=>{window.location.hash=e.href}},r=`<div class="drawer-summary"><div class="drawer-summary__badges">${S(e.status)}</div>
    <dl class="drawer-summary__list">${s("Código",e.code)}${s(t?"Empresa":"Clínica / médico",e.who)}<div><dt>Cargando detalle…</dt><dd></dd></div></dl></div>`;z({title:e.code,bodyHtml:r,primary:n});try{const d=t?await T.getById(i):await q.getById(i);z({title:e.code,bodyHtml:t?ae(d,e):ie(d,e),primary:n})}catch{}}const P={"solicitud enviada":"Por cotizar","cotizacion enviada":"Por aprobar",aprobada:"Por pagar"},w=Object.keys(P),H={"Por cotizar":"#1d6fd8","Por aprobar":"#c77700","Por pagar":"#1a7f4b"},A=4,B=2,p={money:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v20"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7H14a3.5 3.5 0 0 1 0 7H6"/></svg>',inbox:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/></svg>',activity:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12h4l3-8 4 16 3-8h4"/></svg>',gift:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5C11 3 12 8 12 8s1-5 4.5-5a2.5 2.5 0 0 1 0 5"/></svg>',building:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="11" height="18" rx="1.5"/><path d="M15 9h4a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1h-4"/><path d="M8 7h3M8 11h3M8 15h3"/></svg>',medical:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M12 8v8M8 12h8"/></svg>',trend:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 17 9 11 13 15 21 7"/><polyline points="14 7 21 7 21 14"/></svg>',users:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>'};let f=[],b=0,V=[],F=[],R=[],h=0,U={};function v({label:e,value:t,hint:i,icon:n,accent:r="blue",highlight:d=!1,compact:l=!1,href:u="",trend:y=[28,38,32,46,40,56,52,68]}){const E=`<span class="doctor-kpi__spark" aria-hidden="true">${y.map($=>`<b style="height:${c($)}%"></b>`).join("")}</span>`,_=u?"a":"article",M=u?` href="${c(u)}"`:"",D=u?" doctor-kpi--clickable":"";return`
    <${_}${M} class="doctor-kpi doctor-kpi--${c(r)} ${d?"doctor-kpi--hero":""} ${l?"doctor-kpi--compact":""}${c(D)}">
      <div class="doctor-kpi__head">
        <span>${c(e)}</span>
        <i aria-hidden="true">${n}</i>
      </div>
      <strong>${c(t)}</strong>
      <div class="doctor-kpi__foot">
        <small>${c(i)}</small>
        ${E}
      </div>
    </${_}>
  `}function ne(e){const t={todo:0,process:0,closed:0};return e.forEach(i=>{const n=i.status;["solicitud enviada","caso enviado","en revision","en cotizacion"].includes(n)?t.todo+=1:["cotizacion enviada","aprobada","en gestion"].includes(n)?t.process+=1:t.closed+=1}),Z({segments:[{label:"Por atender",value:t.todo,color:"#FFD21F"},{label:"En proceso",value:t.process,color:"#3B75AB"},{label:"Cerradas",value:t.closed,color:"#032042"}],centerValue:String(e.length),centerLabel:"Operaciones",formatValue:i=>String(i)})}function oe(e){if(!e)return;const t=e.querySelectorAll(".column-chart__col:not(.column-chart__col--empty)");t.forEach(i=>{i.addEventListener("click",()=>{const n=i.classList.contains("is-active");t.forEach(r=>r.classList.remove("is-active","is-dimmed")),n||(i.classList.add("is-active"),t.forEach(r=>{r!==i&&r.classList.add("is-dimmed")}))})})}function re(e,t,i,n){var d,l;if(t<=1)return;const r=document.getElementById("admin-todo-pager");r&&(r.style.display="",r.innerHTML=`
    <button type="button" class="decision-pager__btn" id="${c(i)}" ${e===0?"disabled":""} aria-label="Anterior">‹</button>
    <span>${e+1} de ${t}</span>
    <button type="button" class="decision-pager__btn" id="${c(n)}" ${e>=t-1?"disabled":""} aria-label="Siguiente">›</button>
  `,(d=r.querySelector(`#${i}`))==null||d.addEventListener("click",()=>{b--,I()}),(l=r.querySelector(`#${n}`))==null||l.addEventListener("click",()=>{b++,I()}))}function K(){const e=document.querySelector(".content--admin-dashboard .doctor-main-grid > .panel:first-child"),t=document.querySelector(".content--admin-dashboard .doctor-main-grid > .panel:last-child");if(!e||!t)return;t.style.height="",t.offsetHeight;const i=e.getBoundingClientRect().height;i>0&&(t.style.height=i+"px")}function W(){requestAnimationFrame(()=>requestAnimationFrame(K))}function I(){const e=document.getElementById("admin-todo-wrap");if(!e)return;const t=b*A,i=f.slice(t,t+A),n=Math.max(1,Math.ceil(f.length/A)),r=i.length?i.map((l,u)=>`
        <div class="mini-list__item clickable-row" data-idx="${t+u}">
          <div>
            <span class="mini-list__code">${c(l.code)} <span style="color:${H[l.stage]||"#667386"};font-weight:700;font-size:.74rem">· ${c(l.stage||"")}</span></span>
            <span class="muted-block">${c(l.who)} · ${c(l.route)}</span>
          </div>
          ${S(l.status)}
        </div>
      `).join(""):'<p class="empty-state">Todo al día. Sin pendientes.</p>';e.innerHTML=`<div class="mini-list">${r}</div>`,e.querySelectorAll(".clickable-row[data-idx]").forEach(l=>{l.addEventListener("click",()=>se(f[Number(l.dataset.idx)]))});const d=document.getElementById("admin-todo-pager");d&&(d.style.display=n<=1?"none":""),re(b,n,"todo-prev","todo-next"),W()}function de(){const e=document.getElementById("admin-chart-wrap"),t=document.getElementById("admin-chart-title");if(!e)return;const i=[...V,...F];t&&(t.textContent="Ingreso CS Travel Group"),e.innerHTML=Y({data:i,formatValue:m,color:"#0757d6"}),oe(e);const n=document.getElementById("admin-chart-pager");n&&(n.style.display="none")}function N(){var d,l;const e=document.getElementById("admin-recent-wrap"),t=document.getElementById("admin-recent-pager");if(!e)return;const i=h*B,n=R.slice(i,i+B),r=Math.max(1,Math.ceil(R.length/B));if(e.innerHTML=ee(n,{detailBase:"#/admin/requests",showCompany:!0,companiesMap:U}),e.querySelectorAll(".clickable-row[data-href]").forEach(u=>{u.addEventListener("click",()=>{window.location.hash=u.getAttribute("data-href")})}),!!t){if(r<=1){t.style.display="none";return}t.style.display="",t.innerHTML=`
    <button type="button" class="decision-pager__btn" id="recent-prev" ${h===0?"disabled":""} aria-label="Anterior">‹</button>
    <span>${h+1} de ${r}</span>
    <button type="button" class="decision-pager__btn" id="recent-next" ${h>=r-1?"disabled":""} aria-label="Siguiente">›</button>
  `,(d=t.querySelector("#recent-prev"))==null||d.addEventListener("click",()=>{h--,N()}),(l=t.querySelector("#recent-next"))==null||l.addEventListener("click",()=>{h++,N()})}}const me={async render(){const[e,t,i,n,r,d,l]=await Promise.all([G.getMetrics(),G.getAll(),T.getAll(),O.getMetrics(),O.getAll(),q.getAll(),X.getAll()]),u=T.getActive(i),y=q.getActive(d),E=i.reduce((a,o)=>a+(o.csTravelMargin||0),0)+d.reduce((a,o)=>a+(o.csTravelMargin||0),0),_=e.totalSavings,M=t.filter(a=>a.status==="active").length,D=n.activeDoctors;f=[...i.filter(a=>w.includes(a.status)).map(a=>{var o;return{code:a.requestCode,who:((o=t.find(g=>g.id===a.companyId))==null?void 0:o.name)||"Empresa",route:`${a.origin} → ${a.destination}`,status:a.status,stage:P[a.status],href:`#/admin/requests/${a.id}`}}),...d.filter(a=>w.includes(a.status)).map(a=>{var o;return{code:a.caseCode,who:((o=r.find(g=>g.id===a.doctorId))==null?void 0:o.clinicName)||"Medico",route:a.patientName,status:a.status,stage:P[a.status],href:`#/admin/medical-cases/${a.id}`}})].sort((a,o)=>w.indexOf(a.status)-w.indexOf(o.status)),b=0,V=t.map(a=>({label:a.name,value:i.filter(o=>o.companyId===a.id).reduce((o,g)=>o+(g.csTravelMargin||0),0)})).filter(a=>a.value>0).sort((a,o)=>o.value-a.value),F=r.map(a=>({label:a.clinicName||a.name,value:d.filter(o=>o.doctorId===a.id).reduce((o,g)=>o+(g.csTravelMargin||0),0)})).filter(a=>a.value>0).sort((a,o)=>o.value-a.value),U=Object.fromEntries(t.map(a=>[a.id,a.name])),R=[...i].sort((a,o)=>new Date(o.createdAt)-new Date(a.createdAt)),h=0;const $=[...i,...d],J=["aprobada","en gestion","finalizada"],x=$.filter(a=>J.includes(a.status)).length,j=$.filter(a=>a.status==="cancelada").length,L=x+j,Q=L>0?Math.round(x/L*100):0;return`
      <div class="page-header">
        <div>
          <h1 class="page-title"><span class="page-title__greet">${te()},</span> CS Travel Group</h1>
          <p class="page-subtitle">Resumen operativo y financiero del sistema.</p>
        </div>
      </div>

      <section class="doctor-kpi-row doctor-kpi-row--primary" aria-label="Resumen financiero">
        ${v({label:"Ingreso CS Travel Group",value:m(E),hint:"Margen propio consolidado",icon:p.money,accent:"green",highlight:!0,trend:[22,28,26,34,42,48,56,64]})}
        ${v({label:"Por atender",value:String(f.length),hint:"Por cotizar, aprobar o pagar",icon:p.inbox,accent:"blue",trend:[18,22,26,32,38,44,50,58]})}
        ${v({label:"Operación activa",value:String(u.length+y.length),hint:`${u.length} solicitudes · ${y.length} casos`,icon:p.activity,accent:"violet",trend:[14,20,26,32,40,48,54,60]})}
        ${v({label:"Valor entregado",value:m(_),hint:"Ahorro generado a clientes",icon:p.gift,accent:"amber",trend:[30,28,34,32,38,40,44,42]})}
      </section>

      <section class="doctor-kpi-row doctor-kpi-row--secondary" aria-label="Aliados y usuarios">
        ${v({label:"Empresas activas",value:String(M),hint:`${t.length} en total`,icon:p.building,accent:"blue",compact:!0,trend:[20,26,30,28,34,40,44,48]})}
        ${v({label:"Médicos activos",value:String(D),hint:`${r.length} en total`,icon:p.medical,accent:"green",compact:!0,trend:[16,22,28,30,36,42,46,52]})}
        ${v({label:"Tasa de cierre",value:`${Q}%`,hint:`${x} ganadas · ${j} perdidas · ver no cerradas →`,icon:p.trend,accent:"violet",compact:!0,href:"#/admin/requests?status=cancelada",trend:[40,36,44,48,52,56,60,64]})}
        ${v({label:"Usuarios",value:String(l.length),hint:"Cuentas registradas",icon:p.users,accent:"amber",compact:!0,trend:[24,26,28,30,32,34,36,38]})}
      </section>

      <section class="doctor-main-grid">
        <div class="panel">
          <div class="panel__header">
            <div>
              <span class="section-label section-label--inline">Tu flujo de trabajo</span>
              <h2 class="panel__title">Cola de trabajo</h2>
            </div>
            <div class="decision-pager" id="admin-todo-pager" style="display:none"></div>
          </div>
          <div id="admin-todo-wrap"></div>
        </div>

        <div class="panel panel--chart panel--doctor-chart">
          <div class="panel__header">
            <h2 class="panel__title" id="admin-chart-title">Ingreso CS Travel Group por empresa</h2>
            <div class="decision-pager" id="admin-chart-pager"></div>
          </div>
          <div class="doctor-period-card__body">
            <div id="admin-chart-wrap"></div>
          </div>
        </div>
      </section>

      <section class="doctor-insights-grid doctor-insights-grid--compact">
        <div class="doctor-status-floating">
          <div class="doctor-status-floating__head">
            <h2 class="panel__title">Estado de la operación</h2>
            <span class="muted">${$.length} en total</span>
          </div>
          ${ne($)}
        </div>

        <div class="panel panel--dashboard-active panel--dashboard-active-compact">
          <div class="panel__header">
            <h2 class="panel__title">Solicitudes recientes</h2>
            <div class="decision-pager" id="admin-recent-pager" style="display:none"></div>
          </div>
          <div id="admin-recent-wrap"></div>
        </div>
      </section>
    `},async afterRender(){I(),de(),N(),W(),window.addEventListener("resize",K)}};export{me as AdminDashboardView};

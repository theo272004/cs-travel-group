import{a1 as R,w as g,e as r,ac as P,ad as f,a5 as B,ab as M}from"./index-CIoCc3HP.js";import{S as D}from"./StatusBadge-DVU-j1Es.js";import{a as _,r as I,c as k,b as m,e as c,T as w,d as L,g as q,p as b,m as H,f as F,h as z,i as V,j as S}from"./EventKit-DnG2gsLU.js";import"./csv-O1YX-rHC.js";import"./ConfirmDialog-Budl7xlM.js";import"./Drawer-sRguWB-g.js";const T={boda:"#5a9df0",promocion:"#0058c1",empresa:"#06244d",otro:"#9cc6ff"},E=[{key:"todos",label:"Todos"},{key:"boda",label:"Bodas"},{key:"promocion",label:"Promociones"},{key:"empresa",label:"Empresa"},{key:"otro",label:"Otros"}],x=[{key:"activos",label:"Activos"},{key:"borrador",label:"Borradores"},{key:"terminados",label:"Terminados"},{key:"todos",label:"Todos los estados"}],h={activos:e=>["abierto","cerrado","en_viaje"].includes(e.status),borrador:e=>e.status==="borrador",terminados:e=>["finalizado","cancelado"].includes(e.status),todos:()=>!0};let u=null;const i={type:"todos",status:"activos",q:""};function O({event:e,summary:t}){const l=B(e.type),n=t.totals,s=t.people,a=t.alerts.atrasadas30.length,d=t.alerts.saldosAFavor.length,p=t.nextMilestone;return`
    <a class="ev-pcard" href="#/admin/events/${r(e.id)}" style="--tone:${T[e.type]||T.otro}">
      <span class="ev-pcard__stripe" aria-hidden="true"></span>
      <div class="ev-pcard__top">
        <span class="ev-pcard__type">${c(w[e.type]||"calendar")}${r(l.label)}</span>
        ${D(e.status)}
      </div>
      <h3 class="ev-pcard__title">${r(e.title)}</h3>
      <p class="ev-pcard__host">${r(e.hostDisplayName||"")}</p>
      <p class="ev-pcard__meta">${c("pin")}${r(e.destination||"—")}<span>·</span>${c("calendar")}${r(F(e.startDate,e.endDate))}</p>
      <span class="ev-pcard__count">${c("hourglass")}${r(z(e))}</span>
      <div class="ev-pcard__bars">
        <div>
          <span class="ev-pcard__lbl">Confirmados <b>${s.confirmadas} / ${s.cupo||"—"}</b></span>
          <span class="ev-paycell__bar"><b style="--w:${Math.round(Math.min(1,s.cupo?s.confirmadas/s.cupo:0)*100)}%"></b></span>
        </div>
        <div>
          <span class="ev-pcard__lbl">Recaudo <b>${V(n.pctRecaudado)}</b></span>
          <span class="ev-paycell__bar"><b style="--w:${Math.round(Math.min(1,n.pctRecaudado)*100)}%"></b></span>
        </div>
      </div>
      <dl class="ev-pcard__nums">
        <div><dt>Recaudado</dt><dd>${m(n.recaudado)}</dd></div>
        <div><dt>Por recaudar</dt><dd>${m(n.porRecaudar)}</dd></div>
        <div><dt>Vencido</dt><dd class="${n.vencido>0?"ev-late":""}">${m(n.vencido)}</dd></div>
      </dl>
      <div class="ev-pcard__alerts">
        ${a?`<span class="ev-alert ev-alert--red">${c("alert")}${b(a,"cuenta","cuentas")} con más de 30 días de atraso</span>`:""}
        ${d?`<span class="ev-alert ev-alert--blue">${c("undo")}${b(d,"saldo","saldos")} a favor por reembolsar</span>`:""}
        ${t.alerts.metaBaja?`<span class="ev-alert ev-alert--amber">${c("flag")}Meta del ${r(S(t.alerts.metaBaja.date))} con recaudo bajo</span>`:""}
        ${!a&&!d&&!t.alerts.metaBaja?`<span class="ev-alert ev-alert--ok">${c("checkCircle")}Sin alertas${p?` · próxima meta ${r(S(p.date))}`:""}</span>`:""}
      </div>
      <span class="ev-pcard__open">Abrir evento ${c("arrowRight")}</span>
    </a>`}function U(e){const t=[];return e.forEach(({event:l,summary:n})=>{(n.milestones||[]).filter(s=>!s.vencida).slice(0,2).forEach(s=>t.push({event:l,m:s,next:n.nextMilestone}))}),t.sort((l,n)=>l.m.date.localeCompare(n.m.date)),t.length?`
    <ul class="ev-upcoming ev-rows">
      ${t.slice(0,8).map(({event:l,m:n,next:s})=>{const a=s&&s.key===n.key,d=a?s.falta:n.falta,p=a?s.cuentas:n.cuentas;return`
          <li>
            <a class="ev-upcoming__row" href="#/admin/events/${r(l.id)}?tab=dinero">
              <span class="ev-upcoming__date"><b>${r(q(n.date).day)}</b><small>${r(q(n.date).month)}</small></span>
              <span class="ev-upcoming__main"><strong>${r(l.title)}</strong><small>${r(n.label)} · ${n.daysLeft===0?"hoy":`en ${b(n.daysLeft,"día")}`}</small></span>
              <span class="ev-upcoming__amt"><b>${H(d)}</b><small>faltan en ${b(p,"cuenta")}</small></span>
            </a>
          </li>`}).join("")}
    </ul>`:L("Sin metas pendientes","Cuando haya eventos abiertos, aquí verás sus próximas metas.")}function W(){const e=i.q.trim().toLowerCase();if(e.length<2||!u)return"";const t=a=>String(a||"").normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase(),l=t(e),n=new Map(u.portfolio.map(a=>[String(a.event.id),a.event])),s=[];return u.accounts.forEach(a=>{if(a.kind==="anfitrion")return;const p=u.guests.filter(v=>P(v.accountId,a.id)).find(v=>t(f(v)).includes(l));(t(`${a.displayName} ${a.contactName} ${a.groupTag}`).includes(l)||p)&&s.push({a,person:p,event:n.get(String(a.eventId))})}),s.length?`
    <div class="ev-matches">
      <span class="ev-matches__title">Cuentas y personas</span>
      <ul class="ev-rows">
        ${s.slice(0,8).map(({a,person:d,event:p})=>`
          <li><a class="ev-acclist__row" href="#/admin/events/${r(a.eventId)}?tab=personas&cuenta=${r(a.id)}">
            <span class="ev-acclist__name"><strong>${r(d?f(d):a.displayName)}</strong><small>${r(d?`${a.displayName} · `:"")}${r(p?p.title:"")}</small></span>
            <span></span>
            <span class="ev-acclist__amt">${c("arrowRight")}</span>
          </a></li>`).join("")}
      </ul>
    </div>`:`<p class="ev-empty">Ninguna cuenta ni persona coincide con «${r(i.q)}».</p>`}function y(){const e=i.q.trim().toLowerCase(),t=u.portfolio.filter(({event:l})=>(i.type==="todos"||l.type===i.type)&&h[i.status](l)&&(!e||`${l.title} ${l.hostDisplayName} ${l.destination}`.toLowerCase().includes(e)));return`
    ${W()}
    ${t.length?`<div class="ev-pgrid ev-rows">${t.map(O).join("")}</div>`:L("No hay eventos con esos filtros","Cambia la plantilla o el estado.")}`}const G={async render(e){const[t,l,n]=await Promise.all([R.getPortfolio(),g.get("eventAccounts"),g.get("eventGuests")]);t.sort((o,$)=>String(o.event.startDate).localeCompare(String($.event.startDate))),u={portfolio:t,accounts:l,guests:n},i.type=E.some(o=>o.key===e.query.tipo)?e.query.tipo:"todos",i.status=h[e.query.estado]?e.query.estado:"activos",i.q="";const s=t.filter(({event:o})=>h.activos(o)),a=o=>s.reduce(($,N)=>$+o(N.summary),0),d=a(o=>o.people.confirmadas),p=a(o=>o.totals.recaudado),v=a(o=>o.totals.vencido),j=a(o=>o.totals.saldosAFavor),A=o=>t.filter(({event:$})=>o==="todos"||$.type===o).length,C=!!G.hasWizard;return`
      <div class="evp">
        <div class="qb-page-hero ev-phero">
          <div>
            <h1 class="page-title">Eventos</h1>
            <p class="page-subtitle">Bodas, promociones y viajes de empresa: cada invitado con su cuenta.</p>
          </div>
          <div class="qb-hero-kpis ev-hero-kpis" aria-label="Resumen de eventos activos">
            <div class="qb-hero-kpi"><strong>${k(s.length,"int")}</strong><span>Eventos activos</span></div>
            <div class="qb-hero-kpi qb-hero-kpi--sep"><strong>${k(d,"int")}</strong><span>Personas confirmadas</span></div>
            <div class="qb-hero-kpi qb-hero-kpi--sep"><strong>${r(m(p))}</strong><span>Recaudado</span></div>
            <div class="qb-hero-kpi qb-hero-kpi--sep ${v>0?"qb-hero-kpi--alert":""}"><strong>${r(m(v))}</strong><span>Vencido</span></div>
            <div class="qb-hero-kpi qb-hero-kpi--sep"><strong>${r(m(j))}</strong><span>Saldos a favor</span></div>
          </div>
        </div>

        <section class="ev-grid ev-grid--portfolio">
          <div class="panel ev-portfolio">
            <div class="ev-toolbar">
              <label class="ev-search">
                ${c("search")}
                <input type="search" class="form__input" id="ev-pf-q" placeholder="Buscar evento, cuenta o persona..." aria-label="Buscar" autocomplete="off" />
              </label>
              <div class="ev-chipbar ev-chipbar--inline" role="group" aria-label="Estado">
                ${x.map(o=>`<button type="button" class="ev-chipbtn ev-chipbtn--plain ${i.status===o.key?"is-active":""}" data-status="${r(o.key)}" aria-pressed="${i.status===o.key}">${r(o.label)}</button>`).join("")}
              </div>
              ${C?`<a class="btn btn--primary ev-toolbar__cta" href="#/admin/events/new">${c("plus")}Nuevo evento</a>`:""}
            </div>
            <div class="ev-chipbar" role="group" aria-label="Plantilla">
              ${E.map(o=>`<button type="button" class="ev-chipbtn ${i.type===o.key?"is-active":""}" data-type="${r(o.key)}" aria-pressed="${i.type===o.key}">${o.key!=="todos"?c(w[o.key]):""}${r(o.label)} <span>${A(o.key)}</span></button>`).join("")}
            </div>
            <div id="ev-pf-grid">${y()}</div>
          </div>
          <aside class="panel ev-upcoming-panel">
            <div class="panel__header"><h2 class="panel__title">Próximas metas</h2><span class="muted ev-small">De todos los eventos</span></div>
            ${U(s)}
          </aside>
        </section>
      </div>`},async afterRender(){const e=document.querySelector(".evp"),t=e.querySelector("#ev-pf-grid"),l=()=>{t.innerHTML=y(),t.classList.remove("is-swapping"),t.offsetWidth,t.classList.add("is-swapping")};e.querySelectorAll("[data-type]").forEach(s=>s.addEventListener("click",()=>{i.type=s.dataset.type,e.querySelectorAll("[data-type]").forEach(a=>{a.classList.toggle("is-active",a===s),a.setAttribute("aria-pressed",String(a===s))}),_({tipo:i.type}),l()})),e.querySelectorAll("[data-status]").forEach(s=>s.addEventListener("click",()=>{i.status=s.dataset.status,e.querySelectorAll("[data-status]").forEach(a=>{a.classList.toggle("is-active",a===s),a.setAttribute("aria-pressed",String(a===s))}),_({estado:i.status==="activos"?null:i.status}),l()}));let n=null;e.querySelector("#ev-pf-q").addEventListener("input",s=>{clearTimeout(n),n=setTimeout(()=>{i.q=s.target.value,t.innerHTML=y()},140)}),I(e)}};M({"#/admin/events":{version:1,title:"Eventos",intro:{que:"Todos los viajes de grupo: bodas, promociones de colegio y viajes de incentivo de empresas.",para:"Ver de un vistazo cómo va cada evento (confirmados, recaudo y alertas) y entrar a gestionarlo.",como:"Filtra por plantilla o estado, busca un evento, una cuenta o una persona, y toca una tarjeta para abrir el evento."},steps:[{sel:".ev-hero-kpis",title:"Resumen",text:"Eventos activos, personas confirmadas, lo recaudado, lo vencido y los saldos a favor por devolver."},{sel:".ev-portfolio .ev-toolbar",title:"Buscar y filtrar",text:"El buscador también encuentra cuentas y personas de cualquier evento."},{sel:".ev-pgrid",title:"Tarjetas de evento",text:"Confirmados frente al cupo, porcentaje de recaudo y las alertas: atrasos de más de 30 días, saldos a favor y metas con recaudo bajo."},{panel:"Próximas metas",title:"Próximas metas",text:"Las fechas que vienen en todos los eventos y cuánto falta para cumplirlas."}]}});export{G as AdminEventsView,T as TEMPLATE_TONE};

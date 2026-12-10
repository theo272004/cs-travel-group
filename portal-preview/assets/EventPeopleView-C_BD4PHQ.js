import{ae as O,e as l,ac as A,ad as F,aL as Q,a7 as C,a5 as K,aK as Y,aP as J,ab as X}from"./index-CIoCc3HP.js";import{v as Z,P as ee,Q as ae,w as te,x as se,y as oe,p as f,B as ne,e as g,a as _,D as ce,q as le,R as ie,E as re,G as q,d as T,S as U,I as V,m as b,U as S,V as de,H as R,j as H,l as pe}from"./EventKit-DnG2gsLU.js";import"./csv-O1YX-rHC.js";import"./StatusBadge-DVU-j1Es.js";import"./ConfirmDialog-Budl7xlM.js";import"./Drawer-sRguWB-g.js";const M=[{key:"todos",label:"Todos"},{key:"confirmadas",label:"Confirmadas"},{key:"sin_responder",label:"Sin responder"},{key:"atrasados",label:"Atrasados",tone:"is-alert"},{key:"por_vencer",label:"Por vencer",tone:"is-warn"},{key:"pagados",label:"Pagados"},{key:"no_asisten",label:"No asisten"},{key:"canceladas",label:"Canceladas"}],x={todos:()=>!0,confirmadas:e=>e.a.rsvp==="confirmada"&&e.yes>0,sin_responder:e=>q(e.a.rsvp),atrasados:e=>e.c&&e.c.status==="atrasado",por_vencer:e=>e.c&&e.c.status==="por_vencer",pagados:e=>e.c&&["pagado","cubierto","saldo_a_favor"].includes(e.c.status),no_asisten:e=>e.a.rsvp==="no_asiste",canceladas:e=>e.cancelled>0},h=e=>K(e.event.type).requiresDocs||e.guests.some(t=>t.docsOk===!0||t.docsOk===!1);function W(e){const t=new Map(e.packages.map(s=>[String(s.id),s]));return e.accounts.filter(s=>s.kind!=="anfitrion").map(s=>{const o=e.guests.filter(u=>A(u.accountId,s.id)),a=o.filter(u=>u.status!=="cancelado"),c=a.filter(u=>u.attendance==="si"),n=e.summary.byId.get(String(s.id)),r={};c.forEach(u=>{r[u.audience]=(r[u.audience]||0)+1});const v=c.filter(u=>u.docsOk===!0||u.docsOk===!1),$=v.filter(u=>u.docsOk===!1).length,m=[...new Set(c.map(u=>(t.get(String(u.packageId))||{}).name).filter(Boolean))];return{a:s,c:n,guests:o,yes:c.length,cancelled:o.length-a.length,audiences:r,pkgNames:m,docs:v.length?$?`Faltan ${$}`:"Completos":"—",docsState:v.length?$?"faltan":"completo":"no_aplica",sem:ie(s,n,o),terms:`${s.displayName} ${s.groupTag} ${s.contactName} ${o.map(F).join(" ")}`.normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase()}}).sort((s,o)=>{var c,n;const a=r=>r.c&&r.c.status==="atrasado"?0:r.c&&r.c.status==="por_vencer"?1:q(r.a.rsvp)?2:r.a.rsvp==="no_asiste"?4:3;return a(s)-a(o)||(((c=o.c)==null?void 0:c.diasAtraso)||0)-(((n=s.c)==null?void 0:n.diasAtraso)||0)||s.a.displayName.localeCompare(o.a.displayName,"es")})}const ue={adulto:["adulto","adultos"],nino:["niño","niños"],estudiante:["estudiante","estudiantes"],docente:["docente","docentes"],colaborador:["colaborador","colaboradores"],acompanante:["acompañante","acompañantes"]},G=e=>Object.entries(e).map(([t,s])=>{const[o,a]=ue[t]||[String(C[t]||t).toLowerCase(),`${String(C[t]||t).toLowerCase()}s`];return`${s} ${s===1?o:a}`}).join(" · ");function ve(e,t){if(!e.c||e.c.status==="sin_cargos")return`<span class="ev-muted">${q(e.a.rsvp)?"Sin confirmar":"—"}</span>`;if(!t||e.c.amountsHidden)return R(e.c);const s=e.c.neto>0?e.c.pagado/e.c.neto:1,o=e.c.saldo<0?`A favor ${b(-e.c.saldo)}`:e.c.saldo>0?`Falta ${b(e.c.saldo)}`:"Sin saldo";return`
    <div class="ev-paycell">
      ${R(e.c)}
      <span class="ev-paycell__bar"><b style="--w:${Math.round(Math.max(0,Math.min(1,s))*100)}%"></b></span>
      <small title="Pagado ${l(b(e.c.pagado))} de ${l(b(e.c.neto))}">${l(o)}</small>
    </div>`}function me(e){if(!e)return'<span class="ev-muted">—</span>';if(e.status==="atrasado"&&e.oldestUnmet){const s=(e.milestones||[]).find(o=>o.date===e.oldestUnmet.date);return`<b>Vencida el ${l(H(e.oldestUnmet.date))}</b><small>${l(s?s.label:"")}</small>`}if(e.next)return`<b>${e.next.daysLeft===0?"Hoy":l(H(e.next.date))}</b><small>${l(e.next.label)}</small>`;const t=S(e);return t?`<small>${l(t)}</small>`:'<span class="ev-muted">—</span>'}const z=e=>e.guests.length>0&&e.cancelled===e.guests.length;function ge(e,t){if(!(t.view.can&&t.view.can.remind)||e.a.rsvp==="no_asiste"||e.a.rsvp==="sin_enviar"||z(e))return'<span class="row-actions__slot"></span>';const o=e.a.lastReminderAt&&!Y(e.a).allowed;return`<button type="button" class="btn btn--sm ev-act-soft ${o?"is-recent":""}" data-remind="${l(e.a.id)}" title="${o?"Ya se le recordó hace poco":"Abrir WhatsApp con su enlace personal"}">${g("message")}${o?"Recordado":"Recordar"}</button>`}function B(e,t,s){return`
    <tr class="clickable-row ev-prow" data-open="${l(e.a.id)}" tabindex="0">
      <td>
        <div class="ev-who">
          <strong>${l(e.a.displayName)}</strong>
          <small>${l(V(e.a))}</small>
        </div>
      </td>
      <td class="ev-num"><b>${e.yes}</b><span class="ev-muted"> / ${Number(e.a.seatsAllowed)||0}</span></td>
      <td class="ev-pkg">${e.yes?l(G(e.audiences)):'<span class="ev-muted">—</span>'}</td>
      <td class="ev-center">${de(e.a.rsvp)}</td>
      <td>${ve(e,s)}</td>
      <td class="ev-goal ${e.c&&e.c.status==="atrasado"?"is-late":""}">${me(e.c)}</td>
      ${h(t)?`<td class="ev-center"><span class="ev-docs ev-docs--${l(e.docsState)}">${l(e.docs)}</span></td>`:""}
      <td class="ev-actcol"><div class="row-actions">${ge(e,t)}</div></td>
    </tr>`}function be(e=!0){return`
    <thead>
      <tr>
        <th>Invitación y grupo</th>
        <th class="ev-num">Personas</th>
        <th>Paquete</th>
        <th class="ev-center">Asistencia</th>
        <th>Pago</th>
        <th>Próxima meta</th>
        ${e?'<th class="ev-center">Documentos</th>':""}
        <th class="ev-actcol"><span class="sr-only">Acción</span></th>
      </tr>
    </thead>`}function $e(e,t){const s=new Map(t.packages.map(a=>[String(a.id),a])),o=[];return e.forEach(a=>a.guests.forEach(c=>o.push({r:a,g:c}))),o.length?`
    <div class="table-wrapper">
      <table class="data-table ev-table">
        <thead><tr><th>Persona</th><th>Invitación</th><th>Paquete</th><th>${h(t)?"Asistencia · Pago · Documentos":"Asistencia · Pago"}</th></tr></thead>
        <tbody>
          ${o.map(({r:a,g:c})=>{const n=Q(c,a.c,t.lines),r=n.pago==="cubierto"?"Cubierto":a.c?a.c.statusLabel:"Sin cargos";return`
              <tr class="clickable-row ev-prow" data-open="${l(a.a.id)}" tabindex="0">
                <td><div class="ev-who"><strong>${l(F(c))}</strong><small>${l(C[c.audience]||c.audience)}${c.isMinor?" · menor de edad":""}</small></div></td>
                <td><div class="ev-who"><span>${l(a.a.displayName)}</span><small>${l(a.a.groupTag||"")}</small></div></td>
                <td class="ev-pkg ev-pkg--wide">${l((s.get(String(c.packageId))||{}).name||"—")}</td>
                <td>${U({...n,pagoLabel:r},{docs:h(t)})}</td>
              </tr>`}).join("")}
        </tbody>
      </table>
    </div>`:T("Nadie con esos filtros","Prueba con otro filtro o borra la búsqueda.")}function fe(e,t,s,{grouped:o=!1}={}){if(!e.length)return T("Nadie con esos filtros","Prueba con otro filtro o borra la búsqueda.");let a="";if(o){const c=new Map;e.forEach(n=>{const r=n.a.groupTag||"Sin grupo";c.has(r)||c.set(r,[]),c.get(r).push(n)}),[...c.entries()].sort((n,r)=>n[0].localeCompare(r[0],"es")).forEach(([n,r])=>{const v=r.filter(m=>m.c&&m.c.status==="atrasado").length,$=r.reduce((m,u)=>m+u.yes,0);a+=`
        <tr class="ev-group-row"><td colspan="${h(t)?8:7}">
          <span class="ev-group-row__name">${l(n)}</span>
          <span class="ev-group-row__meta">${f(r.length,"invitación","invitaciones")} · ${f($,"persona")} ${v?`· <b>${f(v,"atrasada")}</b>`:""}</span>
        </td></tr>
        ${r.map(m=>B(m,t,s)).join("")}`})}else a=e.map(c=>B(c,t,s)).join("");return`
    <div class="table-wrapper">
      <table class="data-table ev-table">
        ${be(h(t))}
        <tbody>${a}</tbody>
      </table>
    </div>`}function he(e,t,s){if(!e.length)return T("Nadie con esos filtros","Prueba con otro filtro o borra la búsqueda.");const o=t.view.can&&t.view.can.remind;return`
    <div class="ev-cards ev-rows">
      ${e.map(a=>{const c=o&&!["no_asiste","sin_enviar"].includes(a.a.rsvp)&&!z(a),n=s&&a.c&&!a.c.amountsHidden&&a.c.status!=="sin_cargos";return`
          <article class="ev-card">
            <button type="button" class="ev-card__head" data-open="${l(a.a.id)}">
              <span class="ev-card__name"><strong>${l(a.a.displayName)}</strong><small>${l([V(a.a),`${a.yes} de ${f(Number(a.a.seatsAllowed)||0,"cupo")}`].filter(Boolean).join(" · "))}</small></span>
              ${g("chevronRight","ev-card__chev")}
            </button>
            ${U(a.sem,{docs:h(t)})}
            ${n?`
              <div class="ev-card__money">
                <span class="ev-paycell__bar"><b style="--w:${Math.round(Math.max(0,Math.min(1,a.c.neto>0?a.c.pagado/a.c.neto:1))*100)}%"></b></span>
                <small>${b(a.c.pagado)} de ${b(a.c.neto)}${a.c.saldo>0?` · falta ${b(a.c.saldo)}`:a.c.saldo<0?` · a favor ${b(-a.c.saldo)}`:""}</small>
              </div>`:""}
            ${S(a.c)?`<p class="ev-card__goal ${a.c&&a.c.status==="atrasado"?"is-late":""}">${g("flag")}${l(S(a.c))}</p>`:""}
            ${c?`<button type="button" class="btn btn--primary btn--block ev-card__cta" data-remind="${l(a.a.id)}">${g("message")}Recordar por WhatsApp</button>`:""}
          </article>`}).join("")}
    </div>`}const d={f:"todos",g:"",q:"",v:"invitacion"};function ye(e,{query:t={}}={}){d.f=x[t.f]?t.f:"todos",d.g=t.g||"",d.q="",d.v=["invitacion","persona","grupo"].includes(t.v)?t.v:"invitacion";const s=O(e.event.type),o=W(e),a=Object.fromEntries(M.map(n=>[n.key,o.filter(x[n.key]).length])),c=[...new Set(o.map(n=>n.a.groupTag).filter(Boolean))].sort((n,r)=>n.localeCompare(r,"es"));return`
    <section class="panel ev-people-panel" aria-label="Personas del evento">
      <div class="ev-toolbar">
        <label class="ev-search">
          ${g("search")}
          <input type="search" class="form__input" id="ev-people-q" placeholder="Buscar nombre, familia, ${l(s.grupo.toLowerCase())}..." aria-label="Buscar personas" autocomplete="off" />
        </label>
        ${c.length>1?`
          <select class="form__input ev-group-select" id="ev-people-g" aria-label="${l(s.grupo)}">
            <option value="">Todos los grupos</option>
            ${c.map(n=>`<option value="${l(n)}" ${n===d.g?"selected":""}>${l(n)}</option>`).join("")}
          </select>`:""}
        <span class="ev-toolbar__count" id="ev-people-count" aria-live="polite"></span>
        <div class="ev-seg" role="group" aria-label="Ver por">
          <button type="button" data-view="invitacion" class="${d.v==="invitacion"?"is-active":""}">${g("list")}<span>Por invitación</span></button>
          <button type="button" data-view="persona" class="${d.v==="persona"?"is-active":""}">${g("user")}<span>Por persona</span></button>
          <button type="button" data-view="grupo" class="${d.v==="grupo"?"is-active":""}">${g("layers")}<span>Por grupo</span></button>
        </div>
      </div>
      <div class="ev-chipbar ev-chipbar--scroll" role="group" aria-label="Filtrar">
        ${M.map(n=>`
          <button type="button" class="ev-chipbtn ${n.tone||""} ${d.f===n.key?"is-active":""}" data-filter="${l(n.key)}" aria-pressed="${d.f===n.key}">
            ${l(n.label)} <span>${a[n.key]}</span>
          </button>`).join("")}
      </div>
      <div id="ev-people-body" class="ev-people-body"></div>
    </section>`}function we(e,t,{query:s={},onChange:o,onContribute:a,drawerExtra:c}={}){var N;const n=W(t),r=t.view.amounts||t.view.role==="admin",v=e.querySelector("#ev-people-body"),$=e.querySelector("#ev-people-count"),m=e.querySelector("#ev-people-q"),u=()=>{const i=d.q.normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().trim();return n.filter(p=>x[d.f](p)&&(!d.g||p.a.groupTag===d.g)&&(!i||p.terms.includes(i)))},y=(i=!0)=>{const p=u();$.textContent=`${p.length} de ${f(n.length,"invitación","invitaciones")}`;const w=d.v==="persona"?$e(p,t):fe(p,t,r,{grouped:d.v==="grupo"});v.innerHTML=`
      <div class="only-desktop ev-desk">${w}</div>
      <div class="only-mobile ev-mob">${he(p,t,r)}</div>`,i&&(v.classList.remove("is-swapping"),v.offsetWidth,v.classList.add("is-swapping"))};e.querySelectorAll("[data-filter]").forEach(i=>i.addEventListener("click",()=>{d.f=i.dataset.filter,e.querySelectorAll("[data-filter]").forEach(p=>{p.classList.toggle("is-active",p===i),p.setAttribute("aria-pressed",String(p===i))}),_({f:d.f}),y()})),e.querySelectorAll("[data-view]").forEach(i=>i.addEventListener("click",()=>{d.v=i.dataset.view,e.querySelectorAll("[data-view]").forEach(p=>p.classList.toggle("is-active",p===i)),_({v:d.v==="invitacion"?null:d.v}),y()})),(N=e.querySelector("#ev-people-g"))==null||N.addEventListener("change",i=>{d.g=i.target.value,_({g:d.g||null}),y()});let j=null;m==null||m.addEventListener("input",()=>{clearTimeout(j),j=setTimeout(()=>{d.q=m.value,y(!1)},120)});const P=(i,p)=>{_({cuenta:i}),re({data:t,accountId:i,trigger:p,onChange:o,onContribute:a,onClose:()=>_({cuenta:null}),...c||{}})};return v.addEventListener("click",async i=>{const p=i.target.closest("[data-remind]");if(p){i.stopPropagation();const L=t.accounts.find(k=>A(k.id,p.dataset.remind)),I=await ce({event:t.event,account:L,button:p});I&&(Object.assign(L,I),v.querySelectorAll(`[data-remind="${L.id}"]`).forEach(k=>{k.classList.add("is-done"),k.innerHTML=`${g("check")}Enviado`}));return}const w=i.target.closest("[data-open]");w&&P(w.dataset.open,w)}),v.addEventListener("keydown",i=>{(i.key==="Enter"||i.key===" ")&&i.target.matches("tr[data-open]")&&(i.preventDefault(),P(i.target.dataset.open,i.target))}),y(!1),s.cuenta&&t.accounts.some(i=>A(i.id,s.cuenta))&&setTimeout(()=>P(s.cuenta,null),120),{visibleRows:u}}function _e(e,t){const s=e.view.amounts||e.view.role==="admin",o=[["Invitación",a=>a.a.displayName],["Grupo",a=>a.a.groupTag||""],["Personas confirmadas",a=>a.yes],["Cupos",a=>Number(a.a.seatsAllowed)||0],["Paquete",a=>G(a.audiences)],["Asistencia",a=>J[a.a.rsvp]||a.a.rsvp],["Pago",a=>a.c?a.c.statusLabel:""]];s&&(o.push(["Le toca",a=>a.c&&!a.c.amountsHidden?a.c.neto:""]),o.push(["Pagado",a=>a.c&&!a.c.amountsHidden?a.c.pagado:""]),o.push(["Saldo",a=>a.c&&!a.c.amountsHidden?a.c.saldo:""])),o.push(["Próxima meta",a=>S(a.c)]),o.push(["Documentos",a=>a.docs]),le(`personas-${e.event.slug||e.event.id}`,o,t)}let E=null,D=null;const Ce={async render(e){E=await se(e);const{user:t,events:s,data:o}=E;if(!o)return oe(t);const{event:a,summary:c}=o,n=O(a.type),r=o.view.can&&o.view.can.invite;return`
      <div class="evp">
        <div class="page-header ev-head">
          <div class="ev-head__text">
            <h1 class="page-title">Personas</h1>
            <p class="page-subtitle">${l(a.title)} · ${f(c.invitations.total,n.cuenta.toLowerCase(),n.cuentas.toLowerCase())} · ${f(c.people.confirmadas,"persona confirmada","personas confirmadas")}</p>
          </div>
          <div class="page-header__actions ev-head__actions">
            ${ne(s,a,"#/event/people")}
            <button type="button" class="btn btn--ghost" id="ev-group-msg" title="Un mensaje general sin nombres ni montos">${g("copy")}Mensaje para el grupo</button>
            <button type="button" class="btn btn--ghost" id="ev-export">${g("download")}Exportar CSV</button>
            ${r?`<a class="btn btn--primary" href="#/event/invite?e=${l(a.id)}">${g("plus")}Invitar</a>`:""}
          </div>
        </div>
        ${ye(o,{query:e.query})}
        ${o.view.amounts?"":`<p class="ev-note">${g("lock")}En este evento ves el estado de cada invitación, no cuánto debe. Los montos solo los ven la familia y CS Travel Group.</p>`}
      </div>`},async afterRender(e){var o,a;const{data:t}=E||{};if(!t)return;const s=document.querySelector(".evp");Z(s),D=we(s,t,{query:e.query,onChange:pe,onContribute:c=>{window.location.hash=`#/event/money?e=${t.event.id}&aportar=${(c.accountIds||[]).join(",")}`}}),(o=s.querySelector("#ev-group-msg"))==null||o.addEventListener("click",c=>{ee(ae(t.event),"Mensaje copiado. Pégalo en el grupo de WhatsApp: no lleva nombres ni montos.",c.currentTarget)}),(a=s.querySelector("#ev-export"))==null||a.addEventListener("click",()=>_e(t,D.visibleRows())),te(t)}};X({"#/event/people":{version:1,title:"Personas",intro:{que:"La lista de todas las invitaciones de tu evento: quién va, cómo va con sus pagos y si tiene sus documentos.",para:"Encontrar rápido a quien hay que recordarle algo y revisar la ficha de cada familia.",como:"Usa los filtros de arriba (Atrasados, Sin responder...) y toca «Recordar». Toca una fila para abrir su ficha."},steps:[{sel:".ev-search",title:"Buscar",text:"Escribe un nombre, un apellido o un grupo."},{sel:".ev-chipbar--scroll",title:"Filtros",text:"Cada filtro muestra cuántas invitaciones hay. Atrasados y Por vencer son los que más conviene recordar."},{sel:".ev-seg",title:"Cómo ver la lista",text:"Por invitación (una fila por familia o cuenta), por persona o agrupada.",optional:"en el celular se muestran tarjetas"},{sel:"#ev-people-body",title:"La lista",text:"Asistencia, estado de pago, próxima meta y documentos. «Recordar» abre WhatsApp con su enlace personal y un mensaje sin montos."},{sel:"#ev-group-msg",title:"Mensaje para el grupo",text:"Copia un mensaje general para el grupo de WhatsApp, sin nombres ni montos."},{sel:"#ev-export",title:"Exportar",text:"Descarga en CSV lo que estás viendo, con los mismos filtros."}]}});export{Ce as EventPeopleView,M as PEOPLE_FILTERS,we as bindPeoplePanel,_e as exportPeopleCsv,ye as renderPeoplePanel};

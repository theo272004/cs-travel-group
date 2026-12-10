import{e as c,ac as C,ap as w,_ as f,aq as E,ae as S,S as L,aH as H,ab as M}from"./index-CIoCc3HP.js";import{v as q,w as R,x as P,y as T,z as j,A as I,k as D,B as N,e as u,C as B,D as V,E as O,r as z,F as G,G as F,d as W,H as J,I as K,m as d,J as y,j as Q,p as v,i as U,c as h,K as X,L as b,M as Y,N as Z,O as ee,b as ae}from"./EventKit-DnG2gsLU.js";import"./csv-O1YX-rHC.js";import"./StatusBadge-DVU-j1Es.js";import"./ConfirmDialog-Budl7xlM.js";import"./Drawer-sRguWB-g.js";function se(a){const{totals:e,nextMilestone:t,series:n}=a.summary,s=e.valor>0?e.recaudado/e.valor:0,o=f().slice(0,7),i=(n||[]).filter(p=>p.month<=o).slice(-8),r=Math.max(1,...i.map(p=>p.pagadoMes)),l=i.map(p=>`<b style="--h:${Math.max(6,Math.round(p.pagadoMes/r*100))}%" data-tip="${c(`${y(p.month)}: ${d(p.pagadoMes)}`)}"></b>`).join(""),m=t?`<span class="gain-hero__pipe-label">Próxima meta · ${c(Q(t.date))}</span>
       <strong class="gain-hero__pipe-value">${t.falta>0?`Faltan ${d(t.falta)} en ${v(t.cuentas,"cuenta")}`:t.meta>0?"Cumplida por todas las cuentas":"Aún no hay cuentas con cargos"}</strong>`:`<span class="gain-hero__pipe-label">Plan de pagos</span>
       <strong class="gain-hero__pipe-value">Sin metas pendientes</strong>`;return`
    <article class="gain-hero ev-hero" aria-label="Recaudado">
      <div class="gain-hero__head">
        <span class="gain-hero__label">Recaudado ${E({target:"#ev-info-recaudo",title:"Cómo se mide el recaudo"})}</span>
        <span class="gain-hero__year">${U(s)} del evento</span>
      </div>
      <strong class="gain-hero__value">${h(e.recaudado)}</strong>
      <span class="ev-hero__sub">de ${d(e.valor)} del evento</span>
      <div class="ev-hero__track">
        ${X({value:e.recaudado,max:e.valor,marker:e.metaAHoy,markerLabel:`Meta a hoy: ${d(e.metaAHoy)}`,tone:"light",label:"Avance del recaudo"})}
        <span class="ev-hero__legend"><i></i>Meta a hoy ${d(e.metaAHoy)}</span>
      </div>
      <div class="gain-hero__pipeline ev-hero__next">
        <span class="gain-hero__pipeicon" aria-hidden="true">${u("flag")}</span>
        <div>${m}</div>
      </div>
      ${i.length?`<span class="ev-hero__bars" aria-hidden="true">${l}</span>`:""}
    </article>
    <div id="ev-info-recaudo" hidden>
      <p><b>Recaudado</b> es la suma de lo que han pagado todas las cuentas, incluida la del anfitrión: ${d(e.recaudado)} de ${d(e.valor)}.</p>
      <p>Cada cuenta tiene <b>metas acumuladas</b> («al 15 de octubre deberías llevar el 85 %»). La <b>meta a hoy</b> suma lo que cada cuenta ya debería llevar: ${d(e.metaAHoy)}.</p>
      ${t?`<p>La <b>próxima meta</b> del evento es el ${c(b(t.date))}. Para cumplirla faltan ${d(t.falta)} en ${v(t.cuentas,"cuenta")} (sin contar lo que ya está vencido).</p>`:""}
      <p class="info-modal__hint">Las metas se recalculan solas cuando llega un aporte, alguien cancela o cambia de paquete.</p>
    </div>`}const _=[{key:"atrasados",label:"Atrasados"},{key:"por_vencer",label:"Por vencer"},{key:"sin_responder",label:"Sin responder"}];function k(a){const e=a.summary.byId,t=[];return a.accounts.forEach(n=>{if(n.kind==="anfitrion")return;const s=e.get(String(n.id));s&&s.status==="atrasado"?t.push({a:n,c:s,cat:"atrasados",rank:0,sort:-s.diasAtraso}):s&&s.status==="por_vencer"?t.push({a:n,c:s,cat:"por_vencer",rank:1,sort:s.next?s.next.daysLeft:99}):F(n.rsvp)&&t.push({a:n,c:s,cat:"sin_responder",rank:2,sort:n.rsvp==="vista"?0:n.rsvp==="enviada"?1:2})}),t.sort((n,s)=>n.rank-s.rank||n.sort-s.sort)}function x(a,e){if(!a.length)return W("Todo al día","Nadie está atrasado ni sin responder en esta categoría.");const t=e.view.can&&e.view.can.remind,n=e.view.role==="admin"||e.view.amounts,s=a.length<3?`<p class="ev-pend__tail">${u("checkCircle")}Las demás cuentas van al día.</p>`:"";return a.slice(0,30).map(({a:o,c:i,cat:r})=>{const l=r==="sin_responder"?`<span class="badge badge--gray">${o.rsvp==="vista"?"Vio la invitación":o.rsvp==="enviada"?"Sin abrir":"Sin enviar"}</span>`:J(i),m=t&&o.rsvp!=="sin_enviar"?`<button type="button" class="btn btn--sm ev-pend__act" data-remind="${c(o.id)}">${u("message")}Recordar</button>`:`<button type="button" class="btn btn--sm btn--ghost ev-pend__act" data-open="${c(o.id)}">Ver</button>`;return`
      <div class="ev-pend__row">
        <button type="button" class="ev-pend__main" data-open="${c(o.id)}">
          <strong>${c(o.displayName)}</strong>
          <small>${c(K(o))}</small>
        </button>
        <span class="ev-pend__status">${l}${r==="atrasados"&&n&&i.exigible>0?`<small class="ev-pend__due">${d(i.exigible)} vencidos</small>`:""}</span>
        ${m}
      </div>`}).join("")+s}function ne(a,e){const t=k(a),n={todos:t.length};_.forEach(o=>{n[o.key]=t.filter(i=>i.cat===o.key).length});const s=[{key:"todos",label:"Todos"},..._].map((o,i)=>`
    <button type="button" class="ev-chipbtn ${i===0?"is-active":""}" data-pend="${c(o.key)}" aria-pressed="${i===0}">
      ${c(o.label)} <span>${n[o.key]}</span>
    </button>`).join("");return`
    <article class="panel ev-pend">
      <div class="panel__header">
        <h2 class="panel__title">${t.length?'<span class="pulse-dot ev-pulse" aria-hidden="true"></span>':""}Pendientes</h2>
        <a class="link ev-link" href="${c(e("people"))}">Ver personas ${u("arrowRight")}</a>
      </div>
      <div class="ev-chipbar" role="group" aria-label="Filtrar pendientes">${s}</div>
      <div class="ev-pend__list ev-rows" id="ev-pend-list">${x(t,a)}</div>
    </article>`}function g({label:a,value:e,hint:t,icon:n,href:s,bar:o=null,accent:i="blue",info:r=""}){const l=s?"a":"article";return`
    <${l} class="doctor-kpi doctor-kpi--${c(i)} ev-kpi ${s?"doctor-kpi--clickable":""}" ${s?`href="${c(s)}"`:""}>
      <div class="doctor-kpi__head">
        <span>${c(a)}${r}</span>
        <i aria-hidden="true">${u(n)}</i>
      </div>
      <strong>${e}</strong>
      <div class="doctor-kpi__foot ev-kpi__foot">
        <small>${c(t)}</small>
      </div>
      ${o!=null?`<span class="ev-kpi__bar"><b style="--w:${Math.round(Math.max(0,Math.min(1,o))*100)}%"></b></span>`:""}
    </${l}>`}function te(a,e,{extra:t=""}={}){const{summary:n,event:s}=a,o=S(s.type,n.host?n.host.displayName:s.hostDisplayName),i=n.people,r=n.invitations,l=n.host;return`
    <section class="doctor-kpi-row doctor-kpi-row--trio ev-kpis ${t?"ev-kpis--four":""}" aria-label="Indicadores">
      ${g({label:"Confirmados",value:`${h(i.confirmadas,"int")}<small class="ev-kpi__of"> / ${i.cupo||"—"}</small>`,hint:`${r.respondidas} de ${v(r.total,"invitación","invitaciones")} respondidas`,icon:"userCheck",href:e("people",{f:"confirmadas"}),bar:i.cupo?i.confirmadas/i.cupo:null})}
      ${g({label:"Cuentas al día",value:n.totals.cuentasConCargos?h(n.totals.pctAlDia,"pct"):"—",hint:`${n.totals.cuentasAlDia} de ${v(n.totals.cuentasConCargos,"cuenta")} · ${v(n.byStatus.atrasado||0,"atrasada")}`,icon:"checkCircle",href:e("people",{f:"atrasados"}),bar:n.totals.cuentasConCargos?n.totals.pctAlDia:0,accent:"violet"})}
      ${l?g({label:o.anfitrionCard,value:h(l.neto),hint:l.saldo>0?`Pagado ${d(l.pagado)} · falta ${d(l.saldo)}`:`Pagado ${d(l.pagado)}`,icon:"gift",href:e("money",{ver:"anfitrion"}),bar:l.neto>0?l.pagado/l.neto:0,accent:"amber"}):""}
      ${t}
    </section>`}function oe(a){const e=a.summary.people,t=L({segments:[{label:"Confirmadas",value:e.confirmadas,color:"#0058c1"},{label:"Sin responder",value:e.sinResponder,color:"#9cc6ff"},{label:"No asisten",value:e.noAsisten,color:"#c3ccd8"},{label:"Canceladas",value:e.canceladas,color:"#6b7787"}],centerValue:String(e.confirmadas),centerLabel:"personas van",formatValue:r=>v(r,"persona")}),n=f().slice(0,7),s=(a.summary.series||[]).filter(r=>r.month<=n),o=s.length>=2?H({labels:s.map(r=>y(r.month)),series:[{name:"Meta acumulada",values:s.map(r=>r.metaAcum),color:"#9cc6ff"},{name:"Recaudado",values:s.map(r=>r.pagadoAcum),color:"#0058c1"}],formatValue:r=>ae(r),id:`ev-line-${a.event.id}`}):'<p class="ev-empty">El gráfico aparece cuando haya pagos de al menos dos meses.</p>',i=s.length>=2?`<div class="only-desktop">${o}</div><div class="only-mobile">${Y(s)}</div>`:o;return`
    <section class="ev-grid ev-grid--charts">
      <article class="panel ev-chart-panel">
        <div class="panel__header"><h2 class="panel__title">Asistencia</h2><span class="muted ev-small">${v(e.confirmadas+e.sinResponder+e.noAsisten+e.canceladas,"persona")}</span></div>
        <div class="ev-gauge">${t}</div>
      </article>
      <article class="panel ev-chart-panel">
        <div class="panel__header"><h2 class="panel__title">Recaudo: meta vs real</h2><span class="muted ev-small">Acumulado por mes hasta hoy</span></div>
        <div class="ev-line">${i}</div>
      </article>
    </section>`}const ie={invitaciones:()=>"Se están enviando las invitaciones.",confirmaciones:a=>{const e=a.summary.rsvp.enviada+a.summary.rsvp.vista+a.summary.rsvp.sin_enviar;return`${v(e,"invitación","invitaciones")} sin responder${a.event.rsvpDeadline?` · plazo para responder: ${b(a.event.rsvpDeadline)}`:""}.`},pagos:a=>a.summary.nextMilestone?`Próxima meta del plan: ${b(a.summary.nextMilestone.date)}.`:"Las confirmaciones cerraron; siguen los pagos.",viaje:()=>"El grupo está de viaje. CS Travel Group acompaña cada traslado.",cierre:()=>"El viaje terminó. Quedan los saldos y el cierre de cuentas."};function re(a){const e=(ie[a.summary.stage]||(()=>""))(a);return`
    <section class="panel ev-stages-panel">
      <div class="panel__header"><h2 class="panel__title">Etapas del evento</h2><span class="muted ev-small">${c(e)}</span></div>
      ${Z(a.summary.stage)}
    </section>`}function le(a){return`
    <section class="panel ev-activity-panel">
      <div class="panel__header"><h2 class="panel__title">Actividad reciente</h2><span class="muted ev-small">${a.view.amounts||a.view.role==="admin"?"":"Sin montos de los invitados"}</span></div>
      ${ee(a.log,{limit:8})}
    </section>`}function ce(a,{link:e=G(a.event.id),extraKpi:t="",beforeCharts:n=""}={}){return`
    <section class="doctor-top-grid ev-top" aria-label="Recaudo y pendientes">
      ${se(a)}
      ${ne(a,e)}
    </section>
    ${te(a,e,{extra:t})}
    ${n}
    ${oe(a)}
    ${re(a)}
    ${le(a)}`}function de(a,e,{onChange:t,onContribute:n}={}){const s=a.querySelector("#ev-pend-list"),o=k(e);a.querySelectorAll("[data-pend]").forEach(i=>{i.addEventListener("click",()=>{a.querySelectorAll("[data-pend]").forEach(l=>{l.classList.toggle("is-active",l===i),l.setAttribute("aria-pressed",String(l===i))});const r=i.dataset.pend;s.classList.remove("is-swapping"),s.offsetWidth,s.classList.add("is-swapping"),s.innerHTML=x(r==="todos"?o:o.filter(l=>l.cat===r),e)})}),s==null||s.addEventListener("click",async i=>{const r=i.target.closest("[data-remind]"),l=i.target.closest("[data-open]");if(r){const m=e.accounts.find(A=>C(A.id,r.dataset.remind)),p=await V({event:e.event,account:m,button:r});p&&(Object.assign(m,p),r.classList.add("is-done"),r.innerHTML=`${u("check")}Enviado`)}else l&&O({data:e,accountId:l.dataset.open,trigger:l,onChange:t,onContribute:n})}),w(),z(a)}let $=null;const $e={async render(a){$=await P(a);const{user:e,events:t,data:n}=$;if(!n)return T(e);const{event:s}=n,o=n.view.can&&n.view.can.invite;return`
      <div class="evp">
        <div class="page-header ev-head">
          <div class="ev-head__text">
            <h1 class="page-title"><span class="page-title__greet">${j()},</span> ${c(I(e.name))}</h1>
            <p class="ev-head__event">${c(s.title)}</p>
            <p class="page-subtitle ev-chips">${D(s)}</p>
          </div>
          <div class="page-header__actions ev-head__actions">
            ${N(t,s,"#/event/dashboard")}
            ${o?`<a class="btn btn--primary" href="#/event/invite?e=${c(s.id)}">${u("plus")}Invitar</a>`:""}
          </div>
        </div>
        ${ce(n)}
        ${B(s,{who:e.name})}
      </div>`},async afterRender(){const{data:a}=$||{};if(!a)return;const e=document.querySelector(".evp");q(e),de(e,a,{onChange:()=>window.dispatchEvent(new HashChangeEvent("hashchange")),onContribute:t=>{window.location.hash=`#/event/money?e=${a.event.id}&aportar=${(t.accountIds||[]).join(",")}`}}),R(a)}};M({"#/event/dashboard":{version:1,title:"Inicio del evento",intro:{que:"El tablero de tu evento: cuánto se ha recaudado, quién va y quién necesita un recordatorio.",para:"Saber en segundos cómo va el viaje sin llevar cuentas en Excel ni preguntar a cada familia.",como:"Empieza por Pendientes: toca «Recordar» y se abre WhatsApp con un mensaje listo, sin montos. Toca un nombre para ver su ficha."},steps:[{sel:".ev-head",title:"Tu evento",text:"El nombre del viaje, las fechas, el destino, su estado y cuántos días faltan."},{sel:".ev-hero",title:"Recaudado",text:"Lo que han pagado todas las cuentas frente al valor del evento. La marca blanca es la meta a hoy; abajo, la próxima meta y cuánto falta."},{panel:"Pendientes",title:"Pendientes",text:"Atrasados, metas por vencer e invitaciones sin responder. «Recordar» abre WhatsApp con el enlace personal de esa familia y queda registrado."},{sel:".ev-kpis",title:"Indicadores",text:"Personas confirmadas frente al cupo, el porcentaje de cuentas al día y lo que cubre el anfitrión. Toca una tarjeta para ver la lista filtrada."},{panel:"Asistencia",title:"Asistencia",text:"Cuántas personas van, cuántas no han respondido y cuántas no asisten."},{panel:"Recaudo: meta vs real",title:"Meta frente a lo real",text:"Mes a mes, lo que se debería llevar recaudado y lo que de verdad entró."},{panel:"Etapas del evento",title:"Etapas",text:"De las invitaciones al cierre: la etapa resaltada es la actual."},{panel:"Actividad reciente",title:"Actividad",text:"Confirmaciones, pagos, aportes y recordatorios, del más reciente al más antiguo."},{sel:".ev-advisor",title:"Tu asesor",text:"La persona de CS Travel Group que acompaña tu evento. Escríbele por WhatsApp para cualquier cambio."}]}});export{$e as EventDashboardView,de as bindOverview,g as kpiCard,ce as renderOverview};

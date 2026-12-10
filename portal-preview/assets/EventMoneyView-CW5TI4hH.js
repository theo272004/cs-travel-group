import{ap as ae,e as p,ac as M,i as te,a1 as V,s as q,_ as U,aq as C,C as se,ae as W,ah as oe,Y as ne,ag as le,ad as B,ab as re}from"./index-CIoCc3HP.js";import{p as ie,a as ce}from"./payLink-D1tvtBC5.js";import{s as F}from"./feedback-D8MccAI0.js";import{c as de}from"./ConfirmDialog-Budl7xlM.js";import{v as pe,r as ue,w as ve,x as me,y as he,B as ge,e as f,I as be,H as Q,m as d,d as fe,F as J,s as E,u as K,q as $e,p as $,j as P,i as H,J as Y,W as ye,X as _e,c as we,b as ke,a as qe,l as z}from"./EventKit-DnG2gsLU.js";import"./csv-O1YX-rHC.js";import"./StatusBadge-DVU-j1Es.js";import"./Drawer-sRguWB-g.js";function N({label:n,value:a,hint:t,icon:i,accent:l="blue",info:u=""}){return`
    <article class="doctor-kpi doctor-kpi--${p(l)} ev-kpi">
      <div class="doctor-kpi__head"><span>${p(n)}${u}</span><i aria-hidden="true">${f(i)}</i></div>
      <strong>${we(a)}</strong>
      <div class="doctor-kpi__foot ev-kpi__foot"><small>${p(t)}</small></div>
    </article>`}function Se(n){const a=n.summary.totals,t=n.summary.nextMilestone;return`
    <section class="doctor-kpi-row ev-kpis ev-kpis--four" aria-label="Dinero del evento">
      ${N({label:"Valor del evento",value:a.valor,hint:"Lo que suman todas las cuentas",icon:"layers",info:C({target:"#ev-info-valor",title:"Valor del evento"})})}
      ${N({label:"Recaudado",value:a.recaudado,hint:`${H(a.pctRecaudado)} del valor`,icon:"wallet",accent:"violet",info:C({target:"#ev-info-recaudado",title:"Recaudado"})})}
      ${N({label:"Por recaudar",value:a.porRecaudar,hint:t?`Próxima meta: ${P(t.date)}`:"Sin metas pendientes",icon:"flag",accent:"amber",info:C({target:"#ev-info-porrecaudar",title:"Por recaudar"})})}
      ${N({label:"Vencido hoy",value:a.vencido,hint:a.vencido>0?`${$(n.summary.byStatus.atrasado||0,"cuenta atrasada","cuentas atrasadas")}`:"Nadie va atrasado",icon:"alert",accent:a.vencido>0?"red":"blue",info:C({target:"#ev-info-vencido",title:"Vencido hoy"})})}
    </section>
    <div hidden>
      <div id="ev-info-valor"><p>Es la suma de lo que le toca a cada cuenta, incluida la del anfitrión: ${d(a.valor)}.</p><p>Si el anfitrión aporta a un invitado, el valor no cambia: solo cambia quién lo paga.</p></div>
      <div id="ev-info-recaudado"><p>Lo que ya entró por los pagos del portal (tarjeta, PSE o transferencia verificada por CS Travel Group): ${d(a.recaudado)}, el ${H(a.pctRecaudado)} del valor.</p><p class="info-modal__hint">El organizador no registra pagos: así las cuentas siempre cuadran.</p></div>
      <div id="ev-info-porrecaudar"><p>Lo que les falta pagar a todas las cuentas: ${d(a.porRecaudar)}.</p><p>Cada cuenta tiene <b>metas acumuladas</b> («al 15 de octubre deberías llevar el 85 %»). Mientras cumpla sus metas va <b>al día</b>, aunque todavía le falte.</p></div>
      <div id="ev-info-vencido"><p>Lo que ya debería estar pagado según las metas que vencieron y todavía no entra: ${d(a.vencido)}.</p><p>Una meta vence al terminar su día. Las cuentas con algo vencido aparecen como <b>Atrasado</b>, con sus días de atraso.</p></div>
    </div>`}function Le(n){const a=n.summary.totals,t=n.summary.host,i=t?t.neto:0,l=t?t.pagado:0,u=a.valor-i,o=a.recaudado-l,v=Math.max(1,a.valor),e=W(n.event.type,t?t.displayName:n.event.hostDisplayName),c=n.summary.accounts.filter(h=>h.kind!=="anfitrion"&&h.status!=="sin_cargos").length,r=(h,S,_,y,w)=>`
    <div class="ev-side ${p(w)}">
      <div class="ev-side__head">
        <span class="ev-side__dot"></span>
        <strong>${p(h)}</strong>
        <span class="ev-side__share">${H(_/v)}</span>
      </div>
      <small class="ev-side__sub">${p(S)}</small>
      <div class="ev-side__nums">
        <span><em>Le toca</em><b>${d(_)}</b></span>
        <span><em>Pagado</em><b>${d(y)}</b></span>
        <span><em>Falta</em><b>${d(Math.max(0,_-y))}</b></span>
      </div>
      <span class="ev-paycell__bar"><b style="--w:${Math.round(Math.max(0,Math.min(1,_>0?y/_:0))*100)}%"></b></span>
    </div>`;return`
    <article class="panel ev-whopays">
      <div class="panel__header">
        <h2 class="panel__title">Quién paga qué ${C({target:"#ev-info-quien",title:"Quién paga qué"})}</h2>
        <span class="muted ev-small">${d(a.valor)} en total</span>
      </div>
      <div class="ev-split" aria-hidden="true">
        <span class="is-host" style="--w:${(i/v*100).toFixed(2)}%"></span>
        <span class="is-guests" style="--w:${(u/v*100).toFixed(2)}%"></span>
      </div>
      <div class="ev-sides">
        ${r(t?t.displayName:"Anfitrión",e.anfitrionCard,i,l,"is-host")}
        ${r(e.cuentas,$(c,"cuenta con cargos","cuentas con cargos"),u,o,"is-guests")}
      </div>
      <div id="ev-info-quien" hidden>
        <p>El anfitrión puede cubrir una parte de lo de cada invitado. Cada peso que cubre sale de la cuenta del invitado y entra a la del anfitrión: el valor del evento no cambia.</p>
        <p>Hoy ${p(t?t.displayName:"el anfitrión")} cubre ${d(i)} (${H(i/v)}) y ${p(e.cuentas.toLowerCase())} pagan ${d(u)}.</p>
      </div>
    </article>`}function Ce(n){const a=n.summary.host;if(!a)return[];const t=n.lines.filter(o=>M(o.accountId,a.accountId)&&oe.includes(o.kind)),i=new Map(n.guests.map(o=>[String(o.id),o])),l=new Map(n.packages.map(o=>[String(o.id),o])),u=new Map;return t.forEach(o=>{const v=o.origin==="aporte";let e="Aportes a invitados";if(!v){const r=i.get(String(o.guestId)),h=r?l.get(String(r.packageId)):null;e=h&&h.hostCoversLabel||"Cobertura por paquete"}u.has(e)||u.set(e,{label:e,voluntary:v,total:0,byGuest:new Map});const c=u.get(e);c.total+=o.amount,c.byGuest.set(String(o.guestId),(c.byGuest.get(String(o.guestId))||0)+o.amount)}),[...u.values()].map(o=>{const v=[...o.byGuest.values()].filter(c=>c>0),e=v.length>0&&v.every(c=>c===v[0]);return{label:o.label,voluntary:o.voluntary,total:o.total,people:v.length,each:e?v[0]:null}}).filter(o=>o.total!==0).sort((o,v)=>Number(o.voluntary)-Number(v.voluntary)||v.total-o.total)}function Ee(n){const a=n.summary.host;if(!a)return"";const{event:t,view:i}=n,l=i.can||{},u=Ce(n),o=a.payment||{canPay:!1},v=o.canPay?ie({reference:`event:${a.accountId}`,concept:`${t.title} · ${a.displayName}`,amount:o.suggested}):"";return`
    <article class="panel ev-host" id="anfitrion">
      <div class="panel__header">
        <h2 class="panel__title">Tu cuenta como anfitrión</h2>
        ${Q(a)}
      </div>
      <p class="ev-host__lead">${p(a.displayName)} cubre <b>${d(a.neto)}</b></p>
      <ul class="ev-host__rows">
        ${u.length?u.map(e=>`
          <li>
            <span class="ev-host__ico">${f(e.voluntary?"gift":"users")}</span>
            <span class="ev-host__txt">
              <strong>${p(e.label)}</strong>
              <small>${$(e.people,"persona")}${e.each?` × ${d(e.each)}`:""}</small>
            </span>
            <b>${d(e.total)}</b>
          </li>`).join(""):'<li class="ev-empty">Todavía no cubre nada.</li>'}
      </ul>
      <dl class="ev-host__sum">
        <div><dt>Pagado</dt><dd>${d(a.pagado)}</dd></div>
        <div><dt>${a.saldo<0?"Saldo a favor":"Saldo"}</dt><dd>${d(Math.abs(a.saldo))}</dd></div>
        <div><dt>Próxima meta</dt><dd>${a.next?`${p(P(a.next.date))} · faltan ${d(a.next.target-a.pagado)}`:"Sin metas pendientes"}</dd></div>
      </dl>
      <div class="ev-host__actions">
        ${l.payHost&&o.canPay?`<a class="btn btn--primary" id="ev-host-pay" href="${p(v)}"${ce()}>${f("card")}Pagar ${d(o.suggested)}</a>`:""}
        ${l.contribute?`<button type="button" class="btn btn--ghost" id="ev-open-aportar">${f("gift")}Aportar a invitados</button>`:""}
        ${!l.payHost&&!l.contribute?'<p class="ev-empty">Pagar y aportar lo hace el titular del evento.</p>':""}
      </div>
    </article>`}function xe(n,a=J(n.event.id)){var l,u;const t=n.summary.milestones||[];if(!t.length)return"";const i=n.event.plan&&n.event.plan.reserva;return`
    <section class="panel ev-plan">
      <div class="panel__header">
        <h2 class="panel__title">Plan de pagos ${C({target:"#ev-info-plan",title:"Cómo funcionan las metas"})}</h2>
        <span class="muted ev-small">${i?`Reserva ${i.pct?`del ${i.pct} %`:`de ${d(i.amount)}`} a ${$(i.dueDays??7,"día")} de confirmar · `:""}abono mínimo ${d(((l=n.event.plan)==null?void 0:l.minAbono)||0)}</span>
      </div>
      <div class="table-wrapper only-desktop">
        <table class="data-table ev-table ev-plan__table">
          <thead><tr><th>Fecha</th><th>Meta</th><th class="ev-num">% acumulado</th><th class="ev-num">Meta del evento</th><th class="ev-num">Recaudado a esa fecha</th><th class="ev-num">Cuentas que no llegan</th></tr></thead>
          <tbody>
            ${t.map(o=>{const v=o.vencida?"atrasados":o.daysLeft<=7?"por_vencer":"todos";return`
                <tr class="clickable-row ${o.vencida?"is-past":""}" data-href="${p(a("people",v!=="todos"?{f:v}:{}))}" tabindex="0">
                  <td><strong>${p(P(o.date,{year:!0}))}</strong><small class="ev-plan__when">${o.vencida?"Vencida":o.daysLeft===0?"Hoy":`En ${$(o.daysLeft,"día")}`}</small></td>
                  <td>${p(o.label)}</td>
                  <td class="ev-num">${o.pct} %</td>
                  <td class="ev-num">${d(o.meta)}</td>
                  <td class="ev-num">
                    <span class="ev-plan__got">${d(o.recaudado)}</span>
                    <span class="ev-paycell__bar ev-plan__bar"><b style="--w:${Math.round(Math.min(1,o.pctRecaudado)*100)}%"></b></span>
                  </td>
                  <td class="ev-num">${o.cuentas?`<b class="${o.vencida?"ev-late":""}">${o.cuentas}</b>`:'<span class="ev-ok">Todas</span>'}</td>
                </tr>`}).join("")}
          </tbody>
        </table>
      </div>
      <ul class="only-mobile ev-plan-cards">
        ${t.map(o=>{const v=o.vencida?"atrasados":o.daysLeft<=7?"por_vencer":"todos";return`
            <li><a class="ev-plan-card ${o.vencida?"is-past":""}" href="${p(a("people",v!=="todos"?{f:v}:{}))}">
              <span class="ev-plan-card__top"><strong>${p(P(o.date,{year:!0}))}</strong><em>${o.vencida?"Vencida":o.daysLeft===0?"Hoy":`En ${$(o.daysLeft,"día")}`}</em></span>
              <span class="ev-plan-card__lbl">${p(o.label)} · ${o.pct} %</span>
              <span class="ev-paycell__bar"><b style="--w:${Math.round(Math.min(1,o.pctRecaudado)*100)}%"></b></span>
              <span class="ev-plan-card__nums"><span>${d(o.recaudado)} de ${d(o.meta)}</span><b class="${o.cuentas&&o.vencida?"ev-late":""}">${o.cuentas?`${$(o.cuentas,"cuenta")} no llegan`:"Todas llegan"}</b></span>
            </a></li>`}).join("")}
      </ul>
      <div id="ev-info-plan" hidden>
        <p>El plan funciona por <b>metas acumuladas</b>: «al 31 de agosto deberías llevar el 60 %». Cada familia abona cuando puede, con un mínimo de ${d(((u=n.event.plan)==null?void 0:u.minAbono)||0)}.</p>
        <p>Las metas dependen de lo que le toca HOY a cada cuenta. Si el anfitrión aporta, alguien cancela o cambia de paquete, se recalculan solas: nunca hay que rehacer cuotas.</p>
        <p class="info-modal__hint">Toca una fila para ver las cuentas que no llegan a esa meta.</p>
      </div>
    </section>`}function Ae(n){const a=U().slice(0,7),t=(n.summary.series||[]).filter(l=>l.month<=a);return`
    <article class="panel ev-months">
      <div class="panel__header"><h2 class="panel__title">Recaudo por mes</h2><span class="muted ev-small">Toca una barra para ver el mes</span></div>
      <div class="ev-months__chart" id="ev-month-chart">${t.length?se({data:t.map(l=>({label:Y(l.month),value:l.pagadoMes})),formatValue:ke,color:"#0058c1",keepZero:!0}):'<p class="ev-empty">Todavía no hay pagos.</p>'}</div>
    </article>`}function Me(n,a=J(n.event.id)){const t=n.view.amounts||n.view.role==="admin",i=n.summary.accounts.filter(l=>l.kind!=="anfitrion"&&l.status!=="sin_cargos").sort((l,u)=>(u.exigible||0)-(l.exigible||0)||(u.diasAtraso||0)-(l.diasAtraso||0)||(u.saldo||0)-(l.saldo||0)).slice(0,8);return`
    <article class="panel ev-accounts">
      <div class="panel__header"><h2 class="panel__title">Cuentas</h2><a class="link ev-link" href="${p(a("people"))}">Ver todas ${f("arrowRight")}</a></div>
      ${i.length?`
        <ul class="ev-acclist ev-rows">
          ${i.map(l=>`
            <li>
              <a class="ev-acclist__row" href="${p(a("people",{cuenta:l.accountId}))}">
                <span class="ev-acclist__name"><strong>${p(l.displayName)}</strong><small>${p(be(n.accounts.find(u=>M(u.id,l.accountId))))}</small></span>
                ${Q(l)}
                <span class="ev-acclist__amt">${t&&!l.amountsHidden?l.exigible>0?`<b class="ev-late">${d(l.exigible)}</b><small>vencido</small>`:l.saldo>0?`<b>${d(l.saldo)}</b><small>por pagar</small>`:l.saldo<0?`<b>${d(-l.saldo)}</b><small>a favor</small>`:"<b>—</b>":""}</span>
              </a>
            </li>`).join("")}
        </ul>`:fe("Sin cuentas con cargos","Aparecen cuando las invitaciones confirman.")}
      ${t?"":`<p class="ev-note ev-note--inline">${f("lock")}Solo estados: en este evento los montos de cada familia son privados.</p>`}
    </article>`}function Te(n){return n.filter(a=>!(a.kind==="cargo"||a.kind==="aporte_anfitrion"&&a.origin==="regla_paquete"))}function Ne(n){const a=Te(n.lines),t=!n.view.amounts&&n.view.role!=="admin";return`
    <section class="panel ev-movements">
      <div class="panel__header">
        <h2 class="panel__title">Movimientos recientes</h2>
        <button type="button" class="btn btn--ghost btn--sm" id="ev-money-csv">${f("download")}Exportar CSV</button>
      </div>
      ${t?`<p class="ev-note ev-note--inline">${f("lock")}Ves los movimientos de la cuenta del anfitrión. Los de cada familia son privados.</p>`:""}
      ${ye(a,{limit:10,showRef:n.view.role==="admin",accountName:i=>(n.accounts.find(l=>M(l.id,i))||{}).displayName||""})}
    </section>`}function Pe(n,a){const t=(n.summary.series||[]).find(e=>e.month===a),i=n.lines.filter(e=>le.includes(e.kind)&&String(e.date).startsWith(a)),l=new Map;i.forEach(e=>{const c=String(e.accountId);l.has(c)||l.set(c,{total:0,n:0});const r=l.get(c);r.total-=e.amount,r.n+=1});const u=e=>(n.accounts.find(c=>M(c.id,e))||{}).displayName||"Cuenta",o=[...l.entries()].sort((e,c)=>c[1].total-e[1].total),v=!n.view.amounts&&n.view.role!=="admin";return`
    <div class="period-detail__summary ev-month__summary">
      <div class="period-detail__hero">
        <span class="period-detail__hero-label">Recaudado en el mes</span>
        <strong class="period-detail__hero-value">${d(t?t.pagadoMes:0)}</strong>
      </div>
      <div class="period-detail__stats">
        <div class="period-stat"><span class="period-stat__value">${d(t?t.pagadoAcum:0)}</span><span class="period-stat__label">Acumulado</span></div>
        <div class="period-stat"><span class="period-stat__value">${d(t?t.metaAcum:0)}</span><span class="period-stat__label">Meta acumulada</span></div>
      </div>
    </div>
    ${o.length?`
      <ul class="ev-acclist">
        ${o.map(([e,c])=>`
          <li><div class="ev-acclist__row">
            <span class="ev-acclist__name"><strong>${p(u(e))}</strong><small>${$(c.n,"movimiento")}</small></span>
            <span></span>
            <span class="ev-acclist__amt"><b>${d(c.total)}</b></span>
          </div></li>`).join("")}
      </ul>`:""}
    ${v?`<p class="ev-note">${f("lock")}El detalle por familia es privado en este evento: aquí ves el total del mes y los pagos de la cuenta del anfitrión.</p>`:""}`}const G=["¿A quién?","¿Cuánto?","Confirmar"];function He(n){const a=new Map(n.accounts.filter(t=>t.kind!=="anfitrion").map(t=>[String(t.id),t]));return n.guests.filter(t=>t.status!=="cancelado"&&t.attendance==="si"&&a.has(String(t.accountId))).map(t=>({g:t,a:a.get(String(t.accountId))}))}function O(n,a={},{onDone:t}={}){const{event:i}=n,l=W(i.type,n.summary.host?n.summary.host.displayName:i.hostDisplayName),u=He(n),o=[...new Set(u.map(s=>s.a.groupTag).filter(Boolean))].sort((s,g)=>s.localeCompare(g,"es")),v=new Set((a.accountIds||[]).map(String)),e={step:0,who:v.size?"personas":"todas",group:o[0]||"",picked:new Set(u.filter(s=>v.has(String(s.a.id))).map(s=>String(s.g.id))),mode:"por_persona",amount:0,preview:null},c=n.view.amounts||n.view.role==="admin";let r=document.getElementById("ev-aportar");r&&r.remove(),r=document.createElement("div"),r.className="modal-overlay ev-modal-overlay",r.id="ev-aportar",r.innerHTML=`
    <div class="modal ev-modal" role="dialog" aria-modal="true" aria-labelledby="ev-aportar-title">
      <div class="modal__header ev-modal__header">
        <div>
          <h2 class="modal__title" id="ev-aportar-title">Aportar a ${p(l.personas.toLowerCase())}</h2>
          <p class="modal__subtitle" id="ev-aportar-sub"></p>
        </div>
        <button type="button" class="modal__close ev-modal__close" data-close aria-label="Cerrar">${f("x")}</button>
      </div>
      <ol class="ev-wsteps" aria-hidden="true">${G.map((s,g)=>`<li data-i="${g}"><span>${g+1}</span>${p(s)}</li>`).join("")}</ol>
      <div class="ev-wbody" id="ev-aportar-body"></div>
      <div class="ev-modal__foot">
        <button type="button" class="btn btn--ghost" data-back>${f("arrowLeft")}Atrás</button>
        <button type="button" class="btn btn--primary" data-next>Siguiente${f("arrowRight")}</button>
      </div>
    </div>`,K(r);const h=r.querySelector("#ev-aportar-body"),S=r.querySelector("#ev-aportar-sub"),_=r.querySelector("[data-back]"),y=r.querySelector("[data-next]"),w=()=>e.who==="todas"?u:e.who==="grupo"?u.filter(s=>s.a.groupTag===e.group):u.filter(s=>e.picked.has(String(s.g.id))),x=()=>e.who==="todas"?{}:e.who==="grupo"?{groupTag:e.group}:{guestIds:[...e.picked].map(Number)},k=()=>`
    <div class="ev-options" role="radiogroup" aria-label="A quién">
      <label class="ev-option ${e.who==="todas"?"is-on":""}">
        <input type="radio" name="ev-who" value="todas" ${e.who==="todas"?"checked":""} />
        <span class="ev-option__ico">${f("users")}</span>
        <span><strong>Todas las personas confirmadas</strong><small>${$(u.length,"persona")}</small></span>
      </label>
      ${o.length>1?`
        <label class="ev-option ${e.who==="grupo"?"is-on":""}">
          <input type="radio" name="ev-who" value="grupo" ${e.who==="grupo"?"checked":""} />
          <span class="ev-option__ico">${f("layers")}</span>
          <span><strong>Un ${p(l.grupo.toLowerCase())}</strong><small>Por ejemplo, solo ${p(o[0])}</small></span>
        </label>
        <div class="ev-option__more" ${e.who==="grupo"?"":"hidden"}>
          <select class="form__input" id="ev-who-group" aria-label="${p(l.grupo)}">
            ${o.map(s=>`<option value="${p(s)}" ${s===e.group?"selected":""}>${p(s)} · ${$(u.filter(g=>g.a.groupTag===s).length,"persona")}</option>`).join("")}
          </select>
        </div>`:""}
      <label class="ev-option ${e.who==="personas"?"is-on":""}">
        <input type="radio" name="ev-who" value="personas" ${e.who==="personas"?"checked":""} />
        <span class="ev-option__ico">${f("userCheck")}</span>
        <span><strong>Personas elegidas</strong><small>${e.picked.size?`${$(e.picked.size,"elegida","elegidas")}`:"Marca a quién"}</small></span>
      </label>
      <div class="ev-option__more" ${e.who==="personas"?"":"hidden"}>
        <input type="search" class="form__input ev-pick-q" placeholder="Buscar persona o ${p(l.grupo.toLowerCase())}..." aria-label="Buscar persona" />
        <div class="ev-pick">
          ${[...u].sort((s,g)=>Number(e.picked.has(String(g.g.id)))-Number(e.picked.has(String(s.g.id)))).map(s=>`
            <label class="ev-pick__row" data-terms="${p(`${B(s.g)} ${s.a.displayName} ${s.a.groupTag}`.toLowerCase())}">
              <input type="checkbox" value="${p(s.g.id)}" ${e.picked.has(String(s.g.id))?"checked":""} />
              <span><strong>${p(B(s.g))}</strong><small>${p(s.a.displayName)}${s.a.groupTag?` · ${p(s.a.groupTag)}`:""}</small></span>
            </label>`).join("")}
        </div>
      </div>
    </div>`,X=()=>{const s=w().length;return`
      <div class="ev-seg ev-seg--wide" role="group" aria-label="Cómo aportar">
        <button type="button" data-mode="por_persona" class="${e.mode==="por_persona"?"is-active":""}">Un valor por persona</button>
        <button type="button" data-mode="total" class="${e.mode==="total"?"is-active":""}">Un total que se reparte</button>
      </div>
      <label class="ev-amount">
        <span class="ev-amount__label">${e.mode==="total"?"Total a repartir":"Valor para cada persona"}</span>
        <span class="ev-amount__box"><span>$</span><input type="text" inputmode="numeric" id="ev-amount" autocomplete="off" value="${e.amount?e.amount.toLocaleString("es-CO"):""}" placeholder="0" aria-describedby="ev-amount-hint" /></span>
      </label>
      <div class="ev-quick">${(e.mode==="total"?[1e6,2e6,5e6]:[1e5,18e4,25e4]).map(g=>`<button type="button" class="ev-chipbtn" data-quick="${p(g)}">${d(g)}</button>`).join("")}</div>
      <p class="ev-amount__hint" id="ev-amount-hint"></p>
      <p class="ev-note">${f("info")}Para ${$(s,"persona")}. Valores en múltiplos de $ 1.000. Nadie recibe más de lo que le toca: el exceso no se aplica.</p>`},Z=()=>{const s=e.preview;if(!s)return'<p class="ev-empty">Calculando…</p>';const g=s.mode==="por_persona"?d(s.perPerson):`unos ${d(s.perPerson)}`,b=s.accountsWithCredit;return`
      <div class="ev-effect">
        <div class="ev-effect__big">
          <span>${f("gift")}</span>
          <p>Cada ${p(l.persona.toLowerCase())} baja <b>${g}</b>; tu cuenta sube <b>${d(s.totalApplied)}</b>.</p>
        </div>
        <dl class="ev-effect__grid">
          <div><dt>Personas</dt><dd>${s.recipients.filter(m=>m.applied>0).length}</dd></div>
          <div><dt>Cuentas</dt><dd>${s.accounts.filter(m=>m.applied>0).length}</dd></div>
          <div><dt>Tu cuenta cubre</dt><dd>${d(s.hostNetoAntes)} <span class="ev-arrow">${f("arrowRight")}</span> ${d(s.hostNetoDespues)}</dd></div>
        </dl>
        ${s.totalExcess>0?`<p class="ev-note">${f("info")}${d(s.totalExcess)} no se aplican: hay cuentas a las que ya les cubres todo lo que les toca.</p>`:""}
        ${b.length?`
          <div class="ev-warn">
            <strong>${f("alert")}${$(b.length,"cuenta ya pagó","cuentas ya pagaron")} todo y quedaría${b.length===1?"":"n"} con saldo a favor</strong>
            <ul>${b.slice(0,6).map(m=>`<li>${p(m.displayName)}${c?` · a favor ${d(m.aFavorDespues)}`:""}</li>`).join("")}${b.length>6?`<li>y ${b.length-6} más</li>`:""}</ul>
            <small>CS Travel Group les devuelve ese saldo o lo deja para otro viaje.</small>
          </div>`:""}
      </div>`},T=()=>{var g;const s=((g=r.querySelector("#ev-amount"))==null?void 0:g.value)||"";return Number(s.replace(/\D/g,""))||0},I=()=>{const s=r.querySelector("#ev-amount-hint");if(!s)return;const g=w().length,b=T();if(!b){s.textContent="";return}s.textContent=e.mode==="total"?`${d(b)} ÷ ${$(g,"persona")} ≈ ${d(g?Math.floor(b/g/1e3)*1e3:0)} por persona`:`${$(g,"persona")} × ${d(b)} = ${d(b*g)}`},L=(s=0)=>{S.textContent=`Paso ${e.step+1} de 3 · ${G[e.step]}`,r.querySelectorAll(".ev-wsteps li").forEach((g,b)=>{g.classList.toggle("is-done",b<e.step),g.classList.toggle("is-current",b===e.step)}),h.innerHTML=`<div class="ev-wpane ${s>0?"from-right":s<0?"from-left":""}">${[k,X,Z][e.step]()}</div>`,_.hidden=e.step===0,y.innerHTML=e.step===2&&e.preview?`${f("gift")}Aportar ${d(e.preview.totalApplied)}`:`Siguiente${f("arrowRight")}`,ne(h),ee()},ee=()=>{var g,b;h.querySelectorAll('input[name="ev-who"]').forEach(m=>m.addEventListener("change",()=>{e.who=m.value,L()})),(g=h.querySelector("#ev-who-group"))==null||g.addEventListener("change",m=>{e.group=m.target.value}),h.querySelectorAll('.ev-pick input[type="checkbox"]').forEach(m=>m.addEventListener("change",()=>{m.checked?e.picked.add(m.value):e.picked.delete(m.value);const A=h.querySelector(".ev-option.is-on small");A&&(A.textContent=e.picked.size?$(e.picked.size,"elegida","elegidas"):"Marca a quién")})),(b=h.querySelector(".ev-pick-q"))==null||b.addEventListener("input",m=>{const A=m.target.value.trim().toLowerCase();h.querySelectorAll(".ev-pick__row").forEach(D=>{D.hidden=A&&!D.dataset.terms.includes(A)})}),h.querySelectorAll("[data-mode]").forEach(m=>m.addEventListener("click",()=>{e.amount=T(),e.mode=m.dataset.mode,L()}));const s=h.querySelector("#ev-amount");s&&(s.addEventListener("input",()=>{const m=Number(s.value.replace(/\D/g,""))||0;s.value=m?m.toLocaleString("es-CO"):"",I()}),s.addEventListener("keydown",m=>{m.key==="Enter"&&(m.preventDefault(),y.click())}),setTimeout(()=>s.focus(),60),I()),h.querySelectorAll("[data-quick]").forEach(m=>m.addEventListener("click",()=>{s.value=Number(m.dataset.quick).toLocaleString("es-CO"),I(),s.focus()}))},R=()=>{r.classList.remove("is-open"),qe({aportar:null}),setTimeout(()=>r.remove(),360)};y.addEventListener("click",async()=>{if(e.step===0){if(!w().length){F(y),q(e.who==="personas"?"Marca al menos una persona.":"No hay personas confirmadas para ese aporte.","error");return}e.step=1,L(1);return}if(e.step===1){const b=T();if(!b||b%1e3!==0){F(r.querySelector(".ev-amount__box")),q("Escribe un valor en múltiplos de $ 1.000.","error");return}e.amount=b,E(y,!0);try{if(e.preview=await V.previewContribution(i.id,{target:x(),mode:e.mode,amount:b}),e.preview.totalApplied<=0){q("Ninguna de esas personas puede recibir ese aporte: ya les cubres todo.","error");return}e.step=2,L(1)}catch(m){q(m.message||"No se pudo calcular el aporte.","error")}finally{E(y,!1),e.step===2&&(y.innerHTML=`${f("gift")}Aportar ${d(e.preview.totalApplied)}`)}return}const s=e.preview;if(await de({title:"Confirmar el aporte",message:`<p>Vas a aportar <strong>${d(s.totalApplied)}</strong> a ${$(s.recipients.filter(b=>b.applied>0).length,"persona")}. Su parte baja y la cuenta de ${p(n.summary.host?n.summary.host.displayName:"el anfitrión")} sube lo mismo.</p>${s.accountsWithCredit.length?`<p class="cst-modal__note">${$(s.accountsWithCredit.length,"cuenta quedará","cuentas quedarán")} con saldo a favor.</p>`:""}<p class="cst-modal__note">Queda registrado en el libro del evento. Si hubo un error, CS Travel Group lo corrige con otro movimiento.</p>`,confirmLabel:"Sí, aportar",cancelLabel:"Revisar"})){E(y,!0);try{await V.contribute(i.id,{target:x(),mode:e.mode,amount:e.amount}),q(`Aporte registrado: ${d(s.totalApplied)}. Las metas de cada cuenta ya se recalcularon.`,"success"),R(),t==null||t()}catch(b){q(b.message||"No se pudo registrar el aporte.","error")}finally{E(y,!1)}}}),_.addEventListener("click",()=>{e.step>0&&(e.step===1&&(e.amount=T()),e.step-=1,L(-1))}),r.addEventListener("click",s=>{(s.target===r||s.target.closest("[data-close]"))&&R()}),r.addEventListener("keydown",s=>{s.key==="Escape"&&R()}),L(),r.offsetWidth,r.classList.add("is-open"),setTimeout(()=>{var s;return(s=r.querySelector(".ev-modal__close"))==null?void 0:s.focus({preventScroll:!0})},80)}let j=null;const Oe={async render(n){j=await me(n);const{user:a,events:t,data:i}=j;if(!i)return he(a);const{event:l}=i;return`
      <div class="evp">
        <div class="page-header ev-head">
          <div class="ev-head__text">
            <h1 class="page-title">Dinero</h1>
            <p class="page-subtitle">${p(l.title)} · el dinero entra solo por los pagos del portal</p>
          </div>
          <div class="page-header__actions ev-head__actions">
            ${ge(t,l,"#/event/money")}
          </div>
        </div>
        ${Se(i)}
        <section class="ev-grid ev-grid--main">
          ${Le(i)}
          ${Ee(i)}
        </section>
        ${xe(i)}
        <section class="ev-grid ev-grid--2">
          ${Ae(i)}
          ${Me(i)}
        </section>
        ${Ne(i)}
        <div class="modal-overlay modal-overlay--doctor" id="ev-month-modal">
          <div class="modal modal--period" role="dialog" aria-modal="true" aria-labelledby="ev-month-title">
            <div class="modal__header">
              <div><h2 class="modal__title" id="ev-month-title">Mes</h2><p class="modal__subtitle">Pagos que entraron en el mes</p></div>
              <button type="button" class="modal__close ev-modal__close" data-close-month aria-label="Cerrar">${f("x")}</button>
            </div>
            <div id="ev-month-body"></div>
          </div>
        </div>
      </div>`},async afterRender(n){var i,l;const{data:a}=j||{};if(!a)return;const t=document.querySelector(".evp");if(pe(t),ae(),ue(t),Ie(t,a),(i=t.querySelector("#ev-open-aportar"))==null||i.addEventListener("click",()=>O(a,{},{onDone:z})),n.query.aportar&&a.view.can&&a.view.can.contribute){const u=String(n.query.aportar).split(",").filter(Boolean);setTimeout(()=>O(a,{accountIds:u},{onDone:z}),250)}n.query.ver==="anfitrion"&&((l=t.querySelector("#anfitrion"))==null||l.scrollIntoView({behavior:"smooth",block:"center"})),ve(a)}};function Ie(n,a){var v,e;te()&&((v=n.querySelector("#ev-host-pay"))==null||v.addEventListener("click",async c=>{c.preventDefault();const r=c.currentTarget;E(r,!0);try{const{code:h}=await V.startHostPayment(a.event.id,a.summary.host.payment.suggested);window.location.assign(`/pago?codigo=${encodeURIComponent(h)}`)}catch(h){q(h.message||"No pudimos preparar el pago. Intenta de nuevo.","error"),E(r,!1)}})),n.querySelectorAll(".ev-plan tr[data-href]").forEach(c=>c.addEventListener("keydown",r=>{r.key==="Enter"&&(window.location.hash=c.dataset.href)}));const t=K(n.querySelector("#ev-month-modal")),i=n.querySelector("#ev-month-chart"),l=U().slice(0,7),u=(a.summary.series||[]).filter(c=>c.month<=l),o=()=>{t==null||t.classList.remove("is-open"),i==null||i.querySelectorAll(".column-chart__col").forEach(c=>c.classList.remove("is-active","is-dimmed"))};i==null||i.querySelectorAll(".column-chart__col:not(.column-chart__col--empty)").forEach((c,r,h)=>{c.classList.add("column-chart__col--clickable"),c.setAttribute("tabindex","0"),c.setAttribute("role","button");const S=()=>{var w,x;const _=(x=(w=c.querySelector("small"))==null?void 0:w.textContent)==null?void 0:x.trim(),y=u.find(k=>Y(k.month)===_);!y||!t||(h.forEach(k=>{k.classList.toggle("is-active",k===c),k.classList.toggle("is-dimmed",k!==c)}),t.querySelector("#ev-month-title").textContent=_e(y.month),t.querySelector("#ev-month-body").innerHTML=Pe(a,y.month),t.classList.add("is-open"))};c.addEventListener("click",S),c.addEventListener("keydown",_=>{(_.key==="Enter"||_.key===" ")&&(_.preventDefault(),S())})}),t==null||t.addEventListener("click",c=>{(c.target===t||c.target.closest("[data-close-month]"))&&o()}),document.addEventListener("keydown",c=>{c.key==="Escape"&&(t!=null&&t.classList.contains("is-open"))&&o()}),(e=n.querySelector("#ev-money-csv"))==null||e.addEventListener("click",()=>{const c=r=>(a.accounts.find(h=>M(h.id,r))||{}).displayName||"";$e(`movimientos-${a.event.slug||a.event.id}`,[["Fecha",r=>r.date],["Cuenta",r=>c(r.accountId)],["Tipo",r=>r.kind],["Descripción",r=>r.description],["Valor",r=>r.amount],["Método",r=>r.method||""],["Referencia",r=>r.reference||""]],[...a.lines].sort((r,h)=>r.date<h.date?1:-1))})}re({"#/event/money":{version:1,title:"Dinero del evento",intro:{que:"Las cuentas del viaje: cuánto vale, cuánto ha entrado, cuánto falta y quién paga qué.",para:"Seguir el recaudo sin Excel y pagar o aportar desde la cuenta del anfitrión.",como:"Revisa las cuatro cifras de arriba, luego tu cuenta como anfitrión. Toca una fila del plan de pagos para ver quién no llega a esa meta."},steps:[{sel:".ev-kpis--four",title:"Las cuatro cifras",text:"Valor del evento, lo recaudado, lo que falta y lo vencido hoy. El botón «?» explica cada una con los números del evento."},{panel:"Quién paga qué",title:"Quién paga qué",text:"Lo que cubre el anfitrión frente a lo que pagan los invitados, con lo pagado de cada lado."},{panel:"Tu cuenta como anfitrión",title:"Tu cuenta",text:"Lo que cubres, lo que has pagado y tu próxima meta. «Pagar» abre la pasarela; «Aportar» reparte un valor entre los invitados."},{panel:"Plan de pagos",title:"Plan de pagos",text:"Las metas del evento con lo recaudado a cada fecha. Toca una fila para ver las cuentas que no llegan."},{panel:"Recaudo por mes",title:"Mes a mes",text:"Lo que entró cada mes. Toca una barra para ver el detalle."},{panel:"Cuentas",title:"Cuentas",text:"Las cuentas ordenadas por lo vencido: las primeras son las que más necesitan un recordatorio."},{panel:"Movimientos recientes",title:"Movimientos",text:"Pagos, coberturas y aportes, del más reciente al más antiguo. Exporta el CSV si lo necesitas."}]}});export{Oe as EventMoneyView,Me as accountsHtml,Ie as bindMoneyCommon,Ee as hostAccountHtml,Se as moneyKpisHtml,Ae as monthChartHtml,Ne as movementsPanelHtml,O as openContributionModal,xe as planHtml,Le as whoPaysHtml};

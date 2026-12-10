import{ac as w,i as re,w as ne,a1 as k,s as b,T as le,ae as ie,e as u,Y as Q,ad as L,a7 as ce,af as de,ag as J,ah as ue,_ as me,ai as ve,aj as pe,ab as be}from"./index-CIoCc3HP.js";import{s as X}from"./feedback-D8MccAI0.js";import{c as A}from"./ConfirmDialog-Budl7xlM.js";import{c as fe}from"./Drawer-sRguWB-g.js";import{bindOverview as ge,kpiCard as ye,renderOverview as he}from"./EventDashboardView-Bu7aikkQ.js";import{exportPeopleCsv as _e,bindPeoplePanel as $e,renderPeoplePanel as we}from"./EventPeopleView-C_BD4PHQ.js";import{openContributionModal as U,bindMoneyCommon as ke,moneyKpisHtml as Ee,whoPaysHtml as Ce,planHtml as Se,monthChartHtml as Le}from"./EventMoneyView-CW5TI4hH.js";import{s as f,e as v,p as q,k as qe,a as Y,r as Ne,l as I,n as Te,o as xe,m as p,q as Re,t as B,d as Z,c as Ie,u as Pe,j as G}from"./EventKit-DnG2gsLU.js";import"./payLink-D1tvtBC5.js";import"./csv-O1YX-rHC.js";import"./StatusBadge-DVU-j1Es.js";const O=[{key:"resumen",label:"Resumen",icon:"grid"},{key:"personas",label:"Personas",icon:"users"},{key:"dinero",label:"Dinero",icon:"wallet"}],ee={cargo:"Cargo",aporte_anfitrion:"Cobertura",descuento:"Descuento",cancelacion:"Cancelación",penalidad:"Penalidad",pago:"Pago",reembolso:"Reembolso",reverso_pago:"Reverso"},K={transferencia:"Transferencia",bold:"Bold",wompi:"Wompi"};let $=null;const R=6;function Ae(a){const{alerts:s}=a.summary,o=B(a.event.id),r=[];if(s.saldosAFavor.forEach(i=>r.push(`
    <li><a class="ev-alertrow ev-alertrow--blue" href="${u(o("money",{cuenta:i.accountId}))}">
      <span class="ev-alertrow__ico">${v("undo")}</span>
      <span class="ev-alertrow__txt"><strong>${u(i.displayName)}</strong><small>Saldo a favor por reembolsar${i.aFavor!=null?` · ${p(i.aFavor)}`:""}</small></span>
      ${v("chevronRight","ev-alertrow__chev")}
    </a></li>`)),s.metaBaja){const i=s.metaBaja;r.unshift(`
      <li><a class="ev-alertrow ev-alertrow--amber" href="${u(o("money"))}">
        <span class="ev-alertrow__ico">${v("flag")}</span>
        <span class="ev-alertrow__txt"><strong>Meta del ${u(G(i.date))} con recaudo bajo</strong><small>Va en ${Math.round(i.pct*100)} % · faltan ${p(i.falta)} en ${q(i.cuentas,"cuenta")}</small></span>
        ${v("chevronRight","ev-alertrow__chev")}
      </a></li>`)}const e=pe(a.lines||[]);return e.length&&r.unshift(`
      <li><a class="ev-alertrow ev-alertrow--amber" href="${u(o("money"))}">
        <span class="ev-alertrow__ico">${v("alert")}</span>
        <span class="ev-alertrow__txt"><strong>${q(e.length,"pago de prueba","pagos de prueba")} en los saldos</strong><small>No entró dinero real: corrígelos antes de abrir el evento.</small></span>
        ${v("chevronRight","ev-alertrow__chev")}
      </a></li>`),r.length?`
    <section class="panel ev-alerts">
      <div class="panel__header"><h2 class="panel__title">Alertas</h2><span class="muted ev-small">También llegan a la Cola de trabajo</span></div>
      <ul class="ev-alertlist ev-rows">${r.slice(0,R).join("")}</ul>${r.length>R?`
      <details class="ev-alerts__more">
        <summary style="cursor:pointer;font-weight:600;color:#0058c1;margin-top:12px;">Ver las otras ${r.length-R}</summary>
        <ul class="ev-alertlist ev-rows" style="margin-top:10px;">${r.slice(R).join("")}</ul>
      </details>`:""}
    </section>`:""}function je(a,s=null){const o=B(a.event.id),r=s?`
    <div class="ev-asorg">
      <span class="ev-asorg__ico">${v("eye")}</span>
      <p>Estás viendo lo que ve <b>${u(s.name)}</b> (permiso ${u(a.permission||"lectura")}${a.view.amounts?", con montos":", solo estados: sin montos de los invitados"}).</p>
      <button type="button" class="btn btn--ghost btn--sm" id="ev-as-admin">Volver a la vista de CS Travel Group</button>
    </div>`:"",e=!s&&a.summary.serviceEstimate!=null?ye({label:"Servicio CS Travel Group (estimado)",value:Ie(a.summary.serviceEstimate),hint:"Precio menos costo de terceros",icon:"briefcase",accent:"teal"}):"";return`
    ${r}
    ${he(a,{link:o,extraKpi:e,beforeCharts:s?"":Ae(a)})}`}function F({kind:a,data:s,accountId:o=null,onDone:r}){const e=a==="reembolso",i=me(),l=s.accounts.map(m=>({a:m,c:s.summary.byId.get(String(m.id))})).filter(({c:m})=>m&&(e?m.saldo<0:m.status!=="sin_cargos")).sort((m,g)=>(m.a.kind==="anfitrion"?-1:0)-(g.a.kind==="anfitrion"?-1:0)||m.a.displayName.localeCompare(g.a.displayName,"es"));if(!l.length){b(e?"No hay cuentas con saldo a favor.":"No hay cuentas con cargos.","info");return}const t=l.find(({a:m})=>w(m.id,o))||l[0],n=document.createElement("div");n.className="modal-overlay ev-modal-overlay",n.innerHTML=`
    <div class="modal ev-modal ev-modal--form" role="dialog" aria-modal="true" aria-labelledby="ev-mf-title">
      <div class="modal__header ev-modal__header">
        <div>
          <h2 class="modal__title" id="ev-mf-title">${e?"Registrar reembolso":"Registrar pago"}</h2>
          <p class="modal__subtitle">${e?"Devolución de un saldo a favor, con su comprobante.":"Transferencia verificada por CS Travel Group, con su comprobante."}</p>
        </div>
        <button type="button" class="modal__close ev-modal__close" data-close aria-label="Cerrar">${v("x")}</button>
      </div>
      <form class="form form--grid ev-mf" novalidate>
        <div class="form__group form__group--full">
          <label class="form__label" for="ev-mf-account">Cuenta</label>
          <select class="form__input" id="ev-mf-account">
            ${l.map(({a:m,c:g})=>`<option value="${u(m.id)}" ${m===t.a?"selected":""}>${u(m.displayName)} · ${e?`a favor ${p(-g.saldo)}`:g.saldo>0?`saldo ${p(g.saldo)}`:g.statusLabel}</option>`).join("")}
          </select>
        </div>
        <div class="form__group">
          <label class="form__label" for="ev-mf-amount">Valor</label>
          <div class="ev-amount__box ev-amount__box--sm"><span>$</span><input id="ev-mf-amount" inputmode="numeric" autocomplete="off" /></div>
          <small class="form__hint" id="ev-mf-hint"></small>
        </div>
        <div class="form__group">
          <label class="form__label" for="ev-mf-date">Fecha del movimiento</label>
          <input class="form__input" type="date" id="ev-mf-date" value="${u(i)}" max="${u(i)}" />
        </div>
        <div class="form__group">
          <label class="form__label" for="ev-mf-method">Método</label>
          <select class="form__input" id="ev-mf-method">
            ${Object.entries(K).map(([m,g])=>`<option value="${u(m)}">${g}</option>`).join("")}
          </select>
        </div>
        <div class="form__group">
          <label class="form__label" for="ev-mf-ref">Referencia o comprobante</label>
          <input class="form__input" id="ev-mf-ref" placeholder="Ej. TRF-102938" />
        </div>
        ${e?'<div class="form__group form__group--full"><label class="form__label" for="ev-mf-reason">Motivo</label><textarea class="form__input" id="ev-mf-reason" rows="2" placeholder="Ej. Aporte del fondo después de pagar todo"></textarea></div>':'<label class="ev-check form__group--full"><input type="checkbox" id="ev-mf-credit" /><span>El pago supera el saldo y genera <b>saldo a favor</b></span></label>'}
      </form>
      <div class="ev-modal__foot">
        <button type="button" class="btn btn--ghost" data-close>Cancelar</button>
        <button type="button" class="btn btn--primary" id="ev-mf-save">${v(e?"undo":"receipt")}${e?"Registrar reembolso":"Registrar pago"}</button>
      </div>
    </div>`,Pe(n),Q(n);const c=m=>n.querySelector(m),d=()=>l.find(({a:m})=>w(m.id,c("#ev-mf-account").value))||t,y=()=>Number((c("#ev-mf-amount").value||"").replace(/\D/g,""))||0,h=()=>{const{c:m}=d();c("#ev-mf-hint").textContent=e?`Máximo ${p(-m.saldo)}`:m.saldo>0?`Saldo pendiente: ${p(m.saldo)}`:"La cuenta no tiene saldo pendiente."};c("#ev-mf-amount").addEventListener("input",m=>{const g=Number(m.target.value.replace(/\D/g,""))||0;m.target.value=g?g.toLocaleString("es-CO"):""}),c("#ev-mf-account").addEventListener("change",h),h();const C=()=>{n.classList.remove("is-open"),setTimeout(()=>n.remove(),360)};n.addEventListener("click",m=>{(m.target===n||m.target.closest("[data-close]"))&&C()}),n.addEventListener("keydown",m=>{m.key==="Escape"&&C()}),c("#ev-mf-save").addEventListener("click",async m=>{const g=m.currentTarget,{a:N,c:j}=d(),E=y(),T=c("#ev-mf-date").value,M=c("#ev-mf-method").value,x=c("#ev-mf-ref").value.trim(),z=e?c("#ev-mf-reason").value.trim():null,D=!e&&c("#ev-mf-credit").checked,S=(H,oe)=>{X(H),b(oe,"error")};if(!E)return S(c("#ev-mf-amount").closest(".ev-amount__box"),"Escribe el valor.");const W=ve(T,{today:i,event:s.event});if(W)return S(c("#ev-mf-date"),W);if(!x)return S(c("#ev-mf-ref"),"Escribe la referencia o el número del comprobante.");if(e&&E>-j.saldo)return S(c("#ev-mf-amount").closest(".ev-amount__box"),`El reembolso no puede pasar de ${p(-j.saldo)}.`);if(e&&!z)return S(c("#ev-mf-reason"),"Escribe el motivo del reembolso.");if(!e&&E>Math.max(0,j.saldo)&&!D)return S(c("#ev-mf-credit").closest(".ev-check"),"El pago supera el saldo: márcalo como «genera saldo a favor» si es correcto.");if(await A({title:e?"Confirmar reembolso":"Confirmar pago",message:`<p>${e?"Reembolso":"Pago"} de <strong>${p(E)}</strong> ${e?"a":"de"} <strong>${u(N.displayName)}</strong> por ${u(K[M])}, el ${u(G(T,{year:!0}))} (ref. ${u(x)}).</p><p class="cst-modal__note">Queda en el libro del evento. Si hay un error, se corrige con otro movimiento.</p>`,confirmLabel:e?"Registrar reembolso":"Registrar pago",cancelLabel:"Revisar"})){f(g,!0);try{e?await k.refund(N.id,{amount:E,method:M,reference:x,reason:z,date:T}):await k.registerPayment(N.id,{amount:E,date:T,method:M,reference:x,allowCredit:D}),b(e?`Reembolso de ${p(E)} registrado.`:`Pago de ${p(E)} registrado para ${N.displayName}.`,"success"),C(),r==null||r()}catch(H){b(H.message||"No se pudo registrar.","error"),f(g,!1)}}}),n.offsetWidth,n.classList.add("is-open"),setTimeout(()=>c("#ev-mf-amount").focus(),120)}async function Me(a,s,o,r){var n;let e;f(o,!0);try{e=await k.quoteCancellation(a.id)}catch(c){b(c.message||"No se pudo cotizar la cancelación.","error");return}finally{f(o,!1)}const i=c=>(s.accounts.find(d=>w(d.id,c))||{}).displayName||"Cuenta";if(!await A({title:`Cancelar el viaje de ${L(a)}`,message:`
      <p>Faltan <strong>${q(e.days,"día")}</strong> para el viaje: aplica el tramo del <strong>${e.pct} %</strong>.</p>
      <ul class="ev-quote">
        ${e.returned>0?`<li><span>Aportes que vuelven al anfitrión</span><b>${p(e.returned)}</b></li>`:""}
        ${e.perAccount.map(c=>`<li><span>${u(i(c.accountId))}${c.isHost?" (anfitrión)":""}: se cancela ${p(-c.cancelacion)}</span><b>${c.penalidad?`penalidad ${p(c.penalidad)}`:"sin penalidad"}</b></li>`).join("")}
      </ul>
      <label class="form__label" for="ev-cancel-reason">Motivo (obligatorio)</label>
      <textarea class="form__input" id="ev-cancel-reason" rows="2" placeholder="Ej. Enfermedad; avisó el acudiente por WhatsApp"></textarea>`,confirmLabel:"Cancelar su viaje",cancelLabel:"Volver",danger:!0}))return;const t=(((n=document.getElementById("ev-cancel-reason"))==null?void 0:n.value)||"").trim();if(!t){b("Escribe el motivo de la cancelación.","error"),X(o);return}f(o,!0);try{const c=await k.cancelGuest(a.id,{reason:t});b(`Viaje de ${L(a)} cancelado${c.penaltyTotal?` con penalidad de ${p(c.penaltyTotal)}`:" sin penalidad"}.`,"success"),r==null||r()}catch(c){b(c.message||"No se pudo cancelar.","error"),f(o,!1)}}function He(a,s){return{extraHtml:(o,r)=>{const e=a.guests.filter(l=>w(l.accountId,o.id)),i=e.some(l=>l.docsOk===!0||l.docsOk===!1);return`
        <section class="ev-drawer__section ev-admin">
          <h3>Solo CS Travel Group</h3>
          <div class="ev-admin__actions">
            ${r&&r.status!=="sin_cargos"?`<button type="button" class="btn btn--ghost btn--sm" data-adm="pay">${v("receipt")}Registrar pago</button>`:""}
            ${r&&r.saldo<0?`<button type="button" class="btn btn--ghost btn--sm" data-adm="refund">${v("undo")}Registrar reembolso</button>`:""}
            ${o.kind!=="anfitrion"?`<button type="button" class="btn btn--ghost btn--sm" data-adm="regen">${v("refresh")}Nuevo enlace personal</button>`:""}
          </div>
          ${e.length?`
            <ul class="ev-admin__people">
              ${e.map(l=>`
                <li class="${l.status==="cancelado"?"is-cancelled":""}">
                  <span class="ev-people__avatar">${u(Te(L(l)))}</span>
                  <span class="ev-admin__who"><strong>${u(L(l))}</strong><small>${u(ce[l.audience]||l.audience)}${l.status==="cancelado"?` · canceló ${u(xe(l.cancelledAt))}`:""}</small></span>
                  ${i&&l.status!=="cancelado"?`<button type="button" class="btn btn--ghost btn--sm ev-docbtn ${l.docsOk?"is-ok":""}" data-adm="docs" data-guest="${u(l.id)}" aria-pressed="${!!l.docsOk}">${v(l.docsOk?"checkCircle":"file")}${l.docsOk?"Docs completos":"Faltan docs"}</button>`:"<span></span>"}
                  ${l.status!=="cancelado"&&l.attendance==="si"?`<button type="button" class="btn btn--danger btn--sm" data-adm="cancel" data-guest="${u(l.id)}">${v("ban")}Cancelar</button>`:"<span></span>"}
                </li>`).join("")}
            </ul>`:""}
          <label class="form__label" for="ev-admin-notes">Notas internas de CS Travel Group</label>
          <textarea class="form__input ev-notes" id="ev-admin-notes" rows="3" maxlength="2000" placeholder="No las ve el organizador ni el invitado.">${u(o.adminNotes||"")}</textarea>
          <div class="ev-drawer__row-end"><button type="button" class="btn btn--ghost btn--sm" data-adm="notes">Guardar nota interna</button></div>
        </section>`},bindExtra:(o,r)=>{o.addEventListener("click",async e=>{const i=e.target.closest("[data-adm]");if(!i)return;const l=i.dataset.adm,t=i.dataset.guest?a.guests.find(n=>w(n.id,i.dataset.guest)):null;if(l==="pay"||l==="refund")fe(),F({kind:l==="pay"?"pago":"reembolso",data:a,accountId:r.id,onDone:()=>{Y({cuenta:r.id}),s==null||s()}});else if(l==="cancel"&&t)await Me(t,a,i,s);else if(l==="docs"&&t){f(i,!0);try{await k.setDocsOk(t.id,!t.docsOk),b(`Documentos de ${L(t)}: ${t.docsOk?"faltan":"completos"}.`,"success"),s==null||s()}catch(n){b(n.message||"No se pudo guardar.","error"),f(i,!1)}}else if(l==="regen"){if(!await A({title:"Nuevo enlace personal",message:`<p>El enlace actual de <strong>${u(r.displayName)}</strong> dejará de funcionar. Habrá que enviarle el nuevo.</p>`,confirmLabel:"Generar enlace nuevo",danger:!0}))return;f(i,!0);try{await k.regenerateAccessCode(r.id),b("Enlace nuevo generado. Envíaselo desde su ficha.","success"),s==null||s()}catch(c){b(c.message||"No se pudo generar.","error"),f(i,!1)}}else if(l==="notes"){f(i,!0);try{const n=o.querySelector("#ev-admin-notes").value;await k.updateAdminNotes(r.id,n),r.adminNotes=n,b("Nota interna guardada.","success")}catch(n){b(n.message||"No se pudo guardar.","error")}finally{f(i,!1)}}})}}}const ae=[{key:"todos",label:"Todo",kinds:null},{key:"caja",label:"Pagos y reembolsos",kinds:J},{key:"cargos",label:"Cargos",kinds:["cargo","descuento"]},{key:"coberturas",label:"Coberturas y aportes",kinds:ue},{key:"cancelaciones",label:"Cancelaciones",kinds:["cancelacion","penalidad"]}],_={f:"todos",account:"",limit:40};function Oe(a){var l;const s=new Map(a.accounts.map(t=>[String(t.id),t])),o=new Set(a.lines.filter(t=>t.correctsId!=null).map(t=>String(t.correctsId))),r=(l=ae.find(t=>t.key===_.f))==null?void 0:l.kinds,e=a.lines.filter(t=>(!r||r.includes(t.kind))&&(!_.account||w(t.accountId,_.account))).sort((t,n)=>t.date===n.date?Number(n.id)-Number(t.id):t.date<n.date?1:-1);if(!e.length)return{html:Z("Sin movimientos con esos filtros"),total:0,shown:0};const i=e.slice(0,_.limit);return{total:e.length,shown:i.length,html:`
      <div class="table-wrapper">
        <table class="data-table ev-table ev-ledger">
          <thead><tr><th>Fecha</th><th>Cuenta</th><th>Tipo</th><th>Descripción</th><th class="ev-num">Valor</th><th class="ev-actcol"><span class="sr-only">Acción</span></th></tr></thead>
          <tbody>
            ${i.map(t=>{const n=t.correctsId!=null,c=o.has(String(t.id)),d=J.includes(t.kind);return`
                <tr class="${n||c?"is-muted":""}">
                  <td class="ev-nowrap">${u(G(t.date,{year:!0}))}</td>
                  <td><div class="ev-who"><span>${u((s.get(String(t.accountId))||{}).displayName||"—")}</span></div></td>
                  <td><span class="ev-kind ev-kind--${u(t.kind)}">${u(ee[t.kind]||t.kind)}</span></td>
                  <td class="ev-desc">${u(t.description||"")}${t.reference?`<small> · ${u(t.reference)}</small>`:""}${n?`<small class="ev-corr">Corrige el movimiento #${u(t.correctsId)}${t.reason?` · ${u(t.reason)}`:""}</small>`:""}${c?'<small class="ev-corr">Corregido</small>':""}</td>
                  <td class="ev-num ${d?"is-cash":""}">${d?t.amount<0?`+ ${p(-t.amount)}`:`− ${p(t.amount)}`:t.amount>=0?p(t.amount):`− ${p(-t.amount)}`}</td>
                  <td class="ev-actcol"><div class="row-actions">${!n&&!c?`<button type="button" class="btn btn--ghost btn--sm" data-correct="${u(t.id)}">${v("edit")}Corregir</button>`:'<span class="row-actions__slot"></span>'}</div></td>
                </tr>`}).join("")}
          </tbody>
        </table>
      </div>
      ${e.length>i.length?`<div class="ev-more"><button type="button" class="btn btn--ghost btn--sm" id="ev-ledger-more">Mostrar ${Math.min(40,e.length-i.length)} más</button></div>`:""}`}}function Fe(a){const s=B(a.event.id),o=a.summary.alerts.saldosAFavor,r=a.accounts.filter(e=>a.lines.some(i=>w(i.accountId,e.id))).sort((e,i)=>(e.kind==="anfitrion"?-1:0)-(i.kind==="anfitrion"?-1:0)||e.displayName.localeCompare(i.displayName,"es"));return`
    ${Ee(a)}
    <section class="ev-grid ev-grid--main">
      ${Ce(a)}
      <article class="panel ev-favors">
        <div class="panel__header"><h2 class="panel__title">Saldos a favor por reembolsar</h2><span class="muted ev-small">${p(a.summary.totals.saldosAFavor)}</span></div>
        ${o.length?`
          <ul class="ev-acclist ev-rows">
            ${o.map(e=>`
              <li><div class="ev-acclist__row">
                <span class="ev-acclist__name"><strong>${u(e.displayName)}</strong><small>A favor ${p(e.aFavor)}</small></span>
                <span></span>
                <button type="button" class="btn btn--sm ev-act-soft" data-refund="${u(e.accountId)}">${v("undo")}Reembolsar</button>
              </div></li>`).join("")}
          </ul>`:Z("Nada por reembolsar","Cuando una cuenta pague de más o reciba un aporte después de pagar todo, aparece aquí.")}
      </article>
    </section>
    ${Se(a,s)}
    <section class="ev-grid ev-grid--2 ev-grid--ledger">
      ${Le(a)}
      <article class="panel ev-f03">
        <div class="panel__header"><h2 class="panel__title">Servicio CS Travel Group</h2></div>
        <p class="ev-f03__big">${p(a.summary.serviceEstimate||0)}</p>
        <p class="muted ev-small">Servicio estimado del evento: precio de cada paquete menos el costo de terceros, de las personas activas. El recaudo es un pasivo a favor de terceros; solo el servicio es ingreso. Las penalidades se exportan aparte.</p>
        <button type="button" class="btn btn--ghost btn--sm" id="ev-f03-csv">${v("download")}Exportar libro con el reparto</button>
      </article>
    </section>
    <section class="panel ev-ledger-panel">
      <div class="panel__header">
        <h2 class="panel__title">Libro del evento</h2>
        <div class="ev-ledger__actions">
          <button type="button" class="btn btn--primary btn--sm" id="ev-register-pay">${v("receipt")}Registrar pago</button>
        </div>
      </div>
      <div class="ev-toolbar">
        <select class="form__input ev-group-select" id="ev-ledger-account" aria-label="Cuenta">
          <option value="">Todas las cuentas</option>
          ${r.map(e=>`<option value="${u(e.id)}" ${w(e.id,_.account)?"selected":""}>${u(e.displayName)}</option>`).join("")}
        </select>
        <div class="ev-chipbar ev-chipbar--inline" role="group" aria-label="Tipo de movimiento">
          ${ae.map(e=>`<button type="button" class="ev-chipbtn ev-chipbtn--plain ${_.f===e.key?"is-active":""}" data-lf="${u(e.key)}">${u(e.label)}</button>`).join("")}
        </div>
        <span class="ev-toolbar__count" id="ev-ledger-count"></span>
      </div>
      <div id="ev-ledger-body"></div>
      <div class="modal-overlay modal-overlay--doctor" id="ev-month-modal">
        <div class="modal modal--period" role="dialog" aria-modal="true" aria-labelledby="ev-month-title">
          <div class="modal__header">
            <div><h2 class="modal__title" id="ev-month-title">Mes</h2><p class="modal__subtitle">Pagos que entraron en el mes</p></div>
            <button type="button" class="modal__close ev-modal__close" data-close-month aria-label="Cerrar">${v("x")}</button>
          </div>
          <div id="ev-month-body"></div>
        </div>
      </div>
    </section>`}function Ve(a,s){var i,l,t;const o=a.querySelector("#ev-ledger-body"),r=a.querySelector("#ev-ledger-count"),e=()=>{var y;const{html:n,total:c,shown:d}=Oe(s);o.innerHTML=n,r.textContent=c?`${d} de ${q(c,"movimiento")}`:"",(y=o.querySelector("#ev-ledger-more"))==null||y.addEventListener("click",()=>{_.limit+=40,e()})};(i=a.querySelector("#ev-ledger-account"))==null||i.addEventListener("change",n=>{_.account=n.target.value,_.limit=40,e()}),a.querySelectorAll("[data-lf]").forEach(n=>n.addEventListener("click",()=>{_.f=n.dataset.lf,_.limit=40,a.querySelectorAll("[data-lf]").forEach(c=>c.classList.toggle("is-active",c===n)),e()})),o.addEventListener("click",async n=>{var C;const c=n.target.closest("[data-correct]");if(!c)return;const d=s.lines.find(m=>w(m.id,c.dataset.correct));if(!await A({title:"Corregir movimiento",message:`
        <p>Se agrega una línea contraria a «${u(d.description)}» (${p(Math.abs(d.amount))}). El movimiento original no se borra: queda la historia completa.</p>
        <label class="form__label" for="ev-corr-reason">Motivo (obligatorio)</label>
        <textarea class="form__input" id="ev-corr-reason" rows="2" placeholder="Ej. Se registró dos veces"></textarea>`,confirmLabel:"Corregir",cancelLabel:"Volver",danger:!0}))return;const h=(((C=document.getElementById("ev-corr-reason"))==null?void 0:C.value)||"").trim();if(!h){b("Escribe el motivo de la corrección.","error");return}f(c,!0);try{await k.correctLine(d.id,{reason:h}),b("Movimiento corregido.","success"),I()}catch(m){b(m.message||"No se pudo corregir.","error"),f(c,!1)}}),(l=a.querySelector("#ev-register-pay"))==null||l.addEventListener("click",()=>F({kind:"pago",data:s,accountId:_.account||null,onDone:I})),a.querySelectorAll("[data-refund]").forEach(n=>n.addEventListener("click",()=>F({kind:"reembolso",data:s,accountId:n.dataset.refund,onDone:I}))),(t=a.querySelector("#ev-f03-csv"))==null||t.addEventListener("click",()=>{const n=de({lines:s.lines,accounts:s.accounts,guests:s.guests}),c=d=>(s.accounts.find(y=>w(y.id,d))||{}).displayName||"";Re(`libro-f03-${s.event.slug||s.event.id}`,[["Fecha",d=>d.date],["Cuenta",d=>c(d.accountId)],["Tipo",d=>ee[d.kind]||d.kind],["Descripción",d=>d.description],["Valor",d=>d.amount],["Método",d=>d.method||""],["Referencia",d=>d.reference||""],["Parte terceros",d=>d.thirdPartyPart??""],["Parte servicio",d=>d.servicePart??""],["Penalidad",d=>d.isPenalty?"sí":""],["Corrige",d=>d.correctsId??""],["Motivo",d=>d.reason||""]],n)}),ke(a,s),e()}function te(a,s,o){return a==="personas"?we(s,{query:$.query}):a==="dinero"?Fe(s):je(o?o.data:s,o)}function se(a,s,o,r){var l;const e=s.querySelector("#ev-tabpane"),i=I;a==="personas"?$e(e,o,{query:$.query,onChange:i,onContribute:(t,n)=>U(o,t,{onDone:i}),drawerExtra:He(o,i)}):a==="dinero"?Ve(e,o):(ge(e,r?r.data:o,{onChange:i,onContribute:t=>U(o,t,{onDone:i})}),(l=e.querySelector("#ev-as-admin"))==null||l.addEventListener("click",()=>{$.asOrg=null,V("resumen",{force:!0})})),Ne(e,`admin-event-${o.event.id}-${a}`)}function V(a,{force:s=!1}={}){const o=document.querySelector(".evp");if(!o)return;const r=o.querySelector("#ev-tabpane");if(!s&&r.dataset.tab===a)return;const e=O.map(l=>l.key),i=e.indexOf(a)-e.indexOf(r.dataset.tab);r.dataset.tab=a,$.query={tab:a},r.innerHTML=te(a,$.data,$.asOrg),r.classList.remove("ev-slide-right","ev-slide-left"),r.offsetWidth,r.classList.add(i<0?"ev-slide-left":"ev-slide-right"),o.querySelectorAll(".ev-tabs__tab").forEach(l=>{l.classList.toggle("is-active",l.dataset.tab===a),l.setAttribute("aria-selected",String(l.dataset.tab===a))}),P(o),Y({tab:a==="resumen"?null:a,f:null,v:null,g:null,cuenta:null}),Q(r),se(a,o,$.data,$.asOrg)}function P(a,{instant:s=!1}={}){const o=a.querySelector(".ev-tabs"),r=o==null?void 0:o.querySelector(".ev-tabs__tab.is-active"),e=o==null?void 0:o.querySelector(".ev-tabs__pill");!r||!e||(s&&(e.style.transition="none"),e.style.width=`${r.offsetWidth}px`,e.style.transform=`translateX(${r.offsetLeft-4}px)`,s&&(e.offsetWidth,e.style.transition=""))}const ea={async render(a){const s=a.user||le.getSession(),o=await k.getEventView(a.params.id,{actor:s}),r=O.some(t=>t.key===a.query.tab)?a.query.tab:"resumen";$={data:o,query:a.query,asOrg:null};const{event:e}=o,i=ie(e.type),l=(e.organizers||[])[0];return`
      <div class="evp">
        <div class="page-header ev-head">
          <div class="ev-head__text">
            <a class="ev-back" href="#/admin/events">${v("arrowLeft")}Eventos</a>
            <h1 class="page-title">${u(e.title)}</h1>
            <p class="ev-head__event ev-head__event--sm">${u(e.hostDisplayName||"")} · ${q(o.summary.invitations.total,i.cuenta.toLowerCase(),i.cuentas.toLowerCase())}${e.originCode?` · origen ${u(e.originCode)}`:""}</p>
            <p class="page-subtitle ev-chips">${qe(e)}</p>
          </div>
          <div class="page-header__actions ev-head__actions">
            ${l?`<button type="button" class="btn btn--ghost" id="ev-as-org">${v("eye")}Ver como organizador</button>`:""}
            <button type="button" class="btn btn--ghost" id="ev-people-csv">${v("download")}Exportar personas</button>
          </div>
        </div>
        <div class="ev-tabs" role="tablist" aria-label="Secciones del evento">
          <span class="ev-tabs__pill" aria-hidden="true"></span>
          ${O.map(t=>`<button type="button" role="tab" class="ev-tabs__tab ${t.key===r?"is-active":""}" aria-selected="${t.key===r}" data-tab="${u(t.key)}">${v(t.icon)}${u(t.label)}</button>`).join("")}
        </div>
        <div id="ev-tabpane" data-tab="${u(r)}">${te(r,o,null)}</div>
      </div>`},async afterRender(){var r,e,i,l;const a=document.querySelector(".evp"),{data:s}=$;P(a,{instant:!0}),(e=(r=document.fonts)==null?void 0:r.ready)==null||e.then(()=>P(a,{instant:!0}));const o=()=>{if(!a.isConnected){window.removeEventListener("resize",o);return}P(a,{instant:!0})};window.addEventListener("resize",o),a.querySelectorAll(".ev-tabs__tab").forEach(t=>t.addEventListener("click",()=>V(t.dataset.tab))),se(a.querySelector("#ev-tabpane").dataset.tab,a,s,null),(i=a.querySelector("#ev-people-csv"))==null||i.addEventListener("click",()=>{const t=s.accounts.filter(n=>n.kind!=="anfitrion");_e(s,t.map(n=>{const d=s.guests.filter(h=>w(h.accountId,n.id)).filter(h=>h.status!=="cancelado"&&h.attendance==="si"),y={};return d.forEach(h=>{y[h.audience]=(y[h.audience]||0)+1}),{a:n,c:s.summary.byId.get(String(n.id)),yes:d.length,audiences:y,docs:""}}))}),(l=a.querySelector("#ev-as-org"))==null||l.addEventListener("click",async t=>{const n=t.currentTarget,c=(s.event.organizers||[]).find(d=>d.permission==="titular")||s.event.organizers[0];f(n,!0);try{const d=re()?{id:c.userId,name:"el organizador"}:await ne.getById("users",c.userId),y=await k.getEventView(s.event.id,{actor:{id:d.id,role:"event",name:d.name}});$.asOrg={name:d.name,data:y},V("resumen",{force:!0}),window.scrollTo({top:0,behavior:"smooth"})}catch(d){b(d.message||"No se pudo cargar la vista del organizador.","error")}finally{f(n,!1)}})}};be({"#/admin/events/:id":{version:1,title:"Detalle del evento",intro:{que:"Un evento completo visto por CS Travel Group: resumen, personas y el libro de dinero.",para:"Registrar pagos verificados, reembolsos y cancelaciones, y ver exactamente lo que ve el organizador.",como:"Usa las pestañas. En Personas toca una fila para abrir la ficha con las acciones de CS Travel Group; en Dinero está el libro completo."},steps:[{sel:".ev-head",title:"El evento",text:"Plantilla, fechas, destino, estado y cuántos días faltan."},{sel:"#ev-as-org",title:"Ver como organizador",text:"Muestra el resumen con los permisos y la privacidad del organizador: en una boda, sin montos de los invitados."},{sel:".ev-tabs",title:"Pestañas",text:"Resumen, Personas y Dinero. Cada una queda en la dirección para compartirla."},{sel:"#ev-tabpane",title:"Contenido",text:"En Resumen verás las alertas y el servicio estimado; en Personas, la ficha con «Registrar pago» y «Cancelar»; en Dinero, el libro con «Corregir»."}]}});export{ea as AdminEventDetailView};

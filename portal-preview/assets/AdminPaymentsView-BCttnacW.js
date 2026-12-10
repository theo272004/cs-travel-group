import{i as F,s as p,e as n,f as _,a as A}from"./index-CIoCc3HP.js";import{a as G}from"./csv-O1YX-rHC.js";import{c as R}from"./ConfirmDialog-Budl7xlM.js";const K={created:{label:"Pendiente",badge:"badge--blue"},processing:{label:"En pasarela",badge:"badge--amber"},paid:{label:"Pagado",badge:"badge--green"},cancelled:{label:"Anulado",badge:"badge--gray"},failed:{label:"Rechazado",badge:"badge--red"},refunded:{label:"Reversado",badge:"badge--violet"}};let b=[],E=null;function Q(){const i=l=>new Date(Date.now()-l*864e5).toISOString(),r=JSON.stringify({personType:"juridica",docType:"NIT",docNumber:"900123456",dv:"7",name:"Clínica Atlántico S.A.S.",address:"Calle 84 #45-12",city:"Barranquilla",phone:"+57 300 555 0101",email:"facturacion@clinicaatlantico.co",taxDuties:"O-48"});return[{orderId:"demo-1",publicCode:"CST-4K7QP2",concept:"Paquete Cartagena · 2 personas",referenceCode:"FAC-0125",amount:485e4,status:"paid",requiresInvoice:!0,billingJson:r,payerName:"Clínica Atlántico S.A.S.",createdAt:i(6),paidAt:i(4),expiresAt:i(-24),invoiceNumber:"",invoiceStatus:"pendiente",serviceAmount:0,thirdPartyAmount:0},{orderId:"demo-2",publicCode:"CST-9TR3MX",concept:"Tiquetes Bogotá – Medellín",referenceCode:"OC-88",amount:98e4,status:"created",requiresInvoice:!1,billingJson:"",payerName:"Logística del Caribe",createdAt:i(1),paidAt:null,expiresAt:i(-29)},{orderId:"demo-3",publicCode:"CST-2WD8LK",concept:"Convención comercial · 8 personas",referenceCode:"FAC-0119",amount:125e5,status:"paid",requiresInvoice:!0,billingJson:r,payerName:"Fundación Mar Azul",createdAt:i(30),paidAt:i(28),expiresAt:i(0),invoiceNumber:"FV-2291",invoiceStatus:"emitida",serviceAmount:125e4,thirdPartyAmount:1125e4}]}async function g(i,r={}){const l=await fetch("/api/pagos/cobros",{method:"POST",credentials:"same-origin",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:i,...r})}),c=await l.json().catch(()=>({}));if(!l.ok||!c.ok)throw new Error(c.error||`Error ${l.status}`);return c}const P=i=>`${window.location.origin}/pago?codigo=${encodeURIComponent(i)}`;function U(i){return i.expiresAt?new Date(i.expiresAt).getTime()<Date.now():!1}function X(i){return i.requiresInvoice?i.invoiceNumber?`<span class="badge badge--green">${n(i.invoiceNumber)}</span>`:i.billingJson?'<span class="badge badge--teal">Datos listos</span>':'<span class="badge badge--amber">Pendiente</span>':'<span class="muted">No aplica</span>'}const S=i=>i.filter(r=>r.status==="paid"&&r.requiresInvoice&&!r.invoiceNumber);function M(i){return i.length?i.map(r=>{const l=K[r.status]||{label:r.status,badge:"badge--gray"},c=r.status!=="paid"&&U(r),y=["paid","cancelled","refunded"].includes(r.status),u=r.status==="paid"&&r.requiresInvoice?`<button type="button" class="btn btn--ghost btn--sm" data-invoice="${n(r.orderId)}">${r.invoiceNumber?"Ver factura":"Registrar factura"}</button>`:y?'<span class="muted">—</span>':`<div class="pay-actions">
           <button type="button" class="btn btn--ghost btn--sm" data-copy="${n(r.publicCode)}">Copiar enlace</button>
           <button type="button" class="btn btn--ghost btn--sm" data-paid="${n(r.orderId)}">Marcar pagado</button>
           <button type="button" class="btn btn--ghost btn--sm text-red" data-cancel="${n(r.orderId)}">Anular</button>
         </div>`;return`
      <tr>
        <td data-label="Código">
          <span class="code-chip">${n(r.publicCode||r.orderId||"—")}</span>
          ${r.referenceCode?`<div class="muted" style="margin-top:4px;">${n(r.referenceCode)}</div>`:""}
        </td>
        <td data-label="Concepto">
          <strong>${n(r.concept||"")}</strong>
          <div class="muted">${n(r.payerName||"Sin nombre")}</div>
          ${r.leadOrigin||r.origin?`<span class="badge badge--outline" style="margin-top:4px;" title="Aliado que trajo al cliente (enlace ?o=)">Aliado: ${n(r.leadOrigin||r.origin)}</span>`:""}
        </td>
        <td data-label="Valor"><strong>${_(r.amount)}</strong></td>
        <td data-label="Estado">
          <span class="badge ${c?"badge--gray":l.badge}">${c?"Vencido":l.label}</span>
        </td>
        <td data-label="Factura">${X(r)}</td>
        <td data-label="Creado">
          ${A(r.createdAt)}
          <div class="muted">vence ${A(r.expiresAt)}</div>
        </td>
        <td class="col-center">${u}</td>
      </tr>`}).join(""):'<tr><td colspan="7" class="empty-state">Todavía no hay cobros. Crea el primero con «+ Nuevo cobro».</td></tr>'}const Y=.19,V=i=>/^\d{4}-\d{2}/.test(String(i||""))?String(i).slice(0,7):"";function W(i,r){const l=i.filter(s=>s.status==="paid"&&(!r||V(s.paidAt||s.updatedAt||s.createdAt)===r)),c={mes:r||"todos",cobros:l.length,total:0,terceros:0,servicio:0,baseGravable:0,ivaEstimado:0,sinRepartir:0,sinFacturar:0,sinDatosFiscales:0};for(const s of l){const u=Math.round(Number(s.amount)||0),f=Math.round(Number(s.serviceAmount)||0),C=Math.round(Number(s.thirdPartyAmount)||0),x=f?Math.round(f/(1+Y)):0;c.total+=u,c.servicio+=f,c.terceros+=C,c.baseGravable+=x,c.ivaEstimado+=f-x,c.sinRepartir+=Math.max(0,u-f-C),["emitida","no_aplica"].includes(s.invoiceStatus||"pendiente")||(c.sinFacturar+=1)}const y=[...new Set(i.filter(s=>s.status==="paid").map(s=>V(s.paidAt||s.updatedAt||s.createdAt)).filter(Boolean))].sort().reverse();return{resumen:c,meses:y}}function j(i){if(!/^\d{4}-\d{2}$/.test(i))return"todos los meses";const[r,l]=i.split("-");return`${["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"][Number(l)-1]} de ${r}`}function Z(i){const r=i.filter(s=>["created","processing"].includes(s.status)&&!U(s)),l=i.filter(s=>s.status==="paid"),c=i.filter(s=>s.status==="paid"&&s.requiresInvoice&&!s.invoiceNumber),y=s=>s.reduce((u,f)=>u+Number(f.amount||0),0);return{open:r,paid:l,toInvoice:c,openTotal:y(r),paidTotal:y(l)}}const O={async render(){const i=F();let r="";if(!i&&!E&&(E=Q()),b=i?[]:E,i)try{b=(await g("list")).items||[]}catch(c){r=c.message}const l=Z(b);return`
      <style>
        .pay-actions { display: flex; gap: 6px; justify-content: center; flex-wrap: wrap; }
        .pay-actions .btn--sm { white-space: nowrap; }
        .pay-link-box { display: flex; gap: 10px; align-items: center; flex-wrap: wrap; margin-top: 14px; padding: 12px 14px; border-radius: 12px; background: #eef7f1; color: #1a7f4b; font-size: .88rem; }
        .inv-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 26px; }
        @media (max-width: 900px) { .inv-grid { grid-template-columns: 1fr; } }
        .inv-dl { display: grid; gap: 9px; margin: 0; }
        .inv-dl > div { display: grid; grid-template-columns: 150px 1fr; gap: 10px; font-size: .89rem; }
        .inv-dl dt { color: #667386; font-weight: 600; }
        .inv-dl dd { margin: 0; color: #0a2540; word-break: break-word; }
        .inv-rule { margin: 0 0 16px; padding: 12px 14px; border-radius: 12px; background: #fdf0e3; color: #a35b12; font-size: .85rem; line-height: 1.55; }
        .inv-split { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
        @media (max-width: 560px) { .inv-split { grid-template-columns: 1fr; } }
        .inv-total { display: flex; justify-content: space-between; gap: 10px; margin-top: 10px; padding-top: 10px; border-top: 1px solid #e6ecf4; font-size: .9rem; }
        .inv-total strong { color: #0a2540; }
        .inv-warn { color: #b91c1c; font-weight: 700; }
        .pay-link-box code { background: #fff; border: 1px solid #cfe9da; border-radius: 8px; padding: 4px 8px; color: #0a2540; word-break: break-all; }
      </style>

      <div class="qb-page-hero">
        <div>
          <h1 class="page-title">Cobros y links de pago</h1>
          <p class="page-subtitle">Crea cobros para clientes sin cuenta en el portal. Pagan en <strong>/pago</strong> con un código corto.</p>
          <button type="button" class="btn btn--primary" id="toggle-create" style="margin-top:12px;">+ Nuevo cobro</button>
        </div>
        <div class="qb-hero-kpis">
          <div class="qb-hero-kpi"><strong>${l.open.length}</strong><span>Pendientes</span></div>
          <div class="qb-hero-kpi qb-hero-kpi--sep"><strong>${_(l.openTotal)}</strong><span>Por cobrar</span></div>
          <div class="qb-hero-kpi qb-hero-kpi--sep"><strong>${_(l.paidTotal)}</strong><span>Cobrado</span></div>
          <div class="qb-hero-kpi qb-hero-kpi--sep ${l.toInvoice.length?"qb-hero-kpi--alert":""}"><strong>${l.toInvoice.length}</strong><span>Por facturar</span></div>
        </div>
      </div>

      ${i?"":`
        <section class="panel">
          <p class="empty-state">Demo: estos cobros son de ejemplo. En el portal real se crean y se cobran de verdad por la pasarela.</p>
        </section>`}

      ${`
      <section class="panel" id="charge-panel" hidden>
        <div class="panel__header">
          <h2 class="panel__title">Nuevo cobro</h2>
        </div>
        <form id="charge-form" class="form form--grid" novalidate>
          <div class="form__group form__group--full">
            <label class="form__label">Concepto *</label>
            <input name="concept" class="form__input" placeholder="Ej: Saldo paquete Cartagena · 2 personas" maxlength="120" />
          </div>
          <div class="form__group">
            <label class="form__label">Valor (COP) *</label>
            <input name="amount" type="number" min="1000" step="1000" class="form__input" placeholder="1500000" />
          </div>
          <div class="form__group">
            <label class="form__label">Tu número interno</label>
            <input name="referenceCode" class="form__input" placeholder="FAC-0125 / OC-88" maxlength="60" />
            <small class="form__hint">Factura, orden de compra o requisición.</small>
          </div>
          <div class="form__group">
            <label class="form__label">Vence en (días)</label>
            <input name="expiresDays" type="number" min="1" max="180" value="30" class="form__input" />
          </div>
          <div class="form__group">
            <label class="form__label">A nombre de</label>
            <input name="payerName" class="form__input" placeholder="Cliente o empresa" maxlength="120" />
          </div>
          <div class="form__group">
            <label class="form__label">Correo del pagador</label>
            <input name="payerEmail" type="email" class="form__input" placeholder="cliente@correo.com" maxlength="120" />
          </div>
          <div class="form__group">
            <label class="form__label">Nota interna</label>
            <input name="notes" class="form__input" placeholder="Solo la ves tú" maxlength="400" />
          </div>
          <div class="form__group form__group--full">
            <label class="checkbox">
              <input type="checkbox" name="requiresInvoice" />
              <span>Requiere factura electrónica · le pediremos sus datos fiscales al pagar</span>
            </label>
          </div>
          <div class="form__group">
            <label class="form__label">Valor del servicio a facturar (opcional)</label>
            <input name="serviceAmount" type="number" min="0" step="1" class="form__input" placeholder="Solo tu intermediación" />
            <small class="form__hint">Sin este valor, la factura se registra a mano después del pago.</small>
          </div>
          <div class="form__actions form__group--full">
            <button type="button" class="btn btn--ghost" id="cancel-create">Cancelar</button>
            <button type="submit" class="btn btn--primary" id="create-btn">Crear cobro</button>
          </div>
        </form>
        <div id="new-link" hidden></div>
      </section>

      <section class="panel" id="invoice-panel" hidden></section>

      ${S(b).length?`
      <section class="panel">
        <div class="panel__header">
          <h2 class="panel__title">Por facturar</h2>
          <span class="muted">${S(b).length} cobro(s) pagados esperando factura</span>
        </div>
        <div class="table-wrapper">
          <table class="data-table stack-table">
            <thead><tr><th>Código</th><th>Concepto</th><th>Valor</th><th>Pagado</th><th class="col-center">Acción</th></tr></thead>
            <tbody>
              ${S(b).map(c=>`
                <tr>
                  <td data-label="Código"><span class="code-chip">${n(c.publicCode||"—")}</span></td>
                  <td data-label="Concepto">${n(c.concept||"")}<div class="muted">${n(c.payerName||"")}</div></td>
                  <td data-label="Valor"><strong>${_(c.amount)}</strong></td>
                  <td data-label="Pagado">${A(c.paidAt)}</td>
                  <td class="col-center"><button type="button" class="btn btn--primary btn--sm" data-invoice="${n(c.orderId)}">Registrar factura</button></td>
                </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </section>`:""}

      <details class="panel panel--collapse" id="cierre-panel">
        <summary>
          <h2 class="panel__title">Cierre contable</h2>
          <span class="panel__collapse-right">
            <span class="muted">Lo que el contador necesita para facturar</span>
            <span class="collapse-caret" aria-hidden="true">▾</span>
          </span>
        </summary>
        <p class="muted" style="margin:-4px 0 14px;">
          Se factura únicamente el <strong>servicio de intermediación</strong>. El dinero recibido para
          aerolíneas, hoteles y operadores es <strong>recaudo a favor de terceros</strong>, no ingreso.
        </p>
        <div style="display:flex;align-items:flex-end;gap:12px;flex-wrap:wrap;">
          <div class="form__group" style="max-width:260px;flex:1 1 220px;margin:0;">
            <label class="form__label" for="cierre-mes">Mes</label>
            <select id="cierre-mes" class="form__input"><option value="">Todos los meses</option></select>
          </div>
          <button type="button" class="btn btn--primary" id="cierre-csv">Descargar CSV</button>
        </div>
        <div id="cierre-resumen" class="muted" style="margin-top:12px;">Cargando…</div>
      </details>

      <section class="panel">
        <div class="panel__header">
          <h2 class="panel__title">Cobros</h2>
          <span class="muted">${b.length} en total</span>
        </div>
        ${r?`<p class="empty-state">No se pudo cargar la lista: ${n(r)}</p>`:`
        <div class="table-wrapper">
          <table class="data-table stack-table">
            <thead>
              <tr>
                <th>Código</th><th>Concepto</th><th>Valor</th><th>Estado</th>
                <th>Factura</th><th>Creado</th><th class="col-center">Acciones</th>
              </tr>
            </thead>
            <tbody id="charge-rows">${M(b)}</tbody>
          </table>
        </div>`}
      </section>`}
    `},async afterRender(){var T,D,q,B;const i=F(),r=document.getElementById("cierre-mes"),l=document.getElementById("cierre-resumen"),c=e=>{if(!l)return;if(!e.cobros){l.innerHTML=`<p class="empty-state">No hay cobros pagados en ${n(j(e.mes==="todos"?"":e.mes))}.</p>`;return}const t=(o,d,m="")=>`
        <div class="metric-card" style="gap:6px;padding:16px 18px;">
          <span class="metric-card__label">${o}</span>
          <strong class="metric-card__value" style="font-size:1.3rem;">${_(d)}</strong>
          ${m?`<span class="metric-card__subtitle">${m}</span>`:""}
        </div>`,a=[];e.sinRepartir>0&&a.push(`${_(e.sinRepartir)} sin repartir entre servicio y terceros.`),e.sinFacturar&&a.push(`${e.sinFacturar} cobro(s) sin factura registrada.`),e.sinDatosFiscales&&a.push(`${e.sinDatosFiscales} sin datos fiscales del cliente.`),l.innerHTML=`
        <div class="metrics-grid" style="margin-bottom:10px;">
          ${t("Recaudado",e.total,`${e.cobros} cobro(s) pagados`)}
          ${t("Recaudo a terceros",e.terceros,"No es ingreso: es un pasivo")}
          ${t("Servicio de intermediación",e.servicio,"Lo que sí se factura")}
          ${t("Base gravable estimada",e.baseGravable,`IVA 19 %: ${_(e.ivaEstimado)}`)}
        </div>
        ${a.length?`<p class="muted"><strong>Por revisar:</strong> ${a.map(n).join(" ")}</p>`:""}
        <p class="muted">El IVA se calcula como incluido dentro del valor del servicio. Es un estimado: lo confirma el contador.</p>`},y=async()=>{const e=r?r.value:"";try{const t=i?await g("cierre",{mes:e}):W(b,e);if(r&&r.options.length<=1&&Array.isArray(t.meses)){for(const a of t.meses){const o=document.createElement("option");o.value=a,o.textContent=j(a),r.appendChild(o)}if(t.meses.length)return r.value=t.meses[0],y()}c(t.resumen)}catch(t){l&&(l.innerHTML=`<p class="empty-state">No se pudo calcular el cierre: ${n(t.message||"")}</p>`)}};r&&r.addEventListener("change",y),(T=document.getElementById("cierre-csv"))==null||T.addEventListener("click",async()=>{const e=r?r.value:"",t=`cierre-contable-${e||"todos"}.csv`;if(!i){p("En el demo el CSV se genera en el portal real.","info");return}try{const a=await g("cierre",{mes:e,csv:"si"});if(!a.csv||!a.resumen.cobros)return p("No hay cobros pagados en ese mes.","info");G(t,a.csv),p(`Descargado: ${a.resumen.cobros} cobro(s).`,"success")}catch(a){p(a.message||"No se pudo generar el archivo.","error")}}),y();const s=async(e,t={})=>{if(i)return g(e,t);const a=b.find(o=>o.orderId===t.orderId);if(e==="invoice-draft"){let o={};try{o=JSON.parse(a.billingJson||"{}")}catch{o={}}const d=Number(a.amount||0),m=Number(a.serviceAmount||0),h=Number(a.thirdPartyAmount||0);return{draft:{orderId:a.orderId,code:a.publicCode,concept:a.concept,paidAt:a.paidAt,total:d,serviceAmount:m,thirdPartyAmount:h,sinRepartir:Math.max(0,d-m-h),cliente:{...o,name:o.name||a.payerName},invoiceNumber:a.invoiceNumber||"",invoiceCufe:a.invoiceCufe||"",invoiceUrl:a.invoiceUrl||"",invoiceStatus:a.invoiceStatus||"pendiente",invoiceNotes:a.invoiceNotes||""}}}return e==="invoice"?(Object.assign(a,{serviceAmount:t.serviceAmount,thirdPartyAmount:t.thirdPartyAmount,invoiceNumber:t.invoiceNumber,invoiceCufe:t.invoiceCufe,invoiceUrl:t.invoiceUrl,invoiceStatus:t.invoiceStatus,invoiceNotes:t.invoiceNotes}),{item:a}):e==="list"?{items:b}:{item:a}},u=document.getElementById("charge-form"),f=document.getElementById("toggle-create"),C=document.getElementById("new-link"),x=async()=>{try{b=(await s("list")).items||[];const e=document.getElementById("charge-rows");e&&(e.innerHTML=M(b))}catch(e){p(e.message,"error")}};i||(D=document.getElementById("toggle-create"))==null||D.addEventListener("click",e=>{e.preventDefault(),p("Demo: crear cobros funciona en el portal real.","info")});const w=document.getElementById("charge-panel");f==null||f.addEventListener("click",()=>{w.hidden=!w.hidden,w.hidden||u.concept.focus()}),(q=document.getElementById("cancel-create"))==null||q.addEventListener("click",()=>{u.reset(),w.hidden=!0}),u==null||u.addEventListener("submit",async e=>{var o;e.preventDefault();const t={concept:u.concept.value.trim(),amount:Number(u.amount.value),referenceCode:u.referenceCode.value.trim(),expiresDays:Number(u.expiresDays.value)||30,payerName:u.payerName.value.trim(),payerEmail:u.payerEmail.value.trim(),notes:u.notes.value.trim(),requiresInvoice:u.requiresInvoice.checked,serviceAmount:Number(u.serviceAmount.value)||0};if(!t.concept||!t.amount){p("Falta el concepto o el valor.","error");return}const a=document.getElementById("create-btn");a.disabled=!0;try{const{item:d}=await g("create",t),m=P(d.publicCode);await((o=navigator.clipboard)==null?void 0:o.writeText(m).catch(()=>{})),C.hidden=!1,C.innerHTML=`
          <div class="pay-link-box">
            <strong>Cobro ${n(d.publicCode)} creado · enlace copiado</strong>
            <code>${n(m)}</code>
          </div>`,p(`Cobro ${d.publicCode} creado. El enlace quedó copiado.`,"success",{title:"Listo"}),u.reset(),await x()}catch(d){p(d.message,"error")}finally{a.disabled=!1}});const $=document.getElementById("invoice-panel");let v=null;const z=e=>{if(!(v!=null&&v.configured)||e.invoiceNumber||e.invoiceStatus==="emitida")return"";if(!v.ready)return`<div class="inv-rule" style="margin-top:18px;"><strong>Siigo:</strong> falta configurar ${n(v.missing.join(", "))}.</div>`;const t=v.iva==="incluido"?"incluido en el servicio":v.iva==="adicional"?"se suma al servicio":"sin IVA";return`
        <div class="inv-rule" style="margin-top:18px;" id="siigo-box">
          <strong>Facturar con Siigo.</strong>
          ${v.stamp?"La factura se envía a la <strong>DIAN</strong> al emitirla.":"La factura se crea en Siigo <strong>sin enviarla a la DIAN</strong>: el contador la revisa y la envía desde Siigo Nube."}
          IVA: ${n(t)}.
          <div id="siigo-preview" style="margin-top:10px;"></div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;">
            <button type="button" class="btn btn--ghost btn--sm" id="siigo-preview-btn" data-order="${n(e.orderId)}">Vista previa</button>
            <button type="button" class="btn btn--primary btn--sm" id="siigo-emit-btn" data-order="${n(e.orderId)}" hidden>Emitir en Siigo</button>
          </div>
        </div>`},k=e=>({orderId:e,serviceAmount:Number(document.getElementById("inv-service").value||0),thirdPartyAmount:Number(document.getElementById("inv-third").value||0),invoiceNumber:document.getElementById("inv-number").value.trim(),invoiceCufe:document.getElementById("inv-cufe").value.trim(),invoiceUrl:document.getElementById("inv-url").value.trim(),invoiceStatus:document.getElementById("inv-status").value,invoiceNotes:document.getElementById("inv-notes").value.trim()}),I=async()=>{const e=document.querySelector(".content");e?(e.innerHTML=await O.render(),await O.afterRender()):($.hidden=!0,await x())},H=e=>{const t=d=>_(Number(d||0)),a=e.cliente||{};$.innerHTML=`
        <div class="panel__header">
          <h2 class="panel__title">Factura de ${n(e.code||e.orderId)}</h2>
          <button type="button" class="btn btn--ghost btn--sm" id="inv-close">Cerrar</button>
        </div>
        <p class="inv-rule">
          <strong>Recuerda:</strong> la factura se emite por el <strong>servicio de intermediación</strong>,
          no por el valor bruto. Lo que se recibe para pagar a aerolíneas, hoteles y operadores es
          recaudo a favor de terceros, no ingreso de CS Travel Group.
        </p>
        <div class="inv-grid">
          <div>
            <h3 class="panel__title" style="font-size:.95rem;margin-bottom:12px;">Datos del cliente</h3>
            <dl class="inv-dl">
              <div><dt>Nombre o razón social</dt><dd>${n(a.name||"—")}</dd></div>
              <div><dt>Tipo de persona</dt><dd>${n(a.personType||"—")}</dd></div>
              <div><dt>Documento</dt><dd>${n(a.docType||"")} ${n(a.docNumber||"")}${a.dv?"-"+n(a.dv):""}</dd></div>
              <div><dt>Responsabilidad fiscal</dt><dd>${n(a.taxDuties||"—")}</dd></div>
              <div><dt>Dirección</dt><dd>${n(a.address||"—")}</dd></div>
              <div><dt>Ciudad</dt><dd>${n(a.city||"—")}</dd></div>
              <div><dt>Teléfono</dt><dd>${n(a.phone||"—")}</dd></div>
              <div><dt>Correo</dt><dd>${n(a.email||"—")}</dd></div>
              <div><dt>Concepto</dt><dd>${n(e.concept||"")}</dd></div>
              <div><dt>Pagado el</dt><dd>${A(e.paidAt)}</dd></div>
            </dl>
          </div>

          <div>
            <h3 class="panel__title" style="font-size:.95rem;margin-bottom:12px;">Reparto del valor</h3>
            <div class="inv-split">
              <div class="form__group">
                <label class="form__label">Servicio de intermediación (base de la factura)</label>
                <input id="inv-service" type="number" min="0" step="1000" class="form__input" value="${Number(e.serviceAmount||0)}" />
              </div>
              <div class="form__group">
                <label class="form__label">Recaudo para terceros</label>
                <input id="inv-third" type="number" min="0" step="1000" class="form__input" value="${Number(e.thirdPartyAmount||0)}" />
              </div>
            </div>
            <div class="inv-total"><span>Total cobrado</span><strong>${t(e.total)}</strong></div>
            <div class="inv-total"><span>Sin repartir</span><strong id="inv-rest">${t(e.sinRepartir)}</strong></div>

            ${z(e)}

            <div class="form__group" style="margin-top:18px;">
              <label class="form__label" for="inv-number">Número de factura</label>
              <input id="inv-number" class="form__input" maxlength="40" value="${n(e.invoiceNumber||"")}" placeholder="FV-1234" />
            </div>
            <div class="form__group">
              <label class="form__label" for="inv-cufe">CUFE</label>
              <input id="inv-cufe" class="form__input" maxlength="120" value="${n(e.invoiceCufe||"")}" placeholder="Código único de la DIAN" />
            </div>
            <div class="form__group">
              <label class="form__label" for="inv-url">Enlace al PDF</label>
              <input id="inv-url" class="form__input" maxlength="500" value="${n(e.invoiceUrl||"")}" placeholder="https://..." />
            </div>
            <div class="form__group">
              <label class="form__label" for="inv-status">Estado</label>
              <select id="inv-status" class="form__input">
                <option value="pendiente" ${e.invoiceStatus==="pendiente"?"selected":""}>Pendiente</option>
                <option value="emitida" ${e.invoiceStatus==="emitida"?"selected":""}>Emitida</option>
                <option value="anulada" ${e.invoiceStatus==="anulada"?"selected":""}>Anulada</option>
                <option value="no_aplica" ${e.invoiceStatus==="no_aplica"?"selected":""}>No aplica</option>
              </select>
            </div>
            <div class="form__group">
              <label class="form__label" for="inv-notes">Nota interna</label>
              <input id="inv-notes" class="form__input" maxlength="400" value="${n(e.invoiceNotes||"")}" />
            </div>
            ${e.siigo?`<button type="button" class="btn btn--ghost btn--block" id="inv-pdf" data-order="${n(e.orderId)}" style="margin-bottom:8px;">Descargar factura (PDF de Siigo)</button>
            <button type="button" class="btn btn--ghost btn--block" id="inv-xml" data-order="${n(e.orderId)}" style="margin-bottom:8px;">Descargar XML de la factura</button>`:""}
            <button type="button" class="btn btn--primary btn--block" id="inv-save" data-order="${n(e.orderId)}">Guardar factura</button>
          </div>
        </div>`,$.hidden=!1,$.scrollIntoView({behavior:"smooth",block:"start"});const o=()=>{const m=Number(e.total||0)-Number(document.getElementById("inv-service").value||0)-Number(document.getElementById("inv-third").value||0),h=document.getElementById("inv-rest");h.textContent=_(m),h.classList.toggle("inv-warn",m<0)};document.getElementById("inv-service").addEventListener("input",o),document.getElementById("inv-third").addEventListener("input",o)},L=async e=>{try{const{draft:t}=await s("invoice-draft",{orderId:e});i&&v===null&&(v=await g("siigo-estado").then(a=>a.siigo).catch(()=>({configured:!1}))),H(t)}catch(t){p(t.message,"error")}};$==null||$.addEventListener("click",async e=>{const t=e.target.closest("button");if(t){if(t.id==="inv-close"){$.hidden=!0,$.innerHTML="";return}if(t.id==="inv-pdf"||t.id==="inv-xml"){const a=t.id==="inv-xml";t.disabled=!0;try{const{base64:o,filename:d}=await g(a?"siigo-xml":"siigo-pdf",{orderId:t.dataset.order}),m=Uint8Array.from(atob(o),J=>J.charCodeAt(0)),h=URL.createObjectURL(new Blob([m],{type:a?"application/xml":"application/pdf"})),N=document.createElement("a");N.href=h,N.download=d||(a?"factura.xml":"factura.pdf"),N.click(),setTimeout(()=>URL.revokeObjectURL(h),4e3)}catch(o){p(o.message,"error")}finally{t.disabled=!1}return}if(t.id==="siigo-preview-btn"){t.disabled=!0;const a=document.getElementById("siigo-preview");try{await s("invoice",k(t.dataset.order));const{summary:o,customerExists:d}=await g("siigo-preview",{orderId:t.dataset.order}),m=h=>_(Number(h||0));a.innerHTML=`
            <div class="inv-total"><span>Cliente</span><strong>${n(o.cliente)} · ${n(o.documento)}</strong></div>
            <div class="inv-total"><span>Base</span><strong>${m(o.base)}</strong></div>
            <div class="inv-total"><span>IVA</span><strong>${m(o.iva)}</strong></div>
            <div class="inv-total"><span>Total de la factura</span><strong>${m(o.total)}</strong></div>
            <div class="inv-total"><span>Cliente en Siigo</span><strong>${d?"Ya existe":"Se crea al emitir"}</strong></div>`,document.getElementById("siigo-emit-btn").hidden=!1}catch(o){a.innerHTML="",p(o.message,"error")}finally{t.disabled=!1}return}if(t.id==="siigo-emit-btn"){const a=v!=null&&v.stamp?"¿Emitir la factura en Siigo y ENVIARLA A LA DIAN? Una factura enviada no se borra: solo se anula con nota crédito.":"¿Crear la factura en Siigo? Queda sin enviar a la DIAN hasta que el contador la revise.";if(!window.confirm(a))return;t.disabled=!0;try{const{invoice:o}=await g("siigo-emitir",{orderId:t.dataset.order});p(`Factura ${o.number||""} creada en Siigo.`,"success",{title:"Listo"}),await I()}catch(o){if(/no sabemos si se creó/.test(o.message)&&window.confirm(`${o.message}

¿Ya la buscaste en Siigo y NO está? Solo así se crea de nuevo.`))try{const{invoice:d}=await g("siigo-emitir",{orderId:t.dataset.order,confirmedNotCreated:!0});p(`Factura ${d.number||""} creada en Siigo.`,"success",{title:"Listo"}),await I();return}catch(d){p(d.message,"error")}else p(o.message,"error");t.disabled=!1}return}if(t.id==="inv-save"){t.disabled=!0;try{await s("invoice",k(t.dataset.order)),p("Factura registrada.","success",{title:"Listo"}),await I()}catch(a){p(a.message,"error")}finally{t.disabled=!1}}}}),document.querySelectorAll("[data-invoice]").forEach(e=>e.addEventListener("click",()=>L(e.dataset.invoice))),(B=document.getElementById("charge-rows"))==null||B.addEventListener("click",async e=>{var a;const t=e.target.closest("button");if(t){if(t.dataset.invoice)return L(t.dataset.invoice);if(t.dataset.copy){await((a=navigator.clipboard)==null?void 0:a.writeText(P(t.dataset.copy)).catch(()=>{})),p("Enlace de pago copiado.","success");return}if(t.dataset.cancel){if(!await R({title:"Anular cobro",message:"<p>El enlace dejará de funcionar y el cliente ya no podrá pagarlo.</p>",confirmLabel:"Sí, anular",danger:!0}))return;try{await g("cancel",{orderId:t.dataset.cancel}),p("Cobro anulado.","success"),await x()}catch(d){p(d.message,"error")}return}if(t.dataset.paid){if(!await R({title:"Confirmar pago recibido",message:"<p>Úsalo cuando el cliente pagó por <strong>transferencia</strong> y ya verificaste que el dinero entró a la cuenta.</p>",confirmLabel:"Sí, recibí el pago"}))return;try{await g("mark-paid",{orderId:t.dataset.paid}),p("Cobro marcado como pagado.","success"),await x()}catch(d){p(d.message,"error")}}}})}};export{O as AdminPaymentsView};

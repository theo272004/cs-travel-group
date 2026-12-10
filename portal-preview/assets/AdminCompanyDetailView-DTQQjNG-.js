import{c as p,s as v,e as n,n as I,v as T,r as x,a as k,l as N,f as g}from"./index-CIoCc3HP.js";import{r as _}from"./referralService-BFP1KMU-.js";import{c as R}from"./codeService-Cc2I51yL.js";import{R as A}from"./RequestTable-DdSlx87c.js";import{S as B}from"./StatusBadge-DVU-j1Es.js";import{c as D}from"./ConfirmDialog-Budl7xlM.js";const b={escribio:{label:"Escribió",css:"escribio"},cotizo:{label:"Cotizó",css:"cotizo"},aprobado:{label:"Aprobado",css:"aprobado"},finalizado:{label:"Finalizado",css:"finalizado"}},h=["aprobado","finalizado"];function y(r){return new Intl.NumberFormat("es-CO",{style:"currency",currency:"COP",maximumFractionDigits:0}).format(Number(r||0))}function L(){return`
    <section class="panel" id="ref-panel">
      <div class="panel__header">
        <h2 class="panel__title">Seguimiento de Referidos</h2>
        <button type="button" class="btn btn--ghost" id="toggle-ref-form">+ Añadir</button>
      </div>
      <div class="ref-summary" id="ref-summary"></div>
      <form id="ref-add-form" class="form form--grid ref-add-form" hidden>
        <div class="form__group">
          <label class="form__label">Nombre del referido *</label>
          <input type="text" name="refName" class="form__input" placeholder="Ej: Juan García" />
        </div>
        <div class="form__group">
          <label class="form__label">Fecha de contacto</label>
          <input type="date" name="refDate" class="form__input" value="${new Date().toISOString().slice(0,10)}" />
        </div>
        <div class="form__group">
          <label class="form__label">Estado</label>
          <select name="refStatus" class="form__input">
            ${Object.entries(b).map(([r,t])=>`<option value="${n(r)}">${t.label}</option>`).join("")}
          </select>
        </div>
        <div class="form__group">
          <label class="form__label">Monto del servicio (COP)</label>
          <input type="number" name="refAmount" class="form__input" min="0" value="0" placeholder="0" />
        </div>
        <div class="form__group">
          <label class="form__label">Comisión (%)</label>
          <input type="number" name="refCommPct" class="form__input" min="0" max="100" value="10" step="0.5" />
        </div>
        <div class="form__group form__group--full">
          <label class="form__label">Notas</label>
          <textarea name="refNotes" class="form__input" rows="2" placeholder="Servicio de interés, observaciones…"></textarea>
        </div>
        <div class="form__actions form__group--full">
          <button type="submit" class="btn btn--primary">Guardar referido</button>
          <button type="button" class="btn btn--ghost" id="cancel-ref-form">Cancelar</button>
        </div>
      </form>
      <div class="table-wrapper" id="ref-table-wrapper"></div>
    </section>
  `}function O(r){return r.length?`
    <table class="data-table ref-table">
      <thead>
        <tr>
          <th>Referido</th><th>Fecha</th><th>Estado</th><th>Monto</th><th>Comisión</th><th>Acciones</th>
        </tr>
      </thead>
      <tbody>${r.map(e=>{const l=b[e.status]||b.escribio,s=h.includes(e.status)&&e.amount>0?y(e.amount*e.commissionPct/100):'<span class="muted">En proceso</span>',c=e.amount>0?y(e.amount):"—",u=e.date?new Date(e.date+"T12:00:00").toLocaleDateString("es-CO",{day:"2-digit",month:"short",year:"numeric"}):"—";return`
      <tr>
        <td><strong>${n(e.name)}</strong>${e.notes?`<br><small class="muted">${n(e.notes)}</small>`:""}</td>
        <td>${u}</td>
        <td><span class="ref-status ref-status--${n(l.css)}">${l.label}</span></td>
        <td>${c}</td>
        <td>${s}</td>
        <td class="ref-actions">
          <select class="form__input" style="padding:4px 8px;font-size:12px;min-height:unset;" data-ref-status="${n(String(e.id))}">
            ${Object.entries(b).map(([o,m])=>`<option value="${n(o)}"${e.status===o?" selected":""}>${m.label}</option>`).join("")}
          </select>
          <button type="button" class="btn btn--ghost" data-ref-delete="${n(String(e.id))}" style="padding:4px 8px;font-size:12px;">✕</button>
        </td>
      </tr>`}).join("")}</tbody>
    </table>
  `:'<p class="ref-empty">Sin referidos registrados. Usa "+ Añadir" para registrar el primero.</p>'}function j(r){const t=r.length,e=r.filter(s=>h.includes(s.status)).length,l=r.filter(s=>h.includes(s.status)&&s.amount>0).reduce((s,c)=>s+c.amount*c.commissionPct/100,0);return`
    <div class="ref-summary__stat"><span class="ref-summary__num ref-summary__num--blue">${t}</span><span class="ref-summary__lbl">Total referidos</span></div>
    <div class="ref-summary__stat"><span class="ref-summary__num ref-summary__num--amber">${e}</span><span class="ref-summary__lbl">Aprobados / Finalizados</span></div>
    <div class="ref-summary__stat"><span class="ref-summary__num ref-summary__num--green">${y(l)}</span><span class="ref-summary__lbl">Comisión CST (interno)</span></div>
  `}function P(r){var m;const t=document.getElementById("toggle-ref-form"),e=document.getElementById("ref-add-form"),l=document.getElementById("cancel-ref-form"),s=document.getElementById("ref-table-wrapper"),c=document.getElementById("ref-summary");async function u(){let a=[];try{a=await _.getByCompany(r)}catch{a=[]}s&&(s.innerHTML=O(a)),c&&(c.innerHTML=j(a)),o()}function o(){s==null||s.querySelectorAll("[data-ref-status]").forEach(a=>{a.addEventListener("change",async()=>{try{await _.update(a.dataset.refStatus,{status:a.value})}catch{}u()})}),s==null||s.querySelectorAll("[data-ref-delete]").forEach(a=>{a.addEventListener("click",async()=>{try{await _.remove(a.dataset.refDelete)}catch{}u()})})}t==null||t.addEventListener("click",()=>{e.hidden=!e.hidden}),l==null||l.addEventListener("click",()=>{e.hidden=!0,e.reset()});try{sessionStorage.getItem("cst_focus_referrals")&&(sessionStorage.removeItem("cst_focus_referrals"),e&&(e.hidden=!1),(m=document.getElementById("ref-panel"))==null||m.scrollIntoView({behavior:"smooth",block:"start"}),setTimeout(()=>{var a;try{(a=e==null?void 0:e.refName)==null||a.focus()}catch{}},320))}catch{}e==null||e.addEventListener("submit",async a=>{a.preventDefault();const i=e.refName.value.trim();if(!i){e.refName.focus();return}try{await _.create({companyId:r,name:i,date:e.refDate.value,status:e.refStatus.value,amount:Number(e.refAmount.value)||0,commissionPct:Number(e.refCommPct.value)||0,notes:e.refNotes.value.trim()})}catch{}e.hidden=!0,e.reset(),e.refDate.value=new Date().toISOString().slice(0,10),e.refCommPct.value="10",u()}),u()}function z(r,t){const e=r-t,l=r>0?Math.round(t/r*100):0,s=t>r;return`
    <section class="panel profit-panel ${s?"profit-panel--alert":""}">
      <div class="panel__header">
        <h2 class="panel__title">Rentabilidad del aliado</h2>
        ${s?`<span class="chip chip--danger">${N("alert")} Retorna más de lo que genera</span>`:'<span class="chip chip--ok">Rentable</span>'}
      </div>
      <div class="profit-grid">
        <div class="profit-stat">
          <span>Ingreso generado a CS Travel Group</span>
          <strong class="text-green">${g(r)}</strong>
          <small>Margen propio sobre sus operaciones</small>
        </div>
        <div class="profit-stat">
          <span>Valor retornado al cliente</span>
          <strong class="text-amber">${g(t)}</strong>
          <small>${l}% de lo que genera a CS Travel Group</small>
        </div>
        <div class="profit-stat">
          <span>Resultado neto</span>
          <strong class="${e>=0?"text-green":"text-red"}">${g(e)}</strong>
          <small>${e>=0?"Aporta mas de lo que recibe":"Recibe mas de lo que aporta"}</small>
        </div>
      </div>
    </section>
  `}const J={async render(r){const{id:t}=r.params,[e,l,s]=await Promise.all([p.getById(t),x.getByCompany(t),R.getByOwner("company",t).catch(()=>[])]),c=e.status==="active"?"Desactivar":"Activar",u=s.length?`<span class="chip chip--ok">Código referido: ${s.map(a=>n(a.code)).join(", ")} ✓</span>`:'<a href="#/admin/codes" class="chip chip--amber" style="text-decoration:none">Código referido: pendiente · asignar →</a>',o=l.reduce((a,i)=>a+(i.csTravelMargin||0),0),m=l.reduce((a,i)=>a+(i.estimatedReturn||0),0);return`
      <div class="page-header">
        <div>
          <h1 class="page-title">${n(e.name)}</h1>
          <p class="page-subtitle">
            ${B(e.status)}
            <span class="chip">Codigo: ${n(e.sharedCode)}</span>
            ${u}
            <span class="muted">Actualizada: ${k(e.lastUpdate,!0)}</span>
          </p>
        </div>
        <div class="page-header__actions">
          <button class="btn btn--ghost" id="toggle-status">${c}</button>
          <button class="btn btn--danger" id="delete-company">Eliminar empresa</button>
          <a href="#/admin/companies" class="btn btn--ghost">← Volver</a>
        </div>
      </div>

      ${z(o,m)}

      ${L()}

      <!-- Solicitudes de la empresa + crear solicitud asociada. -->
      <section class="panel">
        <div class="panel__header">
          <h2 class="panel__title">Solicitudes de la empresa</h2>
          <button class="btn btn--ghost" id="toggle-new-request">+ Crear solicitud</button>
        </div>

        <!-- Formulario rapido de creacion (oculto por defecto). -->
        <form id="admin-request-form" class="form form--grid" hidden>
          <div class="form__group form__group--full">
            <label class="form__label">Tipo de solicitud *</label>
            <div class="checkbox-row">
              <label class="checkbox"><input type="checkbox" name="requestType" value="vuelo" /> <span>Vuelo</span></label>
              <label class="checkbox"><input type="checkbox" name="requestType" value="hotel" /> <span>Hotel</span></label>
              <label class="checkbox"><input type="checkbox" name="requestType" value="paquete" /> <span>Paquete turístico</span></label>
            </div>
            <small class="form__error" data-error-for="requestType"></small>
          </div>
          <div class="form__group">
            <label class="form__label">Personas *</label>
            <input type="number" name="peopleCount" class="form__input" min="1" value="1" />
            <small class="form__error" data-error-for="peopleCount"></small>
          </div>
          <div class="form__group">
            <label class="form__label">Clase *</label>
            <select name="travelClass" class="form__input">
              <option value="turista">Turista</option>
              <option value="ejecutiva">Ejecutiva / Business</option>
            </select>
          </div>
          <div class="form__group">
            <label class="form__label">Origen *</label>
            <input type="text" name="origin" class="form__input" />
            <small class="form__error" data-error-for="origin"></small>
          </div>
          <div class="form__group">
            <label class="form__label">Destino *</label>
            <input type="text" name="destination" class="form__input" />
            <small class="form__error" data-error-for="destination"></small>
          </div>
          <div class="form__group">
            <label class="form__label">Fecha *</label>
            <input type="date" name="travelDate" class="form__input" />
            <small class="form__error" data-error-for="travelDate"></small>
          </div>
          <div class="form__group form__group--full">
            <div class="checkbox-row">
              <label class="checkbox"><input type="checkbox" name="hasInsurance" /> <span>Seguro</span></label>
              <label class="checkbox"><input type="checkbox" name="hasActivities" /> <span>Actividades</span></label>
              <label class="checkbox"><input type="checkbox" name="hasTransfers" /> <span>Traslados</span></label>
            </div>
          </div>
          <div class="form__group form__group--full">
            <label class="form__label">Observaciones</label>
            <textarea name="observations" class="form__input" rows="2"></textarea>
          </div>
          <div class="form__alert form__group--full" id="admin-request-alert" hidden></div>
          <div class="form__actions form__group--full">
            <button type="submit" class="btn btn--primary">Guardar solicitud</button>
          </div>
        </form>

        ${A(l,{detailBase:"#/admin/requests"})}
      </section>

      <!-- Datos y metricas de la empresa (form de edicion) al final: menos usado. -->
      <section class="panel">
        <h2 class="panel__title">Datos y metricas de la empresa</h2>
        <form id="edit-form" class="form form--grid">
          <div class="form__group">
            <label class="form__label">Nombre</label>
            <input type="text" name="name" class="form__input" value="${n(e.name)}" />
          </div>
          <div class="form__group">
            <label class="form__label">Contacto</label>
            <input type="text" name="contactName" class="form__input" value="${n(e.contactName)}" />
          </div>
          <div class="form__group">
            <label class="form__label">Email</label>
            <input type="email" name="email" class="form__input" value="${n(e.email)}" />
          </div>
          <div class="form__group">
            <label class="form__label">Telefono</label>
            <input type="text" name="phone" class="form__input" value="${n(e.phone)}" />
          </div>
          <div class="form__group">
            <label class="form__label">Código compartido</label>
            <input type="text" name="sharedCode" class="form__input" value="${n(e.sharedCode)}" />
          </div>
          <div class="form__group form__group--full">
            <p class="form__hint" style="margin:2px 0 0;">Estas 4 cifras se <strong>calculan automáticamente</strong> de las solicitudes de la empresa; no se editan a mano (se recalculan al guardar/aprobar solicitudes).</p>
          </div>
          <div class="form__group">
            <label class="form__label">Viajes registrados <span class="form__hint-inline">(auto)</span></label>
            <input type="number" name="totalTrips" class="form__input" value="${n(e.totalTrips)}" min="0" readonly />
          </div>
          <div class="form__group">
            <label class="form__label">Costo total <span class="form__hint-inline">(auto)</span></label>
            <input type="number" name="totalCost" class="form__input" value="${n(e.totalCost)}" min="0" readonly />
          </div>
          <div class="form__group">
            <label class="form__label">Ahorro estimado <span class="form__hint-inline">(auto)</span></label>
            <input type="number" name="estimatedSavings" class="form__input" value="${n(e.estimatedSavings)}" min="0" readonly />
          </div>
          <div class="form__group">
            <label class="form__label">Retorno estimado <span class="form__hint-inline">(auto)</span></label>
            <input type="number" name="estimatedReturn" class="form__input" value="${n(e.estimatedReturn)}" min="0" readonly />
          </div>

          <div class="form__alert form__group--full" id="edit-alert" hidden></div>

          <div class="form__actions form__group--full">
            <button type="submit" class="btn btn--primary">Guardar cambios</button>
          </div>
        </form>
      </section>
    `},async afterRender(r){const{id:t}=r.params,e=document.getElementById("edit-form"),l=document.getElementById("edit-alert");e.addEventListener("submit",async a=>{a.preventDefault(),l.hidden=!0;const i={name:e.name.value.trim(),contactName:e.contactName.value.trim(),email:e.email.value.trim(),phone:e.phone.value.trim(),sharedCode:e.sharedCode.value.trim(),totalTrips:Number(e.totalTrips.value)||0,totalCost:Number(e.totalCost.value)||0,estimatedSavings:Number(e.estimatedSavings.value)||0,estimatedReturn:Number(e.estimatedReturn.value)||0};try{await p.update(t,i),l.textContent="Cambios guardados correctamente.",l.className="form__alert form__alert--success",l.hidden=!1,setTimeout(()=>window.dispatchEvent(new HashChangeEvent("hashchange")),600)}catch(f){l.textContent=`Error al guardar: ${f.message}`,l.className="form__alert",l.hidden=!1}}),document.getElementById("toggle-status").addEventListener("click",async()=>{try{const a=await p.getById(t);await p.toggleStatus(a),window.dispatchEvent(new HashChangeEvent("hashchange"))}catch(a){v(`No se pudo cambiar el estado: ${a.message}`,"error")}});const c=document.getElementById("delete-company");c==null||c.addEventListener("click",async()=>{const a=await p.getById(t).catch(()=>null),i=(a==null?void 0:a.name)||"esta empresa";if(await D({title:"Eliminar la empresa",message:`<p>¿Eliminar <strong>${n(i)}</strong>? Esta acción no se puede deshacer.</p><p class="cst-modal__note">Solo para empresas sin cuenta de usuario o registros de prueba.</p>`,confirmLabel:"Eliminar",danger:!0}))try{await p.remove(t),v(`Empresa «${i}» eliminada.`,"success"),I("#/admin/companies")}catch(f){v(`No se pudo eliminar: ${f.message}`,"error")}});const u=document.getElementById("toggle-new-request"),o=document.getElementById("admin-request-form"),m=document.getElementById("admin-request-alert");u.addEventListener("click",()=>{o.hidden=!o.hidden}),o.addEventListener("submit",async a=>{var $,C;a.preventDefault(),o.querySelectorAll(".form__error").forEach(d=>d.textContent=""),m.hidden=!0;const i={companyId:t,requestType:[...o.querySelectorAll('input[name="requestType"]:checked')].map(d=>d.value).join(", "),peopleCount:o.peopleCount.value,travelClass:o.travelClass.value,origin:o.origin.value.trim(),destination:o.destination.value.trim(),travelDate:o.travelDate.value,hasInsurance:o.hasInsurance.checked,hasActivities:o.hasActivities.checked,hasTransfers:o.hasTransfers.checked,observations:o.observations.value.trim()},{isValid:f,errors:w}=T(i);if(!f){const d=[];Object.entries(w).forEach(([q,E])=>{const S=o.querySelector(`[data-error-for="${q}"]`);S?S.textContent=E:d.push(E)}),d.length&&(m.textContent=d.join(" "),m.hidden=!1),(C=($=o.querySelector(".form__error:not(:empty)"))==null?void 0:$.closest(".form__group"))==null||C.scrollIntoView({block:"center",behavior:"smooth"});return}try{await x.create(i);const d=await p.getById(t);await p.update(t,{totalRequests:(d.totalRequests||0)+1}),window.dispatchEvent(new HashChangeEvent("hashchange"))}catch(d){m.textContent=`No se pudo crear la solicitud: ${d.message}`,m.hidden=!1}}),P(t)}};export{J as AdminCompanyDetailView};

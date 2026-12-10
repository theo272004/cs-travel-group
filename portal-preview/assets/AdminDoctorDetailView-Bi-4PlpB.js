import{d as m,m as g,e as s,a as h,f as _}from"./index-CIoCc3HP.js";import{c as y}from"./codeService-Cc2I51yL.js";import{r as u}from"./referralService-BFP1KMU-.js";import{S as C}from"./StatusBadge-DVU-j1Es.js";const f={escribio:{label:"Escribió",css:"escribio"},cotizo:{label:"Cotizó",css:"cotizo"},aprobado:{label:"Aprobado",css:"aprobado"},finalizado:{label:"Finalizado",css:"finalizado"}},b=["aprobado","finalizado"];function v(t){return new Intl.NumberFormat("es-CO",{style:"currency",currency:"COP",maximumFractionDigits:0}).format(Number(t||0))}function $(){return`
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
            ${Object.entries(f).map(([t,o])=>`<option value="${s(t)}">${o.label}</option>`).join("")}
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
  `}function S(t){return t.length?`
    <table class="data-table ref-table">
      <thead>
        <tr>
          <th>Referido</th><th>Fecha</th><th>Estado</th><th>Monto</th><th>Comisión</th><th>Acciones</th>
        </tr>
      </thead>
      <tbody>${t.map(e=>{const r=f[e.status]||f.escribio,a=b.includes(e.status)&&e.amount>0?v(e.amount*e.commissionPct/100):'<span class="muted">En proceso</span>',l=e.amount>0?v(e.amount):"—",i=e.date?new Date(e.date+"T12:00:00").toLocaleDateString("es-CO",{day:"2-digit",month:"short",year:"numeric"}):"—";return`
      <tr>
        <td><strong>${s(e.name)}</strong>${e.notes?`<br><small class="muted">${s(e.notes)}</small>`:""}</td>
        <td>${i}</td>
        <td><span class="ref-status ref-status--${s(r.css)}">${r.label}</span></td>
        <td>${l}</td>
        <td>${a}</td>
        <td class="ref-actions">
          <select class="form__input" style="padding:4px 8px;font-size:12px;min-height:unset;" data-ref-status="${s(String(e.id))}">
            ${Object.entries(f).map(([c,d])=>`<option value="${s(c)}"${e.status===c?" selected":""}>${d.label}</option>`).join("")}
          </select>
          <button type="button" class="btn btn--ghost" data-ref-delete="${s(String(e.id))}" style="padding:4px 8px;font-size:12px;">✕</button>
        </td>
      </tr>`}).join("")}</tbody>
    </table>
  `:'<p class="ref-empty">Sin referidos registrados. Usa "+ Añadir" para registrar el primero.</p>'}function E(t){const o=t.length,e=t.filter(a=>b.includes(a.status)).length,r=t.filter(a=>b.includes(a.status)&&a.amount>0).reduce((a,l)=>a+l.amount*l.commissionPct/100,0);return`
    <div class="ref-summary__stat"><span class="ref-summary__num ref-summary__num--blue">${o}</span><span class="ref-summary__lbl">Total referidos</span></div>
    <div class="ref-summary__stat"><span class="ref-summary__num ref-summary__num--amber">${e}</span><span class="ref-summary__lbl">Aprobados / Finalizados</span></div>
    <div class="ref-summary__stat"><span class="ref-summary__num ref-summary__num--green">${v(r)}</span><span class="ref-summary__lbl">Comisión total generada</span></div>
  `}function D(t){var d;const o=document.getElementById("toggle-ref-form"),e=document.getElementById("ref-add-form"),r=document.getElementById("cancel-ref-form"),a=document.getElementById("ref-table-wrapper"),l=document.getElementById("ref-summary");async function i(){let n=[];try{n=await u.getByDoctor(t)}catch{n=[]}a&&(a.innerHTML=S(n)),l&&(l.innerHTML=E(n)),c()}function c(){a==null||a.querySelectorAll("[data-ref-status]").forEach(n=>{n.addEventListener("change",async()=>{try{await u.update(n.dataset.refStatus,{status:n.value})}catch{}i()})}),a==null||a.querySelectorAll("[data-ref-delete]").forEach(n=>{n.addEventListener("click",async()=>{try{await u.remove(n.dataset.refDelete)}catch{}i()})})}o==null||o.addEventListener("click",()=>{e.hidden=!e.hidden}),r==null||r.addEventListener("click",()=>{e.hidden=!0,e.reset()});try{sessionStorage.getItem("cst_focus_referrals")&&(sessionStorage.removeItem("cst_focus_referrals"),e&&(e.hidden=!1),(d=document.getElementById("ref-panel"))==null||d.scrollIntoView({behavior:"smooth",block:"start"}),setTimeout(()=>{var n;try{(n=e==null?void 0:e.refName)==null||n.focus()}catch{}},320))}catch{}e==null||e.addEventListener("submit",async n=>{n.preventDefault();const p=e.refName.value.trim();if(!p){e.refName.focus();return}try{await u.create({doctorId:t,name:p,date:e.refDate.value,status:e.refStatus.value,amount:Number(e.refAmount.value)||0,commissionPct:Number(e.refCommPct.value)||0,notes:e.refNotes.value.trim()})}catch{}e.hidden=!0,e.reset(),e.refDate.value=new Date().toISOString().slice(0,10),e.refCommPct.value="10",i()}),i()}const N=["aprobada","en gestion","finalizada"];function w(t){const o=t.reduce((a,l)=>a+(l.csTravelMargin||0),0),e=t.filter(a=>N.includes(a.status)).reduce((a,l)=>a+(l.doctorMargin||0),0),r=t.reduce((a,l)=>{const i=l.marketReferenceCost||0,c=l.finalPatientValue||0;return a+(i>0&&c>0?Math.max(0,i-c):0)},0);return`
    <section class="panel profit-panel">
      <div class="panel__header">
        <h2 class="panel__title">Rentabilidad del aliado</h2>
        <span class="chip chip--ok">Aliado activo</span>
      </div>
      <div class="profit-grid">
        <div class="profit-stat">
          <span>Ingreso generado a CS Travel Group</span>
          <strong class="text-green">${_(o)}</strong>
          <small>Margen propio sobre sus casos</small>
        </div>
        <div class="profit-stat">
          <span>Ganancia del medico</span>
          <strong class="text-amber">${_(e)}</strong>
          <small>Margen ganado en casos cerrados</small>
        </div>
        <div class="profit-stat">
          <span>Ahorro entregado a pacientes</span>
          <strong class="text-green">${_(r)}</strong>
          <small>Frente al precio de mercado</small>
        </div>
      </div>
    </section>
  `}const T={async render(t){const{id:o}=t.params,[e,r,a]=await Promise.all([m.getById(o),g.getByDoctor(o),y.getByOwner("doctor",o).catch(()=>[])]),l=e.status==="active"?"Desactivar":"Activar",i=a.length?`<span class="chip chip--ok">Código referido: ${a.map(c=>s(c.code)).join(", ")} ✓</span>`:'<a href="#/admin/codes" class="chip chip--amber" style="text-decoration:none">Código referido: pendiente · asignar →</a>';return`
      <div class="page-header">
        <div>
          <h1 class="page-title">${s(e.clinicName)}</h1>
          <p class="page-subtitle">
            ${C(e.status)}
            <span class="chip">${s(e.name)}</span>
            <span class="chip">Codigo: ${s(e.sharedCode)}</span>
            ${i}
            <span class="muted">Actualizado: ${h(e.lastUpdate,!0)}</span>
          </p>
        </div>
        <div class="page-header__actions">
          <button class="btn btn--ghost" id="toggle-doctor-status">${l}</button>
          <a href="#/admin/doctors" class="btn btn--ghost">← Volver</a>
        </div>
      </div>

      ${w(r)}

      ${$()}

      <section class="panel">
        <h2 class="panel__title">Datos y metricas del medico</h2>
        <form id="doctor-edit-form" class="form form--grid">
          <div class="form__group">
            <label class="form__label">Nombre del medico</label>
            <input type="text" name="name" class="form__input" value="${s(e.name)}" />
          </div>
          <div class="form__group">
            <label class="form__label">Clinica / consultorio</label>
            <input type="text" name="clinicName" class="form__input" value="${s(e.clinicName)}" />
          </div>
          <div class="form__group">
            <label class="form__label">Especialidad</label>
            <input type="text" name="specialty" class="form__input" value="${s(e.specialty)}" />
          </div>
          <div class="form__group">
            <label class="form__label">Email</label>
            <input type="email" name="email" class="form__input" value="${s(e.email)}" />
          </div>
          <div class="form__group">
            <label class="form__label">Telefono</label>
            <input type="text" name="phone" class="form__input" value="${s(e.phone)}" />
          </div>
          <div class="form__group">
            <label class="form__label">Código compartido</label>
            <input type="text" name="sharedCode" class="form__input" value="${s(e.sharedCode)}" />
          </div>
          <div class="form__group">
            <label class="form__label">Casos registrados</label>
            <input type="number" name="totalCases" class="form__input" value="${s(e.totalCases)}" min="0" />
          </div>
          <div class="form__group">
            <label class="form__label">Casos activos</label>
            <input type="number" name="activeCases" class="form__input" value="${s(e.activeCases)}" min="0" />
          </div>
          <div class="form__group">
            <label class="form__label">Logística estimada</label>
            <input type="number" name="estimatedLogistics" class="form__input" value="${s(e.estimatedLogistics)}" min="0" />
          </div>
          <div class="form__group">
            <label class="form__label">Margen estimado</label>
            <input type="number" name="estimatedMargin" class="form__input" value="${s(e.estimatedMargin)}" min="0" />
          </div>
          <div class="form__alert form__group--full" id="doctor-edit-alert" hidden></div>
          <div class="form__actions form__group--full">
            <button type="submit" class="btn btn--primary">Guardar cambios</button>
          </div>
        </form>
      </section>
    `},async afterRender(t){const{id:o}=t.params,e=document.getElementById("doctor-edit-form"),r=document.getElementById("doctor-edit-alert");e.addEventListener("submit",async a=>{a.preventDefault(),r.hidden=!0;const l={name:e.name.value.trim(),clinicName:e.clinicName.value.trim(),specialty:e.specialty.value.trim(),email:e.email.value.trim(),phone:e.phone.value.trim(),sharedCode:e.sharedCode.value.trim(),totalCases:Number(e.totalCases.value)||0,activeCases:Number(e.activeCases.value)||0,estimatedLogistics:Number(e.estimatedLogistics.value)||0,estimatedMargin:Number(e.estimatedMargin.value)||0};try{await m.update(o,l),r.textContent="Cambios guardados correctamente.",r.className="form__alert form__alert--success",r.hidden=!1,setTimeout(()=>window.dispatchEvent(new HashChangeEvent("hashchange")),600)}catch(i){r.textContent=`Error al guardar: ${i.message}`,r.className="form__alert",r.hidden=!1}}),document.getElementById("toggle-doctor-status").addEventListener("click",async()=>{const a=await m.getById(o);await m.toggleStatus(a),window.dispatchEvent(new HashChangeEvent("hashchange"))}),D(o)}};export{T as AdminDoctorDetailView};

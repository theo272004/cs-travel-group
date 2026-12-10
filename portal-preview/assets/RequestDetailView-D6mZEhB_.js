import{r as l,c as u,s as b,n as g,e,l as _,a as v,p,f as h,o as C}from"./index-CIoCc3HP.js";import{S,s as N}from"./StatusBadge-DVU-j1Es.js";import{l as w,b as q,w as T,i as k,c as E,r as R}from"./NextStep-BxF13znb.js";import{p as D,a as B}from"./payLink-D1tvtBC5.js";import{g as I}from"./feedback-D8MccAI0.js";import{c as f,p as z}from"./ConfirmDialog-Budl7xlM.js";const H={async render(t){const{id:n}=t.params,s=t.user,i=s.role==="admin",a=await l.getById(n);if(!i&&a.companyId!==s.companyId)return g("#/not-authorized"),"";const c=await u.getById(a.companyId),r=i?"#/admin/requests":"#/company/requests",o=a.travelClass==="ejecutiva"?"Ejecutiva / Business":"Turista",d=y=>y?"Si":"No",m={pasaporte:"Pasaporte",cedula:"Cedula",id:"ID",otro:"Documento"},$=a.documentNumber?`${m[a.documentType]||"Documento"} ${a.documentNumber}`:"";return`
      <div class="page-header">
        <div>
          <h1 class="page-title">${e(a.requestCode)}</h1>
          <p class="page-subtitle">
            ${S(a.status)}
            <span class="chip">${e(a.requestType||"paquete completo")}</span>
            ${c.name?`<span class="chip">${e(c.name)}</span>`:""}
            ${i&&a.leadOrigin?`<span class="chip" title="Aliado que trajo al cliente (enlace ?o=); no se puede cambiar">Aliado: ${e(a.leadOrigin)}</span>`:""}
          </p>
        </div>
        <div class="page-header__actions">
          ${!i&&a.status==="solicitud enviada"&&T(a)?`<a href="#/company/requests/new?edit=${e(a.id)}" class="btn btn--ghost">${_("edit")} Editar solicitud</a>`:""}
          ${!i&&a.status==="cotizacion enviada"?`<button type="button" class="btn btn--primary" id="approve-request">${_("check",{stroke:2.4})} Aprobar cotización</button>`:""}
          <a href="${e(r)}" class="btn btn--ghost">← Volver</a>
        </div>
      </div>

      ${k(a)}
      ${i?"":E(a)}
      ${R(a.status,{lostReason:a.lostReason})}

      <div class="detail-grid">
        <!-- Columna izquierda: datos del viaje. -->
        <section class="panel">
          <h2 class="panel__title">Datos del viaje</h2>
          <dl class="detail-list">
            <div><dt>Ruta</dt><dd>${e(a.origin)} → ${e(a.destination)}</dd></div>
            <div><dt>Tipo de solicitud</dt><dd>${e(a.requestType||"paquete completo")}</dd></div>
            <div><dt>Fecha de ida</dt><dd>${v(a.travelDate)}</dd></div>
            <div><dt>Fecha de regreso</dt><dd>${a.returnDate?v(a.returnDate):'<span class="muted">No aplica</span>'}</dd></div>
            <div><dt>Personas</dt><dd>${e(a.peopleCount)}</dd></div>
            <div><dt>Clase</dt><dd>${e(o)}</dd></div>
            <div><dt>Viajero principal</dt><dd>${e(a.fullName)||'<span class="muted">Pendiente</span>'}</dd></div>
            <div><dt>Documento</dt><dd>${e($)||'<span class="muted">Pendiente</span>'}</dd></div>
            <div><dt>Nacionalidad</dt><dd>${e(a.nationality)||'<span class="muted">Pendiente</span>'}</dd></div>
            <div><dt>Seguro de viaje</dt><dd>${d(a.hasInsurance)}</dd></div>
            <div><dt>Actividades</dt><dd>${d(a.hasActivities)}</dd></div>
            <div><dt>Traslados</dt><dd>${d(a.hasTransfers)}</dd></div>
            <div><dt>Creada</dt><dd>${v(a.createdAt,!0)}</dd></div>
            <div class="detail-list__full"><dt>Observaciones</dt><dd>${e(a.observations)||'<span class="muted">Sin observaciones</span>'}</dd></div>
            ${a.status==="cancelada"&&a.lostReason?`<div class="detail-list__full"><dt>Motivo de no cierre</dt><dd class="text-amber">${e(a.lostReason)}</dd></div>`:""}
          </dl>
        </section>

        <!-- Columna derecha: cifras economicas. -->
        <section class="panel">
          <h2 class="panel__title">Costos y beneficios</h2>
          <dl class="detail-list">
            ${a.bookingReferenceCost>0?`<div><dt>Referencia de mercado</dt><dd>${p(a.bookingReferenceCost)}</dd></div>`:""}
            <div><dt>Costo estimado CS Travel Group</dt><dd><strong>${p(a.estimatedCost)}</strong></dd></div>
            <div><dt>Ahorro estimado</dt><dd class="text-green">${p(a.estimatedSavings)}</dd></div>
            <div><dt>Retorno estimado</dt><dd class="text-amber">${p(a.estimatedReturn)}</dd></div>
            ${i?`<div><dt>Margen CS Travel Group</dt><dd>${h(a.csTravelMargin)}</dd></div>`:""}
            <div class="detail-list__full"><dt>Detalle de cotizacion</dt><dd>${e(a.quoteDetails)||'<span class="muted">Pendiente</span>'}</dd></div>
            <div class="detail-list__full"><dt>Notas de CS Travel Group</dt><dd>${e(a.clientNotes)||'<span class="muted">Sin notas visibles</span>'}</dd></div>
          </dl>
        </section>
      </div>

      ${i?"":A(a)}
      ${i?x(a):""}
    `},async afterRender(t){var c;w("requests");const{id:n}=t.params;if(t.user.role!=="admin"){q(),(c=document.getElementById("approve-request"))==null||c.addEventListener("click",async()=>{const r=document.getElementById("approve-request");if(await f({title:"Confirmar aprobación de la cotización",message:`<p class="cst-modal__note">La solicitud pasará al estado <strong>“aprobada”</strong> y podrás proceder al pago.</p>
            <p>Al aprobar, autorizas a CS Travel Group Colombia S.A.S. a gestionar estos servicios a nombre de tu empresa, con los valores y las condiciones de la cotización.</p>
            <p>¿Confirmas que <strong>apruebas</strong> esta cotización?</p>`,confirmLabel:"Sí, autorizo y apruebo",cancelLabel:"Cancelar"}))try{const d=await l.getById(n);await l.changeStatus(n,"aprobada"),await u.recompute(d.companyId),b("Cotización aprobada. Ya puedes proceder al pago cuando quieras.","success",{title:"¡Aprobada!"}),window.dispatchEvent(new HashChangeEvent("hashchange"))}catch{I(r,"No pudimos registrar la aprobación en este momento. Vuelve a intentarlo; si persiste, <strong>CS Travel Group</strong> lo revisará.",r)}});return}const s=document.getElementById("manage-form"),i=document.getElementById("manage-alert");s.addEventListener("submit",async r=>{r.preventDefault(),i.hidden=!0;const o={status:s.status.value,estimatedCost:Number(s.estimatedCost.value)||0,bookingReferenceCost:Number(s.bookingReferenceCost.value)||0,estimatedSavings:Number(s.estimatedSavings.value)||0,estimatedReturn:Number(s.estimatedReturn.value)||0,csTravelMargin:Number(s.csTravelMargin.value)||0,quoteDetails:s.quoteDetails.value.trim(),clientNotes:s.clientNotes.value.trim(),adminNotes:s.adminNotes.value.trim()};if(o.status==="solicitud enviada"&&o.estimatedCost>0&&(o.status="cotizacion enviada"),o.status==="cancelada"){const d=await l.getById(n),m=await z({title:"Cancelar la solicitud",message:'<p class="cst-modal__note">Cuéntanos por qué no se cerró. Sirve para el análisis de ventas.</p>',label:"Motivo",placeholder:"Ej. el cliente consiguió otra tarifa, cambió de fecha…",value:d.lostReason||"",required:!0,confirmLabel:"Cancelar solicitud",cancelLabel:"Volver",danger:!0});if(m===null)return;o.lostReason=m}try{await l.update(n,o);const d=await l.getById(n);await u.recompute(d.companyId),i.textContent="Cambios guardados correctamente.",i.className="form__alert form__alert--success",i.hidden=!1,setTimeout(()=>window.dispatchEvent(new HashChangeEvent("hashchange")),600)}catch(d){i.textContent=`Error al guardar: ${d.message}`,i.className="form__alert",i.hidden=!1}}),document.getElementById("delete-request").addEventListener("click",async()=>{if(await f({title:"Eliminar la solicitud",message:"<p>Esta acción no se puede deshacer.</p>",confirmLabel:"Eliminar",danger:!0}))try{const{companyId:o}=await l.getById(n);await l.remove(n),await u.recompute(o),g("#/admin/requests")}catch(o){b(`No se pudo eliminar: ${o.message}`,"error")}})}};function A(t){if(!(t.status==="aprobada"&&(t.estimatedCost||0)>0))return"";const s=D({reference:"request:"+t.id,concept:t.requestCode||"Solicitud",amount:t.estimatedCost});return`
    <section class="panel panel--pay">
      <h2 class="panel__title">Pago de la solicitud</h2>
      <a class="btn btn--primary btn--pay-quote"
         href="${e(s)}"${B()}>
        Pagar solicitud · ${h(t.estimatedCost)} →
      </a>
      <p class="pay-quote-note">Pago seguro con tarjeta, PSE o transferencia (sin recargo).</p>
    </section>
  `}function x(t){const n=C.map(s=>`<option value="${e(s)}" ${s===t.status?"selected":""}>${N(s)}</option>`).join("");return`
    <section class="panel panel--admin">
      <h2 class="panel__title">Gestión (administrador)</h2>
      <form id="manage-form" class="form">

        <!-- Bloque 1: lo que el cliente/empresa SÍ verá en su cotización. -->
        <div class="manage-block manage-block--client">
          <div class="manage-block__head">
            <span class="manage-block__badge manage-block__badge--client">Visible para el cliente</span>
            <span class="manage-block__hint">Esto se incluye en la cotización que recibe la empresa.</span>
          </div>
          <div class="form--grid">
            <div class="form__group">
              <label class="form__label">Referencia de mercado (OTAs)</label>
              <input type="number" name="bookingReferenceCost" class="form__input" value="${e(t.bookingReferenceCost)}" min="0" />
              <small class="form__hint">Precio de comparativa que fijas tú. Se muestra al cliente junto al ahorro.</small>
            </div>
            <div class="form__group">
              <label class="form__label">Costo estimado CS Travel Group</label>
              <input type="number" name="estimatedCost" class="form__input" value="${e(t.estimatedCost)}" min="0" />
            </div>
            <div class="form__group">
              <label class="form__label">Ahorro estimado</label>
              <input type="number" name="estimatedSavings" class="form__input" value="${e(t.estimatedSavings)}" min="0" />
            </div>
            <div class="form__group">
              <label class="form__label">Retorno estimado</label>
              <input type="number" name="estimatedReturn" class="form__input" value="${e(t.estimatedReturn)}" min="0" />
            </div>
            <div class="form__group form__group--full">
              <label class="form__label">Detalle de cotizacion</label>
              <textarea name="quoteDetails" class="form__input" rows="3">${e(t.quoteDetails||"")}</textarea>
            </div>
            <div class="form__group form__group--full">
              <label class="form__label">Notas visibles para el cliente</label>
              <textarea name="clientNotes" class="form__input" rows="3">${e(t.clientNotes||"")}</textarea>
            </div>
          </div>
        </div>

        <!-- Bloque 2: datos internos que el cliente NO ve. -->
        <div class="manage-block manage-block--internal">
          <div class="manage-block__head">
            <span class="manage-block__badge manage-block__badge--internal">Uso interno · no se muestra</span>
          </div>
          <div class="form--grid">
            <div class="form__group">
              <label class="form__label">Margen CS Travel Group (ingreso)</label>
              <input type="number" name="csTravelMargin" class="form__input" value="${e(t.csTravelMargin||0)}" min="0" />
            </div>
            <div class="form__group form__group--full">
              <label class="form__label">Observaciones internas</label>
              <textarea name="adminNotes" class="form__input" rows="3">${e(t.adminNotes||"")}</textarea>
            </div>
          </div>
        </div>

        <div class="form__group form__group--full">
          <label class="form__label">Estado de la operación</label>
          <select name="status" class="form__input">${n}</select>
          <small class="form__hint">Al guardar una cotización en "solicitud enviada", avanza solo a "cotización enviada". Cámbialo a mano solo para finalizar o cancelar.</small>
        </div>

        <div class="form__alert form__group--full" id="manage-alert" hidden></div>

        <div class="form__actions form__group--full">
          <button type="button" class="btn btn--danger" id="delete-request">Eliminar solicitud</button>
          <a href="#/admin/quotes?from=request:${e(t.id)}" class="btn btn--ghost">Generar itinerario PDF →</a>
          <button type="submit" class="btn btn--primary">Guardar cambios</button>
        </div>
      </form>
    </section>
  `}export{H as RequestDetailView};

import{u as o,n as p,U as _,k as v,e as l,b as d,j as f,a as m}from"./index-CIoCc3HP.js";import{S as g}from"./StatusBadge-DVU-j1Es.js";const u={admin:"Admin",company:"Empresa",empresa:"Empresa",event:"Organizador",evento:"Organizador",doctor:"Médico",medico:"Médico",event:"Organizador de evento",organizador:"Organizador de evento"},y={async render(c){const{id:r}=c.params,e=await o.getById(r),s=_.filter(a=>a!=="event"||v()||a===e.role).map(a=>`<option value="${l(a)}" ${d(a)===d(e.role)?"selected":""}>${u[a]||a}</option>`).join(""),i=f.map(a=>`<option value="${l(a)}" ${a===e.status?"selected":""}>${a}</option>`).join(""),t=o.getWelcomeEmail(e);return`
      <div class="page-header">
        <div>
          <h1 class="page-title">${l(e.name)}</h1>
          <p class="page-subtitle">
            ${g(e.status||"pending")}
            <span class="chip">${l(u[e.role]||e.role)}</span>
            <span class="muted">Creado: ${m(e.createdAt,!0)}</span>
          </p>
        </div>
        <a href="#/admin/users" class="btn btn--ghost">← Volver</a>
      </div>

      <section class="panel">
        <h2 class="panel__title">Datos de acceso</h2>
        <form id="user-edit-form" class="form form--grid">
          <div class="form__group">
            <label class="form__label">Nombre</label>
            <input type="text" name="name" class="form__input" value="${l(e.name)}" />
          </div>
          <div class="form__group">
            <label class="form__label">Correo</label>
            <input type="email" name="email" class="form__input" value="${l(e.email)}" />
          </div>
          <div class="form__group">
            <label class="form__label">Rol</label>
            <select name="role" class="form__input">${s}</select>
          </div>
          <div class="form__group">
            <label class="form__label">Estado</label>
            <select name="status" class="form__input">${i}</select>
          </div>
          <div class="form__group">
            <label class="form__label">Ultimo acceso</label>
            <input type="text" class="form__input" value="${e.lastLogin?m(e.lastLogin,!0):"Sin ingreso"}" disabled />
          </div>
          <div class="form__group form__group--full">
            <label class="form__label">Observaciones internas</label>
            <textarea name="internalNotes" class="form__input" rows="3">${l(e.internalNotes||"")}</textarea>
          </div>
          <div class="form__alert form__group--full" id="user-edit-alert" hidden></div>
          <div class="form__actions form__group--full">
            <button type="button" class="btn btn--ghost" id="toggle-user-status">${e.status==="active"?"Desactivar":"Activar"}</button>
            <button type="button" class="btn btn--danger" id="delete-user">Eliminar usuario</button>
            <button type="submit" class="btn btn--primary">Guardar cambios</button>
          </div>
        </form>
      </section>

      <section class="panel">
        <h2 class="panel__title">Correo de bienvenida</h2>
        <p class="panel__footnote">Plantilla lista para copiar o implementar con triggered emails de Wix/Velo.</p>
        <div class="form form--grid">
          <div class="form__group form__group--full">
            <label class="form__label">Asunto</label>
            <input class="form__input" value="${l(t.subject)}" readonly />
          </div>
          <div class="form__group form__group--full">
            <label class="form__label">Mensaje</label>
            <textarea class="form__input" rows="10" readonly>${l(t.body)}</textarea>
          </div>
        </div>
      </section>
    `},async afterRender(c){var i;const{id:r}=c.params,e=document.getElementById("user-edit-form"),s=document.getElementById("user-edit-alert");e.addEventListener("submit",async t=>{t.preventDefault(),s.hidden=!0;const a={fullName:e.name.value.trim(),email:e.email.value.trim(),role:e.role.value,status:e.status.value,internalNotes:e.internalNotes.value.trim()};try{await o.update(r,a),s.textContent="Usuario actualizado correctamente.",s.className="form__alert form__alert--success",s.hidden=!1,setTimeout(()=>window.dispatchEvent(new HashChangeEvent("hashchange")),600)}catch(n){s.textContent=`Error al guardar: ${n.message}`,s.className="form__alert",s.hidden=!1}}),document.getElementById("toggle-user-status").addEventListener("click",async()=>{const t=await o.getById(r);let a="";if(t.status==="active"){const n=window.prompt(`Motivo para desactivar a "${t.name}" (p. ej. incumplimiento de contrato):`,"");if(n===null)return;if(a=n.trim(),!a){window.alert("Debes indicar un motivo para desactivar al usuario.");return}}await o.toggleStatus(t,a),window.dispatchEvent(new HashChangeEvent("hashchange"))}),(i=document.getElementById("delete-user"))==null||i.addEventListener("click",async()=>{const t=await o.getById(r).catch(()=>null),a=(t==null?void 0:t.name)||"este usuario";if(window.confirm(`¿Eliminar al usuario "${a}"? Esta acción no se puede deshacer y elimina también su acceso (login).`))try{await o.remove(r),window.alert(`Usuario "${a}" eliminado.`),p("#/admin/users")}catch(n){window.alert(`No se pudo eliminar el usuario: ${n.message}`)}})}};export{y as AdminUserDetailView};

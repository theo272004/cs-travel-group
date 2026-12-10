import{b as C,e as c,a as M,u as E,n as T,i as k,g as x,h as D,c as B,d as U,U as P,j as z,k as V}from"./index-CIoCc3HP.js";import{c as F}from"./codeService-Cc2I51yL.js";import{S as G}from"./StatusBadge-DVU-j1Es.js";const H={admin:"Admin",company:"Empresa",empresa:"Empresa",doctor:"Medico",medico:"Medico",event:"Organizador de evento",evento:"Organizador de evento",organizador:"Organizador de evento"};function J(v=""){return String(v).split(/\s+/).map(f=>f.replace(/[^\p{L}\p{N}]/gu,"")).filter(Boolean).slice(0,2).map(f=>f[0]).join("").toUpperCase()||"?"}function K(v,{companiesMap:f={},doctorsMap:b={},sortDir:_="asc"}={}){if(!v||v.length===0)return'<p class="empty-state">No hay usuarios que coincidan con los filtros.</p>';const h=v.map(o=>{const g=C(o.role),t=g==="empresa"?f[o.companyId]||"Sin empresa":g==="medico"?b[o.doctorId]||"Sin medico":g==="organizador"?"Eventos y grupos":"CS Travel Group",$=o.status==="active"?"Desactivar":"Activar";return`
        <tr class="clickable-row" data-href="#/admin/users/${c(o.id)}">
          <td>
            <div class="user-cell">
              <span class="avatar">${c(J(o.name))}</span>
              <div>
                <strong>${c(o.name)}</strong>
                <span class="muted-block">${c(o.email)}</span>
              </div>
            </div>
          </td>
          <td><span class="badge badge--outline">${c(H[o.role]||o.role)}</span></td>
          <td>${c(t)}</td>
          <td>
            ${G(o.status||"pending")}
            ${o.status==="inactive"&&o.deactivationReason?`<span class="status-reason" title="Motivo: ${c(o.deactivationReason)}" aria-label="Motivo: ${c(o.deactivationReason)}">ⓘ</span>`:""}
          </td>
          <td>${o.lastLogin?M(o.lastLogin,!0):'<span class="muted">Sin ingreso</span>'}</td>
          <td>
            <div class="menu-wrap">
              <button type="button" class="menu-btn" data-action="toggle-menu" aria-label="Acciones">⋮</button>
              <div class="menu">
                <button type="button" class="menu__item" data-action="user-view" data-id="${c(o.id)}">Ver detalle</button>
                <button type="button" class="menu__item" data-action="user-toggle" data-id="${c(o.id)}">${$}</button>
                <div class="menu__divider"></div>
                <button type="button" class="menu__item menu__item--danger" data-action="user-delete" data-id="${c(o.id)}">Eliminar</button>
              </div>
            </div>
          </td>
        </tr>
      `}).join("");return`
    <div class="table-wrapper">
      <table class="data-table">
        <thead>
          <tr>
            <th><button type="button" class="th-sort" data-action="sort-users">Usuario <span>${_==="asc"?"↑":"↓"}</span></button></th>
            <th>Rol</th>
            <th>Perfil asociado</th>
            <th>Estado</th>
            <th>Ultimo acceso</th>
            <th></th>
          </tr>
        </thead>
        <tbody>${h}</tbody>
      </table>
    </div>
  `}const Q={admin:"Admin",company:"Empresa",empresa:"Empresa",doctor:"Medico",event:"Organizador",evento:"Organizador",medico:"Medico",event:"Organizador de evento",organizador:"Organizador de evento"},W={active:"Activos",inactive:"Inactivos",pending:"Pendientes"},a={query:"",role:"todos",status:"todos",sortDir:"asc",page:1,perPage:10};let S=[],R={},q={};const ee={async render(){const[v,f,b]=await Promise.all([E.getAll(),B.getAll(),U.getAll()]);S=v,R=Object.fromEntries(f.map(t=>[t.id,t.name])),q=Object.fromEntries(b.map(t=>[t.id,t.clinicName])),a.page=1;const _=P.map(t=>`<option value="${c(t)}" ${a.role===t?"selected":""}>${Q[t]||t}</option>`).join(""),h=z.map(t=>`<option value="${c(t)}" ${a.status===t?"selected":""}>${W[t]||t}</option>`).join(""),w=f.map(t=>`<option value="${c(t.id)}">${c(t.name)}</option>`).join(""),o=b.map(t=>`<option value="${c(t.id)}">${c(t.clinicName)}</option>`).join(""),g=k();return`
      <div id="users-page">
        <div class="page-header">
          <div>
            <h1 class="page-title">Usuarios</h1>
            <p class="page-subtitle">Crea accesos, asigna roles y administra el estado de cada usuario.</p>
          </div>
          <button class="btn btn--primary" data-action="open-user-modal">+ Nuevo usuario</button>
        </div>

        <section class="panel">
          <div class="table-toolbar">
            <input id="user-search" class="form__input table-toolbar__search" type="search"
              placeholder="Buscar por nombre o correo..." value="${c(a.query)}" />
            <select id="user-role-filter" class="form__input table-toolbar__select">
              <option value="todos">Rol: todos</option>
              ${_}
            </select>
            <select id="user-status-filter" class="form__input table-toolbar__select">
              <option value="todos">Estado: todos</option>
              ${h}
            </select>
            <div class="table-toolbar__spacer"></div>
            <span class="table-toolbar__count" id="users-count"></span>
          </div>
          <div id="users-table"></div>
        </section>

        <!-- Modal: crear usuario -->
        <div class="modal-overlay" id="user-modal">
          <div class="modal" role="dialog" aria-modal="true" aria-labelledby="user-modal-title">
            <div class="modal__header">
              <div>
                <h2 class="modal__title" id="user-modal-title">Crear usuario</h2>
                <p class="modal__subtitle">${g?"Se enviara un correo para que la persona cree su propia contraseña y active su cuenta.":"El usuario recibira una contraseña temporal y debera cambiarla al ingresar."}</p>
              </div>
              <button type="button" class="modal__close" data-action="close-user-modal" aria-label="Cerrar">✕</button>
            </div>
            <form id="user-form" class="form form--grid" novalidate>
              <div class="form__group">
                <label class="form__label">Nombre completo *</label>
                <input type="text" name="name" class="form__input" placeholder="Ej: Dra. Valentina Rios" />
                <small class="form__error" data-error-for="name"></small>
              </div>
              <div class="form__group">
                <label class="form__label">Correo *</label>
                <input type="email" name="email" class="form__input" placeholder="persona@correo.com" />
                <small class="form__error" data-error-for="email"></small>
              </div>
              <div class="form__group">
                <label class="form__label">Rol *</label>
                <select name="role" class="form__input">
                  ${g?`<option value="medico">Medico / Clinica</option>
                       <option value="empresa">Empresa</option>
                       ${V()?'<option value="evento">Organizador de evento</option>':""}
                       <option value="admin">Administrador</option>`:`<option value="company">Empresa</option>
                       <option value="doctor">Medico</option>
                       <option value="event">Organizador de evento</option>
                       <option value="admin">Admin</option>`}
                </select>
              </div>
              <div class="form__group">
                <label class="form__label">Telefono (opcional)</label>
                <input type="tel" name="phone" class="form__input" placeholder="Ej: +57 300 123 4567" />
              </div>

              <!-- Código de referido opcional: se crea y ASIGNA a este socio al
                   crear el usuario. Se muestra solo para empresa/médico (no admin). -->
              <div class="form__group form__group--full" data-code-section hidden>
                <span class="form__label">Código de referido <span class="form__hint-inline">(opcional)</span></span>
                <div class="user-code-grid">
                  <input type="text" name="refCode" class="form__input" placeholder="Código (ej. CLINICA10)" autocomplete="off" style="text-transform:uppercase" />
                  <select name="refDiscountType" class="form__input">
                    <option value="percent">Descuento %</option>
                    <option value="fixed">Descuento $</option>
                  </select>
                  <input type="number" name="refDiscountValue" class="form__input" min="0" placeholder="Valor (0 = sin descuento)" />
                </div>
                <small class="form__hint">Si escribes un código, se crea y se le asigna a este socio al crear el usuario. Déjalo vacío para no crear ninguno.</small>
                <small class="form__error" data-error-for="refCode"></small>
              </div>
              ${g?"":`
              <div class="form__group">
                <label class="form__label">Estado</label>
                <select name="status" class="form__input">
                  <option value="pending">Pendiente</option>
                  <option value="active">Activo</option>
                  <option value="inactive">Inactivo</option>
                </select>
              </div>
              <div class="form__group">
                <label class="form__label">Empresa asociada</label>
                <select name="companyId" class="form__input">
                  <option value="">No aplica</option>
                  ${w}
                </select>
                <small class="form__error" data-error-for="companyId"></small>
              </div>
              <div class="form__group">
                <label class="form__label">Medico asociado</label>
                <select name="doctorId" class="form__input">
                  <option value="">No aplica</option>
                  ${o}
                </select>
                <small class="form__error" data-error-for="doctorId"></small>
              </div>
              <div class="form__group">
                <label class="form__label">Contraseña temporal</label>
                <input type="text" name="password" class="form__input" value="${`Cs-${crypto.randomUUID().slice(0,13)}`}" />
              </div>
              <div class="form__group">
                <span class="form__label">Configuracion inicial</span>
                <label class="checkbox"><input type="checkbox" name="firstLoginRequired" checked /> <span>Requiere cambio inicial</span></label>
              </div>
              <div class="form__group form__group--full">
                <label class="form__label">Observaciones internas</label>
                <textarea name="internalNotes" class="form__input" rows="3"></textarea>
              </div>
              `}
              <div class="form__alert form__group--full" id="user-alert" hidden></div>
              <div class="form__actions form__group--full">
                <button type="button" class="btn btn--ghost" data-action="close-user-modal">Cancelar</button>
                <button type="submit" class="btn btn--primary">${g?"Crear usuario y enviar invitacion":"Crear usuario"}</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    `},async afterRender(){const v=document.getElementById("users-page"),f=document.getElementById("user-search"),b=document.getElementById("user-role-filter"),_=document.getElementById("user-status-filter"),h=document.getElementById("users-table"),w=document.getElementById("users-count"),o=document.getElementById("user-modal"),g=()=>{const n=a.query.trim().toLowerCase(),e=S.filter(i=>{const l=[i.name,i.email].some(u=>String(u||"").toLowerCase().includes(n)),r=a.role==="todos"||C(i.role)===C(a.role),p=a.status==="todos"||i.status===a.status;return l&&r&&p});return e.sort((i,l)=>{const r=String(i.name).localeCompare(String(l.name),"es");return a.sortDir==="asc"?r:-r}),e},t=()=>{const n=g(),e=Math.max(1,Math.ceil(n.length/a.perPage));a.page=Math.min(a.page,e);const i=(a.page-1)*a.perPage,l=n.slice(i,i+a.perPage);w.textContent=`${n.length} de ${S.length} usuario(s)`,h.innerHTML=`
        ${K(l,{companiesMap:R,doctorsMap:q,sortDir:a.sortDir})}
        <div class="table-footer">
          <span class="table-footer__info">Mostrando ${n.length===0?0:i+1}–${i+l.length} de ${n.length}</span>
          <div class="pagination">
            <span class="pagination__label">Filas por pagina</span>
            <select class="form__input pagination__select" data-action-change="per-page">
              ${[5,10,20].map(r=>`<option value="${c(r)}" ${a.perPage===r?"selected":""}>${r}</option>`).join("")}
            </select>
            <span class="pagination__label">Pagina ${a.page} de ${e}</span>
            <button type="button" class="page-btn" data-action="page-prev" ${a.page<=1?"disabled":""}>‹</button>
            <button type="button" class="page-btn" data-action="page-next" ${a.page>=e?"disabled":""}>›</button>
          </div>
        </div>
      `},$=async()=>{S=await E.getAll(),t()},L=()=>{v.querySelectorAll(".menu.is-open").forEach(n=>n.classList.remove("is-open"))};f.addEventListener("input",()=>{a.query=f.value,a.page=1,t()}),b.addEventListener("change",()=>{a.role=b.value,a.page=1,t()}),_.addEventListener("change",()=>{a.status=_.value,a.page=1,t()}),v.addEventListener("change",n=>{const e=n.target.closest('[data-action-change="per-page"]');e&&(a.perPage=Number(e.value),a.page=1,t())}),v.addEventListener("click",async n=>{var p;const e=n.target.closest("[data-action]");if((!e||e.dataset.action!=="toggle-menu")&&(n.target.closest(".menu")||L()),!e)return;const{action:i,id:l}=e.dataset,r=l?S.find(u=>String(u.id)===String(l)):null;switch(i){case"toggle-menu":{n.stopPropagation();const u=e.nextElementSibling,m=u.classList.contains("is-open");L(),m||u.classList.add("is-open");break}case"sort-users":a.sortDir=a.sortDir==="asc"?"desc":"asc",t();break;case"page-prev":a.page=Math.max(1,a.page-1),t();break;case"page-next":a.page+=1,t();break;case"user-view":T(`#/admin/users/${l}`);break;case"user-toggle":{if(!r)return;L();let u="";if(r.status==="active"){const m=window.prompt(`Motivo para desactivar a "${r.name}" (p. ej. incumplimiento de contrato):`,"");if(m===null)return;if(u=m.trim(),!u){window.alert("Debes indicar un motivo para desactivar al usuario.");return}}try{await E.toggleStatus(r,u),await $()}catch(m){window.alert(`No se pudo cambiar el estado: ${m.message}`)}break}case"user-delete":if(!r||(L(),!window.confirm(`¿Eliminar al usuario "${r.name}"? Esta accion no se puede deshacer.`)))return;try{await E.remove(r.id),await $()}catch(u){window.alert(`No se pudo eliminar el usuario: ${u.message}`)}break;case"open-user-modal":o.classList.add("is-open"),(p=o.querySelector('input[name="name"]'))==null||p.focus();break;case"close-user-modal":o.classList.remove("is-open");break}}),o.addEventListener("click",n=>{n.target===o&&o.classList.remove("is-open")});const s=document.getElementById("user-form"),d=document.getElementById("user-alert"),N=()=>{const n=s.querySelector("[data-code-section]");if(!n)return;const e=C(s.role.value);n.hidden=!(e==="empresa"||e==="medico")};s.role.addEventListener("change",N),N();const A=async(n,e,i)=>{var p;const l=(((p=s.refCode)==null?void 0:p.value)||"").trim().toUpperCase(),r=C(n);if(!(!l||!e||r!=="empresa"&&r!=="medico"))try{await F.create({code:l,codeType:"clientes",discountType:s.refDiscountType.value,discountValue:Number(s.refDiscountValue.value)||0,ownerType:r==="empresa"?"company":"doctor",ownerId:e,ownerName:i,status:"active"})}catch(u){console.error("crear código en alta de usuario",u)}};s.addEventListener("submit",async n=>{if(n.preventDefault(),s.querySelectorAll(".form__error").forEach(l=>l.textContent=""),d.hidden=!0,k()){const l=s.name.value.trim(),r=s.email.value.trim(),p=s.role.value,u=s.phone?s.phone.value.trim():"",m={};if(x(l)||(m.name="El nombre es obligatorio."),x(r)?D(r)||(m.email="El correo no tiene un formato valido."):m.email="El correo es obligatorio.",Object.keys(m).length>0){Object.entries(m).forEach(([O,y])=>{const j=s.querySelector(`[data-error-for="${O}"]`);j&&(j.textContent=y)}),d.textContent="Revisa los campos requeridos.",d.hidden=!1;return}const I=s.querySelector('button[type="submit"]');I.disabled=!0,I.textContent="Creando...";try{const y=await(await fetch("/api/admin-create-user",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({fullName:l,email:r,role:p,phone:u})})).json();y.ok?(await A(p,y.memberId,l),d.className="form__alert form__alert--success form__group--full",d.textContent=y.emailSent?`Usuario creado. Se envio el correo de activacion a ${r}.`:'Usuario creado, pero el correo no se pudo enviar. La persona puede usar "Olvidaste tu contraseña?" para activar su cuenta.',d.hidden=!1,s.reset(),setTimeout(()=>{o.classList.remove("is-open"),d.hidden=!0,d.className="form__alert form__group--full"},1800)):(d.className="form__alert form__group--full",d.textContent=y.error||"No se pudo crear el usuario.",d.hidden=!1)}catch{d.className="form__alert form__group--full",d.textContent="Error de conexion. Intenta de nuevo.",d.hidden=!1}finally{I.disabled=!1,I.textContent="Crear usuario y enviar invitacion"}return}const e={name:s.name.value.trim(),email:s.email.value.trim(),password:s.password.value.trim(),role:s.role.value,profileType:s.role.value,companyId:s.role.value==="company"?s.companyId.value:"",doctorId:s.role.value==="doctor"?s.doctorId.value:"",status:s.status.value,firstLoginRequired:s.firstLoginRequired.checked,internalNotes:s.internalNotes.value.trim()},i={};if(x(e.name)||(i.name="El nombre es obligatorio."),x(e.email)?D(e.email)||(i.email="El correo no tiene un formato valido."):i.email="El correo es obligatorio.",e.role==="company"&&!e.companyId&&(i.companyId="Selecciona una empresa."),e.role==="doctor"&&!e.doctorId&&(i.doctorId="Selecciona un medico."),Object.keys(i).length>0){Object.entries(i).forEach(([l,r])=>{const p=s.querySelector(`[data-error-for="${l}"]`);p&&(p.textContent=r)}),d.textContent="Revisa los campos requeridos.",d.hidden=!1;return}try{await E.create(e),await A(e.role,e.companyId||e.doctorId,e.name),s.reset(),o.classList.remove("is-open"),await $()}catch(l){d.textContent=`No se pudo crear el usuario: ${l.message}`,d.hidden=!1}}),t()}};export{ee as AdminUsersView};

import{c as w}from"./codeService-Cc2I51yL.js";import{e as c,f as A,d as L,c as N,m as V,r as k}from"./index-CIoCc3HP.js";import{S as j}from"./StatusBadge-DVU-j1Es.js";import{c as q}from"./ConfirmDialog-Budl7xlM.js";import{b as D,S as O}from"./SectionTabs-Dp0_ZOTR.js";function H(e){return Number(e.discountValue)>0?e.discountType==="fixed"?A(e.discountValue):`${e.discountValue}%`:"Sin descuento"}function M(e){if(!e.ownerName)return'<span class="muted">—</span>';const f=e.ownerType==="company"?"Empresa":e.ownerType==="doctor"?"Médico":"";return`${c(e.ownerName)}${f?`<span class="muted-block">${f}</span>`:""}`}function P(e){return!e||e.length===0?'<p class="empty-state">Aún no hay códigos. Crea el primero con "+ Nuevo código".</p>':`
    <div class="table-wrapper">
      <table class="data-table">
        <thead>
          <tr>
            <th>Código</th>
            <th class="col-center">Descuento</th>
            <th>Socio (referido)</th>
            <th>Estado</th>
            <th class="col-center">Usos</th>
            <th class="col-center">Acciones</th>
          </tr>
        </thead>
        <tbody>${e.map(o=>`
      <tr>
        <td><span class="code-chip">${c(o.code)}</span><span class="muted-block">${o.codeType==="colaboradores"?"Colaboradores":"Clientes"}</span></td>
        <td class="col-center"><strong>${c(H(o))}</strong></td>
        <td>${M(o)}</td>
        <td>${j(o.status)}</td>
        <td class="col-center">
          <strong>${o.usageCount??o.uses??0}</strong>
          ${o.usageCount>0?`<span class="muted-block">${o.closedCount||0} vendida(s) · ${c(A(o.usedTotal||0))}</span>`:""}
        </td>
        <td>
          <div class="codes-actions row-actions">
            ${(o.ownerType==="doctor"||o.ownerType==="company")&&o.ownerId!=null&&o.ownerId!==""?`<button class="btn btn--ghost btn--sm" data-action="ref-code" data-id="${c(o.id)}" title="Registrar/ver referidos de ${c(o.ownerName||"este socio")}">+ Referido</button>`:'<span class="row-actions__slot" aria-hidden="true"></span>'}
            <button class="btn btn--ghost btn--sm" data-action="toggle-code" data-id="${c(o.id)}">
              ${o.status==="active"?"Desactivar":"Activar"}
            </button>
            <button class="btn btn--ghost btn--sm text-red" data-action="delete-code" data-id="${c(o.id)}">Borrar</button>
          </div>
        </td>
      </tr>
    `).join("")}</tbody>
      </table>
    </div>
  `}let _=[];function R(e){return e.name||e.fullName||e.clinicName||`Médico #${e.id}`}const K={async render(){const[e,f,o,s,h]=await Promise.all([w.getAll().catch(()=>[]),N.getAll().catch(()=>[]),L.getAll().catch(()=>[]),V.getAll().catch(()=>[]),k.getAll().catch(()=>[])]),y=t=>String(t||"").trim().toUpperCase(),E=["en gestion","finalizada"],x=[...s.map(t=>({code:t.referralCode,status:t.status,value:t.finalPatientValue||0})),...h.map(t=>({code:t.referralCode,status:t.status,value:t.estimatedCost||0}))].filter(t=>t.code);e.forEach(t=>{const b=x.filter(g=>y(g.code)===y(t.code));t.usageCount=b.length,t.closedCount=b.filter(g=>E.includes(g.status)).length,t.usedTotal=b.reduce((g,S)=>g+Number(S.value||0),0)}),_=e;const C=e.filter(t=>t.status==="active").length,u=f.map(t=>`<option value="company:${c(t.id)}">${c(t.name)}</option>`).join(""),$=o.map(t=>`<option value="doctor:${c(t.id)}">${c(R(t))}</option>`).join("");return`
      ${O("aliados","#/admin/codes")}
      <style>

        .codes-actions { display: flex; gap: 8px; justify-content: center; flex-wrap: nowrap; }
        .codes-actions .btn--sm { white-space: nowrap; }
      </style>

      <div class="page-header">
        <div>
          <h1 class="page-title">Códigos de referido y descuento</h1>
          <p class="page-subtitle">Crea, asigna y administra los códigos. Cada código atribuye el referido a un socio y aplica un descuento al cliente.</p>
        </div>
        <button class="btn btn--primary" id="toggle-create">+ Nuevo código</button>
      </div>

      <!-- Formulario de creacion (oculto hasta pulsar el boton). -->
      <section class="panel" id="create-panel" hidden>
        <h2 class="panel__title">Crear nuevo código</h2>
        <form id="code-form" class="form form--grid" novalidate>
          <div class="form__group">
            <label class="form__label">1 · Socio (a quién se asigna) *</label>
            <select name="owner" class="form__input">
              <option value="">— Sin socio —</option>
              ${u?`<optgroup label="Empresas">${u}</optgroup>`:""}
              ${$?`<optgroup label="Médicos">${$}</optgroup>`:""}
            </select>
            <small class="form__hint">El aliado (empresa o médico) dueño del código.</small>
          </div>
          <div class="form__group">
            <label class="form__label">2 · Código *</label>
            <input type="text" name="code" class="form__input" placeholder="DRAVALEN10" autocomplete="off" style="text-transform:uppercase" />
            <small class="form__error" data-error-for="code"></small>
          </div>
          <div class="form__group">
            <label class="form__label">3 · Tipo de código *</label>
            <select name="codeType" class="form__input">
              <option value="clientes">Clientes (fidelización)</option>
              <option value="colaboradores">Colaboradores (bienestar del equipo)</option>
            </select>
            <small class="form__hint">¿Para qué público es el beneficio? (los 2 tipos del contrato)</small>
          </div>
          <div class="form__group form__group--full">
            <label class="form__label">4 · Descuento al cliente</label>
            <label class="checkbox"><input type="checkbox" name="hasDiscount" id="code-has-discount" /> <span>Este código aplica un descuento</span></label>
            <small class="form__hint">Sin marcar, el código solo atribuye el referido al socio (sin descuento). No hace falta elegir tipo ni valor.</small>
          </div>
          <div class="form__group" data-discount-field hidden>
            <label class="form__label">Tipo de descuento</label>
            <select name="discountType" class="form__input">
              <option value="percent">Porcentaje (%)</option>
              <option value="fixed">Monto fijo ($)</option>
            </select>
          </div>
          <div class="form__group" data-discount-field hidden>
            <label class="form__label">Valor del descuento</label>
            <input type="number" name="discountValue" class="form__input" min="0" step="0.01" placeholder="Ej: 10" />
            <small class="form__error" data-error-for="discountValue"></small>
          </div>
          <div class="form__group">
            <label class="form__label">5 · Estado</label>
            <select name="status" class="form__input">
              <option value="active">Activo</option>
              <option value="inactive">Inactivo</option>
            </select>
          </div>

          <div class="form__alert form__group--full" id="code-alert" hidden></div>

          <div class="form__actions form__group--full">
            <button type="button" class="btn btn--ghost" id="cancel-create">Cancelar</button>
            <button type="submit" class="btn btn--primary">Crear código</button>
          </div>
        </form>
      </section>

      <!-- Busqueda + tabla. -->
      <section class="panel">
        <div class="table-toolbar">
          <input id="code-search" class="form__input table-toolbar__search" type="search"
            placeholder="Buscar código o socio..." />
          <select id="status-filter" class="form__input table-toolbar__select">
            <option value="todos">Estado: todos</option>
            <option value="active">Activos</option>
            <option value="inactive">Inactivos</option>
          </select>
          <div class="table-toolbar__spacer"></div>
          <span class="table-toolbar__count" id="codes-count">${C} activo(s) de ${e.length}</span>
        </div>
        <div id="codes-table"></div>
      </section>
    `},async afterRender(){D();const e=document.getElementById("create-panel"),f=document.getElementById("toggle-create"),o=document.getElementById("cancel-create"),s=document.getElementById("code-form"),h=document.getElementById("code-alert"),y=document.getElementById("status-filter"),E=document.getElementById("code-search"),x=document.getElementById("codes-count"),C=document.getElementById("codes-table");f.addEventListener("click",()=>{e.hidden=!e.hidden}),o.addEventListener("click",()=>{e.hidden=!0,s.reset(),S(),h.hidden=!0});const u=document.getElementById("code-has-discount"),$=s.querySelectorAll("[data-discount-field]"),t=()=>$.forEach(l=>{l.hidden=!u.checked});u==null||u.addEventListener("change",t),t(),s.addEventListener("submit",async l=>{l.preventDefault(),S(),h.hidden=!0;const n=w.normalize(s.code.value),d=u.checked,r=d?s.discountType.value:"percent",a=d&&Number(s.discountValue.value)||0,i={};if(n?_.some(m=>m.code===n)&&(i.code="Ese código ya existe."):i.code="Escribe un código.",d&&(a>0?r==="percent"&&a>100&&(i.discountValue="El porcentaje no puede superar 100."):i.discountValue='Indica el valor del descuento (o desmarca "aplica descuento").'),Object.keys(i).length)return g(i);let p="",v=null,I="";const T=s.owner.value;if(T){const m=T.indexOf(":");p=T.slice(0,m),v=T.slice(m+1);const B=s.owner.selectedOptions[0];I=B?B.textContent.trim():""}try{if(await w.create({code:n,codeType:s.codeType.value,discountType:r,discountValue:a,ownerType:p,ownerId:v,ownerName:I,status:s.status.value}),v&&(p==="doctor"||p==="company"))try{await(p==="doctor"?L:N).update(v,{sharedCode:n})}catch{}window.dispatchEvent(new HashChangeEvent("hashchange"))}catch(m){h.textContent=`No se pudo crear el código: ${m.message}`,h.hidden=!1}});function b(){const l=E.value.trim().toLowerCase(),n=y.value,d=_.filter(a=>{const i=[a.code,a.ownerName].join(" ").toLowerCase(),p=!l||i.includes(l),v=n==="todos"||a.status===n;return p&&v}),r=_.filter(a=>a.status==="active").length;x.textContent=`${r} activo(s) de ${_.length} · ${d.length} en vista`,C.innerHTML=P(d)}E.addEventListener("input",b),y.addEventListener("change",b),b(),C.addEventListener("click",async l=>{const n=l.target.closest("[data-action]");if(!n)return;const d=n.dataset.id,r=n.dataset.action,a=_.find(i=>String(i.id)===String(d));if(a){if(r==="toggle-code")await w.toggleStatus(a),window.dispatchEvent(new HashChangeEvent("hashchange"));else if(r==="delete-code"){if(!await q({title:"Borrar el código",message:`<p>¿Borrar <strong>${c(a.code)}</strong>? Esta acción no se puede deshacer.</p>`,confirmLabel:"Borrar",danger:!0}))return;await w.remove(a.id),window.dispatchEvent(new HashChangeEvent("hashchange"))}else if(r==="ref-code"){if(!a.ownerId||!a.ownerType)return;const i=a.ownerType==="company"?"companies":"doctors";try{sessionStorage.setItem("cst_focus_referrals","1")}catch{}window.location.hash=`#/admin/${i}/${a.ownerId}`}}});function g(l){Object.entries(l).forEach(([n,d])=>{const r=s.querySelector(`[data-error-for="${n}"]`);r&&(r.textContent=d)})}function S(){s.querySelectorAll(".form__error").forEach(l=>l.textContent="")}}};export{K as AdminCodesView};

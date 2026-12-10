import{e,f as c,c as b}from"./index-CIoCc3HP.js";import{S as v}from"./StatusBadge-DVU-j1Es.js";import{b as g,S as y}from"./SectionTabs-Dp0_ZOTR.js";function f(a){return!a||a.length===0?'<p class="empty-state">Aun no hay empresas registradas.</p>':`
    <div class="table-wrapper">
      <table class="data-table">
        <thead>
          <tr>
            <th>Empresa</th>
            <th>Contacto</th>
            <th>Estado</th>
            <th>Solicitudes</th>
            <th>Costo total</th>
            <th>Ahorro estimado</th>
          </tr>
        </thead>
        <tbody>${a.map(t=>`
      <tr class="clickable-row" data-href="#/admin/companies/${e(t.id)}">
        <td>
          <strong>${e(t.name)}</strong>
          <span class="muted-block">${e(t.sharedCode)}</span>
        </td>
        <td>
          ${e(t.contactName)}
          <span class="muted-block">${e(t.email)}</span>
        </td>
        <td>${v(t.status)}</td>
        <td>${e(t.totalRequests)}</td>
        <td>${c(t.totalCost)}</td>
        <td class="text-green">${c(t.estimatedSavings)}</td>
      </tr>
    `).join("")}</tbody>
      </table>
    </div>
  `}let n=[];const E={async render(){return n=await b.getAll(),`
      ${y("aliados","#/admin/companies")}
      <div class="page-header">
        <div>
          <h1 class="page-title">Empresas aliadas</h1>
          <p class="page-subtitle">Administra las empresas con las que trabaja CS Travel Group.</p>
        </div>
        <a class="btn btn--primary" href="#/admin/users">+ Nueva empresa (desde Usuarios)</a>
      </div>

      <!-- Las empresas ya NO se crean aquí sueltas: se crean al dar de alta un
           usuario de tipo empresa (así nunca queda una empresa sin cuenta). -->
      <p class="muted" style="margin:-6px 0 14px;">
        Las empresas se crean al registrar un <strong>usuario de tipo empresa</strong>
        en <a href="#/admin/users">Usuarios</a>. Así cada empresa tiene siempre su cuenta.
      </p>

      <!-- Busqueda + filtros. -->
      <section class="panel">
        <div class="table-toolbar">
          <input id="company-search" class="form__input table-toolbar__search" type="search"
            placeholder="Buscar nombre, contacto, correo o codigo..." />
          <select id="status-filter" class="form__input table-toolbar__select">
            <option value="todas">Estado: todas</option>
            <option value="active">Activas</option>
            <option value="inactive">Inactivas</option>
          </select>
          <div class="table-toolbar__spacer"></div>
          <span class="table-toolbar__count" id="companies-count"></span>
        </div>
        <div id="companies-table"></div>
      </section>
    `},async afterRender(){g();const a=document.getElementById("status-filter"),r=document.getElementById("companies-table"),t=document.getElementById("company-search"),p=document.getElementById("companies-count");function o(){const i=t.value.trim().toLowerCase(),d=a.value,l=n.filter(s=>{const m=[s.name,s.contactName,s.email,s.sharedCode].join(" ").toLowerCase(),u=!i||m.includes(i),h=d==="todas"||s.status===d;return u&&h});p.textContent=`${l.length} de ${n.length} empresa(s)`,r.innerHTML=f(l)}t.addEventListener("input",o),a.addEventListener("change",o),o()}};export{E as AdminCompaniesView};

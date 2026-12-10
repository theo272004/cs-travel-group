import{e,f as l,d as h}from"./index-CIoCc3HP.js";import{S as v}from"./StatusBadge-DVU-j1Es.js";import{b as g,S as y}from"./SectionTabs-Dp0_ZOTR.js";function f(a){return!a||a.length===0?'<p class="empty-state">Aun no hay medicos o clinicas registradas.</p>':`
    <div class="table-wrapper">
      <table class="data-table">
        <thead>
          <tr>
            <th>Medico / Clinica</th>
            <th>Especialidad</th>
            <th>Estado</th>
            <th>Casos</th>
            <th>Activos</th>
            <th>Logistica estimada</th>
            <th>Margen estimado</th>
          </tr>
        </thead>
        <tbody>${a.map(t=>`
        <tr class="clickable-row" data-href="#/admin/doctors/${e(t.id)}">
          <td>
            <strong>${e(t.name)}</strong>
            <span class="muted-block">${e(t.clinicName)}</span>
          </td>
          <td>
            ${e(t.specialty)}
            <span class="muted-block">${e(t.email)}</span>
          </td>
          <td>${v(t.status)}</td>
          <td>${e(t.totalCases)}</td>
          <td>${e(t.activeCases)}</td>
          <td>${l(t.estimatedLogistics)}</td>
          <td class="text-amber">${l(t.estimatedMargin)}</td>
        </tr>
      `).join("")}</tbody>
      </table>
    </div>
  `}let n=[];const E={async render(){return n=await h.getAll(),`
      ${y("aliados","#/admin/doctors")}
      <div class="page-header">
        <div>
          <h1 class="page-title">Médicos y clínicas</h1>
          <p class="page-subtitle">Gestiona aliados medicos para logistica de pacientes.</p>
        </div>
        <a class="btn btn--primary" href="#/admin/users">+ Nuevo médico (desde Usuarios)</a>
      </div>

      <!-- Los médicos ya NO se crean aquí sueltos: se crean al dar de alta un
           usuario de tipo médico (así cada médico tiene siempre su cuenta). -->
      <p class="muted" style="margin:-6px 0 14px;">
        Los médicos se crean al registrar un <strong>usuario de tipo médico</strong>
        en <a href="#/admin/users">Usuarios</a>. Así cada médico tiene siempre su cuenta.
      </p>

      <section class="panel">
        <div class="table-toolbar">
          <input id="doctor-search" class="form__input table-toolbar__search" type="search"
            placeholder="Buscar nombre, clinica o especialidad..." />
          <select id="doctor-status-filter" class="form__input table-toolbar__select">
            <option value="todos">Estado: todos</option>
            <option value="active">Activos</option>
            <option value="inactive">Inactivos</option>
          </select>
          <div class="table-toolbar__spacer"></div>
          <span class="table-toolbar__count" id="doctors-count"></span>
        </div>
        <div id="doctor-table"></div>
      </section>
    `},async afterRender(){g();const a=document.getElementById("doctor-search"),i=document.getElementById("doctor-status-filter"),t=document.getElementById("doctor-table"),r=document.getElementById("doctors-count");function o(){const m=a.value.trim().toLowerCase(),c=i.value,d=n.filter(s=>{const u=[s.name,s.clinicName,s.specialty,s.email].some(b=>String(b||"").toLowerCase().includes(m)),p=c==="todos"||s.status===c;return u&&p});r.textContent=`${d.length} de ${n.length} medico(s)`,t.innerHTML=f(d)}a.addEventListener("input",o),i.addEventListener("change",o),o()}};export{E as AdminDoctorsView};

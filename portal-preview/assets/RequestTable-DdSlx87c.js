import{e as a,a as c,f as o}from"./index-CIoCc3HP.js";import{S as l}from"./StatusBadge-DVU-j1Es.js";const n=e=>e.charAt(0).toUpperCase()+e.slice(1);function u(e,{detailBase:d,showCompany:s=!1,companiesMap:r={}}={}){if(!e||e.length===0)return'<p class="empty-state">No hay solicitudes para mostrar.</p>';const h=`
    <tr>
      <th>Codigo</th>
      ${s?"<th>Empresa</th>":""}
      <th>Tipo</th>
      <th>Ruta</th>
      <th>Fecha</th>
      <th>Personas</th>
      <th>Estado</th>
      <th>Costo estimado</th>
      <th>Ahorro</th>
    </tr>
  `,i=e.map(t=>{const p=s?`<td>${a(r[t.companyId]||"Empresa #"+t.companyId)}</td>`:"";return`
        <tr class="clickable-row" data-href="${a(d)}/${a(t.id)}">
          <td><strong>${a(t.requestCode)}</strong></td>
          ${p}
          <td>${a(n(t.requestType||"paquete completo"))}</td>
          <td>${a(t.origin)} → ${a(t.destination)}</td>
          <td>${c(t.travelDate)}</td>
          <td>${a(t.peopleCount)}</td>
          <td>${l(t.status)}</td>
          <td>${o(t.estimatedCost)}</td>
          <td class="text-green">${o(t.estimatedSavings)}</td>
        </tr>
      `}).join("");return`
    <div class="table-wrapper">
      <table class="data-table">
        <thead>${h}</thead>
        <tbody>${i}</tbody>
      </table>
    </div>
  `}export{u as R};

import{r as P,m as w,c as C,d as T,e as i,o as j,M,a as D,f as O}from"./index-CIoCc3HP.js";import{s as R,S as k}from"./StatusBadge-DVU-j1Es.js";import{b as F,S as H}from"./SectionTabs-Dp0_ZOTR.js";let f=[],s=1;const S=8,$={recientes:(t,o)=>new Date(o.createdAt)-new Date(t.createdAt),"fecha-viaje":(t,o)=>new Date(t.date)-new Date(o.date),"mayor-valor":(t,o)=>(o.value||0)-(t.value||0)},A=[...new Set([...j,...M])];function N(t){if(!t.length)return'<p class="empty-state">No hay operaciones para mostrar.</p>';const o={alta:"Alta",normal:"Normal",baja:"Baja"},r={solicitud:'<span class="badge badge--blue">Solicitud</span>',caso:'<span class="badge badge--violet">Caso médico</span>'};return`
    <div class="table-wrapper">
      <table class="data-table">
        <thead>
          <tr>
            <th>Tipo</th>
            <th>Código</th>
            <th>Cliente</th>
            <th>Ruta</th>
            <th>Fecha viaje</th>
            <th>Estado</th>
            <th class="text-right">Valor</th>
            <th>Prioridad</th>
          </tr>
        </thead>
        <tbody>${t.map(a=>`
    <tr class="clickable-row" data-href="${i(a.detailHref)}">
      <td>${r[a._type]||""}</td>
      <td><strong>${i(a.code)}</strong></td>
      <td>${i(a.client)}</td>
      <td class="muted">${i(a.route)}</td>
      <td>${D(a.date)}</td>
      <td>${k(a.status)}</td>
      <td class="text-right"><strong>${O(a.value||0)}</strong></td>
      <td>
        <span class="badge priority--${i(a.priority)}">
          ${i(o[a.priority]||a.priority)}
        </span>
      </td>
    </tr>
  `).join("")}</tbody>
      </table>
    </div>
  `}const G={async render(t){var c;s=1;const[o,r,l,a]=await Promise.all([P.getAll(),w.getAll(),C.getAll(),T.getAll()]),p=Object.fromEntries(l.map(e=>[e.id,e.name])),u=Object.fromEntries(a.map(e=>[e.id,e.clinicName]));f=[...o.map(e=>({_type:"solicitud",id:e.id,code:e.requestCode,client:p[e.companyId]||`Empresa #${e.companyId}`,route:`${e.origin} → ${e.destination}`,date:e.travelDate,status:e.status,priority:e.priority||"normal",value:e.estimatedCost,detailHref:`#/admin/requests/${e.id}`,createdAt:e.createdAt})),...r.map(e=>({_type:"caso",id:e.id,code:e.caseCode,client:u[e.doctorId]||`Medico #${e.doctorId}`,route:`${e.origin} → ${e.destination}`,date:e.travelDate,status:e.status,priority:e.priority||"normal",value:e.finalPatientValue,detailHref:`#/admin/medical-cases/${e.id}`,createdAt:e.createdAt}))];const v=(c=t==null?void 0:t.query)!=null&&c.status&&A.includes(t.query.status)?t.query.status:"todas",g=A.map(e=>`<option value="${i(e)}" ${e===v?"selected":""}>${R(e)}</option>`).join("");return`
      ${H("operaciones","#/admin/requests")}
      <div class="page-header">
        <div>
          <h1 class="page-title">Operaciones</h1>
          <p class="page-subtitle">Solicitudes de empresas y casos medicos del sistema.</p>
        </div>
      </div>

      <section class="panel ops-table-panel">
        <div class="table-toolbar">
          <input id="req-search" class="form__input table-toolbar__search" type="search"
            placeholder="Buscar codigo, cliente, ruta..." />
          <select id="req-tipo" class="form__input table-toolbar__select">
            <option value="todos">Tipo: todos</option>
            <option value="solicitud">Solicitudes</option>
            <option value="caso">Casos medicos</option>
          </select>
          <select id="req-status" class="form__input table-toolbar__select">
            <option value="todas">Estado: todos</option>
            ${g}
          </select>
          <select id="req-priority" class="form__input table-toolbar__select">
            <option value="todas">Prioridad: todas</option>
            <option value="alta">Alta</option>
            <option value="normal">Normal</option>
            <option value="baja">Baja</option>
          </select>
          <select id="req-sort" class="form__input table-toolbar__select">
            <option value="recientes">Más recientes</option>
            <option value="fecha-viaje">Fecha de viaje</option>
            <option value="mayor-valor">Mayor valor</option>
          </select>
          <button type="button" class="btn btn--ghost" id="req-clear" hidden>Limpiar</button>
          <div class="table-toolbar__spacer"></div>
          <span class="table-toolbar__count" id="req-count"></span>
          <div class="decision-pager" id="req-pager" hidden>
            <button type="button" class="decision-pager__btn" id="req-prev" aria-label="Página anterior">‹</button>
            <span id="req-page-label">1 de 1</span>
            <button type="button" class="decision-pager__btn" id="req-next" aria-label="Página siguiente">›</button>
          </div>
        </div>
        <div id="req-table"></div>
      </section>
    `},async afterRender(){F();const t=document.getElementById("req-search"),o=document.getElementById("req-tipo"),r=document.getElementById("req-status"),l=document.getElementById("req-priority"),a=document.getElementById("req-sort"),p=document.getElementById("req-clear"),u=document.getElementById("req-table"),v=document.getElementById("req-count"),g=document.getElementById("req-pager"),c=document.getElementById("req-prev"),e=document.getElementById("req-next"),I=document.getElementById("req-page-label");function d({resetPage:h=!1}={}){const y=t.value.trim().toLowerCase(),_=o.value,E=r.value,q=l.value;let m=f.filter(n=>{const L=[n.code,n.client,n.route].join(" ").toLowerCase();return(!y||L.includes(y))&&(_==="todos"||n._type===_)&&(E==="todas"||n.status===E)&&(q==="todas"||n.priority===q)});m.sort($[a.value]||$.recientes),p.hidden=!(y||_!=="todos"||E!=="todas"||q!=="todas");const b=Math.max(1,Math.ceil(m.length/S));h&&(s=1),s=Math.min(s,b);const B=m.slice((s-1)*S,s*S);v.textContent=`${m.length} de ${f.length} operacion(es)`,u.innerHTML=N(B),u.querySelectorAll(".clickable-row[data-href]").forEach(n=>{n.addEventListener("click",()=>{window.location.hash=n.dataset.href})}),g.hidden=b<=1,I.textContent=`${s} de ${b}`,c.disabled=s<=1,e.disabled=s>=b}t.addEventListener("input",()=>d({resetPage:!0})),[o,r,l,a].forEach(h=>h.addEventListener("change",()=>d({resetPage:!0}))),p.addEventListener("click",()=>{t.value="",o.value="todos",r.value="todas",l.value="todas",d({resetPage:!0})}),c.addEventListener("click",()=>{s>1&&(s-=1,d())}),e.addEventListener("click",()=>{s+=1,d()}),d({resetPage:!0})}};export{G as AdminRequestsView};

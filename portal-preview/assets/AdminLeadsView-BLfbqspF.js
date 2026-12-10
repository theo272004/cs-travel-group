import{w as u,e as i,a as g}from"./index-CIoCc3HP.js";import{d as f}from"./csv-O1YX-rHC.js";import{b as w,S as b}from"./SectionTabs-Dp0_ZOTR.js";const v={ally_application:"Registro de aliado",website_quote_form:"Formulario web"},c=e=>e.consentAt||e.createdAt||e._createdDate||"",m=e=>v[e.source]||e.source||"Sitio web",r=e=>String(e.origin||"").trim();let n=[],d="";function h(e,o,t){return t==="con"&&!r(e)||t==="sin"&&r(e)||t!=="todos"&&t!=="con"&&t!=="sin"&&r(e)!==t?!1:o?[e.name,e.email,e.phone,e.organization,e.origin,e.utmCampaign].some(s=>String(s||"").toLowerCase().includes(o)):!0}function _(e){const o=r(e),t=[e.email,e.phone].filter(Boolean).map(i).join(" · "),s=[e.utmSource,e.utmCampaign].filter(Boolean).map(i).join(" · ");return`
    <li class="lead-row">
      <div class="lead-row__main">
        <strong>${i(e.name||"Sin nombre")}</strong>
        ${e.organization?`<span>${i(e.organization)}</span>`:""}
        <span class="muted">${t||"Sin datos de contacto"}</span>
      </div>
      <div class="lead-row__meta">
        <span class="badge ${o?"badge--teal":"badge--outline"}">${o?`Aliado: ${i(o)}`:"Directo"}</span>
        <span class="muted">${i(m(e))} · ${g(c(e))}</span>
        ${s?`<span class="muted">Campaña: ${s}</span>`:""}
      </div>
      ${e.summary?`<details class="lead-row__more"><summary>Ver detalle</summary><p>${i(e.summary)}</p></details>`:""}
    </li>`}function p(e){return e.length?`<ul class="lead-list">${e.map(_).join("")}</ul>`:'<p class="empty-state">No hay solicitudes con ese filtro.</p>'}const S={async render(){d="";try{n=(await u.get("leads")||[]).slice().sort((s,l)=>String(c(l)).localeCompare(String(c(s))))}catch(t){n=[],d=t.message||"No se pudo cargar."}const e=[...new Set(n.map(r).filter(Boolean))].sort(),o=n.filter(r).length;return`
      <style>
        .lead-list { list-style: none; margin: 0; padding: 0; }
        .lead-row { display: grid; grid-template-columns: 1fr 1fr; gap: 6px 18px; padding: 14px 0; border-bottom: 1px solid #e6ecf4; }
        .lead-row:last-child { border-bottom: 0; }
        .lead-row__main, .lead-row__meta { display: flex; flex-direction: column; gap: 3px; min-width: 0; overflow-wrap: anywhere; }
        .lead-row__meta { align-items: flex-start; }
        .lead-row__more { grid-column: 1 / -1; font-size: .88rem; }
        .lead-row__more summary { cursor: pointer; color: #0058c1; font-weight: 600; }
        .lead-row__more p { margin: 8px 0 0; white-space: pre-line; }
        .lead-filters { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; margin-bottom: 8px; }
        .lead-filters .form__input { flex: 1 1 200px; max-width: 340px; }
        @media (max-width: 768px) { .lead-row { grid-template-columns: 1fr; } }
      </style>

      ${b("operaciones","#/admin/leads")}
      <div class="qb-page-hero">
        <div>
          <h1 class="page-title">Solicitudes web</h1>
          <p class="page-subtitle">Quién escribió por el sitio o se registró, y de qué aliado o campaña viene.</p>
        </div>
        <div class="qb-hero-kpis">
          <div class="qb-hero-kpi"><strong>${n.length}</strong><span>Total</span></div>
          <div class="qb-hero-kpi qb-hero-kpi--sep"><strong>${o}</strong><span>Por aliado</span></div>
        </div>
      </div>

      <section class="panel">
        ${d?`<p class="empty-state">No se pudo cargar la lista: ${i(d)}</p>`:`
        <div class="lead-filters">
          <input id="lead-q" class="form__input" type="search" placeholder="Buscar nombre, correo, empresa…" aria-label="Buscar solicitud" />
          <select id="lead-origin" class="form__input" style="flex:0 1 200px" aria-label="Filtrar por origen">
            <option value="todos">Origen: todos</option>
            <option value="con">Con aliado</option>
            <option value="sin">Directo</option>
            ${e.map(t=>`<option value="${i(t)}">${i(t)}</option>`).join("")}
          </select>
          <span class="muted" id="lead-count">${n.length} de ${n.length}</span>
          <button type="button" class="btn btn--ghost btn--sm" id="lead-csv">Exportar CSV</button>
        </div>
        <div id="lead-rows">${p(n)}</div>`}
      </section>`},async afterRender(){var l;w();const e=document.getElementById("lead-q"),o=document.getElementById("lead-origin");if(!e||!o)return;const t=()=>n.filter(a=>h(a,e.value.trim().toLowerCase(),o.value)),s=()=>{const a=t();document.getElementById("lead-rows").innerHTML=p(a),document.getElementById("lead-count").textContent=`${a.length} de ${n.length}`};e.addEventListener("input",s),o.addEventListener("change",s),(l=document.getElementById("lead-csv"))==null||l.addEventListener("click",()=>{f(`solicitudes-web-${new Date().toISOString().slice(0,10)}.csv`,[["Fecha",a=>c(a)],["Nombre",a=>a.name],["Correo",a=>a.email],["Teléfono",a=>a.phone],["Empresa",a=>a.organization],["Tipo",a=>m(a)],["Origen",a=>r(a)||"Directo"],["Fuente de campaña",a=>a.utmSource],["Campaña",a=>a.utmCampaign],["Página de entrada",a=>a.landingPage]],t())})}};export{S as AdminLeadsView};

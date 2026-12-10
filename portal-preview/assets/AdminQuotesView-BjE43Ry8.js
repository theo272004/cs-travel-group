import{s as ee}from"./sello-cst-MYG9-1O_.js";import{w as S,x as te,y as G,e as a,r as W,c as ae,m as ie,f as w,l as F,a as T,s as ne}from"./index-CIoCc3HP.js";import{c as se}from"./ConfirmDialog-Budl7xlM.js";import{b as oe,S as le}from"./SectionTabs-Dp0_ZOTR.js";const I="quotes";function A(e=[]){return e.reduce((i,u)=>i+(Number(u.price)||0),0)}function V(e){return A(e.blocks)+A(e.transport)}const E={getAll(){return S.get(I)},getById(e){return S.getById(I,e)},async create(e){const i=await this.getAll(),u=String(i.length+1).padStart(4,"0"),v=new Date().toISOString();return S.post(I,{code:`COT-${new Date().getFullYear()}-${u}`,createdAt:v,updatedAt:v,...e})},update(e,i){return S.patch(I,e,{...i,updatedAt:new Date().toISOString()})},remove(e){return S.remove(I,e)}};let m=[],C=null,O=[],b=null;function re(e,i){if(!e.length)return"";const u={alta:"#d64545",normal:"#0058c1",baja:"#6b7280"},v=e.map(s=>`
    <a href="#/admin/requests/${a(s.id)}" class="qb-pending-row">
      <span class="qb-pending-row__code">${a(s.requestCode)}</span>
      <span class="qb-pending-row__client">${a(i[s.companyId]||"")}</span>
      <span class="qb-pending-row__route muted">${a(s.origin)} → ${a(s.destination)}</span>
      <span class="qb-pending-row__priority" style="color:${u[s.priority||"normal"]||u.normal}">
        ${a((s.priority||"normal").charAt(0).toUpperCase()+(s.priority||"normal").slice(1))}
      </span>
      <span class="qb-pending-row__date muted">${T(s.createdAt,!0)}</span>
    </a>
  `).join("");return`
    <section class="panel qb-pending-panel">
      <div class="panel__header">
        <h2 class="panel__title">Cotizaciones pendientes</h2>
        <span class="badge badge--amber">${e.length} pendiente${e.length!==1?"s":""}</span>
      </div>
      <p class="muted" style="font-size:0.84rem;margin-bottom:10px;">
        Solicitudes en estado <strong>Solicitud enviada</strong> que aun no tienen cotizacion generada.
      </p>
      <div class="qb-pending-list">${v}</div>
    </section>
  `}function L(e={}){return`
    <div class="qb-row qb-row--block">
      <input class="form__input qb-title" placeholder="Destino / bloque (ej. Madrid · 3 noches)" value="${a(e.title||"")}" />
      <input class="form__input qb-detail" placeholder="Hotel, excursiones, servicios incluidos..." value="${a(e.detail||"")}" />
      <input class="form__input qb-price" type="number" min="0" placeholder="Precio" value="${a(e.price!=null?e.price:"")}" />
      <button type="button" class="btn btn--ghost btn--sm qb-remove" aria-label="Quitar">${F("x",{stroke:2.2})}</button>
    </div>
  `}function K(e={}){return`
    <div class="qb-row qb-row--transport">
      <input class="form__input qb-date" placeholder="Fecha (ej. 09 Sep)" value="${a(e.date||"")}" />
      <input class="form__input qb-detail" placeholder="Tramo / descripcion (ej. Madrid → Barcelona OUIGO)" value="${a(e.detail||"")}" />
      <input class="form__input qb-type" placeholder="Tipo" value="${a(e.type||"")}" />
      <input class="form__input qb-price" type="number" min="0" placeholder="Precio" value="${a(e.price!=null?e.price:"")}" />
      <button type="button" class="btn btn--ghost btn--sm qb-remove" aria-label="Quitar">${F("x",{stroke:2.2})}</button>
    </div>
  `}function H(e){return e.length?`
    <div class="table-wrapper">
      <table class="data-table">
        <thead>
          <tr><th>Código</th><th>Título</th><th>Pasajero</th><th>Total</th><th>Actualizada</th><th></th></tr>
        </thead>
        <tbody>
          ${e.map(i=>`
            <tr>
              <td><strong>${a(i.code)}</strong>${i.whiteLabel?' <span class="badge badge--violet">Marca blanca</span>':""}</td>
              <td>${a(i.title||"—")}</td>
              <td>${a(i.passengerName||"—")}</td>
              <td><strong>${w(V(i))}</strong></td>
              <td>${T(i.updatedAt||i.createdAt,!0)}</td>
              <td class="qb-actions">
                <button type="button" class="btn btn--ghost btn--sm" data-action="quote-edit" data-id="${a(i.id)}">Editar</button>
                <button type="button" class="btn btn--ghost btn--sm" data-action="quote-pdf" data-id="${a(i.id)}">PDF</button>
                <button type="button" class="btn btn--ghost btn--sm" data-action="quote-delete" data-id="${a(i.id)}">Eliminar</button>
              </td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    </div>
  `:`
      <div class="qb-empty-inline">
        <div class="qb-empty-inline__left">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
          </svg>
          <div>
            <p class="qb-empty-inline__title">Cotizaciones guardadas</p>
            <p class="qb-empty-inline__sub">Aun no has creado cotizaciones. Usa el generador de abajo.</p>
          </div>
        </div>
      </div>
    `}const be={async render(e){var f;const[i,u,v]=await Promise.all([E.getAll(),W.getAll(),ae.getAll()]);m=i,C=null,b=null;const s=((f=e==null?void 0:e.query)==null?void 0:f.from)||"";if(s){const d=s.indexOf(":"),p=s.slice(0,d),q=s.slice(d+1);try{if(p==="case"){const l=await ie.getById(q);b={isMedical:!0,title:`Cotización ${l.caseCode||""}`.trim(),passengerName:l.patientName||l.fullName||"",document:l.documentNumber||"",nationality:l.nationality||"",origin:l.origin||"",destination:l.destination||"",startDate:l.travelDate||""}}else if(p==="request"){const l=await W.getById(q);b={isMedical:!1,title:`Cotización ${l.requestCode||""}`.trim(),passengerName:l.fullName||"",document:l.documentNumber||"",nationality:l.nationality||"",origin:l.origin||"",destination:l.destination||"",startDate:l.travelDate||"",pax:l.peopleCount?`${l.peopleCount} pax`:""}}}catch{b=null}}const h=Object.fromEntries(v.map(d=>[d.id,d.name]));O=u.filter(d=>d.status==="solicitud enviada");const _=new Date,y=m.filter(d=>{const p=new Date(d.createdAt||d.updatedAt);return p.getFullYear()===_.getFullYear()&&p.getMonth()===_.getMonth()}).length,$=m.reduce((d,p)=>d+V(p),0);return`
      ${le("operaciones","#/admin/quotes")}
      <!-- Hero compacto con mini KPIs -->
      <div class="qb-page-hero">
        <div>
          <h1 class="page-title">Cotizaciones</h1>
          <p class="page-subtitle">Genera cotizaciones editables tipo itinerario y exportalas a PDF.</p>
        </div>
        <div class="qb-hero-kpis">
          <div class="qb-hero-kpi">
            <strong>${m.length}</strong>
            <span>Creadas</span>
          </div>
          <div class="qb-hero-kpi qb-hero-kpi--sep">
            <strong>${y}</strong>
            <span>Este mes</span>
          </div>
          <div class="qb-hero-kpi qb-hero-kpi--sep">
            <strong>${w($)}</strong>
            <span>Valor total</span>
          </div>
          <div class="qb-hero-kpi qb-hero-kpi--sep qb-hero-kpi--alert">
            <strong>${O.length}</strong>
            <span>Pendientes</span>
          </div>
        </div>
      </div>

      <!-- Widget de solicitudes pendientes de cotizar -->
      ${re(O,h)}

      <!-- Lista de cotizaciones guardadas -->
      <section class="panel qb-saved-panel">
        <div class="panel__header">
          <h2 class="panel__title">Cotizaciones guardadas</h2>
          <span class="table-toolbar__count" id="quotes-count">${m.length}</span>
        </div>
        <div id="quotes-list">${H(m)}</div>
      </section>

      <!-- Constructor -->
      <section class="panel qb-builder-panel" id="quote-builder">
        <button type="button" class="qb-builder-toggle" id="qb-toggle" aria-expanded="false">
          <span class="qb-builder-toggle__lead">
            <span class="qb-builder-toggle__plus" aria-hidden="true">+</span>
            <h2 class="panel__title" id="qb-heading">Nueva cotización</h2>
          </span>
          <div class="qb-builder-toggle__right">
            <span class="btn btn--ghost btn--sm" id="qb-reset" hidden>&#8635; Nueva (limpiar)</span>
            <svg class="qb-builder-chevron" xmlns="http://www.w3.org/2000/svg" width="18" height="18"
              viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"
              stroke-linecap="round" stroke-linejoin="round">
              <polyline points="6 9 12 15 18 9"/>
            </svg>
          </div>
        </button>

        <div id="qb-body" class="qb-builder-body" hidden>
        <form id="qb-form" class="form">

          <!-- Título del itinerario -->
          <div class="qb-fieldset qb-fieldset--title">
            <div class="form__group">
              <label class="form__label">Título del itinerario</label>
              <input name="title" class="form__input qb-title-input"
                placeholder="Itinerario Europa — Espana, Francia, Italia (14 dias)" />
            </div>
          </div>

          <!-- Seccion: Viajero -->
          <div class="qb-fieldset">
            <div class="qb-fieldset__legend">Viajero</div>
            <div class="qb-fieldset__grid">
              <div class="form__group">
                <label class="form__label">Pasajero</label>
                <input name="passengerName" class="form__input" placeholder="Nombre completo" />
              </div>
              <div class="form__group">
                <label class="form__label">Documento</label>
                <input name="document" class="form__input" placeholder="Pasaporte / cedula" />
              </div>
              <div class="form__group">
                <label class="form__label">Nacionalidad</label>
                <input name="nationality" class="form__input combo-input" data-combo="nationalities" placeholder="Selecciona nacionalidad" />
              </div>
              <div class="form__group">
                <label class="form__label">Pasajeros</label>
                <input name="pax" class="form__input" placeholder="1 adulto" />
              </div>
            </div>
          </div>

          <!-- Seccion: Itinerario -->
          <div class="qb-fieldset">
            <div class="qb-fieldset__legend">Itinerario</div>
            <div class="qb-fieldset__grid">
              <div class="form__group">
                <label class="form__label">Origen</label>
                <input name="origin" class="form__input combo-input" data-combo="cities" placeholder="Ciudad, país" />
              </div>
              <div class="form__group">
                <label class="form__label">Destino(s)</label>
                <input name="destination" class="form__input combo-input" data-combo="cities" placeholder="Ciudad, país" />
              </div>
              <div class="form__group">
                <label class="form__label">Fecha de ida</label>
                <input name="startDate" type="date" class="form__input" />
              </div>
              <div class="form__group">
                <label class="form__label">Fecha de regreso</label>
                <input name="endDate" type="date" class="form__input" />
              </div>
            </div>
          </div>

          <!-- Seccion: Resumen -->
          <div class="qb-fieldset">
            <div class="qb-fieldset__legend">Resumen <span class="qb-optional">opcional</span></div>
            <div class="form__group">
              <label class="form__label">Subtitulo del itinerario</label>
              <input name="summary" class="form__input"
                placeholder="14 dias / 13 noches · 6 ciudades" />
            </div>
          </div>

          <!-- Seccion: Bloques del itinerario -->
          <div class="qb-fieldset">
            <div class="qb-section-head">
              <div class="qb-fieldset__legend">Bloques del itinerario</div>
              <button type="button" class="btn btn--ghost btn--sm" id="qb-add-block">+ Agregar bloque</button>
            </div>
            <div id="qb-blocks">${L()}</div>
          </div>

          <!-- Seccion: Transporte -->
          <div class="qb-fieldset">
            <div class="qb-section-head">
              <div class="qb-fieldset__legend">Tramos de transporte <span class="qb-optional">opcional</span></div>
              <button type="button" class="btn btn--ghost btn--sm" id="qb-add-transport">+ Agregar tramo</button>
            </div>
            <div id="qb-transport"></div>
          </div>

          <!-- Seccion: Condiciones -> lo que INCLUYE la cotizacion (chips).
               Escribe arriba + Agregar; los items aparecen abajo en "Incluye". -->
          <div class="qb-fieldset">
            <div class="qb-fieldset__legend">Condiciones</div>
            <div class="qb-conditions-add">
              <input type="text" class="form__input" id="inc-chip-input"
                placeholder="Ej: Hoteles con desayuno, traslados incluidos..." />
              <button type="button" class="btn btn--ghost btn--sm" id="inc-chip-btn">+ Agregar</button>
            </div>
            <span class="qb-conditions-col__label qb-conditions-col__label--inc">Incluye</span>
            <div class="qb-chips-wrap" id="inc-chips-wrap"></div>
            <textarea name="includes" id="qb-includes" hidden></textarea>
          </div>

          <!-- Seccion: Marca blanca (switch moderno) -->
          <div class="qb-fieldset qb-fieldset--switch">
            <div class="qb-switch-row">
              <div class="qb-switch-info">
                <div class="qb-fieldset__legend">Marca blanca</div>
                <p class="qb-switch-desc">Presenta esta cotizacion con la marca de tu aliado en lugar de CS Travel Group.</p>
              </div>
              <label class="qb-switch-toggle">
                <input type="checkbox" name="whiteLabel" id="qb-white" />
                <span class="qb-switch-track"><span class="qb-switch-thumb"></span></span>
              </label>
            </div>
            <div class="qb-brand-fields qb-fieldset__grid" hidden>
              <div class="form__group">
                <label class="form__label">Marca a mostrar</label>
                <input name="brandName" class="form__input" placeholder="Nombre de la agencia aliada" />
              </div>
              <div class="form__group">
                <label class="form__label">Contacto a mostrar</label>
                <input name="brandContact" class="form__input" placeholder="Telefono / email / web del aliado" />
              </div>
            </div>
          </div>

          <!-- Total como tarjeta financiera -->
          <div class="qb-total-card">
            <div class="qb-total-card__icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="10"/>
                <line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
              </svg>
            </div>
            <div class="qb-total-card__meta">
              <span class="qb-total-card__label">Total estimado</span>
              <span class="qb-total-card__sub">Actualizacion en tiempo real</span>
            </div>
            <strong class="qb-total-card__value" id="qb-total-value">$ 0</strong>
          </div>

          <div class="form__alert" id="qb-alert" hidden></div>

          <div class="form__actions qb-form-actions">
            <button type="button" class="btn btn--ghost" id="qb-cancel">Cancelar</button>
            <button type="button" class="btn btn--ghost" id="qb-preview">Vista previa / PDF</button>
            <button type="submit" class="btn btn--primary">Crear cotización &rarr;</button>
          </div>

        </form>
        </div>
      </section>
    `},async afterRender(){oe();const e=document.getElementById("qb-form"),i=document.getElementById("qb-blocks"),u=document.getElementById("qb-transport"),v=document.getElementById("qb-total-value"),s=document.getElementById("qb-alert"),h=document.getElementById("qb-heading"),_=document.getElementById("qb-reset"),y=document.getElementById("qb-white"),$=document.getElementById("quotes-list"),f=document.getElementById("quotes-count"),d=e.querySelector('button[type="submit"]');te(e);const p=document.getElementById("qb-toggle"),q=document.getElementById("qb-body");if(p.addEventListener("click",t=>{if(t.target.closest("#qb-reset"))return;const n=p.getAttribute("aria-expanded")==="true";p.setAttribute("aria-expanded",String(!n)),q.hidden=n}),b&&e){const t=(n,c)=>{e[n]&&c&&(e[n].value=c)};t("title",b.title),t("passengerName",b.passengerName),t("document",b.document),t("nationality",b.nationality),t("origin",b.origin),t("destination",b.destination),t("startDate",b.startDate),t("pax",b.pax),b.isMedical&&y&&!y.checked&&(y.checked=!0,document.querySelectorAll(".qb-brand-fields").forEach(n=>{n.hidden=!1})),p.setAttribute("aria-expanded","true"),q.hidden=!1,q.scrollIntoView({behavior:"smooth",block:"start"}),b=null}function l(t,n,c,r,Q){const z=document.getElementById(t),M=document.getElementById(n),R=document.getElementById(c),Z=document.getElementById(r),P=()=>z.value.split(`
`).map(g=>g.trim()).filter(Boolean),B=()=>{const g=P();if(!g.length){M.innerHTML='<span class="qb-chips-empty">Sin ítems incluidos · agrega arriba</span>';return}M.innerHTML=g.map((k,N)=>`
          <span class="qb-chip qb-chip--inc">
            <span class="qb-chip__icon">${F("check",{stroke:2.4})}</span>
            <span class="qb-chip__text">${a(k)}</span>
            <button type="button" class="qb-chip__rm" data-i="${N}" aria-label="Quitar">×</button>
          </span>
        `).join("")},Y=()=>{const g=R.value.trim();if(!g)return;const k=P();k.push(g),z.value=k.join(`
`),R.value="",B()};return Z.addEventListener("click",Y),R.addEventListener("keydown",g=>{g.key==="Enter"&&(g.preventDefault(),Y())}),M.addEventListener("click",g=>{const k=g.target.closest(".qb-chip__rm");if(!k)return;const N=P();N.splice(Number(k.dataset.i),1),z.value=N.join(`
`),B()}),B(),B}const o=l("qb-includes","inc-chips-wrap","inc-chip-input","inc-chip-btn"),x=()=>{const t=[...e.querySelectorAll(".qb-price")].map(n=>Number(n.value)||0);v.textContent=w(t.reduce((n,c)=>n+c,0))},U=()=>{const t=[...i.querySelectorAll(".qb-row")].map(r=>({title:r.querySelector(".qb-title").value.trim(),detail:r.querySelector(".qb-detail").value.trim(),price:Number(r.querySelector(".qb-price").value)||0})).filter(r=>r.title||r.detail||r.price),n=[...u.querySelectorAll(".qb-row")].map(r=>({date:r.querySelector(".qb-date").value.trim(),detail:r.querySelector(".qb-detail").value.trim(),type:r.querySelector(".qb-type").value.trim(),price:Number(r.querySelector(".qb-price").value)||0})).filter(r=>r.detail||r.price),c=r=>e[r].value.split(`
`).map(Q=>Q.trim()).filter(Boolean);return{title:e.title.value.trim(),passengerName:e.passengerName.value.trim(),document:e.document.value.trim(),nationality:e.nationality.value.trim(),pax:e.pax.value.trim(),origin:e.origin.value.trim(),destination:e.destination.value.trim(),startDate:e.startDate.value,endDate:e.endDate.value,summary:e.summary.value.trim(),blocks:t,transport:n,includes:c("includes"),whiteLabel:e.whiteLabel.checked,brandName:e.brandName.value.trim(),brandContact:e.brandContact.value.trim()}},X=t=>{C=t.id,h.textContent=`Editando ${t.code}`,_.hidden=!1,d&&(d.innerHTML="Guardar cambios"),e.title.value=t.title||"",e.passengerName.value=t.passengerName||"",e.document.value=t.document||"",e.nationality.value=t.nationality||"",e.pax.value=t.pax||"",e.origin.value=t.origin||"",e.destination.value=t.destination||"",e.startDate.value=t.startDate||"",e.endDate.value=t.endDate||"",e.summary.value=t.summary||"",e.includes.value=(t.includes||[]).join(`
`),e.whiteLabel.checked=!!t.whiteLabel,e.brandName.value=t.brandName||"",e.brandContact.value=t.brandContact||"",i.innerHTML=(t.blocks&&t.blocks.length?t.blocks:[{}]).map(L).join(""),u.innerHTML=(t.transport||[]).map(K).join(""),o(),D(),x(),p.setAttribute("aria-expanded","true"),q.hidden=!1,document.getElementById("quote-builder").scrollIntoView({behavior:"smooth",block:"start"})},j=()=>{C=null,h.textContent="Nueva cotización",_.hidden=!0,d&&(d.innerHTML="Crear cotización &rarr;"),e.reset(),i.innerHTML=L(),u.innerHTML="",o(),D(),x()},D=()=>{document.querySelectorAll(".qb-brand-fields").forEach(t=>{t.hidden=!y.checked})};document.getElementById("qb-add-block").addEventListener("click",()=>{i.insertAdjacentHTML("beforeend",L())}),document.getElementById("qb-add-transport").addEventListener("click",()=>{u.insertAdjacentHTML("beforeend",K())}),e.addEventListener("click",t=>{const n=t.target.closest(".qb-remove");n&&(n.closest(".qb-row").remove(),x())}),e.addEventListener("input",t=>{t.target.classList.contains("qb-price")&&x()}),y.addEventListener("change",D),_.addEventListener("click",j),document.getElementById("qb-cancel").addEventListener("click",j),e.addEventListener("submit",async t=>{t.preventDefault(),s.hidden=!0;const n=U();if(!n.title){s.textContent="Ponle un titulo a la cotizacion.",s.className="form__alert",s.hidden=!1;return}try{C?await E.update(C,n):await E.create(n),m=await E.getAll(),$.innerHTML=H(m),f.textContent=String(m.length),s.textContent="Cotizacion guardada correctamente.",s.className="form__alert form__alert--success",s.hidden=!1,j()}catch(c){s.textContent=`No se pudo guardar: ${c.message}`,s.className="form__alert",s.hidden=!1}}),document.getElementById("qb-preview").addEventListener("click",()=>{var n;const t=U();t.code=C&&((n=m.find(c=>String(c.id)===String(C)))==null?void 0:n.code)||"BORRADOR",J(t,G.getCompany())}),$.addEventListener("click",async t=>{const n=t.target.closest("[data-action]");if(!n)return;const c=m.find(r=>String(r.id)===String(n.dataset.id));if(c&&(n.dataset.action==="quote-edit"&&X(c),n.dataset.action==="quote-pdf"&&J(c,G.getCompany()),n.dataset.action==="quote-delete")){if(!await se({title:"Eliminar la cotización",message:`<p>¿Eliminar <strong>${a(c.code)}</strong>? Esta acción no se puede deshacer.</p>`,confirmLabel:"Eliminar",danger:!0}))return;await E.remove(c.id),m=await E.getAll(),$.innerHTML=H(m),f.textContent=String(m.length)}}),x()}};function J(e,i){const u=V(e),v=A(e.blocks),s=A(e.transport),h=e.whiteLabel,_=h?e.brandName||"Agencia de viajes":i.agencyName,y=h?e.brandContact||"":`${i.email} · ${i.phones} · ${i.web}`,$=h?"":[i.legalName,i.nit?`NIT ${i.nit}`:"",`RNT ${i.rnt}`,`Matricula Mercantil ${i.registroMercantil}`,i.city].filter(Boolean).join(" · "),f=window.open("","_blank");if(!f){ne("Tu navegador bloqueó la ventana. Permite ventanas emergentes para ver la cotización.","error");return}const d=[e.startDate&&T(e.startDate),e.endDate&&T(e.endDate)].filter(Boolean).join("  →  "),p=(e.blocks||[]).filter(o=>o.title||o.detail||o.price).map(o=>`
    <tr>
      <td><strong>${a(o.title||"")}</strong>${o.detail?`<br/><span class="muted">${a(o.detail)}</span>`:""}</td>
      <td class="num">${o.price?w(o.price):""}</td>
    </tr>`).join(""),q=(e.transport||[]).filter(o=>o.detail||o.price).map(o=>`
    <tr>
      <td>${o.date?`<strong>${a(o.date)}</strong> · `:""}${a(o.detail||"")}${o.type?` <span class="muted">(${a(o.type)})</span>`:""}</td>
      <td class="num">${o.price?w(o.price):""}</td>
    </tr>`).join(""),l=o=>o&&o.length?`<ul>${o.map(x=>`<li>${a(x)}</li>`).join("")}</ul>`:'<p class="muted">—</p>';f.document.write(`<!DOCTYPE html>
<html lang="es"><head><meta charset="utf-8" />
<title>${a(e.code||"Cotizacion")} - ${a(_)}</title>
<style>
  body { font-family: -apple-system, "Segoe UI", Roboto, sans-serif; color: #16233a; margin: 40px; }
  .head { display:flex; justify-content:space-between; align-items:flex-start; border-bottom:3px solid #0a2540; padding-bottom:16px; }
  .brand { font-size:1.6rem; font-weight:800; color:#0a2540; letter-spacing:.04em; }
  .muted { color:#6b7787; font-size:.88rem; }
  h1.title { font-size:1.25rem; color:#0a2540; margin:22px 0 4px; }
  h2 { color:#0a2540; margin-top:26px; font-size:1.05rem; border-left:4px solid #1d6fd8; padding-left:10px; }
  table { width:100%; border-collapse:collapse; margin-top:8px; }
  td { padding:9px 0; border-bottom:1px solid #e8ecf1; font-size:.95rem; vertical-align:top; }
  td.num { text-align:right; white-space:nowrap; font-weight:700; width:30%; }
  ul { margin:8px 0; padding-left:18px; } li { margin:4px 0; font-size:.93rem; }
  .grid2 { display:flex; gap:30px; } .grid2 > div { flex:1; }
  .total { margin-top:24px; padding:18px 22px; background:#0a2540; color:#fff; border-radius:12px; display:flex; justify-content:space-between; align-items:center; }
  .total strong { font-size:1.7rem; }
  .subtotals { margin-top:10px; font-size:.9rem; color:#6b7787; display:flex; gap:24px; }
  .foot { margin-top:34px; font-size:.78rem; color:#97a1ad; border-top:1px solid #e8ecf1; padding-top:12px; }
  .meta td:first-child { color:#6b7787; width:32%; }
  @media print { body { margin:14px; } }
</style></head>
<body>
  <div class="head">
    <div>
      <div class="brand">${a(_)}</div>
      <div class="muted">${a(h?"Agencia de viajes":"Travel & Corporate")}</div>
    </div>
    <div class="muted" style="text-align:right">
      Cotizacion ${a(e.code||"")}<br/>
      ${y?a(y):""}
    </div>
  </div>

  <h1 class="title">${a(e.title||"Itinerario de viaje")}</h1>
  ${e.summary?`<div class="muted">${a(e.summary)}</div>`:""}

  <h2>Datos del viaje</h2>
  <table class="meta">
    ${e.passengerName?`<tr><td>Pasajero</td><td>${a(e.passengerName)}${e.pax?` · ${a(e.pax)}`:""}</td></tr>`:""}
    ${e.document?`<tr><td>Documento</td><td>${a(e.document)}${e.nationality?` · ${a(e.nationality)}`:""}</td></tr>`:""}
    ${e.origin||e.destination?`<tr><td>Ruta</td><td>${a(e.origin||"")}${e.destination?` → ${a(e.destination)}`:""}</td></tr>`:""}
    ${d?`<tr><td>Fechas</td><td>${a(d)}</td></tr>`:""}
  </table>

  ${p?`<h2>Itinerario y servicios</h2><table>${p}</table>`:""}
  ${q?`<h2>Transporte e interconexion</h2><table>${q}</table>`:""}

  ${e.includes&&e.includes.length?`
  <h2>Condiciones</h2>
  <div><strong>Incluye</strong>${l(e.includes)}</div>`:""}

  <div class="total">
    <span>Total de la cotizacion</span>
    <strong>${w(u)}</strong>
  </div>
  <div class="subtotals">
    ${v?`<span>Servicios: ${w(v)}</span>`:""}
    ${s?`<span>Transporte: ${w(s)}</span>`:""}
  </div>

  <div class="foot">
    Cotizacion sujeta a disponibilidad y a re-cotizacion a las tarifas vigentes al momento de la reserva.
    ${i.advisorName&&!h?`<br/>Asesor: ${a(i.advisorName)} · ${a(_)}.`:""}
    ${$?`<br/>${a($)}`:""}
  </div>
  ${h?"":`<img src="${a(new URL(ee,window.location.href).href)}" alt="Sello de CS Travel Group Colombia S.A.S." style="display:block;width:104px;height:104px;margin:14px 0 0 auto;" />`}
</body></html>`),f.document.close(),f.focus(),f.print()}export{be as AdminQuotesView};

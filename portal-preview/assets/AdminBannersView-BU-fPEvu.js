import{i as $,e as b,J as x,s as u,a as L}from"./index-CIoCc3HP.js";import{c as q}from"./ConfirmDialog-Budl7xlM.js";import{b as D,S as I}from"./SectionTabs-Dp0_ZOTR.js";const A={desktop:{width:1920,height:160,maxBytes:300*1024,label:"Escritorio"},mobile:{width:800,height:200,maxBytes:150*1024,label:"Celular"}};let l=[],m="";const y={desktop:"",mobile:""};async function w(s,e={}){const i=await fetch("/api/banners/admin",{method:"POST",credentials:"same-origin",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:s,...e})}),p=await i.json().catch(()=>({}));if(!i.ok||!p.ok)throw new Error(p.error||`Error ${i.status}`);return p}const M=()=>{const s=new Date;return`${s.getFullYear()}-${String(s.getMonth()+1).padStart(2,"0")}-${String(s.getDate()).padStart(2,"0")}`},E=s=>s?L(`${s}T12:00:00`):"";function C(s){const e=M();return s.active?s.endAt&&e>s.endAt?{key:"past",label:"Vencido",badge:"badge--gray"}:s.startAt&&e<s.startAt?{key:"soon",label:"Programado",badge:"badge--blue"}:{key:"live",label:"En línea",badge:"badge--green"}:{key:"off",label:"Desactivado",badge:"badge--gray"}}async function U(s,e){const i=A[e],p=await new Promise((o,c)=>{const f=new FileReader;f.onload=()=>o(f.result),f.onerror=()=>c(new Error("No se pudo leer la imagen.")),f.readAsDataURL(s)}),t=await new Promise((o,c)=>{const f=new Image;f.onload=()=>o(f),f.onerror=()=>c(new Error("El archivo no es una imagen válida.")),f.src=p}),k=Math.min(1,i.width/t.naturalWidth),h=Math.round(t.naturalWidth*k),_=Math.round(t.naturalHeight*k),v=document.createElement("canvas");v.width=h,v.height=_,v.getContext("2d").drawImage(t,0,0,h,_);let g="",a=1/0;for(const o of[.9,.82,.74,.66,.58,.5])if(g=v.toDataURL("image/webp",o),g.startsWith("data:image/webp")||(g=v.toDataURL("image/jpeg",o)),a=Math.round((g.length-g.indexOf(",")-1)*.75),a<=i.maxBytes)break;if(a>i.maxBytes)throw new Error(`La imagen de ${i.label.toLowerCase()} sigue pesando ${Math.round(a/1024)} KB después de optimizarla (máximo ${Math.round(i.maxBytes/1024)} KB). Usa una imagen más simple.`);const n=h/_,d=i.width/i.height,r=Math.abs(n-d)/d>.15?`Proporción distinta a la recomendada (${i.width}×${i.height}): se recortará un poco al mostrarse.`:"";return{dataUrl:g,width:h,height:_,bytes:a,warn:r,naturalWidth:t.naturalWidth}}function S(s){return s.length?s.map(e=>{const i=C(e);return`
      <tr>
        <td><img class="bn-thumb" src="${b(x(e.desktopUrl,{images:!0}))}" alt="" loading="lazy" /></td>
        <td>
          <strong>${b(e.title||e.alt)}</strong>
          <div class="muted">${b(e.link||"Sin enlace")}</div>
          ${e.mobileUrl?"":'<div class="muted">Sin versión de celular: se usa la de escritorio</div>'}
        </td>
        <td>${e.startAt||e.endAt?`${E(e.startAt)||"Ya"} → ${E(e.endAt)||"Sin fin"}`:'<span class="muted">Siempre</span>'}</td>
        <td class="col-center">${Number(e.order||0)}</td>
        <td><span class="badge ${b(i.badge)}">${b(i.label)}</span></td>
        <td class="col-center">
          <div class="bn-actions">
            <button type="button" class="btn btn--ghost btn--sm" data-edit="${b(e.id)}">Editar</button>
            <button type="button" class="btn btn--ghost btn--sm" data-toggle="${b(e.id)}" data-active="${e.active?"1":""}">${e.active?"Desactivar":"Activar"}</button>
            <button type="button" class="btn btn--ghost btn--sm text-red" data-delete="${b(e.id)}">Eliminar</button>
          </div>
        </td>
      </tr>`}).join(""):'<tr><td colspan="6" class="empty-state">Todavía no hay banners. Crea el primero con «+ Nuevo banner».</td></tr>'}function B(s){const e=i=>s.filter(p=>C(p).key===i).length;return{live:e("live"),soon:e("soon"),past:e("past"),off:e("off")}}const N={async render(){const s=$();let e="";if(m="",y.desktop="",y.mobile="",s)try{l=(await w("list")).items||[]}catch(p){e=p.message,l=[]}else l.length||(l=[]);const i=B(l);return`
      ${I("comunicacion","#/admin/banners")}
      <style>
        .bn-thumb { width: 180px; height: 15px; object-fit: cover; border-radius: 4px; display: block; background: #eef2fb; min-height: 15px; }
        .bn-actions { display: flex; gap: 6px; justify-content: center; flex-wrap: wrap; }
        .bn-drop { display: grid; gap: 8px; }
        .bn-preview { border: 1px dashed #cfdbe8; border-radius: 12px; background: #f7f9fc; min-height: 48px; display: grid; place-items: center; overflow: hidden; }
        .bn-preview img { display: block; width: 100%; height: auto; }
        .bn-preview--mobile { max-width: 320px; }
        .bn-spec { font-size: .8rem; color: #667386; }
        .bn-warn { font-size: .8rem; color: #a35b12; }
        .bn-note { margin: 0; padding: 12px 14px; border-radius: 12px; background: #eef4ff; color: #0a2d66; font-size: .86rem; line-height: 1.55; }
      </style>

      <div class="qb-page-hero">
        <div>
          <h1 class="page-title">Banners de promociones</h1>
          <p class="page-subtitle">La franja que aparece en Inicio, Empresas y Médicos. Se publica y se retira sola según sus fechas.</p>
        </div>
        <div class="qb-hero-kpis">
          <div class="qb-hero-kpi"><strong id="bn-k-live">${i.live}</strong><span>En línea hoy</span></div>
          <div class="qb-hero-kpi qb-hero-kpi--sep"><strong id="bn-k-soon">${i.soon}</strong><span>Programados</span></div>
          <div class="qb-hero-kpi qb-hero-kpi--sep"><strong id="bn-k-past">${i.past}</strong><span>Vencidos</span></div>
          <div class="qb-hero-kpi qb-hero-kpi--sep"><strong id="bn-k-off">${i.off}</strong><span>Desactivados</span></div>
        </div>
      </div>

      ${s?"":`
        <section class="panel"><p class="empty-state">Demo: los banners se guardan solo en esta pestaña. En el portal real se publican en cstravelgroup.com.</p></section>`}

      <section class="panel">
        <div class="panel__header">
          <h2 class="panel__title" id="bn-form-title">Nuevo banner</h2>
          <button type="button" class="btn btn--primary" id="bn-toggle">+ Nuevo banner</button>
        </div>
        <form id="bn-form" class="form form--grid" novalidate hidden>
          <p class="bn-note form__group--full">
            Medidas recomendadas: <strong>escritorio 1920 × 160 px</strong> (máx. 300 KB) y <strong>celular 800 × 200 px</strong> (máx. 150 KB).
            Puedes subir JPG, PNG o WebP: la optimizamos automáticamente antes de publicarla.
          </p>
          <div class="form__group">
            <label class="form__label" for="bn-title">Nombre interno</label>
            <input id="bn-title" class="form__input" maxlength="120" placeholder="Ej: Promo septiembre · Cartagena" />
          </div>
          <div class="form__group">
            <label class="form__label" for="bn-alt">Texto alternativo *</label>
            <input id="bn-alt" class="form__input" maxlength="160" placeholder="Describe la imagen: «20% en paquetes a Cartagena»" />
          </div>
          <div class="form__group form__group--full">
            <label class="form__label" for="bn-link">Enlace de destino</label>
            <input id="bn-link" class="form__input" maxlength="500" placeholder="/empresas o https://..." />
            <small class="form__hint">Opcional. Una ruta del sitio (empieza con /) o una dirección https.</small>
          </div>
          <div class="form__group">
            <label class="form__label" for="bn-start">Se publica el</label>
            <input id="bn-start" type="date" class="form__input" />
          </div>
          <div class="form__group">
            <label class="form__label" for="bn-end">Se retira después del</label>
            <input id="bn-end" type="date" class="form__input" />
          </div>
          <div class="form__group">
            <label class="form__label" for="bn-order">Orden en la rotación</label>
            <input id="bn-order" type="number" min="0" max="999" value="0" class="form__input" />
            <small class="form__hint">El menor sale primero. Con varios banners vigentes, rotan cada 6 segundos.</small>
          </div>
          <div class="form__group">
            <label class="checkbox"><input type="checkbox" id="bn-active" checked /> <span>Activo</span></label>
          </div>
          <div class="form__group form__group--full bn-drop">
            <label class="form__label" for="bn-desktop">Imagen de escritorio *</label>
            <input id="bn-desktop" type="file" accept="image/webp,image/jpeg,image/png" class="form__input" />
            <span class="bn-spec" id="bn-desktop-info">1920 × 160 px recomendado</span>
            <div class="bn-preview" id="bn-desktop-preview"><span class="muted">Vista previa</span></div>
          </div>
          <div class="form__group form__group--full bn-drop">
            <label class="form__label" for="bn-mobile">Imagen de celular</label>
            <input id="bn-mobile" type="file" accept="image/webp,image/jpeg,image/png" class="form__input" />
            <span class="bn-spec" id="bn-mobile-info">800 × 200 px recomendado · si no la subes, se usa la de escritorio</span>
            <div class="bn-preview bn-preview--mobile" id="bn-mobile-preview"><span class="muted">Vista previa</span></div>
          </div>
          <div class="form__actions form__group--full">
            <button type="button" class="btn btn--ghost" id="bn-cancel">Cancelar</button>
            <button type="submit" class="btn btn--primary" id="bn-save">Guardar banner</button>
          </div>
        </form>
      </section>

      <section class="panel">
        <div class="panel__header">
          <h2 class="panel__title">Banners</h2>
          <span class="muted" id="bn-total">${l.length} en total</span>
        </div>
        ${e?`<p class="empty-state">No se pudo cargar la lista: ${b(e)}</p>`:`
        <div class="table-wrapper">
          <table class="data-table">
            <thead><tr><th>Vista</th><th>Banner</th><th>Fechas</th><th class="col-center">Orden</th><th>Estado</th><th class="col-center">Acciones</th></tr></thead>
            <tbody id="bn-rows">${S(l)}</tbody>
          </table>
        </div>`}
      </section>
    `},async afterRender(){var v,g;D();const s=$(),e=document.getElementById("bn-form"),i=document.getElementById("bn-toggle"),p=document.getElementById("bn-rows"),t=a=>document.getElementById(a),k=()=>{p&&(p.innerHTML=S(l));const a=B(l);for(const n of["live","soon","past","off"]){const d=t(`bn-k-${n}`);d&&(d.textContent=String(a[n]))}t("bn-total")&&(t("bn-total").textContent=`${l.length} en total`)},h=()=>{e.reset(),t("bn-order").value="0",t("bn-active").checked=!0,y.desktop="",y.mobile="",m="",t("bn-form-title").textContent="Nuevo banner";for(const a of["desktop","mobile"])t(`bn-${a}-preview`).innerHTML='<span class="muted">Vista previa</span>',t(`bn-${a}-info`).textContent=a==="desktop"?"1920 × 160 px recomendado":"800 × 200 px recomendado · si no la subes, se usa la de escritorio"},_=a=>{h(),e.hidden=!1,a&&(m=a.id,t("bn-form-title").textContent="Editar banner",t("bn-title").value=a.title||"",t("bn-alt").value=a.alt||"",t("bn-link").value=a.link||"",t("bn-start").value=a.startAt||"",t("bn-end").value=a.endAt||"",t("bn-order").value=String(a.order||0),t("bn-active").checked=a.active!==!1,t("bn-desktop-preview").innerHTML=`<img src="${b(x(a.desktopUrl,{images:!0}))}" alt="" />`,a.mobileUrl&&(t("bn-mobile-preview").innerHTML=`<img src="${b(x(a.mobileUrl,{images:!0}))}" alt="" />`),t("bn-desktop-info").textContent="Sube otra imagen solo si quieres reemplazarla.",t("bn-mobile-info").textContent="Sube otra imagen solo si quieres reemplazarla."),e.scrollIntoView({behavior:"smooth",block:"start"}),t("bn-alt").focus({preventScroll:!0})};i==null||i.addEventListener("click",()=>e.hidden?_(null):e.hidden=!0),(v=t("bn-cancel"))==null||v.addEventListener("click",()=>{h(),e.hidden=!0});for(const a of["desktop","mobile"])(g=t(`bn-${a}`))==null||g.addEventListener("change",async n=>{var o;const d=(o=n.target.files)==null?void 0:o[0];if(y[a]="",!d)return;const r=t(`bn-${a}-info`);r.textContent="Optimizando…";try{const c=await U(d,a);y[a]=c.dataUrl,t(`bn-${a}-preview`).innerHTML=`<img src="${b(x(c.dataUrl,{images:!0}))}" alt="" />`,r.innerHTML=`${c.width} × ${c.height} px · ${Math.round(c.bytes/1024)} KB listo para publicar${c.naturalWidth<A[a].width?' · <span class="bn-warn">más pequeña que lo recomendado: puede verse borrosa</span>':""}${c.warn?` · <span class="bn-warn">${b(c.warn)}</span>`:""}`}catch(c){n.target.value="",r.textContent=c.message,u(c.message,"error")}});e==null||e.addEventListener("submit",async a=>{a.preventDefault();const n={title:t("bn-title").value.trim(),alt:t("bn-alt").value.trim(),link:t("bn-link").value.trim(),startAt:t("bn-start").value,endAt:t("bn-end").value,order:Number(t("bn-order").value)||0,active:t("bn-active").checked,desktopImage:y.desktop||void 0,mobileImage:y.mobile||void 0};if(!n.alt)return u("Escribe el texto alternativo.","error");if(!m&&!n.desktopImage)return u("Sube la imagen de escritorio.","error");if(n.startAt&&n.endAt&&n.endAt<n.startAt)return u("La fecha de fin es anterior a la de inicio.","error");const d=t("bn-save");d.disabled=!0,d.textContent="Publicando…";try{let r;if(s)r=(await w(m?"update":"create",m?{id:m,...n}:n)).item;else{const o=l.find(c=>c.id===m)||{};r={...o,...n,id:m||`demo-${Date.now()}`,desktopUrl:n.desktopImage||o.desktopUrl,mobileUrl:n.mobileImage||o.mobileUrl||"",createdAt:o.createdAt||new Date().toISOString()}}l=m?l.map(o=>o.id===r.id?r:o):[...l,r],l.sort((o,c)=>(o.order||0)-(c.order||0)),u(m?"Banner actualizado.":"Banner creado.","success",{title:"Listo"}),h(),e.hidden=!0,k()}catch(r){u(r.message,"error")}finally{d.disabled=!1,d.textContent="Guardar banner"}}),p==null||p.addEventListener("click",async a=>{const n=a.target.closest("button");if(n){if(n.dataset.edit)return _(l.find(d=>d.id===n.dataset.edit));if(n.dataset.toggle){const d=!n.dataset.active;try{const r=s?(await w("toggle",{id:n.dataset.toggle,active:d})).item:{...l.find(o=>o.id===n.dataset.toggle),active:d};l=l.map(o=>o.id===r.id?{...o,...r}:o),u(d?"Banner activado.":"Banner desactivado.","success"),k()}catch(r){u(r.message,"error")}return}if(n.dataset.delete){if(!await q({title:"Eliminar banner",message:"<p>Se quita del sitio y sus imágenes van a la papelera de Wix Media. Si solo quieres pausarlo, usa «Desactivar».</p>",confirmLabel:"Sí, eliminar",danger:!0}))return;try{s&&await w("delete",{id:n.dataset.delete}),l=l.filter(r=>r.id!==n.dataset.delete),u("Banner eliminado.","success"),k()}catch(r){u(r.message,"error")}}}})}};export{N as AdminBannersView};

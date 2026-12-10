import{i as f,y as c,e as t}from"./index-CIoCc3HP.js";const g=[{name:"agencyName",label:"Nombre comercial"},{name:"legalName",label:"Razón social"},{name:"nit",label:"NIT"},{name:"rnt",label:"RNT (Registro Nacional de Turismo)"},{name:"rntValidity",label:"Vigencia del RNT"},{name:"registroMercantil",label:"Matrícula mercantil"},{name:"city",label:"Domicilio",full:!0},{name:"email",label:"Correo de contacto",type:"email"},{name:"phones",label:"Teléfono"},{name:"web",label:"Sitio web"}];function b(a){return`
    <div class="form__alert form__alert--success" style="margin-bottom:14px">
      Identificación legal oficial (ítem W-02). En el portal publicado no se edita desde el navegador:
      así todas las cotizaciones salen con el mismo pie legal.
    </div>
    <dl class="detail-list" style="margin-bottom:18px">
      ${g.map(e=>`
        <div class="${e.full?"detail-list__full":""}">
          <dt>${t(e.label)}</dt>
          <dd>${t(a[e.name]||"—")}</dd>
        </div>`).join("")}
    </dl>
    <p class="muted" style="margin:0 0 14px">
      ¿Cambió algún dato en la Cámara de Comercio o en el RNT? Avísanos y lo actualizamos en el portal
      para todos a la vez.
    </p>
    <form id="company-form" class="form form--grid">
      <div class="form__group">
        <label class="form__label" for="set-advisor">Asesor por defecto</label>
        <input type="text" id="set-advisor" name="advisorName" class="form__input" value="${t(a.advisorName)}" maxlength="80" />
        <small class="muted">Nombre que firma tus cotizaciones. Se guarda solo en este navegador.</small>
      </div>
      <div class="form__alert form__group--full" id="company-alert" role="status" hidden></div>
      <div class="form__actions form__group--full">
        <button type="submit" class="btn btn--primary">Guardar asesor</button>
      </div>
    </form>`}function _(a){return`
    <p class="muted" style="margin-bottom:14px">
      Aparecen en el pie de las cotizaciones que generes. La razón social, el NIT, el RNT y la
      matrícula mercantil deben coincidir con el Registro Nacional de Turismo. En este demo se
      guardan en tu navegador; en el portal publicado son de solo lectura.
    </p>
    <form id="company-form" class="form form--grid">
      ${g.map(e=>`
        <div class="form__group${e.full?" form__group--full":""}">
          <label class="form__label" for="set-${t(e.name)}">${t(e.label)}</label>
          <input type="${e.type||"text"}" id="set-${t(e.name)}" name="${t(e.name)}" class="form__input" value="${t(a[e.name]||"")}" />
        </div>`).join("")}
      <div class="form__group">
        <label class="form__label" for="set-advisor">Asesor por defecto</label>
        <input type="text" id="set-advisor" name="advisorName" class="form__input" value="${t(a.advisorName)}" maxlength="80" />
      </div>
      <div class="form__alert form__group--full" id="company-alert" role="status" hidden></div>
      <div class="form__actions form__group--full">
        <button type="submit" class="btn btn--primary">Guardar datos de la empresa</button>
      </div>
    </form>`}const y={async render(){const a=c.getAll(),e=c.getFx();return`
      <div class="page-header">
        <div>
          <h1 class="page-title">Configuración</h1>
          <p class="page-subtitle">Datos legales de las cotizaciones, moneda y respaldo de la información.</p>
        </div>
      </div>

      <section class="panel">
        <h2 class="panel__title">Datos legales y de marca (cotizaciones)</h2>
        ${c.isLegalLocked()?b(a.company):_(a.company)}
      </section>

      <section class="panel">
        <h2 class="panel__title">Moneda · mostrar precios en dólares (USD)</h2>
        <p class="muted" style="margin-bottom:14px">
          El cobro <strong>siempre es en pesos (COP)</strong>; esto solo añade el equivalente
          aproximado en USD (“$ X (~USD Y)”) junto a los montos. Es la <strong>misma tasa para
          todos</strong> (admin, empresas y médicos).
        </p>
        ${f()?`
          <div class="form__alert form__alert--success" style="margin-bottom:12px">
            Tasa activa: <strong>${(Number(e.usdToCop)||0).toLocaleString("es-CO")} COP por USD</strong> ·
            ${e.showUsd&&e.usdToCop?"mostrando USD":"USD oculto"}.
          </div>
          <p class="muted" style="margin:0">
            En el portal en vivo la tasa la fija el dueño en el servidor
            (variable <code>CST_USD_TO_COP</code>) para que sea idéntica para todos. Para
            cambiarla, avísanos y la ajustamos en segundos.
          </p>
        `:`
        <form id="fx-form" class="form form--grid">
          <div class="form__group">
            <label class="form__label" for="set-fx">1 USD = ___ COP</label>
            <input type="number" id="set-fx" name="usdToCop" class="form__input" min="0" step="1"
              value="${Number(a.fx.usdToCop)||0}" placeholder="Ej.: 4000" />
            <small class="muted">Tú la actualizas cuando quieras (no se conecta a ninguna tasa automática).</small>
          </div>
          <div class="form__group">
            <span class="form__label">Mostrar USD</span>
            <label class="checkbox"><input type="checkbox" name="showUsd" ${a.fx.showUsd?"checked":""} /> <span>Ver el equivalente en dólares en todo el portal</span></label>
          </div>
          <div class="form__group form__group--full">
            <p class="muted" id="fx-preview" style="margin:0"></p>
          </div>
          <div class="form__alert form__group--full" id="fx-alert" role="status" hidden></div>
          <div class="form__actions form__group--full">
            <button type="submit" class="btn btn--primary">Guardar tasa de cambio</button>
          </div>
        </form>
        `}
      </section>

      <section class="panel" id="backup-panel">
        <h2 class="panel__title">Respaldo de la información</h2>
        <p class="muted" style="margin-bottom:14px">
          Descarga en un solo archivo todo lo que guarda el portal: aliados, solicitudes, casos, cobros,
          códigos, banners y el registro de correos. Guárdalo en Drive con la fecha. Contiene datos
          personales: no lo compartas. Las claves de la verificación en dos pasos no se incluyen.
        </p>
        <div class="form__actions" style="justify-content:flex-start">
          <button type="button" class="btn btn--primary" id="backup-btn">Descargar respaldo completo</button>
        </div>
        <p class="muted" id="backup-msg" role="status" style="margin:10px 0 0"></p>
      </section>
    `},async afterRender(){const a=document.getElementById("backup-btn"),e=document.getElementById("backup-msg");a==null||a.addEventListener("click",async()=>{var l;if(!f()){e.textContent="El respaldo se descarga desde el portal publicado (cstravelgroup.com/portal): aquí es un demo sin base real.";return}a.disabled=!0,e.textContent="Preparando el respaldo... puede tardar unos segundos.";try{const o=await fetch("/api/respaldo",{method:"POST",credentials:"same-origin"});if(!o.ok){const p=await o.json().catch(()=>({}));throw new Error(p.error||`Error ${o.status}`)}const m=await o.blob(),s=((l=(o.headers.get("Content-Disposition")||"").match(/filename="([^"]+)"/))==null?void 0:l[1])||"respaldo-cstravel.json",n=URL.createObjectURL(m),i=document.createElement("a");i.href=n,i.download=s,document.body.appendChild(i),i.click(),i.remove(),setTimeout(()=>URL.revokeObjectURL(n),1e3),e.textContent=`Listo: ${s}. Guárdalo en un lugar seguro.`}catch(o){e.textContent="No se pudo descargar: "+o.message}finally{a.disabled=!1}});const d=document.getElementById("company-form"),u=document.getElementById("company-alert");d==null||d.addEventListener("submit",l=>{l.preventDefault();const o={};Array.from(d.elements).forEach(s=>{s.name&&typeof s.value=="string"&&(o[s.name]=s.value.trim())}),c.saveSection("company",o);const m=c.isLegalLocked();u.textContent=m?"Asesor guardado en este navegador.":"Datos de la empresa guardados.",u.className="form__alert form__alert--success form__group--full",u.hidden=!1});const r=document.getElementById("fx-form");if(r){const l=document.getElementById("fx-alert"),o=document.getElementById("fx-preview"),m=42e5,s=()=>{const n=Number(r.usdToCop.value)||0;if(!r.showUsd.checked||!n){o.textContent="Ejemplo: se mostrará solo en pesos.";return}const p=new Intl.NumberFormat("en-US",{style:"currency",currency:"USD",currencyDisplay:"code",maximumFractionDigits:0}).format(m/n);o.innerHTML=`Ejemplo: un monto de <strong>$ 4.200.000</strong> se verá como <strong>$ 4.200.000 (~${p})</strong>.`};r.addEventListener("input",s),s(),r.addEventListener("submit",n=>{n.preventDefault(),c.saveSection("fx",{usdToCop:Number(r.usdToCop.value)||0,showUsd:r.showUsd.checked}),l.textContent="Tasa de cambio guardada. Los montos ya reflejan el equivalente en USD.",l.className="form__alert form__alert--success form__group--full",l.hidden=!1})}}};export{y as AdminSettingsView};

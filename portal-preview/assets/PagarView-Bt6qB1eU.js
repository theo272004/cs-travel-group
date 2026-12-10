import{s as V,e as a,aW as m,i as P,aU as I}from"./index-CIoCc3HP.js";import{p as j}from"./payLink-D1tvtBC5.js";const u={titular:m.legalName,nit:m.nit,correo:m.email,wa:"573146103599",cuentas:[{banco:"Bancolombia",tipo:"Cuenta de Ahorros",numero:"442-000115-82"},{banco:"Davivienda",tipo:"Cuenta de Ahorros",numero:"108900894347"},{banco:"Bold",tipo:"Cuenta de Ahorros",numero:"1700-1123-2557"}]},D="https://www.cstravelgroup.com/pago",x='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2.5"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',q='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>',w='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',v='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8h.01"/></svg>',E='<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2z"/></svg>',A='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>',k=1e3,G=999999999999;function h(e){return new Intl.NumberFormat("es-CO",{style:"currency",currency:"COP",maximumFractionDigits:0}).format(Number(e||0))}function C(e,r){return String(e??"").replace(/[\u0000-\u001f\u007f]/g," ").replace(/\s+/g," ").trim().slice(0,r)}function B(e){const r=Math.round(Number(e));return Number.isFinite(r)&&r>=k&&r<=G?r:0}function y(e){const s=String(e??"").trim().replace(/[.,]\d{1,2}$/,"").replace(/\D/g,"");return s?B(s):0}function O(e,r){const s=/^(case|request):([A-Za-z0-9_-]{1,64})$/.exec(e||"");if(!s)return null;const p=encodeURIComponent(s[2]);return s[1]==="case"?{href:r==="admin"?`#/admin/medical-cases/${p}`:`#/doctor/cases/${p}`,label:"Volver al caso"}:{href:r==="admin"?`#/admin/requests/${p}`:`#/company/requests/${p}`,label:"Volver a la solicitud"}}function S(e){var t;const r=(e==null?void 0:e.query)||{},s=P(),p=C(r.concept,120),_=C(r.reference,80),c=B(r.amount),g=!_&&!!p&&!c,d=s?!!(_||p):!!(_||p)&&(c>0||g);return{deployed:s,concept:p,reference:_,amount:c,openAmount:g,found:d,back:O(_,(t=e==null?void 0:e.user)==null?void 0:t.role),label:p||_}}function T(e){return`https://wa.me/${u.wa}?text=${encodeURIComponent(e)}`}function L(e){return`
    <header class="pagar__header">
      <img src="${a(I)}" alt="CS Travel Group" class="pagar__logo">
      <div class="pagar__brand-name">CS TRAVEL GROUP</div>
      <div class="pagar__brand-sub">Portal de pagos</div>
      ${e.deployed?`
        <span class="pagar__secure">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
          Conexión segura SSL
        </span>`:`
        <span class="pagar__demo-pill">
          ${v}
          Vista de demostración · no se cobra nada
        </span>`}
    </header>`}function M(e){return e.back?`
    <nav class="pagar__topbar" aria-label="Navegación">
      <a class="pagar__back" href="${a(e.back.href)}">${A}<span>${a(e.back.label)}</span></a>
    </nav>`:""}function z(){return`
    <footer class="pagar__footer">
      <div class="pagar__footer-logos">
        <span class="pagar__bold-chip pagar__bold-chip--lg">Bold</span>
        <span class="pagar__logo-pill"><span class="pagar__visa">VISA</span></span>
        <span class="pagar__logo-pill pagar__logo-pill--mc"><span class="pagar__mc-red"></span><span class="pagar__mc-yel"></span></span>
        <span class="pagar__badge pagar__badge--pse">PSE</span>
        <span class="pagar__badge pagar__badge--bank">Bancolombia</span>
        <span class="pagar__badge pagar__badge--bank">Davivienda</span>
      </div>
      <p class="pagar__legal">Procesamiento PCI DSS a cargo de la pasarela Bold. No almacenamos datos de tarjetas.</p>
      <p class="pagar__brand-line">
        <span>${a(m.legalName)}</span><span class="pagar__dot"></span>
        <span>NIT ${a(m.nit)}</span><span class="pagar__dot"></span>
        <span>RNT ${a(m.rnt)} (vigente ${a(m.rntValidity)})</span><span class="pagar__dot"></span>
        <span>Matrícula mercantil ${a(m.registroMercantil)}</span><span class="pagar__dot"></span>
        <span>${a(m.city)}</span>
      </p>
    </footer>`}function H(e){const r=T("Hola CS Travel Group, necesito el enlace de pago de mi cotización.");return`
    <div class="pagar">
      ${M(e)}
      ${L(e)}
      <div class="pagar__card pagar__card--single">
        <section class="pagar__main pagar__empty" aria-labelledby="pagar-empty-title">
          <span class="pagar__empty-icon" aria-hidden="true">
            <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/><path d="M8.5 11h5"/></svg>
          </span>
          <p class="pagar__eyebrow">Enlace de pago</p>
          <h1 class="pagar__title" id="pagar-empty-title">No encontramos el cobro</h1>
          <p class="pagar__empty-text">
            Este enlace no trae los datos de ningún cobro: puede estar incompleto o haberse copiado
            por partes. No te vamos a mostrar un valor que no corresponde a tu cotización.
          </p>
          <ul class="pagar__empty-steps">
            <li>Abre de nuevo el botón <b>Pagar</b> desde tu caso o solicitud en el portal.</li>
            <li>Si recibiste un código <b>CST-…</b> por correo o WhatsApp, págalo sin cuenta.</li>
            <li>¿Dudas? Escríbenos y te enviamos el enlace correcto.</li>
          </ul>
          <div class="pagar__empty-actions">
            ${e.back?`<a class="pagar__btn" href="${a(e.back.href)}">${A}${a(e.back.label)}</a>`:""}
            <a class="pagar__btn ${e.back?"pagar__btn--ghost":""}" href="${D}" target="_blank" rel="noopener noreferrer">${w}Pagar con un código</a>
            <a class="pagar__btn pagar__btn--wa" href="${a(r)}" target="_blank" rel="noopener noreferrer">${E}Escribir a CS Travel Group</a>
          </div>
          <p class="pagar__proof-mail">O escríbenos a <a href="mailto:${a(u.correo)}">${a(u.correo)}</a>.</p>
        </section>
      </div>
      ${z()}
      ${N}
    </div>`}const U={async render(e){const r=S(e);if(!r.found)return H(r);const{deployed:s,concept:p,reference:_,amount:c,openAmount:g,label:d}=r,t=c?h(c):"—",b=T(`Hola CS Travel Group, adjunto el comprobante de mi transferencia por ${d}.`),f=j({reference:_,concept:p}),n=s?`<a class="pagar__btn" id="pay-online" href="${a(f)}">${w}Continuar con Bold${c?` · <span class="pagar__btn-amount">${a(t)}</span>`:""}</a>`:`<button class="pagar__btn" id="pay-online" type="button">${w}Continuar con Bold · <span class="pagar__btn-amount" id="btn-amount">${a(t)}</span></button>`,i=s?"El valor final lo confirma el servidor con tu cotización al continuar":"Vista de demostración: el valor viene del enlace y no se cobra",o=s?"El monto se toma de la cotización aprobada y el servidor lo confirma en la pasarela antes de cobrar.":"En el portal publicado, el monto sale de la cotización aprobada y el servidor lo confirma antes de cobrar.";return`
      <div class="pagar">
        ${M(r)}
        ${L(r)}

        <div class="pagar__card">

          <section class="pagar__main">
            <p class="pagar__eyebrow">Último paso</p>
            <h1 class="pagar__title">Completa tu pago</h1>
            <p class="pagar__lead">Revisa los datos de tu cotización y elige cómo deseas pagar. CS Travel Group nunca almacena información de tarjetas.</p>

            <div class="pagar__context">
              <div class="pagar__ctx-card"><span>Cotización / referencia</span><strong title="${a(d)}">${a(d)}</strong></div>
              <div class="pagar__ctx-card pagar__ctx-card--ok"><span>Estado</span><strong>${g?"Escribe el valor":"Lista para pago"}</strong></div>
            </div>

            <div class="pagar__section-label" id="pagar-methods-label">Selecciona un método de pago</div>
            <div class="pagar__methods" role="radiogroup" aria-labelledby="pagar-methods-label">
              <button class="pagar__method pagar__method--selected" type="button" data-method="online" role="radio" aria-checked="true" tabindex="0">
                <span class="pagar__radio"><span class="pagar__radio-dot"></span></span>
                <span class="pagar__method-body">
                  <span class="pagar__method-title">Pago en línea</span>
                  <span class="pagar__method-sub">Tarjeta, PSE y otros medios</span>
                </span>
                <span class="pagar__method-logos">
                  <span class="pagar__logo-pill"><span class="pagar__visa">VISA</span></span>
                  <span class="pagar__logo-pill pagar__logo-pill--mc"><span class="pagar__mc-red"></span><span class="pagar__mc-yel"></span></span>
                  <span class="pagar__badge pagar__badge--pse">PSE</span>
                </span>
              </button>
              <button class="pagar__method" type="button" data-method="transfer" role="radio" aria-checked="false" tabindex="-1">
                <span class="pagar__radio"><span class="pagar__radio-dot"></span></span>
                <span class="pagar__method-body">
                  <span class="pagar__method-title">Transferencia bancaria</span>
                  <span class="pagar__method-sub">Desde cualquier banco · sin recargo</span>
                </span>
                <span class="pagar__method-logos">
                  <span class="pagar__badge pagar__badge--bank">Bancolombia</span>
                  <span class="pagar__badge pagar__badge--bank">Davivienda</span>
                </span>
              </button>
            </div>

            <div class="pagar__panel" data-panel="online">
              <div class="pagar__providers">
                <span class="pagar__bold-chip">Bold</span>
                <span class="pagar__logo-pill"><span class="pagar__visa">VISA</span></span>
                <span class="pagar__logo-pill pagar__logo-pill--mc"><span class="pagar__mc-red"></span><span class="pagar__mc-yel"></span></span>
                <span class="pagar__badge pagar__badge--pse">PSE</span>
              </div>
              <div class="pagar__notice">
                ${v}
                <span>Bold abrirá su pasarela segura para que elijas tarjeta, PSE y el banco correspondiente. No debes ingresar datos bancarios en esta página.</span>
              </div>
              ${g&&!s?`
                <label class="pagar__field">
                  <span>Valor a pagar (COP)</span>
                  <input class="pagar__amount-input" id="amount-input" type="text" inputmode="numeric" maxlength="20" placeholder="Ej.: 1.500.000" autocomplete="off" aria-describedby="amount-hint">
                  <small class="pagar__field-hint" id="amount-hint">Monto en pesos, sin centavos. Mínimo ${a(h(k))}.</small>
                </label>`:""}
              ${n}
              <div class="pagar__message" id="online-message" role="status" aria-live="polite" hidden></div>
              <div class="pagar__processor">
                <span class="pagar__bold-chip">Bold</span>
                <span class="pagar__processor-text">Procesado de forma segura · no almacenamos tu tarjeta</span>
              </div>
            </div>

            <div class="pagar__panel" data-panel="transfer" hidden>
              <div class="pagar__notice">
                ${v}
                <span>Transfiere desde cualquier banco a una de nuestras <b>cuentas empresariales</b> e indica la referencia <b>${a(d)}</b>. Tu pago se confirma cuando CS Travel Group verifica el comprobante.</span>
              </div>
              <dl class="pagar__bank">
                ${u.cuentas.map(l=>`
                  <dt>${a(l.banco)}</dt><dd>${a(l.tipo)} · <span class="pagar__nowrap">${a(l.numero)}</span></dd><button type="button" class="pagar__copy" data-copy="${a(l.numero)}" aria-label="Copiar número de cuenta ${a(l.banco)}">${x}</button>`).join("")}
                <dt>Titular</dt><dd>${a(u.titular)}</dd><button type="button" class="pagar__copy" data-copy="${a(u.titular)}" aria-label="Copiar titular">${x}</button>
                <dt>NIT</dt><dd>${a(u.nit)}</dd><button type="button" class="pagar__copy" data-copy="${a(u.nit)}" aria-label="Copiar NIT">${x}</button>
              </dl>
              <span class="pagar__no-fee">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>
                Sin recargo por consignación o transferencia
              </span>
              <a class="pagar__btn pagar__btn--wa" href="${a(b)}" target="_blank" rel="noopener noreferrer">${E}Enviar comprobante por WhatsApp</a>
              <p class="pagar__proof-mail">O envíalo a <a href="mailto:${a(u.correo)}">${a(u.correo)}</a> para confirmar tu reserva.</p>
            </div>
          </section>

          <aside class="pagar__summary" aria-label="Resumen del pago">
            <span class="pagar__sum-label">${s&&c?"Valor de referencia":"Total a pagar"}</span>
            <div class="pagar__amount" id="sum-amount">${a(t)}</div>
            <span class="pagar__sum-currency">COP</span>
            <div class="pagar__concept">
              <strong>${a(d)}</strong>
              <span>Cotización de servicios CS Travel Group</span>
            </div>
            <div class="pagar__breakdown">
              <div><span>Servicios de viaje</span><strong data-sum>${a(t)}</strong></div>
              <div><span>Costo adicional por pagar en línea</span><strong>$0</strong></div>
              <div class="pagar__breakdown-total"><span>Total</span><strong data-sum>${a(t)}</strong></div>
            </div>
            <div class="pagar__sum-status ${s?"":"pagar__sum-status--demo"}">
              ${s?'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="m8 12 2.5 2.5L16 9"/></svg>':v}
              ${a(i)}
            </div>
            <div class="pagar__trust">
              <div class="pagar__trust-item"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 3 4 6v5c0 5 3.4 8.4 8 10 4.6-1.6 8-5 8-10V6z"/><path d="m9 12 2 2 4-4"/></svg><span>${a(o)}</span></div>
              <div class="pagar__trust-item"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/></svg><span>La pasarela Bold procesa el pago con certificación PCI DSS. No almacenamos números de tarjeta.</span></div>
            </div>
          </aside>

        </div>

        ${z()}
        ${N}
      </div>
    `},async afterRender(e){var f;const r=S(e),s=(f=window.matchMedia)==null?void 0:f.call(window,"(prefers-reduced-motion: reduce)").matches,p=Array.from(document.querySelectorAll(".pagar__method")),_=Array.from(document.querySelectorAll(".pagar__panel")),c=(n,i=!1)=>{p.forEach(o=>{const l=o===n;o.classList.toggle("pagar__method--selected",l),o.setAttribute("aria-checked",String(l)),o.tabIndex=l?0:-1}),_.forEach(o=>{o.hidden=o.dataset.panel!==n.dataset.method}),i&&n.focus()};if(p.forEach((n,i)=>{n.addEventListener("click",()=>c(n)),n.addEventListener("keydown",o=>{if(o.key==="Enter"||o.key===" "){o.preventDefault(),c(n);return}const l={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[o.key];l&&(o.preventDefault(),c(p[(i+l+p.length)%p.length],!0))})}),document.querySelectorAll(".pagar__copy").forEach(n=>{const i=n.innerHTML;n.addEventListener("click",async()=>{var $;const o=n.dataset.copy||(($=n.previousElementSibling)==null?void 0:$.textContent)||"";let l=!0;try{await navigator.clipboard.writeText(o)}catch{l=!1}if(!l){V("No se pudo copiar. Selecciona el dato y cópialo a mano.","error");return}n.innerHTML=q,n.classList.add("pagar__copy--done"),setTimeout(()=>{n.innerHTML=i,n.classList.remove("pagar__copy--done")},1200)})}),r.deployed)return;const g=document.getElementById("pay-online"),d=document.getElementById("online-message"),t=document.getElementById("amount-input"),b=(n,i)=>{var o;d&&(d.className=`pagar__message ${i?`is-${i}`:""}`,d.innerHTML=n,d.hidden=!1,s||(o=d.animate)==null||o.call(d,[{opacity:0,transform:"translateY(-4px)"},{opacity:1,transform:"none"}],{duration:200,easing:"ease-out"}))};if(t){const n=()=>{const i=y(t.value),o=i?h(i):"—";document.getElementById("sum-amount").textContent=o,document.getElementById("btn-amount").textContent=o,document.querySelectorAll("[data-sum]").forEach(l=>{l.textContent=o}),t.removeAttribute("aria-invalid")};t.addEventListener("input",n),t.addEventListener("blur",()=>{const i=y(t.value);i&&(t.value=new Intl.NumberFormat("es-CO",{maximumFractionDigits:0}).format(i))}),t.addEventListener("keydown",i=>{i.key==="Enter"&&(i.preventDefault(),g==null||g.click())})}g==null||g.addEventListener("click",()=>{if(t&&!y(t.value)){t.setAttribute("aria-invalid","true"),b(`Escribe el valor a pagar (mínimo ${a(h(k))}).`,"error"),t.focus();return}b("<strong>Vista de demostración.</strong> Aquí no se abre la pasarela ni se cobra nada. En el portal publicado, este botón abre Bold con el valor exacto de tu cotización.","info")})}},N=`
<style>
  .pagar__topbar { width: 100%; max-width: 960px; display: flex; margin: 0 0 6px; }
  .pagar__back { display: inline-flex; align-items: center; gap: 6px; padding: 8px 14px 8px 10px; border-radius: 9999px; color: #fff; font-size: 13px; font-weight: 700; text-decoration: none; background: rgba(255,255,255,.12); border: 1px solid rgba(255,255,255,.22); backdrop-filter: blur(6px); transition: background .15s, transform .15s; }
  .pagar__back:hover { background: rgba(255,255,255,.2); transform: translateX(-2px); }
  /* Foco: celeste sobre el fondo oscuro (volver) y azul #1060e8 dentro de la
     tarjeta blanca (contraste 5,4:1). Los botones de copiar viven en .pagar__bank,
     que recorta lo que sale (overflow: hidden): su contorno va por dentro. */
  .pagar__back:focus-visible { outline: 3px solid #7fb0ff; outline-offset: 2px; }
  .pagar__btn:focus-visible, .pagar__method:focus-visible { outline: 3px solid #1060e8; outline-offset: 2px; }
  .pagar__copy:focus-visible { outline: 3px solid #1060e8; outline-offset: -3px; background: #eef4ff; }
  .pagar__proof-mail a:focus-visible { outline: 2px solid #1060e8; outline-offset: 2px; border-radius: 3px; }
  .pagar__demo-pill { display: inline-flex; align-items: center; gap: 6px; padding: 5px 12px; border-radius: 9999px; font-size: 12.5px; font-weight: 700; color: #ffe7a8; background: rgba(255,196,0,.14); border: 1px solid rgba(255,196,0,.35); }
  .pagar__badge--bank { color: #0a2d66; background: #eef3fb; }
  .pagar__btn--ghost { background: #fff; color: #0a2d66; border: 1.5px solid #cfd9e8; box-shadow: none; }
  .pagar__btn-amount, .pagar__nowrap { white-space: nowrap; }
  .pagar__field { display: grid; gap: 6px; margin: 0 0 12px; font-size: 12px; font-weight: 800; color: #34415a; }
  .pagar__amount-input { width: 100%; min-height: 48px; padding: 0 14px; border: 1.5px solid #dfe6f0; border-radius: 12px; font-size: 16px; font-weight: 700; color: #0a1f50; background: #fff; }
  .pagar__amount-input:focus { outline: none; border-color: #1060e8; box-shadow: 0 0 0 3px rgba(16,96,232,.15); }
  .pagar__amount-input[aria-invalid="true"] { border-color: #c62828; }
  .pagar__field-hint { font-size: 11.5px; font-weight: 600; color: #69758a; }
  .pagar__message { margin: 10px 0 0; padding: 10px 12px; border-radius: 11px; font-size: 12.5px; line-height: 1.45; color: #0a2d66; background: #eef4ff; border: 1px solid #d5e3ff; }
  .pagar__message.is-error { color: #9b1c1c; background: #fdecec; border-color: #f6caca; }
  .pagar__message[hidden] { display: none; }
  .pagar__proof-mail { margin: 10px 0 0; font-size: 12.5px; color: #69758a; text-align: center; }
  .pagar__proof-mail a { color: #1060e8; font-weight: 700; }
  .pagar__sum-status--demo { color: #7a4b00; background: #fff4d6; }
  .pagar__panel:not([hidden]) { animation: pagar-panel-in .22s ease-out both; }
  @keyframes pagar-panel-in { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }
  .pagar__card--single { grid-template-columns: 1fr; max-width: 560px; }
  .pagar__empty { text-align: center; padding: 34px 32px 28px; }
  .pagar__empty-icon { display: inline-grid; place-items: center; width: 64px; height: 64px; margin: 0 auto 14px; border-radius: 50%; color: #1060e8; background: radial-gradient(circle at 30% 30%, #eef4ff, #dde8ff); animation: pagar-pop .45s cubic-bezier(.2,.8,.3,1.2) both; }
  @keyframes pagar-pop { from { opacity: 0; transform: scale(.7); } to { opacity: 1; transform: none; } }
  .pagar__empty-text { margin: 8px auto 16px; max-width: 420px; color: #405069; font-size: 14px; line-height: 1.55; }
  .pagar__empty-steps { list-style: none; margin: 0 auto 20px; padding: 0; max-width: 420px; display: grid; gap: 8px; text-align: left; counter-reset: paso; }
  .pagar__empty-steps li { position: relative; padding: 10px 12px 10px 42px; border: 1px solid #e9edf4; border-radius: 12px; font-size: 13px; line-height: 1.45; color: #34415a; background: #fbfcfe; counter-increment: paso; }
  .pagar__empty-steps li::before { content: counter(paso); position: absolute; left: 12px; top: 50%; transform: translateY(-50%); width: 22px; height: 22px; border-radius: 50%; display: grid; place-items: center; font-size: 11.5px; font-weight: 800; color: #fff; background: #0a2d66; }
  .pagar__empty-actions { display: grid; gap: 10px; max-width: 420px; margin: 0 auto; }
  /* Datos legales W-02: legibles (antes blanco al 34 %, contraste < 3:1). */
  .pagar__brand-line { flex-wrap: wrap; row-gap: 4px; line-height: 1.5; color: rgba(255,255,255,.66); }
  @media (max-width: 440px) {
    /* Los bancos ya se listan en el panel: en celular no apretamos el título. */
    .pagar__method[data-method="transfer"] .pagar__method-logos { display: none; }
  }
  @media (max-width: 520px) {
    .pagar__empty { padding: 26px 18px 22px; }
    .pagar__topbar { margin-bottom: 10px; }
    .pagar__bank dd { white-space: normal; overflow-wrap: break-word; }
  }
  @media (prefers-reduced-motion: reduce) {
    .pagar__panel:not([hidden]), .pagar__empty-icon { animation: none; }
    .pagar__back, .pagar__method { transition: none; }
    .pagar__back:hover { transform: none; }
  }
</style>`;export{U as PagarView};

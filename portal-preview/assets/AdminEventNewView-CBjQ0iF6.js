import{s as _,u as j,e as o,Y as I,Z as O,_ as $,$ as q,a0 as w,a1 as R,a2 as S,a3 as M,a4 as X,a5 as T,a6 as G,a7 as F,a8 as H,a9 as U,aa as B,ab as Q}from"./index-CIoCc3HP.js";import{s as C}from"./feedback-D8MccAI0.js";import{c as W}from"./ConfirmDialog-Budl7xlM.js";import{e as v,s as D,T as N,m as g,f as Z,p as Y}from"./EventKit-DnG2gsLU.js";import{TEMPLATE_TONE as A,AdminEventsView as J}from"./AdminEventsView-BhrBPCER.js";import"./csv-O1YX-rHC.js";import"./StatusBadge-DVU-j1Es.js";import"./Drawer-sRguWB-g.js";J.hasWizard=!0;const k=["Plantilla","Datos","Paquetes","Plan y publicación"],K={name:"Andrés Felipe Sánchez De La Parra",phone:"+57 314 610 3599",email:"reservas@cstravelgroup.com"};let t=null,f=[];const x=e=>e.memberId||e.id;function P(e=null){const a=$(),s=S(a,120),i=e?M(e,{startDate:s,endDate:S(s,3),advisor:{...K}},a):null;return{step:0,type:e,event:i?i.event:null,packages:i?i.packages.map(l=>({...l})):[],hostAccountName:i?i.hostAccountName:"",organizer:{userId:"",permission:"titular"},monthly:{n:4,until:i?(i.event.plan.hitos.slice(-1)[0]||{}).date:""}}}function ee(){return`
    <div class="ev-tpls" role="radiogroup" aria-label="Plantilla">
      ${Object.values(X).map(e=>`
        <button type="button" class="ev-tpl ${t.type===e.type?"is-on":""}" role="radio" aria-checked="${t.type===e.type}" data-tpl="${o(e.type)}" style="--tone:${A[e.type]}">
          <span class="ev-tpl__ico">${v(N[e.type])}</span>
          <strong>${o(e.label)}</strong>
          <p>${o(e.description)}</p>
          <ul>${e.preloads.map(a=>`<li>${v("check")}${o(a)}</li>`).join("")}</ul>
        </button>`).join("")}
    </div>`}function m(e,a,{full:s=!1,hint:i=""}={}){return`<div class="form__group ${s?"form__group--full":""}"><label class="form__label">${o(e)}</label>${a}${i?`<small class="form__hint">${o(i)}</small>`:""}</div>`}function ae(){var i,l;const e=t.event,a=T(t.type),s=n=>o(n??"");return`
    <form class="form form--grid ev-wform" data-form="datos" novalidate>
      ${m("Título del evento",`<input class="form__input" name="title" value="${s(e.title)}" placeholder="${t.type==="boda"?"Nos casamos en Cartagena":t.type==="promocion"?"Viaje de promoción 11° 2027":"Viaje de incentivo 2027"}" />`,{full:!0})}
      ${m("Anfitrión (como lo verán los invitados)",`<input class="form__input" name="hostDisplayName" value="${s(e.hostDisplayName)}" placeholder="${t.type==="boda"?"Laura & Andrés":t.type==="promocion"?"Promoción 11° · Colegio":"Nombre de la empresa"}" />`)}
      ${m("Destino",`<input class="form__input" name="destination" value="${s(e.destination)}" placeholder="San Andrés Isla" />`)}
      ${m("Salida",`<input class="form__input" type="date" name="startDate" value="${s(e.startDate)}" min="${$()}" />`)}
      ${m("Regreso",`<input class="form__input" type="date" name="endDate" value="${s(e.endDate)}" />`)}
      ${m("Cupo (personas)",`<input class="form__input" name="capacity" inputmode="numeric" value="${s(e.capacity||"")}" placeholder="120" />`)}
      ${m("Responder hasta",`<input class="form__input" type="date" name="rsvpDeadline" value="${s(e.rsvpDeadline)}" />`,{hint:"Opcional"})}
      ${m("Código de origen (aliado que trajo el evento)",`<input class="form__input" name="originCode" value="${s(e.originCode)}" placeholder="CST-XXXX" />`,{hint:"No se puede cambiar después de crear el evento."})}
      ${m("Organizador",`
        <select class="form__input" name="organizer">
          <option value="">Sin organizador por ahora</option>
          ${f.map(n=>`<option value="${o(x(n))}" ${String(x(n))===String(t.organizer.userId)?"selected":""}>${o(n.name)} · ${o(n.email)}</option>`).join("")}
        </select>`,{hint:"Usuarios con rol «Organizador de evento» (se crean en Usuarios)."})}
      ${m("Permiso del organizador",`
        <select class="form__input" name="permission">
          ${Object.entries(G).map(([n,r])=>`<option value="${o(n)}" ${t.organizer.permission===n?"selected":""}>${o(r)}</option>`).join("")}
        </select>`)}
      ${m("Asesor de CS Travel Group",`<input class="form__input" name="advisorName" value="${s((i=e.advisor)==null?void 0:i.name)}" />`)}
      ${m("Celular del asesor",`<input class="form__input" name="advisorPhone" value="${s((l=e.advisor)==null?void 0:l.phone)}" />`)}
      ${m("Qué incluye (una línea por cosa)",`<textarea class="form__input" name="includes" rows="3" placeholder="Hotel 3 noches con desayuno&#10;Traslados aeropuerto – hotel – aeropuerto">${o((e.includes||[]).join(`
`))}</textarea>`,{full:!0})}
      <p class="ev-note form__group--full">${v("info")}Plantilla ${o(a.label.toLowerCase())}: ${o(a.description)}</p>
    </form>`}function E(e){return B({price:Number(e.price)||0,hostCoversType:e.hostCoversType,hostCoversValue:Number(e.hostCoversValue)||0})}function te(){const e=t.packages.map((l,n)=>`
    <div class="ev-pkgrow" data-pkg="${n}">
      <div class="ev-pkgrow__main">
        <input class="form__input" data-k="name" value="${o(l.name)}" aria-label="Nombre del paquete" />
        <select class="form__input" data-k="audience" aria-label="Tipo de persona">
          ${Object.entries(F).map(([r,u])=>`<option value="${o(r)}" ${l.audience===r?"selected":""}>${o(u)}</option>`).join("")}
        </select>
        ${t.packages.length>1?`<button type="button" class="btn btn--ghost btn--sm ev-icon-btn" data-remove-pkg="${n}" aria-label="Quitar paquete">${v("x")}</button>`:""}
      </div>
      <div class="ev-pkgrow__nums">
        <label><span>Precio por persona</span><span class="ev-amount__box ev-amount__box--sm"><span>$</span><input data-k="price" inputmode="numeric" value="${(Number(l.price)||0).toLocaleString("es-CO")}" /></span></label>
        <label><span>Costo de terceros</span><span class="ev-amount__box ev-amount__box--sm"><span>$</span><input data-k="thirdPartyCost" inputmode="numeric" value="${(Number(l.thirdPartyCost)||0).toLocaleString("es-CO")}" /></span></label>
        <label><span>Servicio CS Travel Group</span><b class="ev-pkgrow__svc">${g((Number(l.price)||0)-(Number(l.thirdPartyCost)||0))}</b></label>
      </div>
      <div class="ev-pkgrow__cover">
        <span class="ev-pkgrow__lbl">El anfitrión cubre</span>
        <div class="ev-seg ev-seg--sm" role="group" aria-label="Cobertura">
          ${[["none","Nada"],["pct","%"],["fixed","Valor fijo"]].map(([r,u])=>`<button type="button" data-cover="${o(r)}" class="${l.hostCoversType===r?"is-active":""}">${u}</button>`).join("")}
        </div>
        ${l.hostCoversType!=="none"?`
          <span class="ev-amount__box ev-amount__box--sm ev-pkgrow__cv"><span>${l.hostCoversType==="pct"?"%":"$"}</span><input data-k="hostCoversValue" inputmode="numeric" value="${(Number(l.hostCoversValue)||0).toLocaleString("es-CO")}" /></span>
          <input class="form__input ev-pkgrow__cl" data-k="hostCoversLabel" value="${o(l.hostCoversLabel||"")}" placeholder="Qué cubre (lo lee el invitado)" />`:""}
      </div>
    </div>`).join(""),a=t.packages[0]||{price:0},s=E(a),i=t.event.hostDisplayName||"el anfitrión";return`
    <div class="ev-pkgs">${e}</div>
    <button type="button" class="btn btn--ghost btn--sm" id="ev-add-pkg">${v("plus")}Agregar paquete</button>
    <div class="ev-guestpreview">
      <span class="ev-guestpreview__lbl">Así lo verá un invitado · ${o(a.name||"Paquete")}</span>
      <div class="ev-five__grid">
        <div class="ev-five__row"><dt>Cuesta</dt><dd>${g(a.price)}</dd></div>
        <div class="ev-five__row"><dt>Cubierto por ${o(i)}</dt><dd>${s?`− ${g(s)}`:g(0)}</dd></div>
        <div class="ev-five__row is-strong"><dt>Le toca</dt><dd>${g((Number(a.price)||0)-s)}</dd></div>
      </div>
      ${s&&a.hostCoversLabel?`<small>${o(i)} cubre: ${o(a.hostCoversLabel)}.</small>`:""}
    </div>`}function se(){const e=t.event,a=e.plan,s=a.reserva,i=t.type==="promocion"?"Marta":t.type==="empresa"?"Carlos":"Familia",l=H(e.inviteText,{nombre:i,enlace:"https://…/e/EVT-XXXXXX",event:{...e,hostDisplayName:e.hostDisplayName||"el anfitrión"}});return`
    <div class="ev-planform">
      <section class="ev-wsec">
        <h3>Reserva</h3>
        <div class="ev-seg ev-seg--sm" role="group" aria-label="Reserva">
          ${[["none","Sin reserva"],["pct","Porcentaje"],["amount","Valor fijo"]].map(([n,r])=>`<button type="button" data-res="${o(n)}" class="${!s&&n==="none"||s&&s.pct&&n==="pct"||s&&s.amount&&!s.pct&&n==="amount"?"is-active":""}">${r}</button>`).join("")}
        </div>
        ${s?`
          <div class="ev-inline">
            <span class="ev-amount__box ev-amount__box--sm"><span>${s.pct?"%":"$"}</span><input data-res-val inputmode="numeric" value="${(s.pct||s.amount||0).toLocaleString("es-CO")}" /></span>
            <span class="ev-inline__txt">a</span>
            <span class="ev-amount__box ev-amount__box--sm ev-inline__days"><input data-res-days inputmode="numeric" value="${s.dueDays??7}" /><span>días</span></span>
            <span class="ev-inline__txt">de confirmar</span>
          </div>`:""}
      </section>
      <section class="ev-wsec">
        <h3>Metas acumuladas</h3>
        <div class="ev-gen">
          <span>Generar</span>
          <span class="ev-amount__box ev-amount__box--sm ev-inline__days"><input data-gen-n inputmode="numeric" value="${o(t.monthly.n)}" /></span>
          <span>pagos mensuales hasta</span>
          <input class="form__input ev-gen__date" type="date" data-gen-until value="${o(t.monthly.until||"")}" />
          <button type="button" class="btn btn--ghost btn--sm" id="ev-gen">${v("refresh")}Generar</button>
        </div>
        <div class="ev-hitos">
          ${a.hitos.map((n,r)=>`
            <div class="ev-hito" data-hito="${r}">
              <input class="form__input" data-h="label" value="${o(n.label)}" aria-label="Nombre de la meta" />
              <input class="form__input" type="date" data-h="date" value="${o(n.date)}" aria-label="Fecha" />
              <span class="ev-amount__box ev-amount__box--sm"><input data-h="pct" inputmode="numeric" value="${o(n.pct)}" aria-label="% acumulado" /><span>%</span></span>
              ${a.hitos.length>1?`<button type="button" class="btn btn--ghost btn--sm ev-icon-btn" data-remove-hito="${r}" aria-label="Quitar meta">${v("x")}</button>`:"<span></span>"}
            </div>`).join("")}
        </div>
        <button type="button" class="btn btn--ghost btn--sm" id="ev-add-hito">${v("plus")}Agregar meta</button>
        <div class="ev-inline ev-inline--gap">
          <span class="ev-inline__txt">Abono mínimo</span>
          <span class="ev-amount__box ev-amount__box--sm"><span>$</span><input data-minabono inputmode="numeric" value="${(a.minAbono||0).toLocaleString("es-CO")}" /></span>
        </div>
      </section>
      <section class="ev-wsec">
        <h3>Tramos de cancelación</h3>
        <div class="ev-tiers">
          ${e.cancellationTiers.map((n,r)=>`
            <div class="ev-tier" data-tier="${r}">
              <span class="ev-inline__txt">Con</span>
              <span class="ev-amount__box ev-amount__box--sm ev-inline__days"><input data-t="minDays" inputmode="numeric" value="${o(n.minDays)}" /></span>
              <span class="ev-inline__txt">días o más, penalidad del</span>
              <span class="ev-amount__box ev-amount__box--sm ev-inline__days"><input data-t="pct" inputmode="numeric" value="${o(n.pct)}" /><span>%</span></span>
            </div>`).join("")}
        </div>
      </section>
      <section class="ev-wsec">
        <h3>Privacidad del organizador</h3>
        <div class="ev-options">
          <label class="ev-option ${e.hostVisibility==="solo_estado"?"is-on":""}"><input type="radio" name="vis" value="solo_estado" ${e.hostVisibility==="solo_estado"?"checked":""} /><span class="ev-option__ico">${v("lock")}</span><span><strong>Solo estados</strong><small>Ve «al día» o «atrasado», sin montos de cada invitado (bodas).</small></span></label>
          <label class="ev-option ${e.hostVisibility==="montos"?"is-on":""}"><input type="radio" name="vis" value="montos" ${e.hostVisibility==="montos"?"checked":""} /><span class="ev-option__ico">${v("eye")}</span><span><strong>Con montos</strong><small>Ve cuánto ha pagado y cuánto debe cada cuenta (colegios y empresas).</small></span></label>
        </div>
      </section>
      <section class="ev-wsec">
        <h3>Textos de WhatsApp (sin montos)</h3>
        <div class="form form--grid">
          ${m("Invitación",`<textarea class="form__input" data-text="inviteText" rows="3">${o(e.inviteText)}</textarea>`,{full:!0})}
          ${m("Recordatorio",`<textarea class="form__input" data-text="reminderText" rows="3">${o(e.reminderText)}</textarea>`,{full:!0,hint:"Marcadores: {nombre}, {evento}, {destino}, {fechas}, {anfitrion}, {enlace}."})}
        </div>
        <div class="ev-bubble ev-bubble--sm">${o(l)}</div>
      </section>
    </div>`}function z(){if(!t.type)return'<p class="ev-empty">Elige una plantilla para empezar.</p>';const e=t.event,a=T(t.type);return`
    <div class="ev-wsum" style="--tone:${A[t.type]}">
      <span class="ev-pcard__type">${v(N[t.type])}${o(a.label)}</span>
      <strong class="ev-wsum__title">${o(e.title||"Sin título")}</strong>
      <span>${o(e.hostDisplayName||"Anfitrión por definir")}</span>
      <span>${v("pin")}${o(e.destination||"Destino por definir")}</span>
      <span>${v("calendar")}${o(e.startDate?Z(e.startDate,e.endDate):"Fechas por definir")}</span>
      <hr />
      <span class="ev-wsum__lbl">Paquetes</span>
      ${t.packages.map(s=>`<span class="ev-wsum__pkg"><b>${o(s.name)}</b><em>${g(s.price)}${E(s)?` · cubre ${g(E(s))}`:""}</em></span>`).join("")}
      <span class="ev-wsum__lbl">Plan</span>
      <span>${e.plan.reserva?`Reserva ${e.plan.reserva.pct?`del ${e.plan.reserva.pct} %`:`de ${g(e.plan.reserva.amount)}`} · `:""}${Y(e.plan.hitos.length,"meta")}</span>
      <span>Privacidad: ${e.hostVisibility==="montos"?"con montos":"solo estados"}</span>
    </div>`}const y=e=>Number(String(e??"").replace(/\D/g,""))||0;function b(e){var s,i,l,n,r;const a=t.event;if(t.step===1){const u=e.querySelector('[data-form="datos"]'),p=d=>u.elements[d]?u.elements[d].value.trim():"",c=a.startDate;a.title=p("title"),a.hostDisplayName=p("hostDisplayName"),a.destination=p("destination"),a.startDate=p("startDate")||null,a.endDate=p("endDate")||null,a.capacity=y(p("capacity")),a.rsvpDeadline=p("rsvpDeadline")||null,a.originCode=p("originCode")?p("originCode").toUpperCase():null,a.advisor={...a.advisor||{},name:p("advisorName"),phone:p("advisorPhone")},a.includes=p("includes").split(`
`).map(d=>d.trim()).filter(Boolean),t.organizer={userId:p("organizer"),permission:p("permission")||"titular"},a.startDate&&a.startDate!==c&&(a.plan={...O(t.type,a.startDate),reserva:a.plan.reserva},a.plan.hitos=a.plan.hitos.map(d=>d.date<$()?{...d,date:$()}:d),t.monthly.until=(a.plan.hitos.slice(-1)[0]||{}).date)}else if(t.step===2)e.querySelectorAll("[data-pkg]").forEach(u=>{const p=t.packages[Number(u.dataset.pkg)];u.querySelectorAll("[data-k]").forEach(c=>{const d=c.dataset.k;p[d]=["price","thirdPartyCost","hostCoversValue"].includes(d)?y(c.value):c.value.trim()})});else if(t.step===3){const u=a.plan;if(u.reserva){const c=y((s=e.querySelector("[data-res-val]"))==null?void 0:s.value),d=y((i=e.querySelector("[data-res-days]"))==null?void 0:i.value)||7;u.reserva=u.reserva.pct?{pct:c,dueDays:d}:{amount:c,dueDays:d}}e.querySelectorAll("[data-hito]").forEach(c=>{const d=u.hitos[Number(c.dataset.hito)];d.label=c.querySelector('[data-h="label"]').value.trim()||d.label,d.date=c.querySelector('[data-h="date"]').value,d.pct=y(c.querySelector('[data-h="pct"]').value)}),u.minAbono=y((l=e.querySelector("[data-minabono]"))==null?void 0:l.value),e.querySelectorAll("[data-tier]").forEach(c=>{const d=a.cancellationTiers[Number(c.dataset.tier)];d.minDays=y(c.querySelector('[data-t="minDays"]').value),d.pct=y(c.querySelector('[data-t="pct"]').value)});const p=e.querySelector('input[name="vis"]:checked');p&&(a.hostVisibility=p.value),e.querySelectorAll("[data-text]").forEach(c=>{a[c.dataset.text]=c.value.trim()}),t.monthly.n=y((n=e.querySelector("[data-gen-n]"))==null?void 0:n.value)||t.monthly.n,t.monthly.until=((r=e.querySelector("[data-gen-until]"))==null?void 0:r.value)||t.monthly.until}}function V(){const e=t.event;if(t.step===0)return t.type?[]:["Elige una plantilla."];if(t.step===1){const s=[];return e.title||s.push("Escribe el título del evento."),e.hostDisplayName||s.push("Escribe el nombre del anfitrión."),e.destination||s.push("Escribe el destino."),e.startDate||s.push("Elige la fecha de salida."),e.startDate&&e.endDate&&e.endDate<e.startDate&&s.push("La fecha de regreso no puede ser antes de la salida."),e.rsvpDeadline&&e.startDate&&e.rsvpDeadline>e.startDate&&s.push("La fecha para responder debe ser antes del viaje."),e.capacity>0||s.push("Escribe el cupo del evento."),s}if(t.step===2)return q({plan:{hitos:[{pct:100,date:"2000-01-01"}]},packages:t.packages,startDate:null}).concat(t.packages.some(s=>!s.name)?["Cada paquete necesita un nombre."]:[]);const a=q({plan:e.plan,packages:t.packages,startDate:e.startDate,endDate:e.endDate,cancellationTiers:e.cancellationTiers});return(w(e.inviteText)||w(e.reminderText))&&a.push("Los textos de invitación y recordatorio no pueden llevar montos."),(!String(e.inviteText).includes("{enlace}")||!String(e.reminderText).includes("{enlace}"))&&a.push("Los textos deben incluir {enlace} para que cada familia reciba el suyo."),a}function h(e,a=0){e.querySelectorAll(".ev-wsteps li").forEach((i,l)=>{i.classList.toggle("is-done",l<t.step),i.classList.toggle("is-current",l===t.step)});const s=e.querySelector("#ev-wiz-body");s.innerHTML=`<div class="ev-wpane ${a>0?"from-right":a<0?"from-left":""}">${[ee,ae,te,se][t.step]()}</div>`,e.querySelector("#ev-wiz-title").textContent=`Paso ${t.step+1} de 4 · ${k[t.step]}`,e.querySelector("#ev-wiz-sum").innerHTML=z(),e.querySelector("[data-back]").hidden=t.step===0,e.querySelector("[data-next]").hidden=t.step===3,e.querySelector("#ev-wiz-final").hidden=t.step!==3,I(s),ne(e)}function ne(e){var s,i,l;const a=e.querySelector("#ev-wiz-body");a.querySelectorAll("[data-tpl]").forEach(n=>n.addEventListener("click",()=>{if(t.type!==n.dataset.tpl){const r=f;t=P(n.dataset.tpl),f=r}t.step=1,h(e,1),window.scrollTo({top:0,behavior:"smooth"})})),a.querySelectorAll("[data-cover]").forEach(n=>n.addEventListener("click",()=>{b(e);const r=t.packages[Number(n.closest("[data-pkg]").dataset.pkg)];r.hostCoversType=n.dataset.cover,r.hostCoversType==="pct"&&!(r.hostCoversValue>0&&r.hostCoversValue<=100)&&(r.hostCoversValue=100),h(e)})),a.querySelectorAll('[data-k="price"], [data-k="thirdPartyCost"], [data-k="hostCoversValue"]').forEach(n=>n.addEventListener("change",()=>{b(e),h(e)})),a.querySelectorAll('[data-k="name"], [data-k="hostCoversLabel"]').forEach(n=>n.addEventListener("change",()=>{b(e),e.querySelector("#ev-wiz-sum").innerHTML=z()})),a.querySelectorAll("[data-remove-pkg]").forEach(n=>n.addEventListener("click",()=>{b(e),t.packages.splice(Number(n.dataset.removePkg),1),h(e)})),(s=a.querySelector("#ev-add-pkg"))==null||s.addEventListener("click",()=>{b(e),t.packages.push({name:"Paquete nuevo",audience:"adulto",price:1e6,thirdPartyCost:88e4,hostCoversType:"none",hostCoversValue:0,hostCoversLabel:"",status:"activo"}),h(e)}),a.querySelectorAll("[data-res]").forEach(n=>n.addEventListener("click",()=>{b(e);const r=n.dataset.res;t.event.plan.reserva=r==="none"?null:r==="pct"?{pct:20,dueDays:10}:{amount:3e5,dueDays:7},h(e)})),(i=a.querySelector("#ev-gen"))==null||i.addEventListener("click",()=>{if(b(e),!t.monthly.until||!(t.monthly.n>=1&&t.monthly.n<=24)){C(a.querySelector(".ev-gen")),_("Indica entre 1 y 24 pagos y la fecha del último.","error");return}t.event.plan.hitos=U({n:t.monthly.n,until:t.monthly.until}),h(e)}),a.querySelectorAll("[data-remove-hito]").forEach(n=>n.addEventListener("click",()=>{b(e),t.event.plan.hitos.splice(Number(n.dataset.removeHito),1),h(e)})),(l=a.querySelector("#ev-add-hito"))==null||l.addEventListener("click",()=>{b(e);const n=t.event.plan.hitos,r=n[n.length-1];n.push({key:`hito${n.length+1}`,label:`Meta ${n.length+1}`,date:r?S(r.date,30):$(),pct:100}),h(e)}),a.querySelectorAll('input[name="vis"]').forEach(n=>n.addEventListener("change",()=>{b(e),h(e)})),a.querySelectorAll("[data-text]").forEach(n=>n.addEventListener("change",()=>{b(e),h(e)})),a.querySelectorAll(".ev-amount__box input").forEach(n=>n.addEventListener("input",()=>{const r=y(n.value);n.value=r?r.toLocaleString("es-CO"):n.value===""?"":"0"}))}async function L(e,a,s){b(e);const i=V();if(i.length){C(s),_(i[0],"error");return}const l=t.event;if(await W({title:a?"Publicar el evento":"Guardar como borrador",message:a?`<p><strong>${o(l.title)}</strong> quedará <strong>abierto</strong>: ya se podrán crear invitaciones, confirmar y pagar. El plan de la cuenta del anfitrión arranca hoy.</p><p class="cst-modal__note">El código de origen no se podrá cambiar después.</p>`:`<p>Se guarda <strong>${o(l.title)}</strong> como borrador. Nadie lo ve hasta que lo publiques.</p>`,confirmLabel:a?"Publicar":"Guardar borrador",cancelLabel:"Revisar"})){D(s,!0);try{const r={...l,status:a?"abierto":"borrador",organizers:t.organizer.userId?[{userId:/^\d+$/.test(t.organizer.userId)?Number(t.organizer.userId):t.organizer.userId,permission:t.organizer.permission}]:[]},u=t.packages.map((c,d)=>({...c,price:Number(c.price)||0,thirdPartyCost:Number(c.thirdPartyCost)||0,hostCoversValue:Number(c.hostCoversValue)||0,sortOrder:d+1})),p=await R.createEvent({event:r,packages:u,hostAccountName:t.hostAccountName});_(a?`Evento publicado: ${p.title}.`:`Borrador guardado: ${p.title}.`,"success"),window.location.hash=`#/admin/events/${p.id}`}catch(r){_(r.message||"No se pudo crear el evento.","error"),D(s,!1)}}}const ve={async render(){t=P(null);try{f=(await j.getAll()).filter(e=>["event","evento"].includes(e.role)&&e.status!=="inactive")}catch{f=[]}return`
      <div class="evp">
        <div class="page-header ev-head">
          <div class="ev-head__text">
            <a class="ev-back" href="#/admin/events">${v("arrowLeft")}Eventos</a>
            <h1 class="page-title">Nuevo evento</h1>
            <p class="page-subtitle">Parte de una plantilla: todo se puede ajustar antes de publicar.</p>
          </div>
        </div>
        <section class="ev-grid ev-grid--wizard">
          <div class="panel ev-wizard">
            <ol class="ev-wsteps ev-wsteps--four" aria-hidden="true">${k.map((e,a)=>`<li><span>${a+1}</span>${o(e)}</li>`).join("")}</ol>
            <h2 class="panel__title ev-wizard__title" id="ev-wiz-title"></h2>
            <div class="ev-wbody ev-wbody--page" id="ev-wiz-body"></div>
            <div class="ev-modal__foot">
              <button type="button" class="btn btn--ghost" data-back>${v("arrowLeft")}Atrás</button>
              <button type="button" class="btn btn--primary" data-next>Siguiente${v("arrowRight")}</button>
              <div class="ev-wizard__final" id="ev-wiz-final" hidden>
                <button type="button" class="btn btn--ghost" id="ev-save-draft">Guardar borrador</button>
                <button type="button" class="btn btn--primary" id="ev-publish">${v("send")}Publicar evento</button>
              </div>
            </div>
          </div>
          <aside class="panel ev-wizard-sum">
            <div class="panel__header"><h2 class="panel__title">Resumen</h2></div>
            <div id="ev-wiz-sum"></div>
          </aside>
        </section>
      </div>`},async afterRender(){const e=document.querySelector(".evp");h(e),e.querySelector("[data-next]").addEventListener("click",a=>{if(t.step>=k.length-1)return;b(e);const s=V();if(s.length){C(a.currentTarget),_(s[0],"error");return}t.step+=1,h(e,1),window.scrollTo({top:0,behavior:"smooth"})}),e.querySelector("[data-back]").addEventListener("click",()=>{b(e),t.step=Math.max(0,t.step-1),h(e,-1)}),e.querySelector("#ev-save-draft").addEventListener("click",a=>L(e,!1,a.currentTarget)),e.querySelector("#ev-publish").addEventListener("click",a=>L(e,!0,a.currentTarget))}};Q({"#/admin/events/new":{version:1,title:"Nuevo evento",intro:{que:"El asistente para crear una boda, una promoción de colegio o un viaje de empresa.",para:"Dejar listo el evento con sus paquetes, quién paga qué y el plan de pagos, sin empezar de cero.",como:"Elige la plantilla, completa los datos, ajusta paquetes y coberturas, y revisa el plan. Guarda un borrador o publícalo."},steps:[{sel:".ev-wsteps",title:"Cuatro pasos",text:"Plantilla, datos, paquetes y plan. Puedes volver atrás sin perder lo escrito."},{sel:"#ev-wiz-body",title:"El paso actual",text:"Cada plantilla trae paquetes, coberturas, metas, tramos de cancelación y textos listos para ajustar."},{sel:".ev-wizard-sum",title:"Resumen",text:"Lo que llevas del evento, siempre a la vista.",optional:"en el celular el resumen va al final"}]}});export{ve as AdminEventNewView};

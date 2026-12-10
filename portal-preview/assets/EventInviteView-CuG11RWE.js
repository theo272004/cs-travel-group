import{e as p,s as y,aS as F,aT as k,ac as C,a1 as S,aP as B,a5 as D,ae as R,ab as O}from"./index-CIoCc3HP.js";import{s as A}from"./feedback-D8MccAI0.js";import{v as V,w as G,x as Q,y as U,p as L,B as J,e as f,a as W,Y as X,Z as j,s as $,V as I,I as Y,o as Z,d as K}from"./EventKit-DnG2gsLU.js";import"./csv-O1YX-rHC.js";import"./StatusBadge-DVU-j1Es.js";import"./ConfirmDialog-Budl7xlM.js";import"./Drawer-sRguWB-g.js";const ee=/^[^\s@]+@[^\s@]+\.[^\s@]+$/,x={boda:`Familia Rojas Díaz; 4; 300 123 4567
Tía Carmen Suárez; 1; 311 765 4321`,promocion:`Juan Pérez; 11A; Marta Díaz; 300 123 4567
Ana Gómez; 11B; Luis Gómez; 311 765 4321`,empresa:`Carlos Ruiz; carlos@empresa.com; Comercial
Diana Mora; diana@empresa.com; Operaciones`,otro:"Camila Rey; 1; 300 123 4567"};function E(a,t){t.forEach(e=>{e.errors=[],String(e.name||"").trim()||e.errors.push("Falta el nombre."),a==="empresa"?e.email?ee.test(e.email)||e.errors.push("El correo no es válido."):e.errors.push("Falta el correo."):!e.phoneRaw&&!e.phone?e.errors.push("Falta el celular."):e.phone||e.errors.push("El celular debe tener 10 dígitos y empezar por 3."),e.seats>=1&&e.seats<=20||e.errors.push("Los cupos deben estar entre 1 y 20.")});const s=new Map;return t.forEach((e,n)=>{[e.name&&`n:${e.name.trim().toLowerCase()}`,e.phone&&`p:${e.phone}`,e.email&&`e:${e.email}`].filter(Boolean).forEach(d=>{s.has(d)?e.errors.push(`Repetida con la fila ${s.get(d)+1}.`):s.set(d,n)})}),t}let q=null,v=[];function ae(a,t,s){return`
    <div class="ev-invite-tabs" role="tablist" aria-label="Cómo invitar">
      ${[{key:"lista",icon:"list",title:"Pegar una lista",text:"Copia las filas de Excel o de tus notas."},{key:"una",icon:"plus",title:"Agregar una por una",text:"Un formulario corto para cada invitación."},{key:"cola",icon:"send",title:"Cola de envío",text:`Enviadas ${s} de ${s+t}`}].map(n=>`
        <button type="button" class="ev-invite-tab ${a===n.key?"is-active":""}" role="tab" aria-selected="${a===n.key}" data-tab="${p(n.key)}">
          <span class="ev-invite-tab__ico">${f(n.icon)}</span>
          <span><strong>${p(n.title)}</strong><small>${p(n.text)}</small></span>
        </button>`).join("")}
    </div>`}function P(a){const t=D(a.event.type);return`
    <section class="panel ev-invite-pane">
      <div class="panel__header">
        <h2 class="panel__title">Pegar una lista</h2>
        <span class="muted ev-small">Una línea por invitación: ${p(t.pasteColumns.map(s=>s.label.toLowerCase()).join(", "))}</span>
      </div>
      <textarea class="form__input ev-paste" id="ev-paste" rows="6" placeholder="${p(x[a.event.type]||x.otro)}"></textarea>
      <div class="ev-invite-actions">
        <span class="muted ev-small">Separa las columnas con tabulador, punto y coma o coma. El celular y el correo se reconocen solos.</span>
        <button type="button" class="btn btn--primary" id="ev-paste-check">${f("checkCircle")}Revisar lista</button>
      </div>
      <div id="ev-paste-preview"></div>
    </section>`}function te(a){if(!v.length)return"";const t=a.event.type,s=R(t),e=v.filter(d=>!d.errors.length).length,n=t==="empresa"?[["name","Nombre"],["email","Correo"],["group","Área"]]:t==="promocion"?[["name","Estudiante"],["group","Curso"],["contactName","Acudiente"],["phone","Celular"]]:[["name",s.cuenta],["seats","Cupos"],["phone","Celular"]];return`
    <div class="ev-preview">
      <div class="ev-preview__head">
        <strong>${L(v.length,"fila")} · <span class="${e===v.length?"ev-ok":""}">${e} listas</span>${v.length-e?` · <span class="ev-late">${v.length-e} por corregir</span>`:""}</strong>
        <small>Corrige aquí mismo lo que esté en rojo.</small>
      </div>
      <div class="table-wrapper">
        <table class="data-table ev-table ev-preview__table">
          <thead><tr><th>#</th>${n.map(([,d])=>`<th>${p(d)}</th>`).join("")}<th>Estado</th><th><span class="sr-only">Quitar</span></th></tr></thead>
          <tbody>
            ${v.map((d,h)=>`
              <tr class="${d.errors.length?"has-error":""}" data-row="${h}">
                <td class="ev-muted">${h+1}</td>
                ${n.map(([r])=>`<td><input class="form__input ev-cell" data-key="${p(r)}" value="${p(r==="phone"?d.phone||d.phoneRaw||"":d[r]??"")}" ${r==="seats"?'inputmode="numeric"':""} aria-label="${p(r)} fila ${h+1}" /></td>`).join("")}
                <td class="ev-preview__state">${d.errors.length?`<span class="ev-late">${p(d.errors[0])}</span>`:`<span class="ev-ok">${f("check")} Lista</span>`}</td>
                <td><button type="button" class="btn btn--ghost btn--sm ev-icon-btn" data-remove="${h}" aria-label="Quitar fila ${h+1}">${f("x")}</button></td>
              </tr>`).join("")}
          </tbody>
        </table>
      </div>
      <div class="ev-invite-actions">
        <button type="button" class="btn btn--ghost" id="ev-paste-clear">Borrar la lista</button>
        <button type="button" class="btn btn--primary" id="ev-paste-create" ${e?"":"disabled"}>${f("plus")}Crear ${L(e,"invitación","invitaciones")}</button>
      </div>
    </div>`}function T(a){const t=a.event.type,s=R(t);return`
    <section class="panel ev-invite-pane">
      <div class="panel__header"><h2 class="panel__title">Agregar una por una</h2></div>
      <form class="form form--grid ev-one" id="ev-one" novalidate>
        <div class="form__group"><label class="form__label" for="ev-one-name">${p(t==="boda"?"Invitación (familia o persona)":t==="promocion"?"Estudiante":"Nombre")}</label><input class="form__input" id="ev-one-name" name="name" required /></div>
        ${t!=="boda"&&t!=="otro"?`<div class="form__group"><label class="form__label" for="ev-one-group">${p(s.grupo)}</label><input class="form__input" id="ev-one-group" name="group" /></div>`:""}
        ${t==="promocion"?'<div class="form__group"><label class="form__label" for="ev-one-contact">Acudiente</label><input class="form__input" id="ev-one-contact" name="contactName" /></div>':""}
        ${t==="empresa"?'<div class="form__group"><label class="form__label" for="ev-one-email">Correo</label><input class="form__input" id="ev-one-email" name="email" type="email" /></div>':'<div class="form__group"><label class="form__label" for="ev-one-phone">Celular</label><input class="form__input" id="ev-one-phone" name="phone" inputmode="tel" placeholder="300 123 4567" /></div>'}
        ${t==="boda"||t==="otro"?'<div class="form__group"><label class="form__label" for="ev-one-seats">Cupos</label><input class="form__input" id="ev-one-seats" name="seats" inputmode="numeric" value="2" /></div>':""}
        <div class="form__actions form__group--full"><button type="submit" class="btn btn--primary">${f("plus")}Crear invitación</button></div>
      </form>
    </section>`}function H(a){return a.accounts.filter(t=>t.kind!=="anfitrion"&&["sin_enviar","enviada"].includes(t.rsvp)).sort((t,s)=>t.rsvp===s.rsvp?String(t.createdAt).localeCompare(String(s.createdAt)):t.rsvp==="sin_enviar"?-1:1)}function N(a){const t=H(a),s=t.find(n=>n.rsvp==="sin_enviar")||t[0],e=s?S.messageFor(a.event,s,"invite",j()).text:"";return`
    <section class="ev-grid ev-grid--main ev-invite-pane">
      <article class="panel">
        <div class="panel__header"><h2 class="panel__title">Cola de envío</h2><span class="muted ev-small">Toca «Enviar» y vuelve aquí: se resalta la siguiente</span></div>
        ${t.length?`
          <ul class="ev-queue ev-rows">
            ${t.map(n=>`
              <li class="ev-queue__row ${s&&C(n.id,s.id)?"is-next":""}" data-id="${p(n.id)}">
                <span class="ev-queue__name"><strong>${p(n.displayName)}</strong><small>${p(Y(n)||n.contactPhone||n.contactEmail||"")}${n.inviteSentAt?` · enviada ${p(Z(n.inviteSentAt))}`:""}</small></span>
                ${I(n.rsvp)}
                <div class="row-actions">
                  <button type="button" class="btn btn--ghost btn--sm" data-copy="${p(n.id)}">${f("link")}Copiar enlace</button>
                  <button type="button" class="btn btn--sm ${n.rsvp==="sin_enviar"?"btn--primary":"ev-act-soft"}" data-send="${p(n.id)}">${f("send")}${n.rsvp==="sin_enviar"?"Enviar":"Reenviar"}</button>
                </div>
              </li>`).join("")}
          </ul>`:K("No hay invitaciones por enviar","Las nuevas aparecen aquí apenas las crees.")}
      </article>
      <article class="panel ev-message">
        <div class="panel__header"><h2 class="panel__title">Así llega el mensaje</h2></div>
        <div class="ev-bubble">${p(e||"Crea una invitación para ver el mensaje.").replace(/\n/g,"<br>")}</div>
        <p class="ev-note">${f("lock")}El mensaje nunca lleva montos. Cada familia recibe su enlace personal, sin usuario ni contraseña. Si quieres cambiar el texto, pídeselo a tu asesor de CS Travel Group.</p>
      </article>
    </section>`}const ve={async render(a){q=await Q(a);const{user:t,events:s,data:e}=q;if(!e)return U(t);const{event:n}=e,d=e.view.can&&e.view.can.invite,h=H(e),r=e.accounts.filter(i=>i.kind!=="anfitrion"&&i.rsvp!=="sin_enviar").length,o=["lista","una","cola"].includes(a.query.tab)?a.query.tab:h.some(i=>i.rsvp==="sin_enviar")?"cola":"lista";return v=[],`
      <div class="evp">
        <div class="page-header ev-head">
          <div class="ev-head__text">
            <h1 class="page-title">Invitar</h1>
            <p class="page-subtitle">${p(n.title)} · ${L(e.summary.invitations.total,"invitación","invitaciones")} creadas</p>
          </div>
          <div class="page-header__actions ev-head__actions">${J(s,n,"#/event/invite")}</div>
        </div>
        ${d?`
          ${ae(o,h.filter(i=>i.rsvp==="sin_enviar").length,r)}
          <div id="ev-invite-pane" data-tab="${p(o)}">${o==="lista"?P(e):o==="una"?T(e):N(e)}</div>
        `:`<section class="panel ev-empty-panel"><span class="ev-empty-panel__icon">${f("lock")}</span><h2 class="panel__title">Tu permiso es de solo lectura</h2><p class="muted">Invitar lo hacen el titular del evento y sus colaboradores.</p></section>`}
      </div>`},async afterRender(){const{data:a}=q||{};if(!a)return;const t=document.querySelector(".evp");if(V(t),G(a),!(a.view.can&&a.view.can.invite))return;const s=t.querySelector("#ev-invite-pane"),e=["lista","una","cola"],n=r=>{var i;const o=e.indexOf(r)-e.indexOf(s.dataset.tab);s.dataset.tab=r,s.innerHTML=r==="lista"?P(a):r==="una"?T(a):N(a),(i=s.firstElementChild)==null||i.classList.add(o>=0?"ev-slide-right":"ev-slide-left"),t.querySelectorAll("[data-tab]").forEach(l=>{l.classList.contains("ev-invite-tab")&&(l.classList.toggle("is-active",l.dataset.tab===r),l.setAttribute("aria-selected",String(l.dataset.tab===r)))}),W({tab:r}),h(r)};t.querySelectorAll(".ev-invite-tab").forEach(r=>r.addEventListener("click",()=>n(r.dataset.tab)));const d=async(r,o)=>{$(o,!0);try{const i=await S.createInvitations(a.event.id,r);y(`${L(i.length,"invitación creada","invitaciones creadas")}. Ahora envíalas desde la cola.`,"success"),window.location.hash=`#/event/invite?e=${a.event.id}&tab=cola`}catch(i){y(i.message||"No se pudieron crear las invitaciones.","error"),$(o,!1)}},h=r=>{if(r==="lista"){const o=s.querySelector("#ev-paste-preview"),i=()=>{var l,b;o.innerHTML=te(a),o.querySelectorAll(".ev-cell").forEach(u=>u.addEventListener("change",()=>{const c=Number(u.closest("tr").dataset.row),m=u.dataset.key,g=u.value.trim();m==="phone"?(v[c].phoneRaw=g,v[c].phone=k(g)):m==="seats"?v[c].seats=Number(g)||0:m==="email"?v[c].email=g.toLowerCase():v[c][m]=g,m==="name"&&a.event.type!=="promocion"&&(v[c].contactName=g),E(a.event.type,v),i()})),o.querySelectorAll("[data-remove]").forEach(u=>u.addEventListener("click",()=>{v.splice(Number(u.dataset.remove),1),E(a.event.type,v),i()})),(l=o.querySelector("#ev-paste-clear"))==null||l.addEventListener("click",()=>{v=[],s.querySelector("#ev-paste").value="",i()}),(b=o.querySelector("#ev-paste-create"))==null||b.addEventListener("click",u=>d(v.filter(c=>!c.errors.length),u.currentTarget))};s.querySelector("#ev-paste-check").addEventListener("click",l=>{const b=s.querySelector("#ev-paste").value;if(!b.trim()){A(s.querySelector("#ev-paste")),y("Pega al menos una línea.","error");return}const u=c=>c.raw.split(/[	;|,]/).map(m=>m.trim()).find(m=>/d{7,}/.test(m.replace(/[s-]/g,"")))||"";v=F(a.event.type,b).map(c=>({...c,phoneRaw:c.phone||u(c)})),E(a.event.type,v),i(),l.currentTarget.blur()}),i()}else if(r==="una"){const o=s.querySelector("#ev-one");o.addEventListener("submit",i=>{i.preventDefault();const l=new FormData(o),b=String(l.get("name")||"").trim(),u={name:b,group:String(l.get("group")||"").trim(),contactName:String(l.get("contactName")||"").trim()||b,phoneRaw:String(l.get("phone")||"").trim(),phone:k(l.get("phone")),email:String(l.get("email")||"").trim().toLowerCase()||null,seats:Number(l.get("seats")||1)};if(E(a.event.type,[u]),u.errors.length){A(o.querySelector('button[type="submit"]')),y(u.errors[0],"error");return}d([u],o.querySelector('button[type="submit"]'))})}else s.firstElementChild.addEventListener("click",async o=>{const i=o.target.closest("[data-send]"),l=o.target.closest("[data-copy]");if(l){const c=a.accounts.find(m=>C(m.id,l.dataset.copy));X(c,l);return}if(!i)return;const b=a.accounts.find(c=>C(c.id,i.dataset.send)),{href:u}=S.messageFor(a.event,b,"invite",j());window.open(u,"_blank","noopener,noreferrer"),$(i,!0);try{const c=await S.markInvitationSent(b.id,{channel:"whatsapp"});Object.assign(b,c);const m=i.closest(".ev-queue__row");m.classList.remove("is-next"),m.classList.add("is-sent"),m.querySelector(".badge").outerHTML=I(b.rsvp),i.classList.remove("btn--primary"),i.classList.add("ev-act-soft"),i.innerHTML=`${f("check")}Enviada`;const g=[...s.querySelectorAll(".ev-queue__row")].find(_=>!_.classList.contains("is-sent")&&_.querySelector("[data-send].btn--primary"));g&&(g.classList.add("is-next"),g.scrollIntoView({behavior:"smooth",block:"nearest"}));const w=t.querySelector('.ev-invite-tab[data-tab="cola"] small'),z=a.accounts.filter(_=>_.kind!=="anfitrion").length,M=a.accounts.filter(_=>_.kind!=="anfitrion"&&_.rsvp!=="sin_enviar").length;w&&(w.textContent=`Enviadas ${M} de ${z}`),y(`Invitación a ${b.displayName} registrada como ${B.enviada.toLowerCase()}.`,"success")}catch(c){y(c.message||"No se pudo registrar el envío.","error")}finally{$(i,!1)}})};h(s.dataset.tab)}};O({"#/event/invite":{version:1,title:"Invitar",intro:{que:"Donde creas las invitaciones de tu evento y se las mandas a cada familia por WhatsApp.",para:"Cargar a todos los invitados de una vez y enviarles su enlace personal sin copiar y pegar a mano.",como:"Pega tu lista (o agrega una por una), revisa lo que esté en rojo y crea las invitaciones. Luego ve a la cola y toca «Enviar» en cada una."},steps:[{sel:".ev-invite-tabs",title:"Tres caminos",text:"Pegar una lista, agregar una por una o enviar las que están en cola."},{sel:"#ev-invite-pane",title:"Tu lista",text:"En «Pegar una lista» cada línea es una invitación. La vista previa marca en rojo el celular o el correo que no sirve y las filas repetidas."}]}});export{ve as EventInviteView};

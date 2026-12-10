import{a1 as k,e as t,aU as O,a5 as K,aN as X,_ as F,ad as P,a7 as V,ac as ee,Y as ae,s as b,i as U,aV as B,aR as te}from"./index-CIoCc3HP.js";import{p as z,a as se}from"./payLink-D1tvtBC5.js";import{s as D}from"./feedback-D8MccAI0.js";import{c as G}from"./ConfirmDialog-Budl7xlM.js";import{e as p,T as ne,f as oe,h as Q,n as I,A as C,m as $,_ as re,$ as ie,W as ce,p as W,L as A,s as _,Z as le,P as de}from"./EventKit-DnG2gsLU.js";import"./csv-O1YX-rHC.js";import"./StatusBadge-DVU-j1Es.js";import"./Drawer-sRguWB-g.js";let N=null;const pe=e=>({id:null,role:"invitado",accessCode:e});function ue(e){const{event:a}=e,n=K(a.type),r=a.startDate?X(F(),a.startDate):null,c=a.advisor||{},h=String(c.phone||"").replace(/\D/g,"");return`
    <aside class="eg-cover">
     <div class="eg-cover__in">
      <span class="eg-cover__kicker">${p(ne[a.type]||"calendar")}${t(n.label)} · te invita ${t(a.hostDisplayName||e.hostName)}</span>
      <h1 class="eg-cover__title">${t(a.title)}</h1>
      <div class="eg-cover__chips">
        <span>${p("calendar")}${t(oe(a.startDate,a.endDate))}</span>
        <span>${p("pin")}${t(a.destination||"")}</span>
      </div>
      ${r!=null&&r>0?`
        <div class="eg-count" aria-label="${t(Q(a))}">
          <strong>${r}</strong><span>${r===1?"día":"días"} para el viaje</span>
        </div>`:`<div class="eg-count eg-count--text"><span>${t(Q(a))}</span></div>`}
      ${(a.includes||[]).length?`
        <div class="eg-includes">
          <span class="eg-cover__label">Qué incluye</span>
          <ul>${a.includes.map(o=>`<li>${p("check")}${t(o)}</li>`).join("")}</ul>
        </div>`:""}
      <div class="eg-cover__advisor">
        <span class="eg-cover__avatar">${t(I(c.name||"CS Travel Group"))}</span>
        <span><small>Tu asesor de CS Travel Group</small><strong>${t(c.name||"Equipo CS Travel Group")}</strong></span>
        ${h?`<a class="eg-cover__wa" href="https://wa.me/${t(h)}?text=${encodeURIComponent(`Hola, ${C(c.name)}. Te escribo por el viaje «${a.title}» (${e.account.displayName}).`)}" target="_blank" rel="noopener noreferrer">${p("message")}Escribir</a>`:""}
      </div>
     </div>
    </aside>`}function me(e){const{account:a,guests:n,packages:r,event:c}=e,h=Math.max(1,Number(a.seatsAllowed)||1),o=n.filter(u=>u.status!=="cancelado"),v=[...new Set(r.map(u=>u.audience))],S=c.status!=="abierto"||c.rsvpDeadline&&F()>c.rsvpDeadline,w=o.length?o.map(u=>`
        <label class="eg-person">
          <input type="checkbox" data-guest="${t(u.id)}" checked />
          <span class="eg-person__avatar">${t(I(P(u)))}</span>
          <span><strong>${t(P(u))}</strong><small>${t(V[u.audience]||u.audience)}</small></span>
          <em class="eg-person__yes">Va</em>
        </label>`).join(""):Array.from({length:h},(u,d)=>`
        <div class="eg-newperson">
          <span class="eg-newperson__n">${d+1}</span>
          <input class="form__input" data-first="${d}" placeholder="Nombre" aria-label="Nombre de la persona ${d+1}" ${d===0?`value="${t(C(a.contactName))}"`:""} />
          <input class="form__input" data-last="${d}" placeholder="Apellido" aria-label="Apellido de la persona ${d+1}" ${d===0?`value="${t(String(a.contactName||"").split(/\s+/).slice(1).join(" "))}"`:""} />
          ${v.length>1?`
            <select class="form__input" data-aud="${d}" aria-label="Tipo de persona ${d+1}">
              ${v.map(s=>`<option value="${t(s)}">${t(V[s]||s)}${s==="nino"?" (2 a 11 años)":""}</option>`).join("")}
            </select>`:""}
        </div>`).join(""),T=r.some(u=>u.audience==="acompanante"),g=o.length&&T?Math.max(0,h-o.length):0,x=Array.from({length:g},(u,d)=>`
        <div class="eg-newperson">
          <span class="eg-newperson__n">+</span>
          <input class="form__input" data-comp-first="${d}" placeholder="Nombre del acompañante (opcional)" aria-label="Nombre del acompañante ${d+1}" />
          <input class="form__input" data-comp-last="${d}" placeholder="Apellido" aria-label="Apellido del acompañante ${d+1}" />
        </div>`).join("");return`
    <div class="eg-step">
      <span class="eg-kicker">Hola, ${t(C(a.contactName||a.displayName))}</span>
      <h2 class="eg-title">¿Vienes al viaje?</h2>
      <p class="eg-lead">${o.length?"Marca quién va.":`Tu invitación tiene ${W(h,"cupo")}. Escribe el nombre de cada persona que viaja; deja en blanco los cupos que no uses.`}</p>
      ${S?`<p class="eg-note">${p("info")}La fecha para responder ya pasó. Escríbele a tu asesor de CS Travel Group.</p>`:`
        <div class="eg-people">${w}${x}</div>
        <label class="eg-consent">
          <input type="checkbox" id="eg-consent" />
          <span>Autorizo a CS Travel Group a tratar estos datos para gestionar el viaje, y confirmo que puedo compartir los de las personas que registro. <a href="/privacidad/" target="_blank" rel="noopener">Ver política</a>.</span>
        </label>
        <div class="eg-actions">
          <button type="button" class="eg-btn eg-btn--gold" id="eg-confirm">Confirmar asistencia${p("arrowRight")}</button>
          <button type="button" class="eg-btn eg-btn--ghost" id="eg-decline">No podré asistir</button>
        </div>
        ${c.rsvpDeadline?`<p class="eg-hint">${p("clock")}Puedes responder hasta el ${t(A(c.rsvpDeadline))}.</p>`:""}`}
    </div>`}function ge(e,a){var r;const n=a.event.hostDisplayName||a.hostName;switch(e.status){case"atrasado":return{tone:"late",icon:"alert",title:`Tienes ${$(e.exigible)} pendientes`,text:`Tu meta del ${A((r=e.oldestUnmet)==null?void 0:r.date)} ya pasó. Ponte al día cuando puedas.`};case"por_vencer":return{tone:"soon",icon:"clock",title:`Te faltan ${$(e.next.target-e.pagado)} para el ${A(e.next.date)}`,text:`Es tu meta «${e.next.label}». Puedes abonar desde ${$(e.payment.min)}.`};case"pagado":return{tone:"ok",icon:"checkCircle",title:"¡Pagaste todo tu viaje!",text:"No tienes nada pendiente. Nos vemos en el viaje."};case"cubierto":return{tone:"ok",icon:"gift",title:"Tu viaje está cubierto",text:`${n} cubre todo lo que te toca. No tienes que pagar nada.`};case"saldo_a_favor":return{tone:"ok",icon:"wallet",title:`Tienes ${$(-e.saldo)} a favor`,text:"CS Travel Group te contactará para devolverlo o dejarlo para otro viaje."};case"sin_cargos":return{tone:"ok",icon:"info",title:"Todavía no tienes cargos",text:"Cuando se asigne tu paquete verás aquí tu plan de pagos."};default:return e.next?{tone:"ok",icon:"checkCircle",title:"Vas al día con tus metas",text:`Tu próxima meta es el ${A(e.next.date)}: ${$(e.next.target)} en total (te faltan ${$(e.next.target-e.pagado)}).`}:{tone:"ok",icon:"checkCircle",title:"Vas al día con tus metas",text:`Para completar tu viaje faltan ${$(e.saldo)}.`}}}function ve(e){const{computed:a,event:n,account:r,guests:c,packages:h}=e,o=ge(a,e),v=a.payment||{canPay:!1},S=g=>(h.find(x=>ee(x.id,g))||{}).name||"",w=c.filter(g=>g.status!=="cancelado"&&g.attendance==="si"),T=v.canPay?z({reference:`event:${r.id}`,concept:`${n.title} · ${r.displayName}`,amount:v.suggested}):"";return`
    <div class="eg-step">
      <span class="eg-kicker">Mi cuenta · ${t(r.displayName)}</span>
      <div class="eg-status eg-status--${t(o.tone)}">
        <span class="eg-status__icon">${p(o.icon)}</span>
        <div><h2>${t(o.title)}</h2><p>${t(o.text)}</p></div>
      </div>

      ${v.canPay?`
        <div class="eg-pay">
          <a class="eg-btn eg-btn--gold" id="eg-pay" href="${t(T)}"${se()}>${p("card")}Pagar ${$(v.suggested)}</a>
          <button type="button" class="eg-btn eg-btn--ghost" id="eg-other" aria-expanded="false">Pagar otro valor</button>
        </div>
        <div class="eg-other" id="eg-other-box" hidden>
          <label class="eg-other__label" for="eg-other-input">¿Cuánto quieres abonar? Entre ${$(v.min)} y ${$(v.max)}.</label>
          <div class="eg-other__row">
            <span class="eg-other__box"><span>$</span><input id="eg-other-input" inputmode="numeric" autocomplete="off" placeholder="${v.min.toLocaleString("es-CO")}" /></span>
            <button type="button" class="eg-btn eg-btn--blue" id="eg-other-go">Pagar este valor</button>
          </div>
        </div>
        <div class="eg-links">
          <button type="button" class="eg-link" id="eg-share">${p("link")}Compartir este pago</button>
          ${e.canSimulatePayment?`<button type="button" class="eg-link eg-link--demo" id="eg-simulate" title="Solo existe en el demo">${p("sparkle")}Simular pago aprobado (demo)</button>`:""}
        </div>`:""}

      <section class="eg-section">
        <h3>Así se paga tu viaje</h3>
        ${a.status==="sin_cargos"?'<p class="ev-empty">Sin cargos todavía.</p>':re(a,{hostName:n.hostDisplayName||e.hostName,you:!0})}
      </section>

      ${(a.milestones||[]).length?`<section class="eg-section"><h3>Tus metas</h3>${ie(a)}</section>`:""}

      <section class="eg-section">
        <h3>Quiénes viajan</h3>
        <ul class="eg-travelers">
          ${w.map(g=>`<li><span class="eg-person__avatar">${t(I(P(g)))}</span><span><strong>${t(P(g))}</strong><small>${t(S(g.packageId)||V[g.audience]||"")}</small></span></li>`).join("")||'<li class="ev-empty">Nadie confirmado.</li>'}
        </ul>
      </section>

      <section class="eg-section">
        <h3>Movimientos</h3>
        ${ce(e.lines,{limit:20})}
      </section>
    </div>`}function $e(e){return`
    <div class="eg-step">
      <span class="eg-kicker">Hola, ${t(C(e.account.contactName||e.account.displayName))}</span>
      <div class="eg-status eg-status--muted">
        <span class="eg-status__icon">${p("heart")}</span>
        <div><h2>Gracias por avisarnos</h2><p>Quedó registrado que no podrás asistir. Si cambias de opinión, escríbele a tu asesor de CS Travel Group.</p></div>
      </div>
    </div>`}function he(e){const{event:a}=e,n=a.advisor||{},r=String(n.phone||"").replace(/\D/g,"");return`
    <section class="eg-section eg-mobile-only">
      ${(a.includes||[]).length?`<h3>Qué incluye</h3><ul class="eg-inc-list">${a.includes.map(c=>`<li>${p("check")}${t(c)}</li>`).join("")}</ul>`:""}
      ${r?`<a class="eg-btn eg-btn--ghost eg-advisor-m" href="https://wa.me/${t(r)}?text=${encodeURIComponent(`Hola, ${C(n.name)}. Te escribo por el viaje «${a.title}» (${e.account.displayName}).`)}" target="_blank" rel="noopener noreferrer">${p("message")}Escribir a ${t(C(n.name)||"CS Travel Group")}, tu asesor</a>`:""}
    </section>`}function Y(e){const a=e.account.rsvp==="no_asiste"?$e(e):e.account.rsvp==="confirmada"?ve(e):me(e),n=a.lastIndexOf("</div>");return`${a.slice(0,n)}${he(e)}${a.slice(n)}`}const Te={async render(e){const a=String(e.params.code||"").toUpperCase();let n=await k.getGuestView(a);if(n&&["sin_enviar","enviada"].includes(n.account.rsvp))try{await k.markInvitationViewed(a),n=await k.getGuestView(a)}catch{}return N={code:a,v:n},n?`
      <div class="eg">
        <div class="eg-masthead"><img src="${t(O)}" alt="" /><span><strong>CS Travel Group</strong><small>Viajes de grupo</small></span></div>
        <article class="eg-card">
          ${ue(n)}
          <main class="eg-main" id="eg-main">${Y(n)}</main>
        </article>
        <p class="eg-foot">${p("lock")}Este es tu enlace personal. Solo tú ves esta cuenta.</p>
      </div>`:`
        <div class="eg eg--missing">
          <div class="eg-masthead"><img src="${t(O)}" alt="" /><span><strong>CS Travel Group</strong><small>Viajes de grupo</small></span></div>
          <div class="eg-missing">
            <span class="ev-empty-panel__icon">${p("link")}</span>
            <h1>No encontramos esta invitación</h1>
            <p>Revisa que el enlace esté completo o pídele uno nuevo a quien te invitó.</p>
          </div>
        </div>`},async afterRender(){if(!N||!N.v)return;const e=document.title;document.title=`${N.v.event.title} · CS Travel Group`,window.addEventListener("hashchange",()=>{document.title=e},{once:!0}),Z()}};async function H(){var a;N.v=await k.getGuestView(N.code);const e=document.getElementById("eg-main");e&&(e.innerHTML=Y(N.v),(a=e.firstElementChild)==null||a.classList.add("ev-slide-right"),Z())}function Z(){var w,T,g,x,u,d;const e=document.getElementById("eg-main"),{v:a,code:n}=N;if(!e)return;ae(e);const r=pe(n);(w=e.querySelector("#eg-confirm"))==null||w.addEventListener("click",async s=>{var j;const i=s.currentTarget,f=a.guests.filter(m=>m.status!=="cancelado");let l;if(f.length){if(l=f.map(m=>{var y;return{id:m.id,attendance:(y=e.querySelector(`[data-guest="${m.id}"]`))!=null&&y.checked?"si":"no"}}),!l.some(m=>m.attendance==="si")){D(i),b("Marca al menos a una persona o toca «No podré asistir».","error");return}e.querySelectorAll("[data-comp-first]").forEach(m=>{var E;const y=m.value.trim();if(!y)return;const q=(((E=e.querySelector(`[data-comp-last="${m.dataset.compFirst}"]`))==null?void 0:E.value)||"").trim();l.push({firstName:y,lastName:q,audience:"acompanante",attendance:"si"})})}else{const m=Math.max(1,Number(a.account.seatsAllowed)||1);if(l=Array.from({length:m},(y,q)=>{var E,M,R;return{firstName:(((E=e.querySelector(`[data-first="${q}"]`))==null?void 0:E.value)||"").trim(),lastName:(((M=e.querySelector(`[data-last="${q}"]`))==null?void 0:M.value)||"").trim(),audience:((R=e.querySelector(`[data-aud="${q}"]`))==null?void 0:R.value)||(a.packages[0]?a.packages[0].audience:"adulto"),attendance:"si"}}).filter(y=>y.firstName),!l.length){D(i),b("Escribe el nombre de al menos una persona.","error");return}}if(!((j=e.querySelector("#eg-consent"))!=null&&j.checked)){D(i),b("Marca la autorización de datos para confirmar.","error");return}const L=l.filter(m=>m.attendance==="si").length;if(await G({title:"Confirmar asistencia",message:`<p>Vas a confirmar <strong>${W(L,"persona")}</strong> para «${t(a.event.title)}».</p><p class="cst-modal__note">Después verás cuánto te toca y tu plan de pagos. Para cambios posteriores, escríbele a tu asesor.</p>`,confirmLabel:"Sí, confirmar",cancelLabel:"Revisar"})){_(i,!0);try{await k.confirmAttendance(a.account.id,l,r),b("¡Listo! Tu asistencia quedó confirmada.","success"),await H()}catch(m){b(m.message||"No se pudo confirmar.","error"),_(i,!1)}}}),(T=e.querySelector("#eg-decline"))==null||T.addEventListener("click",async s=>{const i=s.currentTarget;if(await G({title:"¿No podrás asistir?",message:`<p>Le avisaremos a ${t(a.event.hostDisplayName||a.hostName)} que no podrás ir a «${t(a.event.title)}».</p>`,confirmLabel:"Sí, no podré ir",cancelLabel:"Volver"})){_(i,!0);try{await k.declineInvitation(a.account.id,r),await H()}catch(l){b(l.message||"No se pudo registrar tu respuesta.","error"),_(i,!1)}}});const c=e.querySelector("#eg-other"),h=e.querySelector("#eg-other-box"),o=e.querySelector("#eg-other-input");c==null||c.addEventListener("click",()=>{const s=h.hidden;h.hidden=!s,c.setAttribute("aria-expanded",String(s)),s&&setTimeout(()=>o.focus(),40)}),o==null||o.addEventListener("input",()=>{const s=Number(o.value.replace(/\D/g,""))||0;o.value=s?s.toLocaleString("es-CO"):""});const v=()=>Number(((o==null?void 0:o.value)||"").replace(/\D/g,""))||0,S=async(s,i)=>{_(i,!0);try{const{code:f}=await k.startGuestPayment(a.account.accessCode,s);window.location.assign(`/pago?codigo=${encodeURIComponent(f)}`)}catch(f){b(f.message||"No pudimos preparar tu pago. Intenta de nuevo.","error"),_(i,!1)}};U()&&((g=e.querySelector("#eg-pay"))==null||g.addEventListener("click",s=>{s.preventDefault(),S(a.computed.payment.suggested,s.currentTarget)})),(x=e.querySelector("#eg-other-go"))==null||x.addEventListener("click",s=>{const i=v(),f=B(i,a.computed.payment);if(f){D(o.closest(".eg-other__box")),b(f,"error");return}if(U()){S(i,s.currentTarget);return}const l=z({reference:`event:${a.account.id}`,concept:`${a.event.title} · ${a.account.displayName}`,amount:i});l.startsWith("http")?window.open(l,"_blank","noopener,noreferrer"):window.location.hash=l,s.currentTarget.blur()}),(u=e.querySelector("#eg-share"))==null||u.addEventListener("click",s=>{const i=te(a.account.accessCode,le());de(i,"Enlace copiado: quien lo abra puede ver esta cuenta y pagar por ti.",s.currentTarget)}),(d=e.querySelector("#eg-simulate"))==null||d.addEventListener("click",async s=>{const i=s.currentTarget,l=v()||a.computed.payment.suggested,L=B(l,a.computed.payment);if(L){b(L,"error");return}if(await G({title:"Simular pago aprobado",message:`<p>Esto solo existe en el demo: registra un pago aprobado de <strong>${$(l)}</strong> como si viniera de la pasarela.</p>`,confirmLabel:"Simular pago",cancelLabel:"Cancelar"})){_(i,!0);try{await k.simulateDemoPayment(a.account.id,l,r),b(`Pago de ${$(l)} aprobado (simulación).`,"success"),await H()}catch(j){b(j.message||"No se pudo simular el pago.","error"),_(i,!1)}}})}export{Te as EventGuestView};

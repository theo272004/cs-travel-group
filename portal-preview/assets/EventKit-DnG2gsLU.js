import{e as o,a5 as Z,a1 as k,T as W,ac as C,aK as Ae,s as w,ae as qe,aL as je,aM as pe,ad as B,a7 as F,Y as He,a8 as De,f as Ie,_ as P,ag as Pe,aN as ue,a2 as Re,aO as me,aP as he,aQ as se,aR as ze}from"./index-CIoCc3HP.js";import{d as Oe,c as Be}from"./csv-O1YX-rHC.js";import{S as J}from"./StatusBadge-DVU-j1Es.js";import{c as ve}from"./ConfirmDialog-Budl7xlM.js";import{o as Ue,c as G}from"./Drawer-sRguWB-g.js";const Ve={calendar:'<rect x="3" y="4.5" width="18" height="16.5" rx="2"/><path d="M3 9.5h18M8 3v3M16 3v3"/>',users:'<circle cx="9" cy="8" r="3.2"/><path d="M3 19c.6-3.2 3-5 6-5s5.4 1.8 6 5"/><path d="M16 5.2a3 3 0 0 1 0 5.6"/><path d="M18 14.3c1.6.7 2.7 2.3 3 4.7"/>',user:'<circle cx="12" cy="8" r="3.6"/><path d="M5 20c.8-3.6 3.6-6 7-6s6.2 2.4 7 6"/>',userCheck:'<circle cx="9" cy="8" r="3.4"/><path d="M3 20c.7-3.4 3.2-5.6 6-5.6s5.3 2.2 6 5.6"/><path d="m16 11 2 2 4-4"/>',card:'<rect x="2.5" y="5" width="19" height="14" rx="2"/><path d="M2.5 10h19"/><path d="M6.5 15h4"/>',mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',pin:'<path d="M19 10c0 5.5-7 11-7 11s-7-5.5-7-11a7 7 0 0 1 14 0Z"/><circle cx="12" cy="10" r="2.6"/>',plane:'<path d="M17.8 19.2 16 11l3.5-3.5a2.12 2.12 0 0 0-3-3L13 8 4.8 6.2a1 1 0 0 0-.9 1.7l4.6 3-2 2-2.5-.5a1 1 0 0 0-.9 1.6l2.3 2.3 2.3 2.3a1 1 0 0 0 1.6-.9l-.5-2.5 2-2 3 4.6a1 1 0 0 0 1.7-.9z"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',hourglass:'<path d="M6 3h12M6 21h12"/><path d="M7 3c0 5 10 5 10 9s-10 4-10 9"/><path d="M17 3c0 5-10 5-10 9s10 4 10 9"/>',check:'<path d="m5 12.5 4.5 4.5L19 7.5"/>',checkCircle:'<circle cx="12" cy="12" r="9"/><path d="m8 12.5 2.8 2.8L16.5 9.5"/>',x:'<path d="M6 6l12 12M18 6 6 18"/>',xCircle:'<circle cx="12" cy="12" r="9"/><path d="m9 9 6 6M15 9l-6 6"/>',alert:'<path d="M12 3.5 2.5 20h19z"/><path d="M12 10v4.5M12 17.2v.3"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5M12 7.8v.3"/>',bell:'<path d="M15 17h5l-1.4-1.4a2 2 0 0 1-.6-1.4V11a6 6 0 1 0-12 0v3.2a2 2 0 0 1-.6 1.4L4 17h5"/><path d="M10 21a2 2 0 0 0 4 0"/>',search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',arrowRight:'<path d="M5 12h14M13 6l6 6-6 6"/>',arrowLeft:'<path d="M19 12H5M11 6l-6 6 6 6"/>',chevronRight:'<path d="m9 6 6 6-6 6"/>',chevronLeft:'<path d="m15 6-6 6 6 6"/>',download:'<path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/>',gift:'<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13"/><path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5C11 3 12 8 12 8s1-5 4.5-5a2.5 2.5 0 0 1 0 5"/>',wallet:'<path d="M19 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0 0 4h14a2 2 0 0 1 2 2v3h-4a2 2 0 0 0 0 4h4v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5"/>',flag:'<path d="M5 21V4"/><path d="M5 4h11l-2 4 2 4H5"/>',trend:'<polyline points="3 17 9 11 13 15 21 7"/><polyline points="14 7 21 7 21 14"/>',message:'<path d="M20 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20l1.2-4.2A8.5 8.5 0 1 1 20 11.5Z"/><path d="M8.5 10.5h7M8.5 13.5h4.5"/>',send:'<path d="m21 3-7.5 18-3.2-7.3L3 10.5z"/><path d="M21 3 10.3 13.7"/>',copy:'<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4.5A1.5 1.5 0 0 1 3 13.5v-9A1.5 1.5 0 0 1 4.5 3h9A1.5 1.5 0 0 1 15 4.5V5"/>',link:'<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',phone:'<path d="M21 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 1.1 4.2 2 2 0 0 1 3.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L7 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>',edit:'<path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>',receipt:'<path d="M5 3h14v18l-3-2-2 2-2-2-2 2-2-2-3 2z"/><path d="M9 8h6M9 12h6M9 16h3"/>',undo:'<path d="M3 7v6h6"/><path d="M3.5 13A9 9 0 1 0 6 6.3L3 9"/>',ban:'<circle cx="12" cy="12" r="9"/><path d="m5.6 5.6 12.8 12.8"/>',eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',file:'<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><path d="M9 13h6M9 17h4"/>',shield:'<path d="M12 3 4.5 6v6c0 4.6 3.2 7.9 7.5 9 4.3-1.1 7.5-4.4 7.5-9V6z"/><path d="m9 12 2 2 4-4"/>',plus:'<path d="M12 5v14M5 12h14"/>',layers:'<path d="m12 3 9 4.5-9 4.5-9-4.5z"/><path d="m3 16.5 9 4.5 9-4.5"/><path d="m3 12 9 4.5 9-4.5"/>',sparkle:'<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18"/>',refresh:'<path d="M21 12a9 9 0 0 1-15.4 6.4L3 16"/><path d="M3 12a9 9 0 0 1 15.4-6.4L21 8"/><path d="M21 3v5h-5M3 21v-5h5"/>',home:'<path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10v10h13V10"/>',heart:'<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1L12 21l7.7-7.6 1.1-1a5.5 5.5 0 0 0 0-7.8Z"/>',school:'<path d="m12 4 10 5-10 5L2 9z"/><path d="M6 11v5c2 2 10 2 12 0v-5"/><path d="M22 9v6"/>',briefcase:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M3 13h18"/>',grid:'<rect x="3" y="3" width="7.5" height="7.5" rx="1.8"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="1.8"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="1.8"/><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="1.8"/>',list:'<path d="M9 6h12M9 12h12M9 18h12"/><path d="M4 6h.01M4 12h.01M4 18h.01"/>',tag:'<path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8Z"/><circle cx="7.5" cy="7.5" r="1.4"/>',lock:'<rect x="4.5" y="10.5" width="15" height="10" rx="2"/><path d="M8 10.5V7a4 4 0 0 1 8 0v3.5"/>'};function h(e,a=""){const t=Ve[e];return t?`<svg class="ev-ico ${o(a)}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${t}</svg>`:""}const Fe={boda:"heart",promocion:"school",empresa:"briefcase",otro:"calendar"},S=["ene","feb","mar","abr","may","jun","jul","ago","sep","oct","nov","dic"],fe=["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"],g=e=>Ie(Math.round(Number(e)||0));function ne(e){const a=Math.round(Number(e)||0),t=Math.abs(a);return t>=1e6?`$ ${(a/1e6).toFixed(t>=1e8?0:1).replace(".",",").replace(",0","")} M`:t>=1e3?`$ ${Math.round(a/1e3)} mil`:g(a)}function ba(e){const a=Math.max(1,...e.map(t=>Math.max(t.metaAcum,t.pagadoAcum)));return`
    <ul class="ev-mbars">
      ${e.map(t=>`
        <li class="ev-mbars__row">
          <span class="ev-mbars__month">${o(Ye(t.month))}</span>
          <span class="ev-mbars__bars">
            <i class="is-goal" style="--w:${(t.metaAcum/a*100).toFixed(1)}%"></i>
            <i class="is-real" style="--w:${(t.pagadoAcum/a*100).toFixed(1)}%"></i>
          </span>
          <span class="ev-mbars__vals"><b>${o(ne(t.pagadoAcum))}</b><small>meta ${o(ne(t.metaAcum))}</small></span>
        </li>`).join("")}
    </ul>`}function Ge(e){const a=Number(e)||0;return a===0?g(0):`${a>0?"+":"−"} ${g(Math.abs(a))}`}function I(e,{year:a="auto"}={}){if(!e)return"";const[t,s,c]=String(e).slice(0,10).split("-").map(Number);if(!t||!s||!c)return"";const i=Number(P().slice(0,4)),n=a===!0||a==="auto"&&t!==i;return`${c} ${S[s-1]}${n?` ${t}`:""}`}function _a(e){const[,a,t]=String(e||"").slice(0,10).split("-").map(Number);return{day:String(t||""),month:S[(a||1)-1]}}function Q(e){if(!e)return"";const[a,t,s]=String(e).slice(0,10).split("-").map(Number),c=Number(P().slice(0,4));return`${s} de ${fe[t-1]}${a!==c?` de ${a}`:""}`}function Qe(e,a){if(!e)return"";const[t,s,c]=e.split("-").map(Number);if(!a||a===e)return`${c} ${S[s-1]} ${t}`;const[i,n,l]=a.split("-").map(Number);return t===i&&s===n?`${c} – ${l} ${S[n-1]} ${i}`:t===i?`${c} ${S[s-1]} – ${l} ${S[n-1]} ${i}`:`${c} ${S[s-1]} ${t} – ${l} ${S[n-1]} ${i}`}function Ye(e){const a=Number(String(e).slice(5,7)),t=S[a-1]||"";return t.charAt(0).toUpperCase()+t.slice(1)}function ya(e){const[a,t]=String(e).split("-").map(Number),s=fe[t-1]||"";return`${s.charAt(0).toUpperCase()}${s.slice(1)} ${a}`}function U(e){if(!e)return"";const a=me(e)||String(e).slice(0,10),t=ue(a,P());return t<=0?"hoy":t===1?"ayer":t<7?`hace ${t} días`:I(a)}function Ze(e,a=P()){if(!e.startDate)return"";const t=ue(a,e.startDate);return t>1?`Faltan ${t} días`:t===1?"Mañana es el viaje":t===0?"Hoy es el viaje":e.endDate&&a<=e.endDate?"En viaje":"Viaje terminado"}function j(e,a,t=`${a}s`){return`${e} ${e===1?a:t}`}const $e=e=>`${Math.round((Number(e)||0)*100)} %`;function We(){const e=new Date().getHours();return e<12?"Buenos días":e<19?"Buenas tardes":"Buenas noches"}const K=e=>String(e||"").trim().split(/\s+/)[0]||"";function ge(){try{return`${window.location.origin}${window.location.pathname}${window.location.search}`}catch{return""}}const Je=e=>ze(e.accessCode,ge());function oe(e){return e?J(e.status,e.statusLabel):""}function Ke(e){return J(e,he[e]||e)}const be=e=>["sin_enviar","enviada","vista"].includes(e),re={si:{label:"Va",cls:"is-ok",icon:"check"},no:{label:"No va",cls:"is-off",icon:"x"},pendiente:{label:"Sin responder",cls:"is-wait",icon:"clock"},cancelado:{label:"Canceló",cls:"is-bad",icon:"ban"}},Xe={al_dia:"is-ok",pagado:"is-ok",cubierto:"is-ok",saldo_a_favor:"is-ok",por_vencer:"is-warn",atrasado:"is-bad",sin_cargos:"is-off"},ie={completo:{label:"Documentos completos",cls:"is-ok"},faltan:{label:"Faltan documentos",cls:"is-bad"},no_aplica:{label:"Sin documentos",cls:"is-off"}};function ea({asistencia:e,pago:a,pagoLabel:t,documentos:s},{compact:c=!1,docs:i=!0}={}){const n=re[e]||re.pendiente,l=ie[s]||ie.no_aplica,r=t||(pe[a]||{}).label||"Sin cargos",b=i&&s!==void 0;return`
    <span class="ev-sem ${c?"ev-sem--compact":""} ${b?"":"ev-sem--two"}">
      <span class="ev-sem__item ${o(n.cls)}"><i aria-hidden="true"></i><span class="ev-sem__k">Asistencia</span><b>${o(n.label)}</b></span>
      <span class="ev-sem__item ${Xe[a]||"is-off"}"><i aria-hidden="true"></i><span class="ev-sem__k">Pago</span><b>${o(r)}</b></span>
      ${b?`<span class="ev-sem__item ${o(l.cls)}"><i aria-hidden="true"></i><span class="ev-sem__k">Documentos</span><b>${o(l.label)}</b></span>`:""}
    </span>`}function aa(e){return Z(e.event.type).requiresDocs||e.guests.some(a=>a.docsOk===!0||a.docsOk===!1)}function wa(e,a,t){const s=t.filter(r=>C(r.accountId,e.id)),c=s.filter(r=>r.status!=="cancelado");let i="pendiente";e.rsvp==="no_asiste"?i="no":e.rsvp==="confirmada"&&(i=c.some(r=>r.attendance==="si")?"si":s.length&&c.length===0?"cancelado":"no");const n=c.filter(r=>r.attendance==="si"&&r.docsOk!==null&&r.docsOk!==void 0);let l="no_aplica";return n.length&&(l=n.every(r=>r.docsOk===!0)?"completo":"faltan"),{asistencia:i,pago:a?a.status:"sin_cargos",pagoLabel:a?a.statusLabel:"Sin cargos",documentos:l}}function Ma(e){if(!e)return"";const a=String(e.displayName||""),t=e.groupTag&&!a.includes(e.groupTag)?e.groupTag:"",s=e.contactName&&!a.includes(e.contactName)?e.contactName:"";return[t,s].filter(Boolean).join(" · ")}function Sa(e){return e?e.status==="atrasado"&&e.oldestUnmet?`Vencida el ${I(e.oldestUnmet.date)}`:e.next?`${I(e.next.date)} · ${e.next.label}`:["pagado","cubierto","saldo_a_favor"].includes(e.status)?"Sin metas pendientes":"":""}async function ta(e={}){const a=e.user||W.getSession(),t=(await k.getForOrganizer(a.id)).sort((n,l)=>String(n.startDate||"").localeCompare(String(l.startDate||"")));if(!t.length)return{user:a,events:t,data:null};const s=e.query&&e.query.e||k.recallCurrentEvent(),c=t.find(n=>C(n.id,s))||t[0];k.rememberCurrentEvent(c.id);const i=await k.getEventView(c.id,{actor:a});return{user:a,events:t,data:i}}function ka(e){return`
    <div class="page-header ev-head">
      <div>
        <h1 class="page-title"><span class="page-title__greet">${We()},</span> ${o(K(e==null?void 0:e.name))}</h1>
        <p class="page-subtitle">Eventos y grupos</p>
      </div>
    </div>
    <section class="panel ev-empty-panel">
      <span class="ev-empty-panel__icon">${h("calendar")}</span>
      <h2 class="panel__title">Todavía no tienes un evento asignado</h2>
      <p class="muted">Cuando CS Travel Group cree tu evento y te agregue como organizador, lo verás aquí con sus invitados, pagos y metas.</p>
    </section>`}function La(e,a,t){return!e||e.length<2?"":`
    <label class="ev-switch">
      <span class="ev-switch__label">Evento</span>
      <select class="form__input ev-switch__select" data-ev-switch="${o(t)}" aria-label="Cambiar de evento">
        ${e.map(s=>`<option value="${o(s.id)}" ${C(s.id,a.id)?"selected":""}>${o(s.title)}</option>`).join("")}
      </select>
    </label>`}function xa(e=document){e.querySelectorAll("[data-ev-switch]").forEach(a=>{a.addEventListener("change",()=>{k.rememberCurrentEvent(a.value),window.location.hash=`${a.dataset.evSwitch}?e=${encodeURIComponent(a.value)}`})})}function Na(e){return(a,t={})=>`#/event/${a}?${new URLSearchParams({e,...t})}`}function Ca(e){const a={people:"personas",money:"dinero",dashboard:"resumen",invite:"personas"};return(t,s={})=>`#/admin/events/${encodeURIComponent(e)}?${new URLSearchParams({tab:a[t]||t,...s})}`}function Ea(e,{withCountdown:a=!0}={}){const t=Z(e.type),s=Ze(e);return`
    <span class="chip ev-chip">${h(Fe[e.type]||"calendar")}${o(t.label)}</span>
    <span class="chip ev-chip">${h("calendar")}${o(Qe(e.startDate,e.endDate))}</span>
    <span class="chip ev-chip">${h("pin")}${o(e.destination||"")}</span>
    ${J(e.status)}
    ${a&&s?`<span class="chip ev-chip ev-chip--count">${h("hourglass")}${o(s)}</span>`:""}`}function Ta(e,a="money",t=""){const s=a==="money"?g(e):a==="pct"?$e(e):String(Math.round(e));return`<span class="ev-count ${o(t)}" data-count="${Number(e)||0}" data-format="${o(a)}">${o(s)}</span>`}const ce=new Set;function Aa(e=document,a=window.location.hash.split("?")[0]){if(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches||ce.has(a))return;ce.add(a);const s=[...e.querySelectorAll("[data-count]")],c=performance.now(),i=420,n=(d,p)=>{const _=d.dataset.format;d.textContent=_==="money"?g(p):_==="pct"?$e(p):String(Math.round(p))},l=s.map(d=>({el:d,to:Number(d.dataset.count)||0}));if(!l.length)return;const r=d=>1-(1-d)**3,b=d=>{const p=Math.min(1,(d-c)/i);l.forEach(({el:_,to:u})=>n(_,_.dataset.format==="pct"?u*r(p):Math.round(u*r(p)))),p<1?requestAnimationFrame(b):l.forEach(({el:_,to:u})=>n(_,u))};requestAnimationFrame(b)}function qa({value:e=0,max:a=0,marker:t=null,markerLabel:s="",tone:c="blue",label:i=""}){const n=a>0?Math.max(0,Math.min(1,e/a)):0,l=t!=null&&a>0?Math.max(0,Math.min(1,t/a)):null;return`
    <div class="ev-bar ev-bar--${o(c)}" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(n*100)}" ${i?`aria-label="${o(i)}"`:""}>
      <span class="ev-bar__fill" style="--w:${(n*100).toFixed(2)}%"></span>
      ${l!=null?`<span class="ev-bar__mark" style="--x:${(l*100).toFixed(2)}%" ${s?`data-tip="${o(s)}"`:""}></span>`:""}
    </div>`}const sa={invitaciones:"Invitar",confirmaciones:"Confirmar",pagos:"Pagos",viaje:"Viaje",cierre:"Cierre"};function ja(e){const a=Math.max(0,se.findIndex(t=>t.key===e));return`
    <ol class="ev-stages" aria-label="Etapas del evento">
      ${se.map((t,s)=>`
        <li class="ev-stages__step ${s<a?"is-done":""} ${s===a?"is-current":""}" ${s===a?'aria-current="step"':""}>
          <span class="ev-stages__dot">${s<a?h("check"):`<b>${s+1}</b>`}</span>
          <span class="ev-stages__label" data-short="${o(sa[t.key]||t.label)}"><span>${o(t.label)}</span></span>
        </li>`).join("")}
    </ol>`}const na={invitacion_creada:{icon:"plus",verb:"Invitaciones"},invitacion_enviada:{icon:"send",verb:"Invitación"},recordatorio:{icon:"message",verb:"Recordatorio"},confirmo:{icon:"userCheck",verb:"Confirmación"},no_asiste:{icon:"xCircle",verb:"No asiste"},marco_confirmado:{icon:"userCheck",verb:"Confirmación"},aporte:{icon:"gift",verb:"Aporte"},pago:{icon:"card",verb:"Pago"},cancelacion:{icon:"ban",verb:"Cancelación"},reembolso:{icon:"undo",verb:"Reembolso"},correccion:{icon:"edit",verb:"Corrección"},config:{icon:"layers",verb:"Ajuste"}};function Ha(e,{limit:a=7}={}){const t=(e||[]).slice(0,a);return t.length?`
    <ul class="ev-activity ev-rows">
      ${t.map(s=>{const c=na[s.action]||{icon:"info",verb:""},i=s.amount!=null&&s.amount!==0?`<b class="ev-activity__amount">${g(Math.abs(s.amount))}</b>`:"";return`
          <li class="ev-activity__item ev-activity__item--${o(s.action)}">
            <span class="ev-activity__icon">${h(c.icon)}</span>
            <span class="ev-activity__text">
              <strong>${o(s.detail||c.verb)}</strong>
              <small>${o(U(s.at))}${s.channel==="whatsapp"?" · WhatsApp":s.channel==="copiado"?" · Enlace copiado":""}</small>
            </span>
            ${i}
          </li>`}).join("")}
    </ul>`:'<p class="ev-empty">Todavía no hay movimientos en este evento.</p>'}function Da(e,{who:a=""}={}){const t=e.advisor||{},s=String(t.phone||"").replace(/\D/g,""),c=encodeURIComponent(`Hola, ${K(t.name)||"CS Travel Group"}. ${a?`Soy ${a}, `:""}te escribo por el evento «${e.title}».`);return`
    <section class="ev-advisor" aria-label="Tu asesor de CS Travel Group">
      <div class="ev-advisor__who">
        <span class="ev-advisor__avatar">${o(_e(t.name||"CS Travel Group"))}</span>
        <div>
          <span class="ev-advisor__label">Tu asesor de CS Travel Group</span>
          <strong>${o(t.name||"Equipo CS Travel Group")}</strong>
          <small>Acompaña este evento de principio a fin</small>
        </div>
      </div>
      <div class="ev-advisor__contacts">
        ${t.email?`<a href="mailto:${o(t.email)}">${h("mail")}${o(t.email)}</a>`:""}
        ${t.phone?`<a href="tel:+${o(s)}">${h("phone")}${o(t.phone)}</a>`:""}
      </div>
      ${s?`<a class="btn ev-advisor__cta" href="https://wa.me/${o(s)}?text=${c}" target="_blank" rel="noopener noreferrer">${h("message")}Escribir por WhatsApp</a>`:""}
    </section>`}function _e(e=""){return String(e).split(/\s+/).map(a=>a.replace(/[^\p{L}\p{N}]/gu,"")).filter(Boolean).slice(0,2).map(a=>a[0]).join("").toUpperCase()||"CS"}const Ia=(e,a="")=>`
  <div class="ev-empty-state">
    <span class="ev-empty-state__icon">${h("checkCircle")}</span>
    <strong>${o(e)}</strong>
    ${a?`<p>${o(a)}</p>`:""}
  </div>`;function H(e,a){e&&(e.classList.toggle("is-loading",a),e.disabled=a,a?e.setAttribute("aria-busy","true"):e.removeAttribute("aria-busy"))}function Pa(e){if(!e)return e;document.body.appendChild(e);const a=()=>{window.removeEventListener("hashchange",a),e.remove()};return window.addEventListener("hashchange",a),e}function Ra(){window.dispatchEvent(new HashChangeEvent("hashchange"))}function za(e){const[a,t=""]=window.location.hash.split("?"),s=new URLSearchParams(t);Object.entries(e).forEach(([i,n])=>{n==null||n===""||n==="todos"?s.delete(i):s.set(i,n)});const c=s.toString();try{history.replaceState(history.state,"",`${window.location.pathname}${window.location.search}${a}${c?`?${c}`:""}`)}catch{}}async function oa({event:e,account:a,button:t=null}){const s=Ae(a);let c=!1;if(!s.allowed){if(!await ve({title:"Ya le recordaste hace poco",message:`<p>A <strong>${o(a.displayName)}</strong> se le recordó ${o(U(s.lastAt))}. Para no saturar, lo normal es esperar 3 días (faltan ${s.hoursLeft} horas).</p><p class="cst-modal__note">¿Quieres enviarle otro recordatorio de todas formas?</p>`,confirmLabel:"Sí, recordar",cancelLabel:"Esperar"}))return null;c=!0}const i=be(a.rsvp)?"invite":"reminder",{href:n}=k.messageFor(e,a,i,ge());window.open(n,"_blank","noopener,noreferrer"),H(t,!0);try{const l=await k.markReminderSent(a.id,{channel:"whatsapp",force:c});return w(`Quedó registrado el recordatorio a ${a.displayName}.`,"success"),l}catch(l){return w(l.message||"No se pudo registrar el recordatorio.","error"),null}finally{H(t,!1)}}async function ra(e,a=null){const t=Je(e);try{await navigator.clipboard.writeText(t),ye(a),w("Enlace personal copiado. Pégalo en el chat de la familia.","success")}catch{w(`No se pudo copiar. El enlace es: ${t}`,"info",{timeout:9e3})}}async function Oa(e,a,t=null){try{await navigator.clipboard.writeText(e),ye(t),w(a,"success")}catch{w("No se pudo copiar el texto en este navegador.","error")}}function ye(e){e&&(e.classList.add("is-copied"),setTimeout(()=>e.classList.remove("is-copied"),1400))}function Ba(e){const a=Z(e.type);return De(a.groupText||"",{event:e})}let T=null,le=()=>{};function ia(e,a){var i;const t=document.querySelector(".drawer-overlay");if(!t)return;const s=window.location.hash.split("?")[0],c=()=>{const[n,l=""]=window.location.hash.split("?");(n!==s||!new URLSearchParams(l).has("cuenta"))&&(window.removeEventListener("hashchange",c),G())};window.removeEventListener("hashchange",le),le=c,window.addEventListener("hashchange",c),(i=t.querySelector(".drawer"))==null||i.classList.add("ev-drawer"),T==null||T.disconnect(),T=new MutationObserver(()=>{t.classList.contains("is-open")||(T.disconnect(),T=null,setTimeout(()=>{var n;return(n=t.querySelector(".drawer"))==null?void 0:n.classList.remove("ev-drawer")},320),a==null||a(),e&&e.isConnected&&e.focus({preventScroll:!0}))}),T.observe(t,{attributes:!0,attributeFilter:["class"]}),setTimeout(()=>{var n;return(n=t.querySelector(".drawer__close"))==null?void 0:n.focus({preventScroll:!0})},60)}function ca(e,{hostName:a="el anfitrión",you:t=!1}={}){const s=e.saldo<0,c=[{k:"Cuesta",v:g(e.cuesta),hint:"El valor de los paquetes"},{k:`Cubierto por ${a}`,v:e.cubierto>0?`− ${g(e.cubierto)}`:g(0),hint:"Lo invita el anfitrión"},{k:t?"Te toca":"Le toca",v:g(e.neto),strong:!0},{k:"Pagado",v:g(e.pagado),tone:"blue"},s?{k:"Saldo a favor",v:g(-e.saldo),tone:"blue",strong:!0}:{k:t?"Te falta":"Le falta",v:g(e.saldo),tone:e.status==="atrasado"?"red":"",strong:!0}],i=Math.max(1,e.cuesta),n=Math.min(e.pagado,e.neto>0?e.neto:0),l=[{cls:"is-host",w:e.cubierto/i,label:`Cubierto por ${a}`},{cls:"is-paid",w:n/i,label:"Pagado"},{cls:"is-due",w:Math.max(0,e.saldo)/i,label:t?"Te falta":"Falta"}].filter(r=>r.w>.001);return`
    <div class="ev-five">
      <div class="ev-five__bar" aria-hidden="true">${l.map(r=>`<span class="${o(r.cls)}" style="--w:${(r.w*100).toFixed(2)}%"></span>`).join("")}</div>
      <ul class="ev-five__legend">
        ${l.map(r=>`<li class="${o(r.cls)}"><i></i>${o(r.label)}</li>`).join("")}
      </ul>
      <dl class="ev-five__grid">
        ${c.map(r=>`
          <div class="ev-five__row ${r.strong?"is-strong":""} ${r.tone?`is-${r.tone}`:""}">
            <dt>${o(r.k)}</dt><dd>${o(r.v)}</dd>
          </div>`).join("")}
      </dl>
    </div>`}function la(e,{amounts:a=!0}={}){const t=e.milestones||[];if(!t.length)return'<p class="ev-empty">Las metas aparecen cuando la invitación confirma.</p>';const s={cumplida:["Cumplida","is-ok","check"],vencida:["Vencida","is-bad","alert"],pendiente:["Pendiente","is-wait","clock"]};return`
    <ol class="ev-goals">
      ${t.map(c=>{const[i,n,l]=s[c.state]||s.pendiente;return`
          <li class="ev-goals__item ${o(n)}">
            <span class="ev-goals__dot">${h(l)}</span>
            <span class="ev-goals__main">
              <strong>${o(c.label)}</strong>
              <small>${o(Q(c.date))}${c.pct?` · ${c.pct} % acumulado`:""}</small>
            </span>
            ${a&&c.target!=null?`<span class="ev-goals__amount">${g(c.target)}</span>`:""}
            <span class="ev-goals__state">${i}</span>
          </li>`}).join("")}
    </ol>`}function da(e,{limit:a=12,showRef:t=!1,accountName:s=null}={}){const c=[...e||[]].sort((i,n)=>i.date===n.date?Number(n.id)-Number(i.id):i.date<n.date?1:-1).slice(0,a);return c.length?`
    <ul class="ev-moves">
      ${c.map(i=>{const n=Pe.includes(i.kind),l=n?-i.amount:i.amount;return`
          <li class="ev-moves__item ${n?"is-cash":""} ${i.correctsId!=null?"is-correction":""}">
            <span class="ev-moves__date">${o(I(i.date))}</span>
            <span class="ev-moves__desc">${s?`<strong>${o(s(i.accountId))}</strong>`:""}${o(i.description||i.kind)}${t&&i.reference?` <small>· ${o(i.reference)}</small>`:""}</span>
            <span class="ev-moves__amount">${o(n?l>=0?`+ ${g(l)}`:`− ${g(-l)}`:Ge(l))}</span>
          </li>`}).join("")}
    </ul>`:'<p class="ev-empty">Sin movimientos todavía.</p>'}function Ua({data:e,accountId:a,trigger:t=null,onChange:s,onClose:c,extraHtml:i,bindExtra:n,onContribute:l}){var ee,ae;const{event:r,view:b}=e,d=e.accounts.find(m=>C(m.id,a));if(!d)return;const p=e.summary.byId.get(String(d.id)),_=qe(r.type,e.summary.host?e.summary.host.displayName:r.hostDisplayName),u=e.guests.filter(m=>C(m.accountId,d.id)),v=e.lines.filter(m=>C(m.accountId,d.id)),L=m=>(e.packages.find(f=>C(f.id,m))||{}).name||"Sin paquete",R=r.hostDisplayName||"el anfitrión",A=!(p!=null&&p.amountsHidden),X=u.filter(m=>m.status!=="cancelado"&&m.attendance==="si").length,M=d.kind==="anfitrion",z=b.can||{},O=be(d.rsvp),Se=z.markConfirmed&&O&&r.status==="abierto",ke=u.length?`<ul class="ev-people">
        ${u.map(m=>{const f=je(m,p,e.lines),x=f.pago==="cubierto"?"Cubierto":p&&f.pago===p.status?p.statusLabel:(pe[f.pago]||{}).label;return`
            <li class="ev-people__item">
              <span class="ev-people__avatar">${o(_e(B(m)))}</span>
              <span class="ev-people__main">
                <strong>${o(B(m))}</strong>
                <small>${o(m.packageId!=null?L(m.packageId):F[m.audience]||m.audience)}${m.isMinor?" · menor de edad":""}</small>
                ${ea({...f,pagoLabel:x},{compact:!0,docs:aa(e)})}
              </span>
            </li>`}).join("")}
      </ul>`:`<p class="ev-empty">${O?`Esta invitación todavía no responde. Tiene ${j(Number(d.seatsAllowed)||0,"cupo")}.`:"Sin personas registradas."}</p>`,Le=!p||p.status==="sin_cargos"?`<p class="ev-empty">${O?"Cuando confirme, aquí verás lo que le toca y su plan de pagos.":"Esta cuenta no tiene cargos."}</p>`:A?ca(p,{hostName:R}):`
        <div class="ev-private">
          <div class="ev-private__status">${oe(p)}</div>
          <p>${p.status==="atrasado"?`Tiene una meta vencida desde el ${o(Q((ee=p.oldestUnmet)==null?void 0:ee.date))}.`:p.next?`Su próxima meta es el ${o(Q(p.next.date))}.`:"No tiene metas pendientes."}</p>
          <small>${h("lock")} En este evento los organizadores ven el estado de cada cuenta, no los montos.</small>
        </div>`,xe=b.organizerNotes&&!M&&(z.invite||b.role==="admin")?`
      <section class="ev-drawer__section">
        <h3>Notas privadas</h3>
        <textarea class="form__input ev-notes" rows="3" maxlength="2000" placeholder="Solo las ven los organizadores y CS Travel Group." data-notes>${o(d.organizerNotes||"")}</textarea>
        <div class="ev-drawer__row-end"><button type="button" class="btn btn--ghost btn--sm" data-act="save-notes">Guardar nota</button></div>
      </section>`:"",q=[],Ne=u.length>0&&u.every(m=>m.status==="cancelado");!M&&z.remind&&d.rsvp!=="no_asiste"&&!Ne&&q.push(`<button type="button" class="btn btn--primary" data-act="remind">${h("message")}${O?"Reenviar invitación":"Recordar por WhatsApp"}</button>`),M||q.push(`<button type="button" class="btn btn--ghost" data-act="copy">${h("link")}Copiar enlace personal</button>`),Se&&q.push(`<button type="button" class="btn btn--ghost" data-act="mark">${h("userCheck")}Confirmó por teléfono</button>`),!M&&z.contribute&&l&&d.rsvp==="confirmada"&&X>0&&q.push(`<button type="button" class="btn btn--ghost" data-act="contribute">${h("gift")}Aportar a esta cuenta</button>`);const Ce=d.lastReminderAt?`<small class="ev-drawer__hint">${h("clock")}Último recordatorio ${o(U(d.lastReminderAt))} · ${j(Number(d.reminderCount)||0,"envío")}</small>`:"",Ee=`
    <div class="ev-drawer">
      <header class="ev-drawer__head">
        <div class="ev-drawer__badges">
          ${d.groupTag?`<span class="chip">${o(d.groupTag)}</span>`:""}
          ${M?'<span class="chip">Cuenta del anfitrión</span>':Ke(d.rsvp)}
          ${p&&p.status!=="sin_cargos"?oe(p):""}
        </div>
        <dl class="ev-drawer__facts">
          ${M?"":`<div><dt>Cupos</dt><dd>${X} de ${Number(d.seatsAllowed)||0} confirmados</dd></div>`}
          <div><dt>${o(M?"Responsable":_.contacto)}</dt><dd>${o(d.contactName||"—")}</dd></div>
          ${d.contactPhone?`<div><dt>Celular</dt><dd>${o(d.contactPhone)}</dd></div>`:""}
          ${d.contactEmail?`<div><dt>Correo</dt><dd class="ev-ellipsis">${o(d.contactEmail)}</dd></div>`:""}
        </dl>
        ${Ce}
      </header>

      ${q.length?`<div class="ev-drawer__actions">${q.join("")}</div>`:""}

      <section class="ev-drawer__section">
        <h3>${M?"Lo que cubre":"Así se paga"}</h3>
        ${Le}
      </section>

      ${M?"":`<section class="ev-drawer__section"><h3>${o(_.personas)}</h3>${ke}</section>`}

      ${p&&(p.milestones||[]).length?`<section class="ev-drawer__section"><h3>Metas</h3>${la(p,{amounts:A})}</section>`:""}

      ${A&&v.length?`<section class="ev-drawer__section"><h3>Movimientos</h3>${da(v,{showRef:b.role==="admin"})}</section>`:""}

      ${xe}

      ${i?i(d,p):""}

      ${b.role==="event"&&((ae=r.advisor)!=null&&ae.phone)?`
        <button type="button" class="ev-drawer__change" data-act="change">
          ${h("edit")}<span>¿Hay que cambiar algo de esta invitación? <b>Pedir un cambio a CS Travel Group</b></span>${h("arrowRight")}
        </button>`:""}
    </div>`;Ue({title:d.displayName,bodyHtml:Ee}),ia(t,c);const E=document.querySelector(".drawer-overlay .drawer__body");E&&(E.scrollTop=0,He(E),E.addEventListener("click",async m=>{var te;const f=m.target.closest("[data-act]");if(!f||!E.contains(f))return;const x=f.dataset.act;if(x==="remind"){const N=await oa({event:r,account:d,button:f});N&&(Object.assign(d,N),s==null||s())}else if(x==="copy")ra(d,f);else if(x==="mark")await pa({data:e,account:d,guests:u,button:f})&&(G(),s==null||s());else if(x==="contribute")G(),l==null||l({accountIds:[d.id]},f);else if(x==="change"){const N=String(r.advisor.phone).replace(/\D/g,""),D=W.getSession(),Te=`Hola, ${K(r.advisor.name)}. Soy ${(D==null?void 0:D.name)||"la organizadora"} del evento «${r.title}». Quiero pedir un cambio para ${d.displayName}: `;window.open(`https://wa.me/${N}?text=${encodeURIComponent(Te)}`,"_blank","noopener,noreferrer")}else if(x==="save-notes"){const N=((te=E.querySelector("[data-notes]"))==null?void 0:te.value)||"";H(f,!0);try{await k.updateOrganizerNotes(d.id,N),d.organizerNotes=N,w("Nota guardada.","success")}catch(D){w(D.message||"No se pudo guardar la nota.","error")}finally{H(f,!1)}}}),n==null||n(E,d,p))}async function pa({data:e,account:a,guests:t,button:s}){const{event:c}=e,i=Math.max(1,Number(a.seatsAllowed)||1),n=t.filter(u=>u.status!=="cancelado"),l=e.packages.find(u=>u.status!=="oculto"),r=[...new Set(e.packages.filter(u=>u.status!=="oculto").map(u=>u.audience))],b=n.length?n.map(u=>`
        <label class="ev-mark__row">
          <input type="checkbox" data-guest="${o(u.id)}" ${u.attendance!=="no"?"checked":""} />
          <span><strong>${o(B(u))}</strong><small>${o(F[u.audience]||u.audience)}</small></span>
        </label>`).join(""):Array.from({length:i},(u,v)=>`
        <div class="ev-mark__new">
          <input class="form__input" data-new-first="${v}" placeholder="Nombre" aria-label="Nombre de la persona ${v+1}" />
          <input class="form__input" data-new-last="${v}" placeholder="Apellido" aria-label="Apellido de la persona ${v+1}" />
          ${r.length>1?`
            <select class="form__input" data-new-aud="${v}" aria-label="Tipo de persona ${v+1}">
              ${r.map(L=>`<option value="${o(L)}">${o(F[L]||L)}</option>`).join("")}
            </select>`:""}
        </div>`).join("");if(!await ve({title:`Confirmar a ${a.displayName}`,message:`
      <p>Marca quién va al viaje. ${n.length?"":`Escribe los nombres (hasta ${j(i,"cupo")}); deja en blanco los cupos que no se usan.`}</p>
      <div class="ev-mark">${b}</div>
      <p class="cst-modal__note">Se crean los cargos de cada persona y la invitación recibe su plan de pagos. Queda registrado que confirmó por teléfono.</p>`,confirmLabel:"Confirmar asistencia",cancelLabel:"Cancelar"}))return!1;const p=document.querySelector(".cst-modal__body");let _;if(n.length?_=n.map(u=>{var v;return{id:u.id,attendance:(v=p.querySelector(`[data-guest="${u.id}"]`))!=null&&v.checked?"si":"no"}}):_=Array.from({length:i},(u,v)=>{var L,R,A;return{firstName:(((L=p.querySelector(`[data-new-first="${v}"]`))==null?void 0:L.value)||"").trim(),lastName:(((R=p.querySelector(`[data-new-last="${v}"]`))==null?void 0:R.value)||"").trim(),audience:((A=p.querySelector(`[data-new-aud="${v}"]`))==null?void 0:A.value)||(l?l.audience:"adulto"),attendance:"si"}}).filter(u=>u.firstName),!_.length)return w("Escribe al menos un nombre para confirmar.","error"),!1;H(s,!0);try{const u=await k.confirmAttendance(a.id,_);return w(u.account.rsvp==="no_asiste"?`Quedó registrado que ${a.displayName} no asistirá.`:`Listo: ${a.displayName} quedó confirmada.`,"success"),!0}catch(u){return w(u.message||"No se pudo confirmar.","error"),!1}finally{H(s,!1)}}function Va(e,a,t){Oe(`${e}-${Be()}.csv`,a,t)}let y=null;const de=e=>String(e||"").normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase();let $=null;async function we(){const e=W.getSession();if(!e||e.role!=="event")return null;const a=Object.fromEntries(new URLSearchParams(window.location.hash.split("?")[1]||"")),{data:t}=await ta({user:e,query:a});return t}async function ua(e){const a=await we();if(!a)return;y||(y=document.createElement("div"),y.className="cmd-overlay ev-cmd",y.innerHTML=`
      <div class="cmd-palette" role="dialog" aria-modal="true" aria-label="Buscar personas del evento">
        <div class="cmd-palette__head">
          ${h("search")}
          <input type="search" class="cmd-palette__input" placeholder="Buscar invitación, persona, grupo..." aria-label="Buscar" />
          <kbd class="cmd-palette__esc">Esc</kbd>
        </div>
        <div class="cmd-palette__results"></div>
      </div>`,document.body.appendChild(y),y.addEventListener("click",n=>{n.target===y&&V();const l=n.target.closest("[data-href]");l&&(V(),window.location.hash=l.dataset.href)}),document.addEventListener("keydown",n=>{n.key==="Escape"&&V()}));const t=y.querySelector(".cmd-palette__input"),s=y.querySelector(".cmd-palette__results"),c=a.accounts.filter(n=>n.kind!=="anfitrion").map(n=>{const l=a.guests.filter(b=>C(b.accountId,n.id)).map(B).join(" "),r=a.summary.byId.get(String(n.id));return{a:n,c:r,terms:de(`${n.displayName} ${n.groupTag} ${n.contactName} ${l}`)}}),i=()=>{const n=de(t.value.trim());if(!n){s.innerHTML='<p class="cmd-palette__hint">Escribe un nombre, un apellido o un grupo.</p>';return}const l=c.filter(r=>r.terms.includes(n)).slice(0,8);s.innerHTML=l.length?l.map(r=>`
          <button type="button" class="cmd-result" data-href="#/event/people?e=${o(a.event.id)}&cuenta=${o(r.a.id)}">
            <strong>${o(r.a.displayName)}</strong>
            <span>${o([r.a.groupTag,he[r.a.rsvp],r.c&&r.c.status!=="sin_cargos"?r.c.statusLabel:""].filter(Boolean).join(" · "))}</span>
          </button>`).join(""):`<p class="cmd-palette__hint">Sin resultados para «${o(t.value.trim())}».</p>`};t.oninput=i,t.value="",i(),y.classList.add("is-open"),y._anchor=e,setTimeout(()=>t.focus(),30)}function V(){var e,a;!y||!y.classList.contains("is-open")||(y.classList.remove("is-open"),(a=(e=y._anchor)==null?void 0:e.focus)==null||a.call(e,{preventScroll:!0}))}function Me(e){const a=[],t=`#/event/people?e=${e.event.id}`,s=e.summary.accounts.filter(r=>r.kind!=="anfitrion"&&r.status==="atrasado");s.length&&a.push({icon:"alert",title:`${j(s.length,"cuenta atrasada","cuentas atrasadas")}`,sub:"Mándales un recordatorio sin montos por WhatsApp.",href:`${t}&f=atrasados`});const c=e.summary.accounts.filter(r=>r.kind!=="anfitrion"&&r.status==="por_vencer");c.length&&a.push({icon:"clock",title:`${j(c.length,"meta vence","metas vencen")} en 7 días`,sub:"Un recordatorio a tiempo evita atrasos.",href:`${t}&f=por_vencer`});const i=e.summary.nextMilestone;i&&i.daysLeft<=7&&a.push({icon:"flag",title:`Meta del evento el ${I(i.date)}`,sub:`${j(i.cuentas,"cuenta")} todavía no llegan.`,href:`#/event/money?e=${e.event.id}`});const n=Re(P(),-7);return e.log.filter(r=>["confirmo","marco_confirmado","no_asiste"].includes(r.action)&&(me(r.at)||"")>=n).slice(0,4).forEach(r=>a.push({icon:r.action==="no_asiste"?"xCircle":"userCheck",title:r.detail,sub:U(r.at),href:r.accountId?`${t}&cuenta=${r.accountId}`:t})),a}async function ma(e){if($&&$.classList.contains("is-open")){Y();return}const a=await we();if(!a)return;const t=Me(a);$||($=document.createElement("div"),$.className="notif-panel ev-notif",document.body.appendChild($),$.addEventListener("click",c=>{const i=c.target.closest("[data-href]");i&&(Y(),window.location.hash=i.dataset.href)})),$.innerHTML=`
    <div class="notif-panel__head"><strong>Notificaciones</strong><span>${t.length}</span></div>
    <div class="notif-panel__body">
      ${t.length?t.map(c=>`
        <button type="button" class="notif-item" data-href="${o(c.href)}">
          <span class="notif-item__icon">${h(c.icon)}</span>
          <span class="notif-item__text"><strong>${o(c.title)}</strong><span>${o(c.sub)}</span></span>
        </button>`).join(""):'<p class="cmd-palette__hint">Estás al día. Sin notificaciones.</p>'}
    </div>`;const s=e.getBoundingClientRect();$.style.top=`${s.bottom+10}px`,$.style.right=`${Math.max(12,window.innerWidth-s.right)}px`,$.classList.add("is-open")}function Y(){$==null||$.classList.remove("is-open")}function Fa(e){const a=document.querySelector(".ev-notif-dot");!a||!e||(a.hidden=Me(e).length===0)}typeof document<"u"&&document.addEventListener("click",e=>{const a=e.target.closest('[data-action="event-search"], [data-action="event-notifications"]');if(a){a.dataset.action==="event-search"?ua(a):ma(a);return}$&&$.classList.contains("is-open")&&!e.target.closest(".ev-notif")&&Y()});export{la as $,K as A,La as B,Da as C,oa as D,Ua as E,Na as F,be as G,oe as H,Ma as I,Ye as J,qa as K,Q as L,ba as M,ja as N,Ha as O,Oa as P,Ba as Q,wa as R,ea as S,Fe as T,Sa as U,Ke as V,da as W,ya as X,ra as Y,ge as Z,ca as _,za as a,ne as b,Ta as c,Ia as d,h as e,Qe as f,_a as g,Ze as h,$e as i,I as j,Ea as k,Ra as l,g as m,_e as n,U as o,j as p,Va as q,Aa as r,H as s,Ca as t,Pa as u,xa as v,Fa as w,ta as x,ka as y,We as z};

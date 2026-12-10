import{ap as Z,am as K,T as Q,d as G,m as S,e as d,p as _,at as X,S as ee,s as L,aq as O,C as ae,f as m}from"./index-CIoCc3HP.js";import{c as te}from"./codeService-Cc2I51yL.js";import{r as oe}from"./referralService-BFP1KMU-.js";import{s as ne}from"./feedback-D8MccAI0.js";import{S as D}from"./StatusBadge-DVU-j1Es.js";import{g as se}from"./greeting-xDkM479h.js";import{p as re,a as ie}from"./payLink-D1tvtBC5.js";import{c as de}from"./ConfirmDialog-Budl7xlM.js";const R=["aprobada","en gestion","finalizada"],V=["cotizacion enviada"],ce=["cotizacion enviada"],z=["Ene","Feb","Mar","Abr","May","Jun","Jul","Ago","Sep","Oct","Nov","Dic"],P=["Enero","Febrero","Marzo","Abril","Mayo","Junio","Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre"],I="reservas@cstravelgroup.com",N="+57 314 610 3599",le="573146103599",v={money:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v20"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7H14a3.5 3.5 0 0 1 0 7H6"/></svg>',briefcase:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M3 13h18"/></svg>',activity:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12h4l3-8 4 16 3-8h4"/></svg>',trend:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 17 9 11 13 15 21 7"/><polyline points="14 7 21 7 21 14"/></svg>',card:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18"/><path d="M7 15h2"/></svg>',link:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>'};let x=[],C=[],Y={},U="monthly";const f=e=>R.includes(e.status)&&e.doctorMargin||0,pe=e=>V.includes(e.status)&&(e.doctorMargin||e.doctorMarginSuggested)||0;function ue(e,a="monthly"){const n=e.filter(s=>f(s)>0),t=new Date,i=t.getFullYear();if(a==="annual")return n.length?Object.entries(n.reduce((o,c)=>{const l=String(new Date(c.updatedAt||c.createdAt).getFullYear());return o[l]=(o[l]||0)+f(c),o},{})).sort(([o],[c])=>Number(o)-Number(c)).map(([o,c])=>({label:o,value:c})).map(o=>({...o,color:"#0058c1"})):[];if(a==="daily"){const s=i,o=t.getMonth(),c=new Date(s,o+1,0).getDate(),l=Array.from({length:c},()=>0);return n.forEach(g=>{const h=new Date(g.updatedAt||g.createdAt);h.getFullYear()===s&&h.getMonth()===o&&(l[h.getDate()-1]+=f(g))}),l.map((g,h)=>({label:String(h+1),value:g,color:"#0058c1"}))}const r=Array.from({length:12},()=>0);return n.forEach(s=>{const o=new Date(s.updatedAt||s.createdAt);o.getFullYear()===i&&(r[o.getMonth()]+=f(s))}),r.map((s,o)=>({label:z[o],value:s,color:"#0058c1"}))}const M=e=>e.finalPatientValue||(e.baseCost||0)+(e.csTravelMargin||0)+(e.doctorMargin||0);function ge(e,a="monthly"){const n=e.filter(s=>f(s)>0),t=new Date,i=t.getFullYear(),r={};return n.forEach(s=>{const o=new Date(s.updatedAt||s.createdAt);let c=null;a==="annual"?c=String(o.getFullYear()):a==="daily"?o.getFullYear()===i&&o.getMonth()===t.getMonth()&&(c=String(o.getDate())):o.getFullYear()===i&&(c=z[o.getMonth()]),c!=null&&(r[c]||(r[c]={cases:[],total:0}),r[c].cases.push(s),r[c].total+=f(s))}),r}function he(e,a){const n=new Date().getFullYear();if(a==="annual")return`Año ${e}`;if(a==="daily")return`${e} de ${P[new Date().getMonth()]}, ${n}`;const t=z.indexOf(e);return`${t>=0?P[t]:e} ${n}`}function me(e,a){const n=[...e.cases].sort((o,c)=>f(c)-f(o)),t=n.length,i=n.reduce((o,c)=>o+M(c),0),r=t?Math.round(e.total/t):0,s=n.map(o=>{const c=(o.baseCost||0)+(o.csTravelMargin||0);return`
      <a class="period-case" href="#/doctor/cases/${d(o.id)}" aria-label="Ver caso de ${d(o.fullName||o.patientName)}">
        <div class="period-case__head">
          <div class="period-case__id">
            <strong class="period-case__name">${d(o.fullName||o.patientName)}</strong>
            <span class="period-case__meta">${d(o.caseCode)} · ${d(o.procedure)}</span>
            <span class="period-case__meta">${d(o.origin)} → ${d(o.destination)}</span>
          </div>
          ${D(o.status)}
        </div>
        <div class="period-case__figures">
          <div class="period-fig">
            <span class="period-fig__label">Compra del paciente</span>
            <strong class="period-fig__value">${m(M(o))}</strong>
          </div>
          <div class="period-fig">
            <span class="period-fig__label">Costo logístico</span>
            <strong class="period-fig__value">${m(c)}</strong>
          </div>
          <div class="period-fig period-fig--gain">
            <span class="period-fig__label">Tu ganancia</span>
            <strong class="period-fig__value text-green">${m(o.doctorMargin||0)}</strong>
          </div>
        </div>
        <span class="period-case__link">Ver caso completo →</span>
      </a>
    `}).join("");return`
    <div class="period-detail__summary">
      <div class="period-detail__hero">
        <span class="period-detail__hero-label">Ganancia del período</span>
        <strong class="period-detail__hero-value">${m(e.total)}</strong>
      </div>
      <div class="period-detail__stats">
        <div class="period-stat">
          <span class="period-stat__value">${t}</span>
          <span class="period-stat__label">Caso${t===1?"":"s"}</span>
        </div>
        <div class="period-stat">
          <span class="period-stat__value">${m(r)}</span>
          <span class="period-stat__label">Ticket promedio</span>
        </div>
        <div class="period-stat">
          <span class="period-stat__value">${m(i)}</span>
          <span class="period-stat__label">Valor gestionado</span>
        </div>
      </div>
    </div>
    <div class="period-detail__list">${s}</div>
  `}function ve(e){const a=Y[e],n=document.getElementById("period-detail-modal");if(!a||!n)return;const t=a.cases.length;document.getElementById("period-detail-title").textContent=he(e,U),document.getElementById("period-detail-subtitle").textContent=`${t} paciente${t===1?"":"s"} · desglose de ganancias`,document.getElementById("period-detail-body").innerHTML=me(a),n.classList.add("is-open")}function F(e,a="monthly"){return ae({data:ue(e,a),formatValue:m,color:"#0058c1",keepZero:a==="monthly"})}function fe(e){if(!e)return;const a=e.querySelectorAll(".column-chart__col:not(.column-chart__col--empty)");a.forEach(n=>{n.classList.add("column-chart__col--clickable"),n.addEventListener("click",()=>{var i,r;a.forEach(s=>s.classList.remove("is-active","is-dimmed")),n.classList.add("is-active"),a.forEach(s=>{s!==n&&s.classList.add("is-dimmed")});const t=(r=(i=n.querySelector("small"))==null?void 0:i.textContent)==null?void 0:r.trim();t&&ve(t)})})}function E({label:e,value:a,hint:n,icon:t,accent:i="blue",highlight:r=!1,compact:s=!1,trend:o=null}){const c=o?`<span class="doctor-kpi__spark" aria-hidden="true">${o.map(l=>`<b style="height:${d(l)}%"></b>`).join("")}</span>`:"";return`
    <article class="doctor-kpi doctor-kpi--${d(i)} ${r?"doctor-kpi--hero":""} ${s?"doctor-kpi--compact":""}">
      <div class="doctor-kpi__head">
        <span>${d(e)}</span>
        <i aria-hidden="true">${t}</i>
      </div>
      <strong>${d(a)}</strong>
      <div class="doctor-kpi__foot">
        <small>${d(n)}</small>
        ${c}
      </div>
    </article>
  `}const be=[{key:"solicitud enviada",label:"Solicitud enviada",color:"#3B75AB"},{key:"cotizacion enviada",label:"Cotización enviada",color:"#FFD21F"},{key:"aprobada",label:"Aprobada",color:"#0E7A4E"},{key:"en gestion",label:"En gestión",color:"#084781"},{key:"finalizada",label:"Finalizada",color:"#5B6E84"},{key:"cancelada",label:"Cancelada",color:"#B42318"}],_e={"caso enviado":"solicitud enviada","en revision":"solicitud enviada",nueva:"solicitud enviada","en cotizacion":"cotizacion enviada"};function Ne(e,{animate:a=!0,label:n="Casos"}={}){const t={};e.forEach(r=>{const s=_e[r.status]||r.status;t[s]=(t[s]||0)+1});const i=be.map(r=>({label:r.label,value:t[r.key]||0,color:r.color}));return ee({segments:i,centerValue:String(e.length),centerLabel:n,formatValue:r=>String(r),animate:a})}function j(e){const a=e.slice(0,2);return a.length?`
    <div class="doctor-active-table">
      <table>
        <thead>
          <tr>
            <th>Codigo</th>
            <th>Paciente</th>
            <th>Ruta</th>
            <th>Estado</th>
          </tr>
        </thead>
        <tbody>
          ${a.map(n=>`
            <tr class="clickable-row" data-href="#/doctor/cases/${d(n.id)}">
              <td><strong>${d(n.caseCode)}</strong></td>
              <td>
                <strong>${d(n.patientName)}</strong>
                <span>${d(n.procedure)}</span>
              </td>
              <td>${d(n.origin)} → ${d(n.destination)}</td>
              <td>${D(n.status)}</td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    </div>
  `:'<p class="empty-state">No tienes casos activos.</p>'}function ye(e){const a=encodeURIComponent(`Hola CS Travel Group, necesito apoyo con mi cuenta aliada ${e.sharedCode}.`);return`${encodeURIComponent(e.sharedCode||"CST-MED")}`,`
    <section class="partner-strip">

      <div class="partner-strip__brand">
        <div class="partner-strip__brand-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13.5 19.79 19.79 0 0 1 1.6 4.88 2 2 0 0 1 3.6 2.71h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 10a16 16 0 0 0 6.06 6.06l.92-.91a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
          </svg>
        </div>
        <span class="partner-strip__label">Soporte CST</span>
        <p class="partner-strip__tagline">Equipo dedicado a aliados médicos</p>
      </div>


      <div class="partner-strip__block">
        <span class="partner-strip__label">Tu codigo aliado</span>
        <div class="partner-strip__code">
          <strong id="doctor-shared-code">${d(e.sharedCode||"CST-MED")}</strong>
          <button type="button" class="btn btn--ghost btn--sm" id="copy-shared-code">Copiar</button>
        </div>
        <p class="muted">Prioridad en trazabilidad y seguimiento</p>
      </div>

      <div class="partner-strip__block">
        <span class="partner-strip__label">Canales de atencion</span>
        <a class="partner-strip__contact" href="mailto:${I}">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
          ${I}
        </a>
        <a class="partner-strip__contact" href="tel:${N.replace(/\s/g,"")}">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13.5 19.79 19.79 0 0 1 1.6 4.88 2 2 0 0 1 3.6 2.71h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 10a16 16 0 0 0 6.06 6.06l.92-.91a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
          ${N}
        </a>
      </div>

      <div class="partner-strip__block partner-strip__block--cta">
        <span class="partner-strip__label">Escribenos ahora</span>
        <a class="support-wa" href="https://wa.me/${le}?text=${a}" target="_blank" rel="noopener noreferrer">
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm0 18.15h-.01a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.24-8.23 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.82c0 4.54-3.69 8.23-8.23 8.23zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.51.11-.11.25-.29.37-.43.13-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07s.89 2.4 1.01 2.56c.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.14-1.18-.06-.11-.22-.17-.47-.29z"/>
          </svg>
          <span>WhatsApp</span>
        </a>
      </div>

    </section>
  `}function $e({earnedMargin:e,pipelinePending:a,momPct:n}){const t=[30,26,42,36,54,48,66,60,80,92].map(i=>`<b style="height:${d(i)}%"></b>`).join("");return`
    <article class="gain-hero">
      <div class="gain-hero__head">
        <span class="gain-hero__label">Ganancias acumuladas ${O("medico-ingresos")}</span>
        <span class="gain-hero__year">Mensual (${new Date().getFullYear()})</span>
      </div>
      <strong class="gain-hero__value">${_(e)}</strong>
      ${n!=null?`<span class="gain-hero__delta">${v.trend} ${n>=0?"+":""}${n}% vs mes anterior</span>`:""}
      <div class="gain-hero__divider"></div>
      <div class="gain-hero__pipeline">
        <span class="gain-hero__pipeicon" aria-hidden="true">${v.trend}</span>
        <div>
          <span class="gain-hero__pipe-label">Pipeline pendiente</span>
          <strong class="gain-hero__pipe-value">${_(a)}</strong>
        </div>
      </div>
      <span class="gain-hero__bars" aria-hidden="true">${t}</span>
    </article>
  `}const T=[{key:"margen",label:"Margen",color:"#FFD21F"},{key:"aprobacion",label:"Aprobación",color:"#3B75AB"},{key:"pagar",label:"Pagar",color:"#0E7A4E"}];let b=[];function ke(e){return e.status==="cotizacion enviada"?(e.doctorMargin||0)>0?"aprobacion":"margen":e.status==="aprobada"?"pagar":null}function we(e){return["aprobada","en gestion","finalizada"].includes(e.status)}function J(e){return e.length?e.slice(0,5).map(({c:a,cat:n})=>{const t=T.find(c=>c.key===n),i=we(a),r=a.finalPatientValue||(a.baseCost||0)+(a.csTravelMargin||0)+(a.doctorMargin||0);let s;if(n==="pagar"){const c=re({reference:"case:"+a.id,concept:a.caseCode||"Cotización",amount:r});s=`<a class="pend-act pend-act--pay" href="${d(c)}"${ie()}>Pagar ${d(m(r))} →</a>`}else n==="margen"?s=`<a class="pend-act" href="#/doctor/cases/${d(a.id)}">Ajustar margen →</a>`:s=`<a class="pend-act pend-act--ghost" href="#/doctor/cases/${d(a.id)}">Ver caso →</a>`;const o=n==="aprobacion"?`<span class="pend-approve" role="group" aria-label="¿El cliente aprobó la cotización?">
          <span class="pend-approve__q">¿Cliente aprobó?</span>
          <button type="button" class="pend-approve__btn pend-approve__btn--yes" data-action="client-approved" data-id="${d(a.id)}" title="Sí aprobó → el caso pasa a Pagar">✓ Sí</button>
          <button type="button" class="pend-approve__btn pend-approve__btn--no" data-action="client-declined" data-id="${d(a.id)}" title="No aprobó → el caso se cancela">✗ No</button>
        </span>`:`<span class="pend-accept ${i?"is-yes":"is-no"}" title="${i?"El cliente aceptó la cotización":"El cliente aún no acepta"}"><b aria-hidden="true">${i?"✓":"✗"}</b> Cliente</span>`;return`
      <div class="pend-row">
        <div class="pend-row__main">
          <a href="#/doctor/cases/${d(a.id)}" class="pend-row__code">${d(a.caseCode)}</a>
          <span class="muted-block">${d(a.patientName||a.fullName||"")}${a.procedure?" · "+d(a.procedure):""}</span>
        </div>
        <span class="pend-tag" style="--c:${d(t.color)}">${d(t.label)}</span>
        ${o}
        ${s}
      </div>`}).join(""):'<div class="pend-empty"><strong>Todo al día</strong><p class="muted">No tienes pendientes en esta categoría.</p></div>'}function xe(e){b=e.map(t=>({c:t,cat:ke(t)})).filter(t=>t.cat).sort((t,i)=>new Date(i.c.updatedAt||i.c.createdAt)-new Date(t.c.updatedAt||t.c.createdAt));const a={todos:b.length};return T.forEach(t=>{a[t.key]=b.filter(i=>i.cat===t.key).length}),`
    <article class="panel pend-panel">
      <style>
        .pend-panel { display:flex; flex-direction:column; overflow:hidden; }
        .pend-filter { display:flex; flex-wrap:wrap; gap:6px; margin:2px 0 10px; flex-shrink:0; }
        .pend-chip { display:inline-flex; align-items:center; gap:5px; padding:4px 10px; border-radius:999px;
          border:1px solid #e0e6f0; background:#fff; color:#41506a; font-weight:700; font-size:.74rem; cursor:pointer;
          transition:background .15s ease, color .15s ease, border-color .15s ease; }
        .pend-chip:hover { border-color:var(--c); color:var(--c); }
        .pend-chip.is-active { background:var(--c); border-color:var(--c); color:#fff; }
        .pend-chip__n { display:inline-grid; place-items:center; min-width:17px; height:17px; padding:0 4px;
          border-radius:999px; background:rgba(10,45,102,.08); font-size:.68rem; }
        .pend-chip.is-active .pend-chip__n { background:rgba(255,255,255,.25); }
        .pend-list { display:flex; flex-direction:column; gap:6px; overflow-y:auto; flex:1; min-height:0; }
        .pend-row { display:flex; align-items:center; flex-wrap:wrap; gap:9px 14px; padding:11px 14px;
          border:1px solid #eef1f7; border-radius:12px; background:#fbfcfe; }
        .pend-row__main { flex:1 1 170px; min-width:0; }
        .pend-row__code { font-weight:800; color:#0a2d66; }
        .pend-tag { font-size:.72rem; font-weight:800; color:var(--c); background:#f4f6fb; border:1px solid #e3e9f3;
          padding:3px 9px; border-radius:999px; white-space:nowrap; }
        .pend-accept { font-size:.76rem; font-weight:700; white-space:nowrap; display:inline-flex; align-items:center; gap:5px; }
        .pend-accept b { font-size:.95rem; }
        .pend-accept.is-yes { color:#16794a; }
        .pend-accept.is-no { color:#b23b3b; }
        .pend-approve { display:inline-flex; align-items:center; gap:6px; white-space:nowrap; }
        .pend-approve__q { font-size:.74rem; font-weight:700; color:#41506a; }
        .pend-approve__btn { border:1px solid currentColor; background:#fff; cursor:pointer; padding:3px 9px;
          border-radius:999px; font-size:.74rem; font-weight:800; transition:background .15s ease, color .15s ease; }
        .pend-approve__btn--yes { color:#16794a; }
        .pend-approve__btn--yes:hover { background:#16794a; color:#fff; }
        .pend-approve__btn--no { color:#b23b3b; }
        .pend-approve__btn--no:hover { background:#b23b3b; color:#fff; }
        .pend-approve__btn:disabled { opacity:.5; cursor:default; }
        .pend-act { font-weight:800; font-size:.82rem; color:#0a52c6; white-space:nowrap; text-decoration:none; }
        .pend-act--pay { background:#22a866; color:#fff; padding:7px 13px; border-radius:9px; }
        .pend-act--pay:hover { background:#1c9258; }
        .pend-act--ghost { color:#6b7280; }
        .pend-empty { text-align:center; padding:24px 14px; }
        .pend-empty strong { display:block; color:#0a2d66; }
      </style>
      <div class="panel__header">
        <h2 class="panel__title"><span class="pulse-dot" aria-hidden="true"></span>Pendientes</h2>
        <a href="#/doctor/cases" class="link">Ver casos →</a>
      </div>
      <div class="pend-filter" id="pend-filter">${[{key:"todos",label:"Todos",color:"#0a2d66"},...T].map((t,i)=>`
      <button type="button" class="pend-chip ${i===0?"is-active":""}" data-cat="${d(t.key)}" style="--c:${d(t.color)}">
        ${d(t.label)} <span class="pend-chip__n">${a[t.key]||0}</span>
      </button>`).join("")}</div>
      <div class="pend-list" id="pend-list">${J(b)}</div>
    </article>
  `}function Ce(){const e=document.getElementById("pend-filter"),a=document.getElementById("pend-list");!e||!a||(e.addEventListener("click",n=>{const t=n.target.closest(".pend-chip");if(!t)return;e.querySelectorAll(".pend-chip").forEach(s=>s.classList.remove("is-active")),t.classList.add("is-active");const i=t.dataset.cat,r=i==="todos"?b:b.filter(s=>s.cat===i);a.innerHTML=J(r)}),a.addEventListener("click",async n=>{var l;const t=n.target.closest('[data-action="client-approved"]'),i=n.target.closest('[data-action="client-declined"]'),r=t||i;if(!r)return;const s=(l=b.find(g=>String(g.c.id)===String(r.dataset.id)))==null?void 0:l.c;if(!s)return;const o=!!t;if(await de({title:o?"Confirmar aprobación del cliente":"Confirmar rechazo del cliente",message:o?`<p class="cst-modal__note">El caso <strong>${d(s.caseCode)}</strong> pasará al estado <strong>“Pagar”</strong>.</p>
           <p>¿Confirmas que el cliente <strong>aprobó</strong> la cotización?</p>`:`<p class="cst-modal__note">El caso <strong>${d(s.caseCode)}</strong> se marcará como <strong>“cancelada”</strong>.</p>
           <p>¿Confirmas que el cliente <strong>NO</strong> aprobó la cotización?</p>`,confirmLabel:o?"Sí, aprobó":"Sí, no aprobó",cancelLabel:"Cancelar",danger:!o})){r.disabled=!0;try{await S.update(s.id,{status:o?"aprobada":"cancelada"}),await G.recompute(s.doctorId),L(o?`Aprobación registrada para ${s.caseCode}. CS Travel Group avanzará con la gestión.`:`Registramos que el cliente no aprobó ${s.caseCode}.`,o?"success":"info"),window.dispatchEvent(new HashChangeEvent("hashchange"))}catch{ne(r),L("No se pudo actualizar el caso. Intenta de nuevo en un momento.","error"),r.disabled=!1}}}))}const q={support:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 14v-3a9 9 0 0 1 18 0v3"/><path d="M21 16.5a2.5 2.5 0 0 1-2.5 2.5H17v-7h1.5A2.5 2.5 0 0 1 21 14.5z"/><path d="M3 16.5A2.5 2.5 0 0 0 5.5 19H7v-7H5.5A2.5 2.5 0 0 0 3 14.5z"/></svg>',heart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 1 0-7.78 7.78L12 21l8.84-8.84a5.5 5.5 0 0 0 0-7.78z"/></svg>'};function Ee(){return`
    <section class="panel">
      <style>
        .docben-grid { display:grid; grid-template-columns:repeat(3, 1fr); gap:14px; }
        .docben-card { display:flex; gap:13px; align-items:flex-start; padding:16px;
          border:1px solid #eef1f7; border-radius:14px; background:#fbfcff; }
        .docben-card__icon { flex:none; width:40px; height:40px; border-radius:11px; display:grid; place-items:center;
          background:linear-gradient(135deg,#0a2d66,#0058c1); color:#fff; }
        .docben-card__icon svg { width:20px; height:20px; stroke-width:1.8; }
        .docben-card__title { display:block; color:#0a2d66; font-size:.95rem; margin-bottom:3px; }
        .docben-card__desc { margin:0; font-size:.84rem; line-height:1.5; color:#56627a; }
        @media (max-width: 980px) { .docben-grid { grid-template-columns:repeat(2, 1fr); } }
        @media (max-width: 600px) { .docben-grid { grid-template-columns:1fr; } }
      </style>
      <div class="panel__header">
        <h2 class="panel__title">Tus beneficios como aliado</h2>
        <span class="muted">Todo lo que ganas con CS Travel Group</span>
      </div>
      <div class="docben-grid">${[{icon:v.money,title:"Ingreso por cada paciente",desc:"Defines tu margen y ganas en cada viaje que coordinas. Un ingreso adicional, sin cambiar tu practica medica."},{icon:v.link,title:"Ingresos por referidos",desc:"Tu enlace de afiliado: cada paciente que llega por ti queda atribuido a tu cuenta y suma a tus ganancias."},{icon:v.briefcase,title:"Nosotros operamos todo",desc:"CS Travel Group gestiona vuelos, hoteles y traslados de principio a fin. Tu solo lideras la relacion con tu paciente."},{icon:q.support,title:"Soporte dedicado",desc:"Un equipo CST exclusivo para aliados medicos te acompana en cada caso, con prioridad."},{icon:v.activity,title:"Trazabilidad en tiempo real",desc:"Sigue el estado de cada paciente y tus ganancias desde este panel, sin llamadas ni papeleo."},{icon:q.heart,title:"Mejor experiencia para tu paciente",desc:"Le ofreces un servicio completo —tratamiento mas viaje resuelto— que eleva tu reputacion y lo fideliza."}].map(n=>`
    <article class="docben-card">
      <span class="docben-card__icon" aria-hidden="true">${n.icon}</span>
      <div>
        <strong class="docben-card__title">${d(n.title)}</strong>
        <p class="docben-card__desc">${d(n.desc)}</p>
      </div>
    </article>`).join("")}</div>
    </section>
  `}const H={escribio:{label:"Escribió",css:"escribio"},cotizo:{label:"Cotizó",css:"cotizo"},aprobado:{label:"Aprobado",css:"aprobado"},finalizado:{label:"Finalizado",css:"finalizado"}},A=["aprobado","finalizado"];function Ae(e,a){const n=e.length?`
          <div class="table-wrapper">
            <table class="data-table ref-table">
              <thead>
                <tr><th>Referido</th><th>Fecha</th><th>Estado</th><th>Monto</th><th>Tu comisión</th></tr>
              </thead>
              <tbody>${e.map(o=>{const c=H[o.status]||H.escribio,g=A.includes(o.status)&&o.amount>0?m(o.amount*(o.commissionPct||0)/100):'<span class="muted">En proceso</span>',h=o.amount>0?m(o.amount):"—",y=o.date?new Date(o.date+"T12:00:00").toLocaleDateString("es-CO",{day:"2-digit",month:"short",year:"numeric"}):"—";return`
            <tr>
              <td><strong>${d(o.name||"Referido")}</strong></td>
              <td>${y}</td>
              <td><span class="ref-status ref-status--${d(c.css)}">${c.label}</span></td>
              <td>${h}</td>
              <td>${g}</td>
            </tr>`}).join("")}</tbody>
            </table>
          </div>`:`
      <div class="ref-empty-cta">
        <p><strong>Aún no tienes referidos registrados.</strong></p>
        <p class="muted">Cada paciente que llega por tu enlace de afiliado queda atribuido a tu
        cuenta y suma comisión. Comparte tu código <strong>${d(a||"CST-MED")}</strong>
        para empezar; el equipo CST irá registrando aquí cada referido y su avance.</p>
      </div>`,t=e.length,i=e.filter(s=>A.includes(s.status)).length,r=e.filter(s=>A.includes(s.status)&&s.amount>0).reduce((s,o)=>s+o.amount*(o.commissionPct||0)/100,0);return`
    <section class="panel">
      <div class="panel__header">
        <h2 class="panel__title">Tus referidos ${O("medico-ingresos")}</h2>
        <span class="muted">Pacientes que llegan por tu enlace de afiliado</span>
      </div>
      <div class="ref-summary">
        <div class="ref-summary__stat"><span class="ref-summary__num ref-summary__num--blue">${t}</span><span class="ref-summary__lbl">Total referidos</span></div>
        <div class="ref-summary__stat"><span class="ref-summary__num ref-summary__num--amber">${i}</span><span class="ref-summary__lbl">Aprobados / Finalizados</span></div>
        <div class="ref-summary__stat"><span class="ref-summary__num ref-summary__num--green">${m(r)}</span><span class="ref-summary__lbl">Comisión generada</span></div>
      </div>
      ${n}
    </section>
  `}const Fe={async render(){const e=Q.getDoctorId(),[a,n]=await Promise.all([G.getById(e),S.getByDoctor(e)]);let t=[];try{t=await te.getByOwner("doctor",e)}catch{t=[]}let i=[];try{i=await oe.getByDoctor(e)}catch{i=[]}x=n,C=S.getActive(n).sort((p,u)=>new Date(u.updatedAt||u.createdAt)-new Date(p.updatedAt||p.createdAt));const r=n.filter(p=>R.includes(p.status)),s=n.filter(p=>ce.includes(p.status)).sort((p,u)=>new Date(u.updatedAt||u.createdAt)-new Date(p.updatedAt||p.createdAt)),o=r.reduce((p,u)=>p+(u.doctorMargin||0),0);s.reduce((p,u)=>p+(u.doctorMargin||u.doctorMarginSuggested||0),0);const c=n.reduce((p,u)=>p+pe(u),0),l=r.length?Math.round(o/r.length):0,g=n.reduce((p,u)=>p+M(u),0),h=n.length,y=new Date().getFullYear(),$=Array(12).fill(0);r.forEach(p=>{const u=new Date(p.updatedAt||p.createdAt);u.getFullYear()===y&&($[u.getMonth()]+=p.doctorMargin||0)});const k=new Date().getMonth(),B=$[k],w=k>0?$[k-1]:0,W=w>0&&B>0?Math.round((B-w)/w*100):null;return`
      <div class="page-header">
        <div>
          <h1 class="page-title"><span class="page-title__greet">${se()},</span> ${d(a.name)}</h1>
          <p class="page-subtitle">
            ${D(a.status)}
            ${a.clinicName?`<span class="chip">${d(a.clinicName)}</span>`:""}
            ${a.specialty?`<span class="chip">${d(a.specialty)}</span>`:""}
          </p>
        </div>
      </div>

      <section class="doctor-top-grid" aria-label="Resumen y decision">
        ${$e({earnedMargin:o,pipelinePending:c,momPct:W})}
        ${xe(n)}
      </section>

      <section class="doctor-kpi-row doctor-kpi-row--trio" aria-label="Indicadores">
        ${E({label:"Valor total gestionado",value:_(g),hint:`${h} paciente${h===1?"":"s"} en total`,icon:v.link,accent:"blue",trend:[18,22,26,32,38,44,50,58]})}
        ${E({label:"Pipeline potencial",value:_(c),hint:`${n.filter(p=>V.includes(p.status)).length} cotizaciones`,icon:v.trend,accent:"violet",trend:[14,20,26,32,40,48,54,60]})}
        ${E({label:"Ticket promedio",value:_(l),hint:`${r.length} caso(s) ganados`,icon:v.card,accent:"amber",trend:[30,28,34,32,38,40,44,42]})}
      </section>

      <section class="doctor-main-grid">
        <div class="panel panel--chart panel--doctor-chart">
          <div class="panel__header">
            <h2 class="panel__title">Ganancias por periodo</h2>
            <select id="generated-range" class="form__input generated-range" aria-label="Rango de tiempo">
              <option value="monthly">Mensual (${new Date().getFullYear()})</option>
              <option value="daily">Diario (este mes)</option>
              <option value="annual">Anual (historico)</option>
            </select>
          </div>
          <div class="doctor-period-card__body">
            <div id="generated-chart">${F(n,"monthly")}</div>
            <p class="chart-hint" id="generated-hint">
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 11.24V7.5a2.5 2.5 0 0 1 5 0v3.74"/><path d="M14 10.5a2.5 2.5 0 0 1 5 0v2.5a7 7 0 0 1-7 7h-1.6a4 4 0 0 1-2.83-1.17l-3-3a2 2 0 0 1 2.83-2.83L9 15"/></svg>
              Toca una barra para ver el desglose por paciente.
            </p>
          </div>
        </div>

        <div class="panel panel--dashboard-active panel--dashboard-active-compact">
          <div class="panel__header">
            <h2 class="panel__title">Casos activos</h2>
            <a href="#/doctor/cases" class="link">Ver todos →</a>
          </div>
          <div class="dashboard-active-toolbar">
            <input id="dashboard-active-search" class="form__input table-toolbar__search" type="search"
              placeholder="Buscar codigo, paciente o destino..." />
            <span class="table-toolbar__count" id="dashboard-active-count"></span>
          </div>
          <div id="dashboard-active-table">${j(C)}</div>
        </div>
      </section>

      ${Ae(i,a.sharedCode)}

      ${Ee()}

      ${X(a.sharedCode,t)}

      ${ye(a)}

      <div class="modal-overlay modal-overlay--doctor" id="period-detail-modal">
        <div class="modal modal--period" role="dialog" aria-modal="true" aria-labelledby="period-detail-title">
          <div class="modal__header">
            <div>
              <h2 class="modal__title" id="period-detail-title">Detalle del período</h2>
              <p class="modal__subtitle" id="period-detail-subtitle">Desglose de ganancias y pacientes</p>
            </div>
            <button type="button" class="modal__close" data-action="close-period-detail" aria-label="Cerrar">✕</button>
          </div>
          <div id="period-detail-body"></div>
        </div>
      </div>
    `},async afterRender(){const e=document.getElementById("generated-range"),a=document.getElementById("generated-chart"),n=l=>{U=l,Y=ge(x,l),a.innerHTML=F(x,l),fe(a)};n("monthly"),e==null||e.addEventListener("change",()=>n(e.value));const t=document.getElementById("period-detail-modal"),i=()=>{t==null||t.classList.remove("is-open"),a==null||a.querySelectorAll(".column-chart__col").forEach(l=>l.classList.remove("is-active","is-dimmed"))};t==null||t.querySelectorAll('[data-action="close-period-detail"]').forEach(l=>l.addEventListener("click",i)),t==null||t.addEventListener("click",l=>{l.target===t&&i()}),window.__periodEsc&&document.removeEventListener("keydown",window.__periodEsc),window.__periodEsc=l=>{l.key==="Escape"&&i()},document.addEventListener("keydown",window.__periodEsc),Ce(),Z();const r=document.getElementById("dashboard-active-search"),s=document.getElementById("dashboard-active-table"),o=document.getElementById("dashboard-active-count"),c=()=>{const l=(r==null?void 0:r.value.trim().toLowerCase())||"",g=C.filter(h=>l?[h.caseCode,h.patientName,h.procedure,h.origin,h.destination].join(" ").toLowerCase().includes(l):!0);o.textContent=`${Math.min(g.length,2)} de ${g.length} visibles`,s.innerHTML=j(g)};r==null||r.addEventListener("input",c),c(),Se(),K()}};function Se(){var e,a;(e=document.getElementById("copy-shared-code"))==null||e.addEventListener("click",async n=>{var r,s;const t=n.currentTarget,i=(s=(r=document.getElementById("doctor-shared-code"))==null?void 0:r.textContent)==null?void 0:s.trim();if(i)try{await navigator.clipboard.writeText(i),t.classList.add("is-copied"),t.textContent="Copiado",setTimeout(()=>{t.classList.remove("is-copied"),t.textContent="Copiar codigo"},1200)}catch{}}),(a=document.getElementById("copy-referral-link"))==null||a.addEventListener("click",async n=>{var r,s;const t=n.currentTarget,i=(s=(r=document.getElementById("doctor-referral-url"))==null?void 0:r.getAttribute("title"))==null?void 0:s.trim();if(i)try{await navigator.clipboard.writeText(i),t.textContent="Copiado!",setTimeout(()=>{t.textContent="Copiar enlace"},1500)}catch{}})}export{Fe as DoctorDashboardView,Se as bindSupportStrip,Ne as renderStatusChart,ye as renderSupportStrip};

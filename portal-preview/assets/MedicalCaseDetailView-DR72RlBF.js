import{i as D,s as S,e as n,f as h,m as y,d as M,n as ne,q as oe,l as j,a as C,t as ie,p as Y,M as re}from"./index-CIoCc3HP.js";import{S as X,s as ce}from"./StatusBadge-DVU-j1Es.js";import{l as le,b as de,w as ue,i as pe,r as P,d as ve}from"./NextStep-BxF13znb.js";import{p as ge,a as me}from"./payLink-D1tvtBC5.js";import{g as K,s as W}from"./feedback-D8MccAI0.js";import{c as he,p as fe}from"./ConfirmDialog-Budl7xlM.js";function N(e){const t=new URLSearchParams;return Object.entries(e).forEach(([a,o])=>{o!=null&&o!==""&&t.set(a,String(o))}),t.toString()}async function q(e){const t=await fetch(`/api/travel${e}`,{credentials:"same-origin"}),a=await t.json().catch(()=>null);if(!t.ok)throw new Error(a&&a.error||`Error ${t.status} al consultar inventario`);return a}const A={async locations(e){return D()?q(`/locations?${N({keyword:e})}`):{source:"demo",data:_e(e)}},async flights(e){return D()?q(`/flights?${N(e)}`):{source:"demo",data:be(e)}},async hotels(e){return D()?q(`/hotels?${N(e)}`):{source:"demo",data:$e(e)}}},I=[{iataCode:"BOG",name:"El Dorado",cityName:"Bogota",countryName:"Colombia",subType:"CITY"},{iataCode:"MDE",name:"Rionegro",cityName:"Medellin",countryName:"Colombia",subType:"CITY"},{iataCode:"MEX",name:"Benito Juarez",cityName:"Ciudad de Mexico",countryName:"Mexico",subType:"CITY"},{iataCode:"LIM",name:"Jorge Chavez",cityName:"Lima",countryName:"Peru",subType:"CITY"},{iataCode:"MIA",name:"Miami Intl",cityName:"Miami",countryName:"Estados Unidos",subType:"CITY"},{iataCode:"MAD",name:"Barajas",cityName:"Madrid",countryName:"Espana",subType:"CITY"}],R=["Avianca","LATAM","Copa Airlines","Wingo"];function J(e){let t=2166136261;for(let a=0;a<String(e).length;a++)t^=String(e).charCodeAt(a),t=Math.imul(t,16777619);return()=>{t+=1831565813;let a=t;return a=Math.imul(a^a>>>15,a|1),a^=a+Math.imul(a^a>>>7,a|61),((a^a>>>14)>>>0)/4294967296}}function T(e){const t=String(e||"").trim();if(/^[A-Za-z]{3}$/.test(t))return t.toUpperCase();const a=t.toLowerCase(),o=I.find(s=>s.cityName.toLowerCase().includes(a));return o?o.iataCode:t.slice(0,3).toUpperCase()}function _e(e){const t=String(e||"").trim().toLowerCase();return t?I.filter(a=>a.cityName.toLowerCase().includes(t)||a.iataCode.toLowerCase().includes(t)):I.slice(0,6)}function be(e){const t=T(e.origin),a=T(e.destination),o=Number(e.adults)||1,s=J(`${t}${a}${e.departureDate}${e.returnDate||""}`),c=[];for(let d=0;d<5;d++){const r=R[Math.floor(s()*R.length)],l=s()>.6?1:0,i=2+Math.floor(s()*8)+l*2,u=180+Math.floor(s()*600)+l*40,p=Math.round(u*o*(e.returnDate?1.9:1));c.push({id:`demo-fl-${d+1}`,price:p,currency:e.currency||"USD",airline:r,seatsLeft:1+Math.floor(s()*9),outbound:{from:t,to:a,departAt:`${e.departureDate}T08:00:00`,arriveAt:`${e.departureDate}T12:00:00`,stops:l,durationLabel:`${i}h`,airline:r},inbound:e.returnDate?{from:a,to:t,departAt:`${e.returnDate}T15:00:00`,arriveAt:`${e.returnDate}T19:00:00`,stops:l,durationLabel:`${i}h`,airline:r}:null})}return c.sort((d,r)=>d.price-r.price)}function $e(e){const t=["Hotel Plaza Central","Suites Bienestar","Gran Hotel Recuperacion","City Express Premium","Hotel Boutique Salud"],a=["Habitacion estandar","Suite junior","Habitacion superior"],o=Date.parse(e.checkInDate),s=Date.parse(e.checkOutDate),c=o&&s&&s>o?Math.max(1,Math.round((s-o)/864e5)):3,d=J(`${e.cityCode||e.city}${e.checkInDate}${e.checkOutDate}`);return t.map((r,l)=>({id:`demo-ho-${l+1}`,name:r,price:(45+Math.floor(d()*170))*c,currency:e.currency||"USD",nights:c,roomType:a[Math.floor(d()*a.length)],cityCode:T(e.cityCode||e.city)})).sort((r,l)=>r.price-l.price)}const O='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M17.8 19.2 16 11l3.5-3.5a2.1 2.1 0 0 0-3-3L13 8 4.8 6.2a.7.7 0 0 0-.7 1.1L8 11l-2 2-2.5-.5a.5.5 0 0 0-.5.8L6 16l1.7 2.9a.5.5 0 0 0 .8 0L11 16l3.6 4.5a.7.7 0 0 0 1.2-.2z"/></svg>',ye='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 4v16M2 8h18a2 2 0 0 1 2 2v10M2 14h20"/><path d="M6 8V6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>',H=e=>e?String(e).slice(0,10):"";function Ce(e,t){const a=Date.parse(e);return a?new Date(a+t*864e5).toISOString().slice(0,10):e}function ke(e){const t=n(e.origin||""),a=n(e.destination||""),o=H(e.travelDate),s=H(e.returnDate),c=1+(e.requiresCompanion?1:0);return`
    <details class="panel inv panel--collapse">
      <summary class="panel__header panel__header--collapse">
        <h2 class="panel__title"><span class="title-icon" aria-hidden="true">${O}</span>Inventario real de viajes</h2>
        <span class="panel__collapse-right">
          <span class="inv__src" id="inv-src" hidden></span>
          <span class="collapse-caret" aria-hidden="true">▾</span>
        </span>
      </summary>
      <p class="muted inv__hint">Busca vuelos y hoteles reales para estimar el costo base logistico. Es una referencia: el costo base final lo defines tu abajo.</p>

      <div class="inv__form">
        <div class="form__group"><label class="form__label">Origen</label><input class="form__input" id="inv-origin" value="${t}" placeholder="Bogota / BOG" /></div>
        <div class="form__group"><label class="form__label">Destino</label><input class="form__input" id="inv-destination" value="${a}" placeholder="Ciudad de Mexico / MEX" /></div>
        <div class="form__group"><label class="form__label">Ida</label><input class="form__input" type="date" id="inv-depart" value="${n(o)}" /></div>
        <div class="form__group"><label class="form__label">Regreso</label><input class="form__input" type="date" id="inv-return" value="${n(s)}" /></div>
        <div class="form__group"><label class="form__label">Pasajeros</label><input class="form__input" type="number" min="1" max="9" id="inv-adults" value="${n(c)}" /></div>
        <div class="form__group"><label class="form__label">Moneda</label>
          <select class="form__input" id="inv-currency">
            <option value="USD">USD</option>
            <option value="COP">COP</option>
            <option value="EUR">EUR</option>
            <option value="MXN">MXN</option>
          </select>
        </div>
      </div>

      <div class="inv__actions">
        <button type="button" class="btn btn--ghost" id="inv-flights-btn">${O} Buscar vuelos</button>
        <button type="button" class="btn btn--ghost" id="inv-hotels-btn">${ye} Buscar hoteles</button>
      </div>

      <div class="inv__cols">
        <div class="inv__col">
          <h3 class="inv__col-title">Vuelos</h3>
          <div id="inv-flights" class="inv__list"><p class="muted inv__empty">Sin busqueda aun.</p></div>
        </div>
        <div class="inv__col">
          <h3 class="inv__col-title">Hoteles</h3>
          <div id="inv-hotels" class="inv__list"><p class="muted inv__empty">Sin busqueda aun.</p></div>
        </div>
      </div>

      <div class="inv__summary">
        <div class="inv__summary-lines">
          <span>Vuelo: <strong id="inv-sel-flight">—</strong></span>
          <span>Hotel: <strong id="inv-sel-hotel">—</strong></span>
          <span class="inv__total">Total estimado: <strong id="inv-total">—</strong></span>
        </div>
        <button type="button" class="btn btn--primary" id="inv-apply" disabled>Usar como costo base</button>
      </div>
    </details>
  `}function V(e){const t=document.getElementById("inv-src");t&&(t.hidden=!1,e==="live"?(t.textContent="Datos reales",t.className="inv__src inv__src--live"):(t.textContent="Datos de ejemplo",t.className="inv__src inv__src--demo"))}function Me(e){var s,c,d,r;const t=`${n(((s=e.outbound)==null?void 0:s.from)||"")} → ${n(((c=e.outbound)==null?void 0:c.to)||"")}`,a=(d=e.outbound)!=null&&d.stops?`${n(e.outbound.stops)} escala(s)`:"Directo",o=e.inbound?" · ida y vuelta":" · solo ida";return`
    <div class="inv-card" data-id="${n(e.id)}">
      <div class="inv-card__main">
        <strong class="inv-card__title">${n(e.airline||"Aerolinea")}</strong>
        <span class="inv-card__meta">${t} · ${n(((r=e.outbound)==null?void 0:r.durationLabel)||"")} · ${a}${o}</span>
      </div>
      <div class="inv-card__right">
        <span class="inv-card__price">${h(e.price,e.currency||"USD")}</span>
        <button type="button" class="btn btn--ghost btn--sm inv-pick" data-kind="flight">Usar</button>
      </div>
    </div>
  `}function xe(e){return`
    <div class="inv-card" data-id="${n(e.id)}">
      <div class="inv-card__main">
        <strong class="inv-card__title">${n(e.name||"Hotel")}</strong>
        <span class="inv-card__meta">${n(e.roomType||"")} · ${n(e.nights)} noche(s)</span>
      </div>
      <div class="inv-card__right">
        <span class="inv-card__price">${h(e.price,e.currency||"USD")}</span>
        <button type="button" class="btn btn--ghost btn--sm inv-pick" data-kind="hotel">Usar</button>
      </div>
    </div>
  `}function we(){const e=document.querySelector(".inv");if(!e)return;const t=r=>document.getElementById(r),a={flight:null,hotel:null,flights:[],hotels:[],flightSource:"",hotelSource:""},o=()=>t("inv-currency").value||"USD",s=()=>{var g,v;const r=o(),l=a.flight?a.flight.currency||r:null,i=a.hotel?a.hotel.currency||r:null;t("inv-sel-flight").textContent=a.flight?h(a.flight.price,l):"—",t("inv-sel-hotel").textContent=a.hotel?h(a.hotel.price,i):"—";const u=a.flight&&a.hotel&&l!==i,p=(((g=a.flight)==null?void 0:g.price)||0)+(((v=a.hotel)==null?void 0:v.price)||0);if(u)t("inv-total").textContent=`Monedas distintas (${l} / ${i})`,t("inv-apply").disabled=!0;else{const m=l||i||r;t("inv-total").textContent=p>0?h(p,m):"—",t("inv-apply").disabled=p<=0}},c=(r,l)=>{t(r).innerHTML=`<p class="muted inv__empty">${n(l)}</p>`},d=(r,l)=>{t(r).querySelectorAll(".inv-card").forEach(i=>i.classList.toggle("is-picked",i.dataset.id===l))};t("inv-flights-btn").addEventListener("click",async()=>{const r=t("inv-origin").value.trim(),l=t("inv-destination").value.trim(),i=t("inv-depart").value;if(!r||!l||!i){c("inv-flights","Completa origen, destino y fecha de ida.");return}c("inv-flights","Buscando vuelos...");try{const{source:u,data:p}=await A.flights({origin:r,destination:l,departureDate:i,returnDate:t("inv-return").value||void 0,adults:Number(t("inv-adults").value)||1,currency:o(),max:8});V(u),a.flightSource=u,a.flights=p||[],t("inv-flights").innerHTML=a.flights.length?a.flights.map(Me).join(""):'<p class="muted inv__empty">Sin resultados para esa ruta/fecha.</p>'}catch(u){c("inv-flights",`Error: ${u.message}`)}}),t("inv-hotels-btn").addEventListener("click",async()=>{const r=t("inv-destination").value.trim(),l=t("inv-depart").value,i=t("inv-return").value||(l?Ce(l,3):"");if(!r||!l||!i){c("inv-hotels","Completa destino y fecha de ida.");return}c("inv-hotels","Buscando hoteles...");try{const{source:u,data:p}=await A.hotels({city:r,checkInDate:l,checkOutDate:i,adults:Number(t("inv-adults").value)||1,currency:o(),max:12});V(u),a.hotelSource=u,a.hotels=p||[],t("inv-hotels").innerHTML=a.hotels.length?a.hotels.map(xe).join(""):'<p class="muted inv__empty">Sin hoteles para esa ciudad/fechas.</p>'}catch(u){c("inv-hotels",`Error: ${u.message}`)}}),e.addEventListener("click",r=>{const l=r.target.closest(".inv-pick");if(!l)return;const i=l.closest(".inv-card"),u=i==null?void 0:i.dataset.id;l.dataset.kind==="flight"?(a.flight=a.flights.find(g=>g.id===u)||null,d("inv-flights",u)):(a.hotel=a.hotels.find(g=>g.id===u)||null,d("inv-hotels",u)),s()}),t("inv-apply").addEventListener("click",()=>{var g,v;const r=o(),l=a.flight?a.flight.currency||r:null,i=a.hotel?a.hotel.currency||r:null;if(a.flight&&a.hotel&&l!==i)return;const u=(((g=a.flight)==null?void 0:g.price)||0)+(((v=a.hotel)==null?void 0:v.price)||0);if(u<=0)return;if(a.flight&&a.flightSource!=="live"||a.hotel&&a.hotelSource!=="live"){S("Son datos de ejemplo: escribe el costo real a mano.","error");return}if((l||i)!=="COP"){S("El costo base va en pesos: convierte el valor y escríbelo a mano.","error");return}const p=document.getElementById("mc-base-cost");p&&(p.value=String(Math.round(u)),p.dispatchEvent(new Event("input",{bubbles:!0})),p.classList.add("field-flash"),setTimeout(()=>p.classList.remove("field-flash"),1200),p.scrollIntoView({behavior:"smooth",block:"center"}))})}const x=e=>(e.baseCost||0)+(e.csTravelMargin||0),Se={pasaporte:"Pasaporte",cedula:"Cédula",id:"ID",otro:"Documento"},Q='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2" width="16" height="20" rx="2"/><path d="M8 6h8M8 10h2M14 10h2v8M8 14h2M8 18h2"/></svg>',F='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',Z='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M20.59 13.41 13.42 20.6a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><circle cx="7" cy="7" r="1.3"/></svg>',ee='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h11v9H3zM14 9h4l3 3v3h-7z"/><circle cx="7" cy="18" r="1.6"/><circle cx="17.5" cy="18" r="1.6"/></svg>',Ee='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 17 9 11 13 15 21 7"/><polyline points="14 7 21 7 21 14"/></svg>',b={user:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>',id:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="8" cy="12" r="2"/><path d="M14 10h4M14 14h4"/></svg>',globe:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3c2.5 2.5 3.7 5.5 3.7 9S14.5 18.5 12 21"/></svg>',pin:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',calendar:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>',stetho:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 3v7a5 5 0 0 0 10 0V3"/><path d="M9 15v1a5 5 0 0 0 10 0v-2"/><circle cx="19" cy="12" r="2"/></svg>',brief:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>',message:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',note:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><path d="M9 13h6M9 17h4"/></svg>'};function B(e){return e.documentNumber?`${Se[e.documentType]||"Documento"} ${e.documentNumber}`:""}function E(e){const t=e.marketReferenceCost||0;return t>0?Math.max(0,Math.round(t-x(e))):Math.round(e.doctorMarginMax||0)}function w(e,t){return e>0?Math.round(t/e*100):0}function z(e,t,a=0){if(t<=0)return 0;const o=10**a;return Math.round(e/t*100*o)/o}function L(e){return String(e).replace(".",",")}function De(e){return e>=1e6?`$${(e/1e6).toFixed(1)}M`:`$${Math.round(e/1e3)}k`}function ae(e,t,a){const o=[...new Set([10,15,a])].filter(s=>s>t&&s<=a).sort((s,c)=>s-c).slice(0,3);return o.length?o.map(s=>`<span class="scenario-pill">${s}% → ${De(Math.round(s/100*e))}</span>`).join(""):'<span class="muted">estas en el tope</span>'}const Ge={async render(e){const{id:t}=e.params,a=e.user,o=a.role==="admin",s=await y.getById(t);if(!o&&s.doctorId!==a.doctorId)return ne("#/not-authorized"),"";const c=await M.getById(s.doctorId),d=o?"#/admin/requests":"#/doctor/cases",r=x(s)>0,l=s.status==="cotizacion enviada",i=!o&&l&&E(s)>0,u=`
      <div class="page-header">
        <div>
          <h1 class="page-title">${n(s.caseCode)}</h1>
          <p class="page-subtitle">
            ${X(s.status)}
            ${oe(s)?'<span class="chip tag-internal">Solicitud interna</span>':""}
            ${c.clinicName?`<span class="chip">${n(c.clinicName)}</span>`:""}
            ${o&&s.leadOrigin?`<span class="chip" title="Aliado que trajo al cliente (enlace ?o=); no se puede cambiar">Aliado: ${n(s.leadOrigin)}</span>`:""}
          </p>
        </div>
        <div class="page-header__actions">
          ${!o&&s.status==="solicitud enviada"&&ue(s)?`<a href="#/doctor/cases/new?edit=${n(s.id)}" class="btn btn--ghost">${j("edit")} Editar caso</a>`:""}
          ${r?'<button type="button" class="btn btn--ghost" id="quote-pdf">Descargar PDF</button>':""}
          ${!o&&s.status==="cotizacion enviada"&&(s.doctorMargin||0)>0?`<button type="button" class="btn btn--primary" id="approve-case">${j("check",{stroke:2.4})} Paciente aprobó</button>`:""}
          ${!o&&s.status==="cotizacion enviada"&&!((s.doctorMargin||0)>0)?'<span class="chip chip--amber" id="margin-gate-chip" role="button" tabindex="0" title="Ajusta y guarda tu margen antes de aprobar">Fija tu margen para aprobar</span>':""}
          <a href="${n(d)}" class="btn btn--ghost">← Volver</a>
        </div>
      </div>
      ${pe(s)}
    `;if(o)return`
        ${u}
        ${Le(s)}
        ${P(s.status,{lostReason:s.lostReason})}
        <div class="detail-grid">
          ${U(s)}
          <section class="panel">
            <h2 class="panel__title">Cotización logística</h2>
            ${Te(s)}
            <dl class="detail-list">
              <div class="detail-list__full"><dt>Detalle de cotizacion</dt><dd>${n(s.quoteDetails)||'<span class="muted">Pendiente</span>'}</dd></div>
              <div class="detail-list__full"><dt>Notas de CS Travel Group</dt><dd>${n(s.clientNotes)||'<span class="muted">Sin notas visibles</span>'}</dd></div>
              <div class="detail-list__right"><dt>Actualizado</dt><dd id="quote-updated-at">${C(s.updatedAt,!0)}</dd></div>
            </dl>
          </section>
        </div>
        ${ke(s)}
        ${Pe(s)}
      `;const p=i?qe(s):r?je(s):'<section class="panel"><p class="empty-state">CS Travel Group está preparando la cotización logística de este caso. Cuando esté lista podrás ajustar tu margen y descargarla aquí.</p></section>';return`
      ${u}
      ${ve(s)}
      ${P(s.status,{lostReason:s.lostReason})}
      <section class="case-detail-grid">
        ${p}
        ${U(s,!0)}
      </section>
    `},async afterRender(e){var o,s,c;le("medicalCases");const t=await y.getById(e.params.id);e.user.role==="admin"?(Ae(e),we()):t.status==="cotizacion enviada"&&E(t)>0&&Ie(e,t),(o=document.getElementById("quote-pdf"))==null||o.addEventListener("click",async()=>{const d=await y.getById(e.params.id),r=await M.getById(d.doctorId);te(d,r)}),(s=document.getElementById("approve-case"))==null||s.addEventListener("click",async()=>{const d=document.getElementById("approve-case");if(await he({title:"Confirmar aprobación del paciente",message:`<p class="cst-modal__note">El caso <strong>${n(t.caseCode)}</strong> pasará al estado <strong>“aprobada”</strong> y tu ganancia quedará acumulada.</p>
          <p>¿Confirmas que el paciente <strong>aprobó</strong> esta cotización?</p>`,confirmLabel:"Sí, el paciente aprobó",cancelLabel:"Cancelar"}))try{await y.update(e.params.id,{status:"aprobada"}),await M.recompute(t.doctorId),S("Aprobación registrada. CS Travel Group avanzará con la gestión del viaje.","success",{title:"¡Aprobado!"}),window.dispatchEvent(new HashChangeEvent("hashchange"))}catch{K(d,"No pudimos registrar la aprobación en este momento. Vuelve a intentarlo; si persiste, <strong>CS Travel Group</strong> lo revisará.",d)}}),de(),(c=document.getElementById("margin-gate-chip"))==null||c.addEventListener("click",()=>{var d;(d=document.querySelector(".decision-center"))==null||d.scrollIntoView({behavior:"smooth",block:"center"}),W(document.getElementById("calc-slider")),S("Fija y guarda tu margen abajo. En cuanto lo guardes aparecerá el botón para aprobar.","info",{title:"Falta fijar tu margen"})})}};function U(e,t=!1){const a=r=>r?"Si":"No";if(!t)return`
      <section class="panel panel--patient-info">
        <div class="panel__header">
          <h2 class="panel__title">Datos del paciente y viaje</h2>
        </div>
        <dl class="detail-list">
          <div><dt>Paciente</dt><dd>${n(e.patientName)}</dd></div>
          <div><dt>Nombre completo</dt><dd>${n(e.fullName)||'<span class="muted">Pendiente</span>'}</dd></div>
          <div><dt>Documento</dt><dd>${n(B(e))||'<span class="muted">Pendiente</span>'}</dd></div>
          <div><dt>Nacionalidad</dt><dd>${n(e.nationality)||'<span class="muted">Pendiente</span>'}</dd></div>
          <div><dt>Procedimiento</dt><dd>${n(e.procedure)}</dd></div>
          <div><dt>Ruta</dt><dd>${n(e.origin)} → ${n(e.destination)}</dd></div>
          <div><dt>Fecha de ida</dt><dd>${C(e.travelDate)}</dd></div>
          <div><dt>Fecha de regreso</dt><dd>${e.returnDate?C(e.returnDate):'<span class="muted">No aplica</span>'}</dd></div>
          <div class="detail-list__full"><dt>Servicios incluidos</dt><dd><strong>Vuelo:</strong> ${a(e.hasFlight)} · <strong>Hospedaje:</strong> ${a(e.requiresLodging)} · <strong>Traslados:</strong> ${a(e.requiresTransfers)} · <strong>Seguro:</strong> ${a(e.requiresInsurance)} · <strong>Acompañante:</strong> ${a(e.requiresCompanion)}</dd></div>
          <div class="detail-list__full"><dt>Idioma o condición especial</dt><dd>${n(e.languageOrSpecialCondition)||'<span class="muted">No aplica</span>'}</dd></div>
          <div class="detail-list__full"><dt>Observaciones</dt><dd>${n(e.observations)||'<span class="muted">Sin observaciones</span>'}</dd></div>
          ${e.status==="cancelada"&&e.lostReason?`<div class="detail-list__full"><dt>Motivo de no cierre</dt><dd class="text-amber">${n(e.lostReason)}</dd></div>`:""}
        </dl>
      </section>
    `;const o=C(e.travelDate)+(e.returnDate?` → ${C(e.returnDate)}`:""),s=[e.hasFlight&&"Vuelo",e.requiresLodging&&"Hospedaje",e.requiresTransfers&&"Traslados",e.requiresInsurance&&"Seguro",e.requiresCompanion&&"Acompañante"].filter(Boolean),c=B(e),d=[k(b.user,"Paciente",n(e.fullName||e.patientName),!1,"case-fact--primary"),k(b.stetho,"Procedimiento",n(e.procedure),!1,"case-fact--primary"),k(b.pin,"Ruta",`${n(e.origin)} → ${n(e.destination)}`,!1,"case-fact--primary"),k(b.calendar,"Fecha",o,!1,"case-fact--primary"),c?k(b.id,"Documento",n(c)):"",e.nationality?k(b.globe,"Nacionalidad",n(e.nationality)):"",e.languageOrSpecialCondition?k(b.message,"Idioma o condición especial",n(e.languageOrSpecialCondition),!0):"",Ne(s,e.observations),e.status==="cancelada"&&e.lostReason?k(b.note,"Motivo de no cierre",n(e.lostReason),!0):""].join("");return`
    <section class="panel panel--patient-compact">
      <div class="panel__header">
        <h2 class="panel__title"><span class="title-icon" aria-hidden="true">${b.user}</span>Datos del paciente y viaje</h2>
      </div>
      <div class="case-facts">${d}</div>
    </section>
  `}function Ne(e,t=""){const a=e.length?`<div class="svc-pills">${e.map(o=>`<span class="svc-pill"><span class="svc-pill__check" aria-hidden="true">✓</span>${n(o)}</span>`).join("")}</div>`:'<span class="case-fact__value">Por definir</span>';return`
    <div class="case-fact-row case-fact-row--services">
      <div class="case-fact">
        <span class="case-fact__icon" aria-hidden="true">${b.brief}</span>
        <div>
          <span class="case-fact__label">Servicios incluidos</span>
          ${a}
        </div>
      </div>
      <div class="case-fact">
        <span class="case-fact__icon" aria-hidden="true">${b.note}</span>
        <div>
          <span class="case-fact__label">Observaciones</span>
          <span class="case-fact__value">${t?n(t):'<span class="muted">Sin observaciones</span>'}</span>
        </div>
      </div>
    </div>
  `}function qe(e){const t=x(e),a=e.marketReferenceCost||0,o=E(e),s=w(t,o),c=Math.min(e.doctorMargin||0,o),d=w(t,c),r=t+c,l=Math.max(0,a-r),i=z(l,a,1),u=(e.doctorMarginSuggested||0)>0?e.doctorMarginSuggested:Math.round(t*.15),p=Math.min(u,o),g=w(t,p);return`
    <section class="panel decision-center" data-log-cost="${n(t)}" data-max-margin="${n(o)}" data-market="${n(a)}" data-suggested-pct="${n(g)}">
      <div class="panel__header">
        <h2 class="panel__title"><span class="decision-center__icon" aria-hidden="true">${Q}</span>Tu cotización</h2>
      </div>
      <p class="decision-center__hint">Solo tu margen es editable. El costo de CS Travel Group y el precio de mercado no cambian.</p>

      <div class="decision-center__grid">
        <div class="decision-center__control">
          <span class="decision-center__label">Tu margen</span>
          <output id="dc-pct" class="decision-center__pct">${d}%</output>
          <input id="calc-slider" type="range" min="0" max="${n(s)}" value="${n(d)}" step="1" aria-label="Tu margen" />
          <div class="decision-center__scale"><span>0%</span><span>tope ${s}%</span></div>
          <div class="decision-center__refs">
            <span class="ref-chip" role="button" tabindex="0" data-gate-chip="costo">${F} Costo CST <strong>${h(t)}</strong></span>
            <span class="ref-chip" role="button" tabindex="0" data-gate-chip="mercado">${F} Mercado <strong>${a>0?h(a):"—"}</strong></span>
          </div>
        </div>

        <div class="decision-center__result">
          <div class="result-row result-row--sep">
            <span>Precio al paciente</span>
            <strong id="dc-final">${h(r)}</strong>
          </div>
          <div class="result-row">
            <span>Tu ganancia</span>
            <strong id="dc-gain" class="text-green">${h(c)}</strong>
          </div>
          <div class="result-savings">
            <span class="result-savings__label"><span class="result-savings__icon" aria-hidden="true">${Z}</span>Ahorro del paciente</span>
            <span class="result-savings__value">
              <strong id="dc-savings">${a>0?`${h(l)} · ${L(i)}%`:"—"}</strong>
              <small id="dc-savings-pct">${a>0?"Frente al mercado":"Sin referencia de mercado"}</small>
            </span>
          </div>
        </div>
      </div>

      <div class="decision-center__foot">
        <div class="decision-center__scenarios">
          <span class="decision-center__scenarios-icon" aria-hidden="true">${Ee}</span>
          <span class="muted">Escenarios:</span>
          <span id="dc-scenarios">${ae(t,d,s)}</span>
        </div>
        <div class="decision-center__actions">
          ${g>0?`<button type="button" class="btn btn--ghost" id="calc-suggested">Usar sugerido (${g}%)</button>`:""}
          <button type="button" class="btn btn--primary" id="calc-save">Guardar y generar PDF</button>
        </div>
      </div>
      <div class="form__alert" id="calc-alert" hidden></div>
    </section>
  `}function je(e){const t=x(e),a=e.doctorMargin||0,o=t+a,s=e.marketReferenceCost||0,c=Math.max(0,s-o),d=z(c,s,1),r=o>0?Math.round(t/o*100):0,l=o>0?Math.max(0,100-r):0;return`
    <section class="panel panel--quote-summary">
      <div class="panel__header">
        <h2 class="panel__title"><span class="title-icon title-icon--blue" aria-hidden="true">${ee}</span>Cotización logística</h2>
        ${X(e.status)}
      </div>

      <div class="quote-card">
        <div class="quote-card__top">
          <div>
            <span class="muted-block">Valor final paciente</span>
            <strong>${Y(o)}</strong>
          </div>
        </div>
        <div class="quote-live-bar" aria-label="Desglose de cotizacion">
          <span class="quote-live-bar__log" style="width:${n(r)}%"></span>
          <span class="quote-live-bar__margin" style="width:${n(l)}%"></span>
        </div>
        <div class="quote-card__rows">
          <div><span class="quote-dot quote-dot--log"></span><span>Costo logístico CST</span><strong>${h(t)}</strong></div>
          <div><span class="quote-dot quote-dot--margin"></span><span>Tu margen</span><strong>${h(a)}</strong></div>
        </div>
      </div>

      ${o>0&&e.status==="aprobada"?`
      <a class="btn btn--primary btn--pay-quote"
         href="${n(ge({reference:"case:"+e.id,concept:e.caseCode||"Cotización",amount:o}))}"${me()}>
        Pagar cotización · ${h(o)} →
      </a>
      <p class="pay-quote-note">Pago seguro con tarjeta, PSE o transferencia (sin recargo).</p>`:e.status==="en gestion"||e.status==="finalizada"?`
      <div class="pay-quote-note" style="display:flex;align-items:center;gap:8px;justify-content:center;color:#16794a;font-weight:700;">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
        Pago recibido — CS Travel Group ya gestiona el viaje.
      </div>`:""}

      ${s>0?`
      <div class="quote-summary__savings">
        <span class="result-savings__label"><span class="result-savings__icon" aria-hidden="true">${Z}</span>Ahorro del paciente</span>
        <span class="result-savings__value"><strong>${h(c)} · ${L(d)}%</strong><small>Frente al mercado</small></span>
      </div>`:""}

      ${e.quoteDetails||e.clientNotes?`
      <div class="quote-summary__notes">
        <span class="quote-summary__notes-icon" aria-hidden="true">${b.note}</span>
        <div>
          ${e.quoteDetails?`<p>${n(e.quoteDetails)}</p>`:""}
          ${e.clientNotes?`<p class="muted">Notas de CS Travel Group: ${n(e.clientNotes)}</p>`:""}
        </div>
      </div>`:""}

      <p class="quote-summary__updated">Actualizado: ${C(e.updatedAt,!0)}</p>
    </section>
  `}function k(e,t,a,o=!1,s=""){return`
    <div class="case-fact${o?" case-fact--full":""}${s?` ${s}`:""}">
      <span class="case-fact__icon" aria-hidden="true">${e}</span>
      <div>
        <span class="case-fact__label">${t}</span>
        <span class="case-fact__value">${a}</span>
      </div>
    </div>
  `}function Ie(e,t){var g;const a=document.querySelector(".decision-center"),o=document.getElementById("calc-slider");if(!a||!o)return;const s=Number(a.dataset.logCost)||0,c=Number(a.dataset.market)||0,d=Number(a.dataset.maxMargin)||0,r=w(s,d),l=Number(a.dataset.suggestedPct)||0,i=v=>document.getElementById(v),u=()=>Math.min(d,Math.round(s*((Number(o.value)||0)/100))),p=()=>{const v=u(),m=s+v,f=w(s,v),_=Math.max(0,c-m),$=z(_,c,1);i("dc-pct").textContent=`${f}%`,i("dc-final").textContent=h(m),i("dc-gain").textContent=h(v),i("dc-savings").textContent=c>0?`${h(_)} · ${L($)}%`:"—",i("dc-savings-pct").textContent=c>0?"Frente al mercado":"Sin referencia de mercado",i("dc-scenarios").innerHTML=ae(s,f,r)};o.addEventListener("input",p),(g=i("calc-suggested"))==null||g.addEventListener("click",()=>{o.value=String(l),p()}),i("calc-save").addEventListener("click",async()=>{const v=i("calc-alert"),m=i("calc-save");v.hidden=!0,m.disabled=!0;const f=u(),_=s+f;try{await y.update(e.params.id,{doctorMargin:f,finalPatientValue:_}),await M.recompute(t.doctorId);const $=await y.getById(e.params.id),se=await M.getById($.doctorId);te($,se),v.textContent="Margen guardado. Generando tu cotizacion en PDF...",v.className="form__alert form__alert--success",v.hidden=!1}catch($){v.textContent=`Error al guardar: ${$.message}`,v.className="form__alert",v.hidden=!1,W(m)}finally{m.disabled=!1}}),a.querySelectorAll("[data-gate-chip]").forEach(v=>{v.addEventListener("click",()=>{K(v,"Estos valores los define <strong>CS Travel Group</strong>. Tú solo ajustas tu margen; el resto lo calculamos por ti.",v)})})}function te(e,t){const a=x(e)+(e.doctorMargin||0),o=e.marketReferenceCost||0,s=o-a,c=[e.hasFlight&&"Vuelos",e.requiresLodging&&"Hospedaje",e.requiresTransfers&&"Traslados",e.requiresInsurance&&"Seguro de viaje",e.requiresCompanion&&"Acompañante"].filter(Boolean),d=(t.clinicName||t.name||"Cotización de viaje").toUpperCase(),r=t.specialty||"Cotización de viaje médico",l=[t.name,t.phone,t.email].filter(Boolean).join(" · "),i=window.open("","_blank");if(!i){S("Tu navegador bloqueó la ventana de la cotización. Permite ventanas emergentes para descargarla.","error");return}i.document.write(`<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="utf-8" />
  <title>Cotizacion ${n(e.caseCode)} - ${n(d)}</title>
  <style>
    body { font-family: -apple-system, "Segoe UI", Roboto, sans-serif; color: #1a2330; margin: 40px; }
    .head { display: flex; justify-content: space-between; align-items: center; border-bottom: 3px solid #0a2540; padding-bottom: 16px; }
    .brand { font-size: 1.6rem; font-weight: 800; color: #0a2540; }
    .muted { color: #6b7787; font-size: .9rem; }
    h2 { color: #0a2540; margin-top: 28px; font-size: 1.1rem; }
    table { width: 100%; border-collapse: collapse; margin-top: 8px; }
    td { padding: 8px 0; border-bottom: 1px solid #e8ecf1; font-size: .95rem; }
    td:first-child { color: #6b7787; width: 40%; }
    .total { margin-top: 24px; padding: 18px; background: #f2f5f8; border-radius: 12px; display: flex; justify-content: space-between; align-items: center; }
    .total strong { font-size: 1.6rem; color: #0058c1; }
    .savings { margin-top: 10px; font-size: .92rem; color: #0058c1; font-weight: 600; }
    .foot { margin-top: 36px; font-size: .8rem; color: #97a1ad; border-top: 1px solid #e8ecf1; padding-top: 12px; }
    @media print { body { margin: 16px; } }
  </style>
</head>
<body>
  <div class="head">
    <div>
      <div class="brand">${n(d)}</div>
      <div class="muted">${n(r)}</div>
    </div>
    <div class="muted" style="text-align:right">
      Cotizacion ${n(e.caseCode)}<br/>
      ${n(C(e.updatedAt||e.createdAt)||"")}
    </div>
  </div>

  <h2>Detalle del viaje</h2>
  <table>
    <tr><td>Paciente</td><td>${n(e.fullName||e.patientName)}</td></tr>
    ${e.documentNumber?`<tr><td>Documento</td><td>${n(B(e))}</td></tr>`:""}
    ${e.nationality?`<tr><td>Nacionalidad</td><td>${n(e.nationality)}</td></tr>`:""}
    <tr><td>Procedimiento</td><td>${n(e.procedure)}</td></tr>
    <tr><td>Ruta</td><td>${n(e.origin)} → ${n(e.destination)}</td></tr>
    <tr><td>Fecha de ida</td><td>${C(e.travelDate)}</td></tr>
    ${e.returnDate?`<tr><td>Fecha de regreso</td><td>${C(e.returnDate)}</td></tr>`:""}
    <tr><td>Servicios incluidos</td><td>${c.length?c.map(n).join(" · "):"Por definir"}</td></tr>
    ${e.quoteDetails?`<tr><td>Detalle</td><td>${n(e.quoteDetails)}</td></tr>`:""}
  </table>

  <div class="total">
    <span>Valor total del paquete logístico</span>
    <strong>${h(a)}</strong>
  </div>
  ${o>0&&s>0?`<p class="savings">Ahorras ${h(s)} frente al precio promedio del mercado.</p>`:""}

  <div class="foot">
    Cotizacion valida por 15 dias a partir de su emision. Sujeta a disponibilidad de tarifas.
    ${l?`Emitida por ${n(l)}.`:`Emitida por ${n(d)}.`}
  </div>
</body>
</html>`),i.document.close(),i.focus(),i.print()}function Te(e){const t=x(e),a=e.doctorMargin||0,o=a<=0&&!["finalizada","cancelada"].includes(e.status);return`
    <div class="breakdown">
      ${ie({segments:[{key:"trip",label:"Costo del viaje",value:t,color:"#0a2d66"},{key:"doctor",label:"Margen del médico",value:a,color:"#0058c1"}],formatValue:h})}
      <div class="breakdown__total">
        <span class="muted-block">Valor final paciente</span>
        <strong class="breakdown__total-value ${o?"":"text-green"}">${Y(t+a)}</strong>
      </div>
      ${o?`<p class="breakdown__pending-note">${j("hourglass")} Pendiente: el <strong>valor final</strong> se completa cuando el <strong>médico fije su margen</strong> al aprobar.</p>`:""}
    </div>
  `}const Be='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',G='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/></svg>',ze='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="m15 9-6 6M9 9l6 6"/></svg>';function Le(e){const t={"solicitud enviada":{tone:"action",step:"Paso 1 de 3",icon:Q,title:"Arma la cotización del viaje",desc:"Pon el costo del viaje, el precio para el médico y el precio de mercado, y guarda. La cotización se enviará al médico, que definirá su propio margen al aprobar.",cta:"Ir a la cotización",target:"baseCost"},"cotizacion enviada":{tone:"wait",icon:G,title:"Cotización enviada al médico",desc:"Ahora le toca al médico: debe fijar su margen y aprobar. No tienes acción pendiente; te avisaremos en la campana cuando apruebe.",cta:null},aprobada:{tone:"wait",step:"Paso 2 de 3",icon:G,title:"Aprobado · esperando el pago del médico",desc:"El caso pasa solo a “en gestión” cuando llega el pago en línea. Si el médico pagó por transferencia y ya verificaste el comprobante, cambia el estado a “En gestión” abajo.",cta:null},"en gestion":{tone:"action",step:"Paso 3 de 3",icon:ee,title:"En gestión · coordina el viaje",desc:"Cuando el viaje esté completado, marca el caso como “finalizada” para cerrarlo y registrar la ganancia.",cta:"Actualizar estado",target:"status",value:"finalizada"},finalizada:{tone:"done",icon:Be,title:"Caso finalizado",desc:"Este caso está cerrado y la ganancia quedó registrada. No hay más pasos.",cta:null},cancelada:{tone:"cancel",icon:ze,title:"Caso cancelado",desc:e.lostReason?`Motivo registrado: ${n(e.lostReason)}`:"Este caso fue cancelado.",cta:null}},a=t[e.status]||t["solicitud enviada"];return`
    <section class="case-nextstep case-nextstep--${n(a.tone)}" aria-label="Siguiente paso">
      <span class="case-nextstep__icon" aria-hidden="true">${a.icon}</span>
      <div class="case-nextstep__body">
        ${a.step?`<span class="case-nextstep__step">${a.step}</span>`:""}
        <strong class="case-nextstep__title">${a.title}</strong>
        <p class="case-nextstep__desc">${a.desc}</p>
      </div>
      ${a.cta?`<button type="button" class="btn btn--primary case-nextstep__cta"
        data-nextstep-target="${n(a.target)}"${a.value?` data-nextstep-value="${n(a.value)}"`:""}>${n(a.cta)} →</button>`:""}
    </section>
  `}function Pe(e){const t=re.map(a=>`<option value="${n(a)}" ${a===e.status?"selected":""}>${ce(a)}</option>`).join("");return`
    <section class="panel panel--admin panel--quote-build">
      <div class="panel__header">
        <h2 class="panel__title">Cotización del viaje</h2>
        <span class="muted">El médico define su propio margen al aprobar</span>
      </div>
      <form id="medical-case-manage-form" class="form">
        <p class="quote-build__intro">Pon el <strong>costo del viaje</strong> (lo que le cobras al médico por todo el viaje) y el <strong>precio de mercado</strong>. El médico le sumará su propio margen al aprobar; el sistema calcula solo su tope.</p>

        <div class="form--grid quote-build__prices">
          <div class="form__group">
            <label class="form__label">Costo del viaje <span class="form__hint-inline">(lo que paga el médico · su “costo logístico”)</span></label>
            <input type="number" id="mc-base-cost" name="baseCost" class="form__input" value="${n(e.baseCost||0)}" min="0" />
          </div>
          <div class="form__group">
            <label class="form__label">Precio de mercado <span class="form__hint-inline">(fija el tope del médico)</span></label>
            <input type="number" id="mc-market" name="marketReferenceCost" class="form__input" value="${n(e.marketReferenceCost||0)}" min="0" />
          </div>
        </div>

        <!-- Resumen en vivo: tope del médico + aviso de que su parte queda pendiente. -->
        <div class="quote-build__summary" id="mc-quote-summary">
          <div class="quote-build__stat">
            <span>Tope del margen del médico <em>(mercado − costo del viaje)</em></span>
            <strong id="mc-doctor-cap" class="text-blue">${h(E(e))}</strong>
          </div>
          <div class="quote-build__stat quote-build__stat--note">
            <span id="mc-cap-note">El médico define su margen (de 0 al tope) al aprobar. Hasta entonces, la cotización queda <strong>pendiente de su parte</strong>.</span>
          </div>
        </div>

        <!-- Opcional: desglose por persona + notas. Colapsado por defecto. -->
        <details class="quote-build__optional"${e.quoteDetails||e.clientNotes||e.adminNotes?" open":""}>
          <summary>Desglose de precios y notas <span class="muted">(opcional)</span></summary>
          <div class="form--grid quote-build__optional-grid">
            <div class="form__group form__group--full">
              <label class="form__label">Desglose de precios / por persona</label>
              <textarea name="quoteDetails" class="form__input" rows="3" placeholder="Ej: 2 pasajeros × $1.200.000 · hotel 3 noches × $300.000…">${n(e.quoteDetails||"")}</textarea>
            </div>
            <div class="form__group form__group--full">
              <label class="form__label">Notas visibles para el médico</label>
              <textarea name="clientNotes" class="form__input" rows="2">${n(e.clientNotes||"")}</textarea>
            </div>
            <div class="form__group form__group--full">
              <label class="form__label">Observaciones internas <span class="form__hint-inline">(no se muestran al médico)</span></label>
              <textarea name="adminNotes" class="form__input" rows="2">${n(e.adminNotes||"")}</textarea>
            </div>
          </div>
        </details>

        <div class="form__group form__group--full quote-build__status">
          <label class="form__label">Estado de la operación</label>
          <select name="status" class="form__input">${t}</select>
          <small class="form__hint">Al guardar una cotización nueva, avanza solo a “cotización enviada”. Cámbialo a mano solo para finalizar o cancelar.</small>
        </div>
        <div class="form__alert form__group--full" id="medical-case-manage-alert" hidden></div>
        <div class="form__actions form__group--full">
          <button type="submit" class="btn btn--primary">Guardar cotización</button>
          <a href="#/admin/quotes?from=case:${n(e.id)}" class="btn btn--ghost">Generar itinerario PDF →</a>
        </div>
      </form>
    </section>
  `}function Ae(e){var l;const t=document.getElementById("medical-case-manage-form"),a=document.getElementById("medical-case-manage-alert");t.addEventListener("submit",async i=>{i.preventDefault(),a.hidden=!0;const u=Number(t.baseCost.value)||0,p=Number(t.marketReferenceCost.value)||0,g=await y.getById(e.params.id),v=Number(g.doctorMargin)||0,m=p>0?Math.max(0,p-u):0,f={status:t.status.value,baseCost:u,csTravelMargin:0,doctorMargin:v,doctorMarginSuggested:0,doctorMarginMax:m,marketReferenceCost:p,finalPatientValue:u+v,quoteDetails:t.quoteDetails.value.trim(),clientNotes:t.clientNotes.value.trim(),adminNotes:t.adminNotes.value.trim()};if(f.status==="solicitud enviada"&&u>0&&(f.status="cotizacion enviada"),f.status==="cancelada"){const _=await fe({title:"Cancelar el caso",message:'<p class="cst-modal__note">Cuéntanos por qué no se cerró. Sirve para el análisis.</p>',label:"Motivo",placeholder:"Ej. el paciente aplazó el procedimiento…",value:g.lostReason||"",required:!0,confirmLabel:"Cancelar caso",cancelLabel:"Volver",danger:!0});if(_===null)return;f.lostReason=_}try{await y.update(e.params.id,f);const _=await y.getById(e.params.id);await M.recompute(_.doctorId),a.textContent="Caso actualizado correctamente.",a.className="form__alert form__alert--success",a.hidden=!1,setTimeout(()=>window.dispatchEvent(new HashChangeEvent("hashchange")),600)}catch(_){a.textContent=`Error al guardar: ${_.message}`,a.className="form__alert",a.hidden=!1}});const o=i=>Number(i==null?void 0:i.value)||0,s=i=>h(Math.round(i)),c=document.getElementById("mc-doctor-cap"),d=document.getElementById("mc-cap-note"),r=()=>{const i=o(t.baseCost),u=o(t.marketReferenceCost);if(u>0){const p=Math.max(0,u-i);c&&(c.textContent=s(p)),d&&(d.innerHTML=p>0?"El médico define su margen (de 0 al tope) al aprobar. Hasta entonces, la cotización queda <strong>pendiente de su parte</strong>.":"Ojo: el costo del viaje iguala o supera el precio de mercado; al médico no le queda margen.")}else c&&(c.textContent="—"),d&&(d.textContent="Pon el precio de mercado para fijar el tope del margen del médico.")};["baseCost","marketReferenceCost"].forEach(i=>{var u;return(u=t.elements[i])==null?void 0:u.addEventListener("input",r)}),r(),(l=document.querySelector(".case-nextstep__cta"))==null||l.addEventListener("click",i=>{const u=i.currentTarget,p=u.dataset.nextstepTarget,g=u.dataset.nextstepValue;t.scrollIntoView({behavior:"smooth",block:"start"});const v=t.elements[p];v&&(g&&(v.value=g,v.dispatchEvent(new Event("change",{bubbles:!0}))),setTimeout(()=>{var f,_;const m=v.offsetParent===null?v.nextElementSibling:v;(f=m==null?void 0:m.focus)==null||f.call(m),(_=m==null?void 0:m.classList)==null||_.add("field-flash"),setTimeout(()=>{var $;return($=m==null?void 0:m.classList)==null?void 0:$.remove("field-flash")},1200)},420))})}export{Ge as MedicalCaseDetailView};

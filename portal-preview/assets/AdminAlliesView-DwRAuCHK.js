import{i as Q,s as g,z as fe,e as o,F as X,L as Z,A as Me,B as V,a as C,D as Be,E as Pe,G as Oe,P as _e,H as $e,I as we,J as Y,K,N as be,O as Re,Q as O,R as Ee,T as He,V as Fe,W as Ue,X as ye}from"./index-CIoCc3HP.js";import{d as Ae,c as Se,b as P}from"./csv-O1YX-rHC.js";import{c as B}from"./ConfirmDialog-Budl7xlM.js";import{d as Ve,p as ee,a as Ge}from"./partnerQr-CWIQ2AYo.js";import{b as We,S as Qe}from"./SectionTabs-Dp0_ZOTR.js";const I=Me,te=[...X,...Z],ae={ejecutivo:"Ejecutivo",comunidad:"Comunidad",colaboradores:"Colaboradores"},L=e=>e.allyType==="medico",ke=e=>L(e)?`Médico · ${e.specialty||"sin especialidad"}`:ae[e.channel]||e.channel||"-",Le=e=>L(e)?e.personType==="juridica"?"Clínica o centro médico":"Médico independiente":`${e.employees||"-"} colaboradores`,ve={"/":"Inicio","/empresas":"Empresas","/medicos":"Médicos","/reservas":"Reservas","/contacto":"Contacto"},Ye=["aliados","pago","pagar","portal","empresas","medicos","contacto","reservas","terminos","privacidad","reembolso","accesibilidad","api","admin","assets","css","js","login","cstravel","cstravelgroup","inicio","index"],Ke=["sas","sa","ltda","de","la","el","los","las","y","grupo","group","the","fundacion","clinica","empresa"];function Je(e){const a=String(e||"").normalize("NFD").replace(new RegExp("\\p{M}","gu"),"").toLowerCase().replace(/[^a-z0-9 ]/g," ").split(/\s+/).filter(l=>l&&!Ke.includes(l)&&!/^\d+$/.test(l)),t=a[0]||"";return t.length>=4?t.slice(0,10):a.join("").slice(0,10)}function he(e){return/^[a-z0-9]+$/.test(e)?e.length<4||e.length>10?"El código debe tener entre 4 y 10 caracteres.":/^[a-z]/.test(e)?/\d{2,}$/.test(e)||/(19|20)\d\d/.test(e)?"Sin números correlativos ni años: usa la marca del aliado.":Ye.includes(e)?"Ese nombre está reservado por una página del sitio.":"":"El código debe empezar por una letra.":"Solo letras minúsculas y números: sin tildes, espacios, guiones ni guiones bajos."}let _=[],$=null,b="",j="";const Ce={q:"",status:"todos",origin:"todos",from:"",to:"",owner:"todos",idle:"0",due:!1},m={...Ce};let D="list";const W=["activo","rechazado","vencido"],Xe=()=>{const e=new Date;return`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,"0")}-${String(e.getDate()).padStart(2,"0")}`},Te=e=>e?C(`${e}T12:00:00`):"-",M=e=>!!e.nextActionAt&&e.nextActionAt<=Xe()&&!W.includes(e.status),Ie=e=>{const a=Date.parse(e.updatedAt||e.createdAt||"");return Number.isFinite(a)?Math.floor((Date.now()-a)/864e5):0},Ze=()=>{var e;return String(((e=He.getSession())==null?void 0:e.email)||"").toLowerCase()};async function U(e,a={}){const t=await fetch("/api/aliados/admin",{method:"POST",credentials:"same-origin",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:e,...a})}),l=await t.json().catch(()=>({}));if(!t.ok||!l.ok)throw new Error(l.error||`Error ${t.status}`);return l}function et(){try{return JSON.parse(localStorage.getItem(Re)||"[]")}catch{return[]}}function tt(){const e=a=>new Date(Date.now()-a*6e4).toISOString();return{id:"demo-revision",caseNumber:"AL-2026-0006",company:"Hotel Puerta de Oro S.A.S.",nit:"900987654-1",contactName:"Mauricio Lara",position:"Representante legal",phone:"+57 310 555 0909",email:"mlara@puertadeoro.co",employees:"51-200",channel:"comunidad",personType:"juridica",origin:"kaiva",status:"en_evaluacion",memberId:"demo",tags:[],owner:"",notes:[],documents:["cedula","rut","camara","banco"].map((a,t)=>({type:a,status:"cargado",fileName:`${a}.pdf`,size:184e3+t*41e3,uploadedAt:e(95-t*6)})),signature:{name:"Mauricio Lara Ortiz",doc:"72.145.908",position:"Representante legal",signedAt:e(38),agreementVersion:"2026-09-17",agreementHash:"9f2c4b1e8a7d3065c1b2e4f98a0d7c6b5e3f21a4d8c7b690e1f2a3b4c5d6e7f8"},submittedAt:e(38),history:[{at:e(120),by:"registro",from:"",to:"registrado"},{at:e(38),by:"aliado",from:"registrado",to:"en_evaluacion"}],createdAt:e(120),accessExpiresAt:new Date(Date.now()+6*864e5).toISOString()}}function at(){const e=a=>new Date(Date.now()-a*864e5).toISOString();return[...et(),Be(),tt(),{id:"demo-medico",caseNumber:"AL-2026-0002",allyType:"medico",company:"Dra. Laura Pérez · Dermatología",nit:"1045678912",contactName:"Laura Pérez",position:"Médica dermatóloga",phone:"+57 301 555 0707",email:"lperez@dermavital.co",specialty:"Dermatología",personType:"natural",origin:"",status:"registrado",memberId:"demo",documents:[{type:"cedula",status:"cargado",fileName:"cedula.pdf",size:142e3,uploadedAt:e(0)}],signature:null,tags:[],owner:"",notes:[],history:[{at:e(1),by:"registro",from:"",to:"registrado"}],createdAt:e(1),accessExpiresAt:new Date(Date.now()+6*864e5).toISOString()},{id:"demo-1",caseNumber:"AL-2026-0003",company:"Clínica Atlántico S.A.S.",nit:"900456789-1",contactName:"Laura Mendoza",position:"Gerente de talento humano",phone:"+57 300 555 0101",email:"laura@clinicaatlantico.co",employees:"51-200",channel:"colaboradores",origin:"drchapman",status:"pendiente",nextAction:"Primera llamada",nextActionAt:e(1).slice(0,10),tags:["salud","prioridad alta"],owner:"comercial@cstravel.com",notes:[],history:[{at:e(0),by:"formulario",from:"",to:"pendiente"}],memberId:"",createdAt:e(0)},{id:"demo-2",caseNumber:"AL-2026-0004",company:"Logística del Caribe",nit:"901234567-3",contactName:"Andrés Pérez",position:"Director financiero",phone:"+57 315 555 0202",email:"aperez@logcaribe.com",employees:"11-50",channel:"ejecutivo",origin:"",status:"contactado",nextAction:"Enviar propuesta",nextActionAt:e(-2).slice(0,10),tags:["logística"],owner:"",updatedAt:e(20),notes:[{at:e(1),by:"admin",text:"Llamada inicial. Interesado en viajes de la gerencia a Miami."}],history:[],memberId:"",createdAt:e(3)},{id:"demo-3",caseNumber:"AL-2026-0005",company:"Fundación Mar Azul",nit:"800111222-9",contactName:"Sofía Ríos",position:"Directora ejecutiva",phone:"+57 320 555 0303",email:"sofia@marazul.org",employees:"201-500",channel:"comunidad",origin:"kaiva",status:"activo",notes:[],history:[],memberId:"x",partnerCode:"marazul",partnerTarget:"/",signEnvelopeId:"demo-sobre-001",envelopeSentAt:e(14),signedAt:e(12),signerName:"Sofía Ríos",signerEmail:"sofia@marazul.org",signerDoc:"32456789",signerIp:"181.49.22.10",documentHash:"a3f1c9e84b77d2",certificateUrl:"#",contractVersion:"borrador-2026-09",createdAt:e(12)}]}const De=e=>{const a=I[e]||{label:e,badge:"badge--gray"};return`<span class="badge ${o(a.badge)}">${o(a.label)}</span>`},R=e=>Array.isArray(e.documents);function ze(e){const a=Date.parse(e.submittedAt||e.updatedAt||e.createdAt||"");if(!Number.isFinite(a))return"";const t=Math.max(1,Math.round((Date.now()-a)/6e4));return t<60?`espera hace ${t} min`:t<48*60?`espera hace ${Math.round(t/60)} h`:`espera hace ${Math.round(t/1440)} días`}function G(e){if(!R(e))return"";if(e.status==="en_evaluacion")return ze(e);if(!["registrado","correccion"].includes(e.status))return"";const a=O(e),t=Ue(e);return`${a.uploaded} de ${a.total} documentos${t!==null?` · vence en ${t} d`:""}`}function ot(e){if(!R(e))return!0;const a=O(e);return e.status==="en_evaluacion"&&!!e.signature&&a.approved===a.total}const it=e=>{let a=String(e||"").replace(/\D/g,"");return a.length===10&&a.startsWith("3")&&(a="57"+a),a?`https://wa.me/${a}`:""},xe=e=>String(e||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();function st(e){const a=xe(m.q.trim());return e.filter(t=>{if(m.status==="completando"){if(!["registrado","correccion"].includes(t.status))return!1}else if(m.status!=="todos"&&t.status!==m.status)return!1;if(m.origin==="directo"&&t.origin||m.origin!=="todos"&&m.origin!=="directo"&&t.origin!==m.origin)return!1;const l=(t.createdAt||"").slice(0,10);return!(m.from&&l<m.from||m.to&&l>m.to||m.owner==="sin"&&t.owner||m.owner!=="todos"&&m.owner!=="sin"&&t.owner!==m.owner||Number(m.idle)>0&&(W.includes(t.status)||Ie(t)<Number(m.idle))||m.due&&!M(t)||a&&!xe([t.caseNumber,t.company,t.nit,t.contactName,t.email,t.phone,t.origin,...t.tags||[]].join(" ")).includes(a))})}function qe(e){return e!=null&&e.length?`<div class="ally-tags">${e.map(a=>`<span class="ally-tag">${o(a)}</span>`).join("")}</div>`:""}function nt(e){if(W.includes(e.status))return'<span class="muted">—</span>';if(!e.nextActionAt){const t=Ie(e);return`<span class="muted">Sin programar${t>=7?` · ${t} d sin actividad`:""}</span>`}const a=M(e);return`
    <span class="badge ${a?"badge--red":"badge--blue"}">${a?"Vencida":"Programada"} · ${Te(e.nextActionAt)}</span>
    ${e.nextAction?`<div class="muted" style="margin-top:4px;">${o(e.nextAction)}</div>`:""}
    ${e.owner?`<div class="muted">${o(e.owner.split("@")[0])}</div>`:""}`}function rt(e){return`
    <div class="kanban-board ally-board">
      ${[...X,...Z.filter(t=>e.some(l=>l.status===t))].map((t,l)=>{const u=e.filter(n=>n.status===t);return`
          <article class="kanban-column" data-status="${o(t)}" data-col-index="${l}">
            <header class="kanban-column__header"><h2>${I[t].label}</h2><span>${u.length}</span></header>
            <div class="kanban-column__body">
              ${u.map(n=>`
                <div class="kanban-card ${M(n)?"ally-card--due":""}" draggable="true" data-id="${o(n.id)}">
                  <div class="kanban-card__top">
                    <strong>${o(n.company)}</strong>
                    ${n.origin?`<span class="code-chip" style="font-size:.7rem;">${o(n.origin)}</span>`:""}
                  </div>
                  <p class="kanban-card__route muted">${o(n.contactName)} · ${o(ke(n))}</p>
                  ${qe(n.tags)}
                  ${G(n)?`<span class="badge ${n.status==="en_evaluacion"?"badge--blue":"badge--gray"}">${o(G(n))}</span>`:""}
                  ${!W.includes(n.status)&&n.nextActionAt?`<span class="badge ${M(n)?"badge--red":"badge--blue"}">${o(n.nextAction||"Seguimiento")} · ${Te(n.nextActionAt)}</span>`:""}
                  <select class="form__input only-mobile" data-board-status="${o(n.id)}" aria-label="Cambiar estado">
                    ${te.map(r=>`<option value="${o(r)}" ${r===n.status?"selected":""}>${I[r].label}</option>`).join("")}
                  </select>
                </div>`).join("")||'<p class="muted" style="font-size:.82rem;text-align:center;margin:12px 0;">Sin solicitudes</p>'}
            </div>
          </article>`}).join("")}
    </div>`}function lt(e){const a=new Date(e);if(Number.isNaN(a.getTime()))return"—";const t=a.toLocaleDateString("es-CO",{day:"numeric",month:"short"}).replace(".","");return`<span class="nowrap">${o(t)}</span><div class="muted">${a.getFullYear()}</div>`}function dt(e){return e.length?e.map(a=>`
    <tr class="ally-row ${a.id===b?"is-selected":""}" data-id="${o(a.id)}">
      <td>
        <strong>${o(a.company)}</strong>
        <div class="muted">NIT ${o(a.nit)}${a.caseNumber?` · ${o(a.caseNumber)}`:""}</div>
        <div class="muted">${lt(a.createdAt)}</div>
        ${qe(a.tags)}
      </td>
      <td>
        ${o(a.contactName)}
        <div class="muted">${o(a.position)}</div>
      </td>
      <td>
        ${o(ke(a))}
        <div class="muted">${o(Le(a))}</div>
        <div class="ally-origin">${a.origin?`<span class="code-chip">${o(a.origin)}</span>`:'<span class="muted">Directo</span>'}</div>
      </td>
      <td>${De(a.status)}${G(a)?`<div class="muted">${o(G(a))}</div>`:""}</td>
      <td>${nt(a)}</td>
      <td class="col-center"><button type="button" class="btn btn--ghost btn--sm" data-open="${o(a.id)}">Gestionar</button></td>
    </tr>`).join(""):`<tr><td colspan="6" class="empty-state">${_.length?"Ninguna solicitud coincide con los filtros.":"Todavía no hay aliados registrados. Comparte el registro del portal para recibir los primeros."}</td></tr>`}const J={cargado:{label:"Por revisar",badge:"badge--blue"},aprobado:{label:"Aprobado",badge:"badge--green"},rechazado:{label:"Corregir",badge:"badge--red"}};function ct(e){if(!R(e))return"";const a=V(e),t=O(e),l=e.status==="en_evaluacion",u=_e[$e(e.personType)].label,n=l?`${t.approved} de ${t.total} aprobados${t.rejected?` · ${t.rejected} por corregir`:""} · ${ze(e)}`:`${t.uploaded} de ${t.total} documentos cargados${e.status==="registrado"?" · el aliado todavía no lo envía":""}`;return`
    <section class="xp" aria-label="Expediente">
      <div class="xp__head">
        <div>
          <h3 class="xp__title">Expediente <span class="muted">· ${o(u)}</span></h3>
          <p class="muted xp__summary">${o(n)}</p>
        </div>
        ${De(e.status)}
      </div>
      <div class="xp__body">
        <ul class="xp__list">
          ${a.map(r=>{var h,x;return`
            <li>
              <button type="button" class="xp__item ${r.file?"":"is-missing"}" data-xp-doc="${o(r.type)}" ${r.file?"":"disabled"}>
                <span class="xp__item-title">${o(r.title)}</span>
                <span class="xp__item-meta">${r.file?`${o(Ee(r.file.size||0))} · ${C(r.file.uploadedAt)}`:"No lo ha subido"}</span>
                ${r.file?`<span class="badge ${((h=J[r.file.status])==null?void 0:h.badge)||"badge--gray"}">${o(((x=J[r.file.status])==null?void 0:x.label)||r.file.status)}</span>`:'<span class="badge badge--gray">Falta</span>'}
              </button>
            </li>`}).join("")}
          <li>
            <button type="button" class="xp__item ${e.signature?"":"is-missing"}" data-xp-doc="__firma" ${e.signature?"":"disabled"}>
              <span class="xp__item-title">Acuerdo firmado</span>
              <span class="xp__item-meta">${e.signature?`${o(e.signature.name)} · ${C(e.signature.signedAt,!0)}`:"Sin firmar"}</span>
              <span class="badge ${e.signature?"badge--green":"badge--gray"}">${e.signature?"Firmado":"Falta"}</span>
            </button>
          </li>
        </ul>
        <div class="xp__viewer" id="xp-viewer">
          <p class="xp__empty">${t.uploaded||e.signature?"Elige un documento de la lista para verlo aquí.":"El aliado todavía no ha subido documentos."}</p>
        </div>
      </div>
      ${l?`
      <div class="xp__actions">
        <div class="form__group" style="flex:1;min-width:240px;">
          <label class="form__label" for="xp-message">Mensaje para el aliado</label>
          <textarea id="xp-message" class="form__input" rows="2" maxlength="1000" placeholder="Opcional al pedir corrección. Obligatorio si rechazas."></textarea>
        </div>
        <div class="xp__buttons">
          <button type="button" class="btn btn--primary" id="xp-return" ${t.rejected?"":"disabled"}>Devolver para corrección${t.rejected?` (${t.rejected})`:""}</button>
          <button type="button" class="btn btn--ghost xp__danger" id="xp-reject">Rechazar solicitud</button>
        </div>
        <p class="form__hint" style="flex-basis:100%;margin:0;">
          ${t.approved===t.total&&e.signature?"Todo aprobado: asigna el código abajo para activar el convenio.":"Aprueba cada documento o márcalo para corregir. «Activar aliado» se habilita cuando todo esté aprobado."}
        </p>
      </div>`:""}
      ${e.status==="correccion"&&e.correctionNote?`<p class="xp__note"><strong>Mensaje enviado:</strong> ${o(e.correctionNote)}</p>`:""}
      ${e.status==="rechazado"&&e.rejectReason?`<p class="xp__note"><strong>Motivo del rechazo:</strong> ${o(e.rejectReason)}</p>`:""}
    </section>`}function pt(e,a,t){var x;const l=V(e).find(y=>y.type===a),u=l==null?void 0:l.file,n=e.status==="en_evaluacion",r=Fe(a),h=new Set((u==null?void 0:u.checks)||[]);return`
    <div class="xp__pane">
      <iframe class="xp__frame" src="${o(Y(t))}" title="${o(l.title)}"></iframe>
      <div class="xp__review">
        <h4>${o(l.title)}</h4>
        <p class="muted" style="margin:0;">${o(u.fileName||"")} · ${o(Ee(u.size||0))}</p>
        <a href="${o(Y(t,{fallback:"#"}))}" target="_blank" rel="noopener noreferrer" class="xp__open">Abrir en otra pestaña</a>
        ${u.status==="rechazado"&&u.reviewNote?`<p class="xp__note"><strong>Pediste corregir:</strong> ${o(u.reviewNote)}</p>`:""}
        <fieldset class="xp__checks" ${n?"":"disabled"}>
          <legend>Antes de aprobar, confirma:</legend>
          ${r.map((y,k)=>`<label><input type="checkbox" data-xp-check="${k}" value="${o(y)}" ${h.has(y)||u.status==="aprobado"?"checked":""} /> <span>${o(y)}</span></label>`).join("")}
        </fieldset>
        ${n?`
          <textarea id="xp-doc-note" class="form__input" rows="3" maxlength="500" placeholder="Si hay que corregirlo: qué debe cambiar (lo verá el aliado)">${o(u.status==="rechazado"&&u.reviewNote||"")}</textarea>
          <div class="xp__buttons">
            <button type="button" class="btn btn--primary btn--sm" id="xp-approve" data-type="${o(a)}">Aprobar</button>
            <button type="button" class="btn btn--ghost btn--sm" id="xp-flag" data-type="${o(a)}">Marcar para corregir</button>
          </div>`:`<p class="muted" style="margin:0;">${e.status==="registrado"?"Se revisa cuando el aliado envíe el expediente.":`Estado: ${o(((x=J[u.status])==null?void 0:x.label)||u.status)}.`}</p>`}
      </div>
    </div>`}function ut(e){const a=e.signature;return`
    <div class="xp__sign">
      <h4>Acuerdo del Programa de Aliados</h4>
      <dl class="ally-dl">
        <div><dt>Firmó</dt><dd>${o(a.name)}</dd></div>
        <div><dt>Documento</dt><dd>${o(a.doc)}</dd></div>
        ${a.position?`<div><dt>Cargo</dt><dd>${o(a.position)}</dd></div>`:""}
        <div><dt>Fecha</dt><dd>${C(a.signedAt,!0)}</dd></div>
        <div><dt>Versión</dt><dd>${o(a.agreementVersion||"-")}</dd></div>
        ${a.agreementHash?`<div><dt>Huella</dt><dd><code title="${o(a.agreementHash)}">${o(a.agreementHash.slice(0,16))}…</code></dd></div>`:""}
        ${a.ip?`<div><dt>IP</dt><dd>${o(a.ip)}</dd></div>`:""}
      </dl>
      <p class="muted" style="margin:12px 0 0;">Firma electrónica (Ley 527 de 1999): aceptó el acuerdo y el tratamiento de datos, y escribió su nombre y documento. La huella identifica el texto exacto que firmó.</p>
    </div>`}function mt(e){if(!e)return"";const a=it(e.phone),t=(e.notes||[]).slice().reverse(),l=(e.history||[]).slice().reverse(),u=!e.memberId&&e.status!=="rechazado",n=Je(e.company);return`
    <div class="panel__header">
      <h2 class="panel__title">${o(e.company)}</h2>
      <button type="button" class="btn btn--ghost btn--sm" id="close-detail">Cerrar</button>
    </div>
    ${ct(e)}
    <div class="ally-detail">
      <div>
        <dl class="ally-dl">
          ${e.caseNumber?`<div><dt>Caso</dt><dd><span class="code-chip">${o(e.caseNumber)}</span></dd></div>`:""}
          <div><dt>NIT</dt><dd>${o(e.nit)}</dd></div>
          ${e.personType?`<div><dt>Tipo</dt><dd>${o(_e[$e(e.personType)].label)}</dd></div>`:""}
          <div><dt>Decisor</dt><dd>${o(e.contactName)} · ${o(e.position)}</dd></div>
          <div><dt>Celular</dt><dd>${o(e.phone)}</dd></div>
          <div><dt>Correo</dt><dd><a href="mailto:${o(e.email)}">${o(e.email)}</a></dd></div>
          <div><dt>Aliado</dt><dd>${L(e)?"Médico o clínica":"Empresa"}</dd></div>
          <div><dt>${L(e)?"Especialidad":"Canal"}</dt><dd>${o(L(e)?e.specialty||"-":ae[e.channel]||e.channel)}</dd></div>
          ${L(e)?"":`<div><dt>Quiere contratar</dt><dd>${o(we(e.programPlan)||"Sin definir")}</dd></div>`}
          <div><dt>${L(e)?"Consulta":"Colaboradores"}</dt><dd>${o(L(e)?Le(e):e.employees)}</dd></div>
          <div><dt>Origen</dt><dd>${e.origin?`<span class="code-chip">${o(e.origin)}</span>`:"Directo (sin código)"} <span class="muted">· no editable</span></dd></div>
          ${e.utmSource?`<div><dt>Campaña</dt><dd>${o([e.utmSource,e.utmMedium,e.utmCampaign].filter(Boolean).join(" / "))}</dd></div>`:""}
          <div><dt>Recibida</dt><dd>${C(e.createdAt)}</dd></div>
          <div><dt>Acceso al portal</dt><dd>${e.memberId?'<span class="badge badge--green">Creado</span>':'<span class="muted">Sin crear</span>'}</dd></div>
          ${e.signedAt?`<div><dt>Firmado</dt><dd>${C(e.signedAt)}</dd></div>${e.signerEmail?`<div><dt>Correo firmante</dt><dd>${o(e.signerEmail)}</dd></div>`:""}${e.signerIp?`<div><dt>IP</dt><dd>${o(e.signerIp)}</dd></div>`:""}${e.documentHash?`<div><dt>Huella</dt><dd><code>${o(e.documentHash)}</code></dd></div>`:""}${e.certificateUrl?`<div><dt>Certificado</dt><dd><a href="${o(Y(e.certificateUrl,{fallback:"#"}))}" target="_blank" rel="noopener noreferrer">Descargar constancia</a></dd></div>`:""}`:""}
        </dl>
        <div class="ally-quick">
          ${a?`<a class="btn btn--ghost btn--sm" href="${o(a)}" target="_blank" rel="noopener noreferrer">WhatsApp</a>`:""}
          <a class="btn btn--ghost btn--sm" href="tel:${o(e.phone)}">Llamar</a>
          <a class="btn btn--ghost btn--sm" href="mailto:${o(e.email)}">Correo</a>
        </div>
      </div>

      <div>
        <div class="form__group">
          <label class="form__label" for="ally-status">Estado</label>
          <div class="ally-inline">
            <select id="ally-status" class="form__input">
              ${te.filter(r=>r===e.status||!R(e)||X.includes(r)).map(r=>`<option value="${o(r)}" ${r===e.status?"selected":""} ${r!==e.status&&(r==="aprobado"&&!e.memberId||r==="activo"&&!e.partnerCode||r==="correccion")?"disabled":""}>${I[r].label}</option>`).join("")}
            </select>
            <button type="button" class="btn btn--ghost" id="save-status">Guardar</button>
          </div>
          <small class="form__hint">${R(e)?"«Corrección» se pide desde el expediente y «Activo» asigna el código con el botón de abajo.":"«Aprobado» crea el acceso al portal y «Activo» asigna el código: se hacen con los botones de abajo."}</small>
        </div>
        ${u?`<button type="button" class="btn btn--primary btn--block" id="approve-btn">${K.includes(e.status)?"Crear acceso":"Aprobar y crear acceso"}</button>`:""}
        ${$&&e.status==="aprobado"&&!e.signEnvelopeId?`<button type="button" class="btn btn--primary btn--block" id="contract-btn" style="margin-top:10px">Enviar contrato a firma</button><small class="form__hint">Consume 1 de los ${$.left} creditos que quedan. Al firmarlo, su codigo y su enlace se activan solos.</small>`:""}
        ${e.signEnvelopeId&&!e.signedAt?`<p class="muted" style="margin-top:10px">Contrato enviado el ${C(e.envelopeSentAt)}. Esperando su firma.</p>`:""}

        <div class="ally-code">
          <h3 class="ally-code__title">Código y enlace del aliado</h3>
          ${e.partnerCode?`
            <div class="ally-code__row">
              <span class="code-chip">${o(e.partnerCode)}</span>
              <span class="muted">lleva a ${o(ve[e.partnerTarget]||"Inicio")}</span>
            </div>
            <div class="ally-code__link"><code>${o(ee(e.partnerCode))}</code></div>
            <div class="ally-qr" id="ally-qr"><span class="muted">Generando QR…</span></div>
            <div class="ally-quick">
              <button type="button" class="btn btn--ghost btn--sm" id="copy-link">Copiar enlace</button>
              <button type="button" class="btn btn--primary btn--sm" id="download-qr">Descargar QR (PNG)</button>
            </div>`:e.memberId&&!ot(e)?`
            <p class="muted" style="margin:0;">${["rechazado","vencido"].includes(e.status)?"Este expediente está cerrado.":"Se habilita cuando el expediente esté completo, firmado y con todos sus documentos aprobados."}</p>`:e.memberId?`
            <p class="muted" style="margin:0 0 10px;">Al activarlo se crea su enlace corto y su QR. Usa la marca reconocible del aliado, no la razón social.</p>
            <div class="form__group">
              <label class="form__label" for="ally-code">Código</label>
              <div class="ally-inline">
                <span class="muted">cstravelgroup.com/</span>
                <input id="ally-code" class="form__input" maxlength="10" value="${o(n)}" autocomplete="off" spellcheck="false" />
              </div>
              <small class="form__hint" id="ally-code-hint">4 a 10 letras en minúscula. Ej.: angopi, aportes.</small>
            </div>
            <div class="form__group">
              <label class="form__label" for="ally-target">Lleva a</label>
              <select id="ally-target" class="form__input">
                ${Object.entries(ve).map(([r,h])=>`<option value="${o(r)}">${h}</option>`).join("")}
              </select>
            </div>
            <button type="button" class="btn btn--primary btn--block" id="activate-btn">Activar aliado</button>`:'<p class="muted" style="margin:0;">Se habilita cuando la solicitud esté aprobada.</p>'}
        </div>

        <details class="ally-code ally-fold" ${e.nextAction||e.nextActionAt||e.owner||(e.tags||[]).length?"open":""}>
          <summary>Seguimiento</summary>
          <div class="form__group">
            <label class="form__label" for="fu-action">Siguiente acción</label>
            <input id="fu-action" class="form__input" maxlength="200" value="${o(e.nextAction||"")}" placeholder="Ej: llamar para presentar la propuesta" />
          </div>
          <div class="ally-inline" style="align-items:flex-start;">
            <div class="form__group" style="flex:1;">
              <label class="form__label" for="fu-date">Fecha</label>
              <input id="fu-date" type="date" class="form__input" value="${o(e.nextActionAt||"")}" />
            </div>
            <div class="form__group" style="flex:1;">
              <label class="form__label" for="fu-owner">Responsable</label>
              <input id="fu-owner" class="form__input" list="fu-owners" maxlength="120" value="${o(e.owner||"")}" placeholder="correo del equipo" />
              <datalist id="fu-owners">${[...new Set([Ze(),..._.map(r=>r.owner)].filter(Boolean))].map(r=>`<option value="${o(r)}"></option>`).join("")}</datalist>
            </div>
          </div>
          <div class="form__group">
            <label class="form__label" for="fu-tags">Etiquetas</label>
            <input id="fu-tags" class="form__input" maxlength="300" value="${o((e.tags||[]).join(", "))}" placeholder="sector, prioridad... separadas por coma" />
          </div>
          <div class="ally-inline" style="justify-content:space-between;">
            ${M(e)?'<span class="badge badge--red">Acción vencida</span>':"<span></span>"}
            <button type="button" class="btn btn--primary btn--sm" id="save-followup">Guardar seguimiento</button>
          </div>
        </details>

        <details class="ally-code ally-fold" ${t.length?"open":""}>
        <summary>Notas (${t.length})</summary>
        <div class="form__group">
          <label class="form__label" for="ally-note">Nueva nota</label>
          <textarea id="ally-note" class="form__input" rows="3" maxlength="2000" placeholder="Resumen de la llamada, próximos pasos..."></textarea>
          <div class="ally-inline" style="justify-content:flex-end;margin-top:8px;">
            <button type="button" class="btn btn--primary btn--sm" id="add-note">Agregar nota</button>
          </div>
        </div>

        <ul class="ally-notes">
          ${t.length?t.map(r=>`
            <li><div class="muted">${C(r.at)} · ${o(r.by)}</div>${o(r.text)}</li>`).join(""):'<li class="muted">Sin notas todavía.</li>'}
        </ul>
        </details>
        <details class="ally-history" id="ally-emails">
          <summary>Correos enviados</summary>
          <ul id="ally-emails-list"><li class="muted">Cargando…</li></ul>
        </details>
        ${l.length?`
        <details class="ally-history">
          <summary>Historial de estados (${l.length})</summary>
          <ul>
            ${l.map(r=>{var h;return`<li>${C(r.at)} · ${o(((h=I[r.to])==null?void 0:h.label)||r.to)} <span class="muted">(${o(r.by)})</span></li>`}).join("")}
          </ul>
        </details>`:""}
      </div>
    </div>`}function gt(e){return e?Math.max(0,Math.floor((Date.now()-new Date(e).getTime())/864e5)):0}function Ne(e){const a=y=>{const k=(y||"").slice(0,10);return!(!k||m.from&&k<m.from||m.to&&k>m.to)},t=e.filter(y=>y.signedAt&&a(y.signedAt)),l=new Date().toISOString().slice(0,7),u=e.filter(y=>y.signEnvelopeId&&!y.signedAt).map(y=>({...y,waiting:gt(y.envelopeSentAt)})).sort((y,k)=>k.waiting-y.waiting),n=e.length,r=e.filter(y=>y.memberId||["aprobado","contrato_enviado","firmado","activo"].includes(y.status)).length,h=e.filter(y=>y.signedAt).length,x=(y,k)=>k>0?Math.round(y/k*100):0;return{signed:t,signedTotal:h,signedMonth:e.filter(y=>(y.signedAt||"").slice(0,7)===l).length,pending:u,oldestWait:u.length?u[0].waiting:0,funnel:{total:n,approved:r,everSigned:h,approvedPct:x(r,n),signedPct:x(h,r)}}}function ft(e){const a=[["Fecha de firma",t=>P(t.signedAt)],["Empresa",t=>t.company],["NIT o documento",t=>t.nit],["Firmante",t=>t.signerName||t.contactName],["Correo del firmante",t=>t.signerEmail||t.email],["Documento",t=>t.signerDoc],["IP",t=>t.signerIp],["Huella del documento",t=>t.documentHash],["Versión del acuerdo",t=>t.contractVersion],["Certificado",t=>t.certificateUrl],["Código de aliado",t=>t.partnerCode],["Origen",t=>t.origin]];Ae(`contratos-firmados-${Se()}.csv`,a,e)}async function bt(e,a){if(a){if(!Q()){a.innerHTML="La verificaci&oacute;n habla con OpenSign desde el servidor: funciona en el portal publicado (cstravelgroup.com/portal).";return}e.disabled=!0,a.textContent="Consultando OpenSign...";try{const{report:t,error:l}=await U("opensign");if(!t){a.innerHTML='<span class="ct-verify__bad">'+o(l||"OpenSign no está configurado.")+"</span>";return}const u=(r,h)=>'<li class="'+(r?"ct-verify__ok":"ct-verify__bad")+'">'+(r?"&#10003; ":"&#10007; ")+h+"</li>",n=[];n.push(u(!!t.credits,t.credits?"Token v&aacute;lido ("+(t.mode==="production"?"producci&oacute;n":"sandbox")+"). Cr&eacute;ditos en la cuenta: "+t.credits.total:"Token: "+o(t.error))),n.push(u(t.template.ok,t.template.configured?t.template.ok?"Plantilla encontrada"+(t.template.title?": "+o(t.template.title):"")+".":"Plantilla: "+o(t.template.error):"Falta la plantilla del acuerdo (OPENSIGN_TEMPLATE_ID).")),n.push(u(t.webhookSecret,t.webhookSecret?"Llave del webhook configurada.":"Falta la llave del webhook (OPENSIGN_WEBHOOK_SECRET).")),a.innerHTML=(t.ok?'<span class="ct-verify__ok">Todo listo para enviar contratos.</span>':'<span class="ct-verify__bad">Falta configurar algo antes de enviar contratos.</span>')+"<ul>"+n.join("")+"</ul>"}catch(t){a.innerHTML='<span class="ct-verify__bad">'+o(t.message)+"</span>"}finally{e.disabled=!1}}}function yt(e){const a=Ne(e),t=$?'<div class="ct-metric '+($.alert?"ct-metric--alert":"")+'"><strong>'+$.left+"</strong><span>Cr&eacute;ditos disponibles</span><small>"+$.used+" de "+$.total+" consumidos"+($.alert?" &middot; alerta en "+$.alertAt:"")+"</small></div>":'<div class="ct-metric ct-metric--off"><strong>&mdash;</strong><span>Cr&eacute;ditos de firma</span><small>La firma electr&oacute;nica todav&iacute;a no est&aacute; configurada.</small></div>',l=a.signed.length?a.signed.slice().sort((n,r)=>String(r.signedAt).localeCompare(String(n.signedAt))).map(n=>'<tr class="ally-row" data-id="'+o(n.id)+'"><td>'+C(n.signedAt)+"</td><td><strong>"+o(n.company)+'</strong><br><span class="muted">'+o(n.signerName||n.contactName)+"</span></td><td>"+(n.origin?'<span class="code-chip">'+o(n.origin)+"</span>":'<span class="muted">Directo</span>')+"</td><td>"+(n.partnerCode?'<span class="code-chip">'+o(n.partnerCode)+"</span>":'<span class="muted">Sin activar</span>')+"</td><td>"+(n.certificateUrl?'<a href="'+o(n.certificateUrl)+'" target="_blank" rel="noopener noreferrer">Constancia</a>':'<span class="muted">&mdash;</span>')+"</td></tr>").join(""):'<tr><td colspan="5" class="muted" style="padding:22px">Todav&iacute;a no hay contratos firmados en este rango de fechas.</td></tr>',u=a.pending.length?a.pending.slice(0,8).map(n=>'<li><button type="button" class="ct-pending__btn" data-id="'+o(n.id)+'">'+o(n.company)+'</button><span class="'+(n.waiting>=7?"ct-days ct-days--late":"ct-days")+'">'+n.waiting+" d&iacute;a"+(n.waiting===1?"":"s")+"</span></li>").join(""):'<li class="muted">Ninguno pendiente de firma.</li>';return'<div class="ct-metrics"><div class="ct-metric"><strong>'+a.signedTotal+"</strong><span>Contratos firmados</span><small>"+a.signedMonth+' en el mes en curso</small></div><div class="ct-metric '+(a.oldestWait>=7?"ct-metric--alert":"")+'"><strong>'+a.pending.length+"</strong><span>Enviados sin firmar</span><small>"+(a.pending.length?"El m&aacute;s antiguo lleva "+a.oldestWait+" d&iacute;a"+(a.oldestWait===1?"":"s"):"Nada pendiente")+'</small></div><div class="ct-metric"><strong>'+a.funnel.signedPct+"%</strong><span>Tasa de conversi&oacute;n</span><small>"+a.funnel.total+" solicitudes &rarr; "+a.funnel.approved+" aprobados ("+a.funnel.approvedPct+"%) &rarr; "+a.funnel.everSigned+" firmados</small></div>"+t+'</div><div class="ct-verify"><button type="button" class="btn btn--ghost btn--sm" id="ct-opensign">Verificar OpenSign</button><div id="ct-opensign-out" class="ct-verify__out muted">Comprueba el token, la plantilla del acuerdo y los cr&eacute;ditos reales. No gasta cr&eacute;ditos.</div></div><div class="ct-split"><div><div class="ct-head"><h3 class="ct-title">Contratos firmados</h3><button type="button" class="btn btn--ghost btn--sm" id="ct-export">Exportar a Excel</button></div><p class="muted ct-note">El rango de fechas de los filtros se aplica sobre la fecha de firma. Toca una fila para abrir el expediente.</p><div class="table-wrap"><table class="table"><thead><tr><th>Firmado</th><th>Aliado</th><th>Origen</th><th>C&oacute;digo</th><th>Constancia</th></tr></thead><tbody>'+l+'</tbody></table></div></div><div><h3 class="ct-title">Esperando firma</h3><p class="muted ct-note">A los 3 y a los 7 d&iacute;as se env&iacute;a el recordatorio autom&aacute;tico.</p><ul class="ct-pending">'+u+"</ul></div></div>"}function vt(e){const a=t=>e.filter(l=>t.includes(l.status)).length;return{review:a(["en_evaluacion"]),filling:a(["registrado","correccion"]),legacy:a(Z),active:a(["activo"]),due:e.filter(M).length}}function ht(e){const a=[["Fecha",t=>P(t.createdAt)],["Caso",t=>t.caseNumber],["Empresa",t=>t.company],["NIT",t=>t.nit],["Decisor",t=>t.contactName],["Cargo",t=>t.position],["Celular",t=>t.phone],["Correo",t=>t.email],["Tipo de aliado",t=>L(t)?"Médico o clínica":"Empresa"],["Colaboradores",t=>L(t)?"":t.employees],["Canal o especialidad",t=>L(t)?t.specialty||"":ae[t.channel]||t.channel],["Quiere contratar",t=>L(t)?"":we(t.programPlan)],["Origen",t=>t.origin||"directo"],["UTM source",t=>t.utmSource||""],["UTM medium",t=>t.utmMedium||""],["UTM campaign",t=>t.utmCampaign||""],["Estado",t=>{var l;return((l=I[t.status])==null?void 0:l.label)||t.status}],["Acceso creado",t=>t.memberId?"sí":"no"],["Código de aliado",t=>t.partnerCode||""],["Enlace",t=>t.partnerCode?ee(t.partnerCode):""],["Responsable",t=>t.owner||""],["Etiquetas",t=>(t.tags||[]).join(", ")],["Siguiente acción",t=>t.nextAction||""],["Fecha siguiente acción",t=>P(t.nextActionAt)],["Notas",t=>(t.notes||[]).map(l=>{const u=l.at?ye(l.at):"",n=l.by||l.author||"";return`[${[u,n].filter(Boolean).join(" · ")}] ${l.text||""}`}).join(" | ")],["Consentimiento",t=>t.consentData==="si"?`sí (${[t.consentVersion,P(t.consentAt)].filter(Boolean).join(" ")})`:""],["Términos aceptados",t=>t.consentTerms==="si"?"sí":""],["IP del consentimiento",t=>t.consentIp||""],["Fecha de firma",t=>P(t.signedAt)],["Firmante",t=>t.signedAt&&t.signerName||""],["Correo del firmante",t=>t.signedAt&&t.signerEmail||""],["Historial de estados",t=>(t.history||[]).map(l=>{var r;const u=l.at?ye(l.at):"",n=((r=I[l.to])==null?void 0:r.label)||l.to||"";return`[${[u,l.by].filter(Boolean).join(" · ")}] ${n}`}).join(" | ")]];Ae(`aliados-${Se()}.csv`,a,e)}const At={async render(){const e=Q();let a="";if(b="",_=e?[]:at(),e)try{const n=await U("list");_=(n.items||[]).map(fe),$=n.credits||null}catch(n){a=n.message}const t=vt(_),l=[...new Set(_.map(n=>n.origin).filter(Boolean))].sort(),u=[...new Set(_.map(n=>n.owner).filter(Boolean))].sort();return`
      ${Qe("aliados","#/admin/allies")}
      <style>
        .ally-row { cursor: pointer; }
        .ally-row.is-selected td { background: #f2f6fd; }
        .ally-detail { display: grid; grid-template-columns: 1fr 1fr; gap: 28px; }
        @media (max-width: 900px) { .ally-detail { grid-template-columns: 1fr; } }
        .ally-dl { display: grid; gap: 10px; margin: 0; }
        .ally-dl > div { display: grid; grid-template-columns: 130px 1fr; gap: 10px; font-size: .9rem; }
        .ally-dl dt { color: var(--gray-500, #667386); font-weight: 600; }
        .ally-dl dd { margin: 0; color: #0a2540; word-break: break-word; }
        .ally-quick { display: flex; gap: 8px; flex-wrap: wrap; margin-top: 16px; }
        .ct-metrics { display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; margin-bottom: 22px; }
        @media (max-width: 1000px) { .ct-metrics { grid-template-columns: repeat(2, 1fr); } }
        @media (max-width: 560px) { .ct-metrics { grid-template-columns: 1fr; } }
        .ct-metric { background: #fff; border: 1px solid #e6ecf4; border-radius: 14px; padding: 16px 18px; display: grid; gap: 2px; }
        .ct-metric strong { font-size: 1.75rem; line-height: 1.1; color: #061953; }
        .ct-metric span { font-weight: 600; font-size: .9rem; color: #0a2540; }
        .ct-metric small { color: #667386; font-size: .8rem; }
        .ct-metric--alert { border-color: #f0b90f; background: #fffaf0; }
        .ct-metric--off { opacity: .65; }
        .ct-verify { display: flex; align-items: flex-start; gap: 14px; flex-wrap: wrap; margin: -8px 0 22px; }
        .ct-verify__out { font-size: .85rem; line-height: 1.5; flex: 1 1 320px; }
        .ct-verify__out ul { margin: 4px 0 0; padding-left: 18px; }
        .ct-verify__ok { color: #0f7a3d; font-weight: 600; }
        .ct-verify__bad { color: #b42318; font-weight: 600; }
        .ct-split { display: grid; grid-template-columns: 2fr 1fr; gap: 26px; align-items: start; }
        @media (max-width: 1000px) { .ct-split { grid-template-columns: 1fr; } }
        .ct-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
        .ct-title { margin: 0; font-size: 1rem; color: #061953; }
        .ct-note { font-size: .82rem; margin: 6px 0 12px; }
        .ct-pending { list-style: none; margin: 0; padding: 0; display: grid; gap: 8px; }
        .ct-pending li { display: flex; align-items: center; justify-content: space-between; gap: 10px; background: #f7f9fc; border: 1px solid #e6ecf4; border-radius: 10px; padding: 10px 12px; font-size: .88rem; }
        .ct-pending__btn { background: none; border: 0; padding: 0; font: inherit; font-weight: 600; color: #0058c1; cursor: pointer; text-align: left; }
        .ct-pending__btn:hover { text-decoration: underline; }
        .ct-days { font-size: .8rem; color: #667386; white-space: nowrap; }
        .ct-days--late { color: #b45309; font-weight: 700; }
        .ally-inline { display: flex; gap: 8px; align-items: center; }
        .ally-inline .form__input { flex: 1; }
        .ally-notes { list-style: none; margin: 14px 0 0; padding: 0; display: grid; gap: 10px; max-height: 280px; overflow: auto; }
        .ally-notes li { background: #f7f9fc; border: 1px solid #e6ecf4; border-radius: 10px; padding: 10px 12px; font-size: .88rem; white-space: pre-wrap; }
        .ally-history { margin-top: 14px; font-size: .86rem; }
        .ally-history summary { cursor: pointer; font-weight: 600; color: #0058c1; }
        .ally-history ul { margin: 8px 0 0; padding-left: 18px; line-height: 1.7; }
        .ally-filters-extra { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; flex-basis: 100%; order: 10; }
        .ally-filters-extra[hidden] { display: none; }
        .ally-origin { margin-top: 4px; }
        #ally-list table { table-layout: fixed; }
        #ally-list .badge { white-space: normal; }
        #ally-list th:nth-child(1) { width: 26%; }
        #ally-list th:nth-child(2) { width: 14%; }
        #ally-list th:nth-child(3) { width: 14%; }
        #ally-list th:nth-child(4) { width: 19%; }
        #ally-list th:nth-child(5) { width: 15%; }
        #ally-list th:nth-child(6) { width: 12%; }
        /* En celular solo lo que decide: quien es, en que va y gestionar. Con
           las seis columnas el texto se montaba y el boton quedaba cortado. */
        @media (max-width: 768px) {
          #ally-list thead { display: none; }
          #ally-list table, #ally-list tbody, #ally-list tr { display: block; width: 100%; min-width: 0; }
          #ally-list tr { padding: 14px 0; border-bottom: 1px solid #e6ecf4; }
          #ally-list td { display: block; width: 100%; padding: 3px 0; border: 0; text-align: left; overflow-wrap: anywhere; }
          #ally-list td:nth-child(2), #ally-list td:nth-child(3), #ally-list td:nth-child(5) { display: none; }
          #ally-list td:nth-child(6) { margin-top: 8px; }
          #ally-list td:nth-child(6) .btn { width: 100%; }
        }
        .ally-fold > summary { cursor: pointer; font-weight: 800; font-size: .95rem; color: #061953; }
        .ally-fold[open] > summary { margin-bottom: 12px; }
        .ally-dates { display: flex; gap: 6px; align-items: center; }
        .ally-dates .form__input { width: auto; }
        .ally-code { margin-top: 18px; padding: 16px; border: 1px solid #e6ecf4; border-radius: 14px; background: #fbfcfe; }
        .ally-code__title { margin: 0 0 12px; font-size: .95rem; font-weight: 800; color: #061953; }
        .ally-code__row { display: flex; gap: 10px; align-items: center; flex-wrap: wrap; }
        .ally-code__link { margin-top: 10px; }
        .ally-code__link code { background: #fff; border: 1px solid #d8e0f2; border-radius: 8px; padding: 5px 9px; color: #0a2540; word-break: break-all; font-size: .86rem; }
        .ally-qr { display: grid; place-items: center; margin-top: 14px; padding: 12px; background: #fff; border: 1px dashed #cfdbe8; border-radius: 12px; min-height: 120px; }
        .ally-qr__canvas { width: 180px; height: auto; display: block; }
        .ally-tags { display: flex; gap: 4px; flex-wrap: wrap; margin-top: 4px; }
        .ally-tag { font-size: .7rem; font-weight: 700; padding: 2px 8px; border-radius: 999px; background: #eef2fb; color: #45546b; }
        .ally-card--due { border-color: #f3b4b4; box-shadow: 0 0 0 1px #f3b4b4; }
        .ally-board { margin-top: 4px; }
        .ally-board .kanban-column { flex-basis: 230px; }
        .ally-board .kanban-card__top strong { font-size: .9rem; color: #0a2540; }
        .ally-mode { display: inline-flex; border: 1px solid #d8e0f2; border-radius: 10px; overflow: hidden; }
        .ally-mode button { border: 0; background: #fff; padding: 7px 14px; font-weight: 700; font-size: .84rem; color: #45546b; cursor: pointer; }
        .ally-mode button.is-active { background: #0a2d66; color: #fff; }
        .ally-due-toggle { display: inline-flex; gap: 6px; align-items: center; font-size: .86rem; font-weight: 600; color: #45546b; white-space: nowrap; }
        .ally-kpi-btn { background: none; border-top: 0; border-right: 0; border-bottom: 0; font: inherit; cursor: pointer; border-radius: 12px; transition: background .15s ease; }
        .ally-kpi-btn:not(.qb-hero-kpi--sep) { border-left: 0; }
        .ally-kpi-btn:hover { background: rgba(10, 45, 102, .06); }
        .ally-kpi-btn:focus-visible { outline: 3px solid rgba(0, 88, 193, .35); outline-offset: -3px; }

        /* Expediente */
        .xp { margin: 4px 0 22px; padding: 18px; border: 1px solid #dfe6f0; border-radius: 16px; background: #fbfcfe; }
        .xp__head { display: flex; justify-content: space-between; align-items: flex-start; gap: 12px; margin-bottom: 14px; }
        .xp__title { margin: 0; font-size: 1.02rem; font-weight: 800; color: #061953; }
        .xp__summary { margin: 4px 0 0; font-size: .86rem; }
        .xp__body { display: grid; grid-template-columns: minmax(230px, 300px) minmax(0, 1fr); gap: 16px; align-items: start; }
        @media (max-width: 900px) { .xp__body { grid-template-columns: 1fr; } }
        .xp__list { list-style: none; margin: 0; padding: 0; display: grid; gap: 8px; }
        .xp__item { width: 100%; display: grid; grid-template-columns: 1fr auto; grid-template-areas: "title badge" "meta badge"; gap: 2px 10px; align-items: center; text-align: left; padding: 11px 12px; border: 1px solid #e1e8f1; border-radius: 12px; background: #fff; font: inherit; cursor: pointer; transition: border-color .15s ease, box-shadow .15s ease; }
        .xp__item:hover:not(:disabled) { border-color: #b7c6dc; }
        .xp__item.is-selected { border-color: #0058c1; box-shadow: 0 0 0 3px rgba(0, 88, 193, .14); }
        .xp__item:disabled { cursor: default; opacity: .7; background: #f6f8fb; }
        .xp__item-title { grid-area: title; font-weight: 700; font-size: .86rem; color: #0a2540; }
        .xp__item-meta { grid-area: meta; font-size: .76rem; color: #667386; }
        .xp__item .badge { grid-area: badge; }
        .xp__viewer { min-height: 300px; border: 1px dashed #cfdbe8; border-radius: 14px; background: #fff; display: grid; }
        .xp__empty { place-self: center; margin: 0; padding: 24px; color: #667386; font-size: .9rem; text-align: center; }
        .xp__pane { display: grid; grid-template-columns: minmax(0, 1fr) 280px; }
        @media (max-width: 1200px) { .xp__pane { grid-template-columns: 1fr; } }
        .xp__frame { width: 100%; height: 540px; border: 0; border-radius: 14px 0 0 14px; background: #eef2f7; }
        @media (max-width: 1200px) { .xp__frame { border-radius: 14px 14px 0 0; height: 460px; } }
        .xp__review { display: grid; gap: 10px; align-content: start; padding: 16px; border-left: 1px solid #e6ecf4; }
        @media (max-width: 1200px) { .xp__review { border-left: 0; border-top: 1px solid #e6ecf4; } }
        .xp__review h4, .xp__sign h4 { margin: 0; font-size: .95rem; color: #061953; }
        .xp__open { font-size: .84rem; font-weight: 700; color: #0058c1; }
        .xp__checks { display: grid; gap: 8px; margin: 4px 0 0; padding: 0; border: 0; }
        .xp__checks legend { padding: 0; margin-bottom: 6px; font-size: .8rem; font-weight: 800; color: #111d4d; }
        .xp__checks label { display: flex; gap: 8px; align-items: flex-start; font-size: .84rem; line-height: 1.4; color: #35425a; cursor: pointer; }
        .xp__checks input { margin-top: 2px; accent-color: #0a2d66; }
        .xp__buttons { display: flex; gap: 8px; flex-wrap: wrap; align-items: center; }
        .xp__sign { padding: 18px; }
        .xp__sign code { font-size: .8rem; }
        .xp__actions { display: flex; gap: 14px; flex-wrap: wrap; align-items: flex-end; margin-top: 16px; padding-top: 16px; border-top: 1px solid #e6ecf4; }
        .xp__danger { color: #b3261e; }
        .xp__note { margin: 12px 0 0; padding: 10px 12px; border-radius: 10px; background: #fdf0e3; color: #8a4b0f; font-size: .86rem; }
      </style>

      <div class="qb-page-hero">
        <div>
          <h1 class="page-title">Aliados</h1>
          <p class="page-subtitle">Empresas, médicos y clínicas que se registraron en el portal. Revisa su expediente, activa su convenio y haz seguimiento.</p>
        </div>
        <div class="qb-hero-kpis">
          <button type="button" class="qb-hero-kpi ally-kpi-btn ${t.review?"qb-hero-kpi--alert":""}" data-kpi-status="en_evaluacion"><strong>${t.review}</strong><span>Por revisar</span></button>
          <button type="button" class="qb-hero-kpi qb-hero-kpi--sep ally-kpi-btn" data-kpi-status="completando"><strong>${t.filling}</strong><span>Completando expediente</span></button>
          <button type="button" class="qb-hero-kpi qb-hero-kpi--sep ally-kpi-btn" data-kpi-status="activo"><strong>${t.active}</strong><span>Activos</span></button>
          ${t.legacy?`<div class="qb-hero-kpi qb-hero-kpi--sep"><strong>${t.legacy}</strong><span>Gestión manual</span></div>`:""}
          ${$?`<div class="qb-hero-kpi qb-hero-kpi--sep ${$.alert?"qb-hero-kpi--alert":""}" title="Cada contrato enviado a firma consume un credito de los ${o($.total)} contratados."><strong>${$.left}</strong><span>Créditos de firma${$.alert?" &middot; quedan pocos":""}</span></div>`:""}
          <div class="qb-hero-kpi qb-hero-kpi--sep ${t.due?"qb-hero-kpi--alert":""}"><strong>${t.due}</strong><span>Seguimientos vencidos</span></div>
        </div>
      </div>

      ${e?"":`
        <section class="panel">
          <p class="empty-state">Demo: las empresas son de ejemplo. «Hotel Puerta de Oro» ya envió su expediente para que veas la revisión. «Empresa Demo S.A.S.» es el que llenas como empresa en «Mi convenio», en este mismo navegador.</p>
        </section>`}

      <section class="panel" id="ally-detail-panel" hidden></section>

      <section class="panel">
        ${a?`<p class="empty-state">No se pudo cargar la bandeja: ${o(a)}</p>`:`
        <div class="table-toolbar">
          <input id="ally-search" class="form__input table-toolbar__search" type="search" placeholder="Buscar caso, empresa, NIT, persona o correo..." />
          <select id="ally-status-filter" class="form__input table-toolbar__select">
            <option value="todos">Estado: todos</option>
            <option value="completando">Completando o corrigiendo</option>
            ${te.map(n=>`<option value="${o(n)}">${I[n].label}</option>`).join("")}
          </select>
          <select id="ally-origin-filter" class="form__input table-toolbar__select">
            <option value="todos">Origen: todos</option>
            <option value="directo">Directo (sin código)</option>
            ${l.map(n=>`<option value="${o(n)}">${o(n)}</option>`).join("")}
          </select>
          <button type="button" class="btn btn--ghost btn--sm" id="ally-more-filters" aria-expanded="false" aria-controls="ally-filters-extra">Más filtros</button>
          <div class="ally-filters-extra" id="ally-filters-extra" hidden>
          <div class="ally-dates">
            <input id="ally-from" type="date" class="form__input" aria-label="Desde" />
            <span class="muted">a</span>
            <input id="ally-to" type="date" class="form__input" aria-label="Hasta" />
          </div>
          <select id="ally-owner-filter" class="form__input table-toolbar__select">
            <option value="todos">Responsable: todos</option>
            <option value="sin">Sin responsable</option>
            ${u.map(n=>`<option value="${o(n)}">${o(n)}</option>`).join("")}
          </select>
          <select id="ally-idle-filter" class="form__input table-toolbar__select">
            <option value="0">Actividad: toda</option>
            <option value="7">Sin actividad 7+ días</option>
            <option value="15">Sin actividad 15+ días</option>
            <option value="30">Sin actividad 30+ días</option>
          </select>
          <label class="ally-due-toggle"><input type="checkbox" id="ally-due-filter" /> Solo vencidos</label>
          </div>
          <div class="table-toolbar__spacer"></div>
          <div class="ally-mode" role="group" aria-label="Vista">
            <button type="button" data-mode="list" class="is-active">Lista</button>
            <button type="button" data-mode="board">Tablero</button>
            <button type="button" data-mode="contracts">Contratos</button>
          </div>
          <span class="table-toolbar__count" id="ally-count"></span>
          <button type="button" class="btn btn--ghost btn--sm" id="ally-export">Exportar CSV</button>
        </div>
        <div class="table-wrapper" id="ally-list">
          <table class="data-table">
            <thead>
              <tr>
                <th>Aliado</th><th>Decisor</th><th>Canal y origen</th>
                <th>Estado</th><th>Próxima acción</th><th class="col-center">Acciones</th>
              </tr>
            </thead>
            <tbody id="ally-rows"></tbody>
          </table>
        </div>
        <div id="ally-board" hidden></div>
        <div id="ally-contracts" hidden></div>`}
      </section>
    `},async afterRender(){var ne,re,le,de,ce,pe,ue,me,ge;We();const e=Q(),a=document.getElementById("ally-rows"),t=document.getElementById("ally-detail-panel");if(!a)return;const l=document.getElementById("ally-board"),u=document.getElementById("ally-list"),n=document.getElementById("ally-contracts"),r=()=>{const s=st(_);u.hidden=D!=="list",l.hidden=D!=="board",n&&(n.hidden=D!=="contracts"),D==="list"?a.innerHTML=dt(s):D==="board"?l.innerHTML=rt(s):n&&(n.innerHTML=yt(_));const i=document.getElementById("ally-count");i&&(i.textContent=`${s.length} de ${_.length}`)},h=s=>{const i=fe(s);_=_.map(d=>d.id===i.id?i:d)},x=(s,i=!0)=>{var w;s!==b&&(j=""),b=s;const d=_.find(v=>v.id===s);t.innerHTML=mt(d),t.hidden=!d;const f=d&&d.status==="en_evaluacion"?(w=V(d).find(v=>{var E;return((E=v.file)==null?void 0:E.status)==="cargado"}))==null?void 0:w.type:"";d&&(j||f)&&oe(j||f);const S=document.getElementById("ally-qr");d!=null&&d.partnerCode&&S&&Ve(S,d.partnerCode).catch(v=>{S.innerHTML=`<span class="muted">${o(v.message)}</span>`});const c=document.getElementById("ally-emails");c==null||c.addEventListener("toggle",async()=>{if(!c.open||c.dataset.loaded)return;c.dataset.loaded="1";const v=document.getElementById("ally-emails-list");if(!e){v.innerHTML='<li class="muted">En el demo no se envían correos.</li>';return}try{const E=(await U("emails",{id:s})).items||[],A={solicitud_recibida:"Solicitud recibida",solicitud_aprobada:"Solicitud aprobada",contrato_listo:"Contrato listo",contrato_firmado:"Bienvenida",recordatorio_firma:"Recordatorio de firma",pago_aprobado:"Pago aprobado",expediente_recibido:"Expediente recibido",correccion_solicitada:"Corrección pedida",recordatorio_expediente:"Recordatorio de expediente",acceso_vencido:"Acceso vencido",solicitud_rechazada:"Solicitud no aprobada",convenio_activo:"Convenio activo"},F={sent:"enviado",delivered:"entregado",opened:"abierto",clicked:"abierto",skipped:"omitido",error:"error",hard_bounce:"rebotado",soft_bounce:"rebote temporal",spam:"spam",blocked:"bloqueado",unsubscribed:"baja"};v.innerHTML=E.length?E.map(z=>`<li>${C(z.sentAt)} · ${o(A[z.event]||z.event)} · <strong>${o(F[z.status]||z.status)}</strong>${z.detail?` <span class="muted">(${o(z.detail)})</span>`:""}</li>`).join(""):'<li class="muted">Todavía no hay correos para este aliado.</li>'}catch(E){v.innerHTML=`<li class="muted">${o(E.message)}</li>`}});const p=document.getElementById("ally-code");p==null||p.addEventListener("input",()=>{const v=document.getElementById("ally-code-hint"),E=he(p.value.trim());v.textContent=E||`Enlace: cstravelgroup.com/${p.value.trim()}`,v.classList.toggle("text-red",!!E)}),r(),i&&t.scrollIntoView({behavior:"smooth",block:"start"})},y=()=>{b="",t.hidden=!0,t.innerHTML="",r()},k=(s,i,d)=>{const f=new Date().toISOString();if(["review","request-correction","reject","activate"].includes(i))return be.demo(s,i,d);if(i==="status")return{...s,status:d.status,history:[...s.history||[],{at:f,by:"demo",from:s.status,to:d.status}]};if(i==="note")return{...s,notes:[...s.notes||[],{at:f,by:"demo",text:d.text}]};if(i==="approve")return{...s,status:K.includes(s.status)?s.status:"aprobado",memberId:"demo"};if(i==="follow-up"){const S=String(d.tags||"").split(",").map(c=>c.trim().toLowerCase()).filter(Boolean);return{...s,nextAction:d.nextAction,nextActionAt:d.nextActionAt,owner:d.owner.toLowerCase(),tags:S,updatedAt:f}}return s},T=async(s,i)=>{if(e)return(await U(s,i)).item;const d=_.find(S=>S.id===i.id),f=k(d,s,i);return d.id===Pe&&Oe(f),f};let H="";const oe=async s=>{const i=_.find(f=>f.id===b),d=document.getElementById("xp-viewer");if(!(!i||!d)){if(j=s,document.querySelectorAll(".xp__item").forEach(f=>f.classList.toggle("is-selected",f.dataset.xpDoc===s)),s==="__firma"){d.innerHTML=i.signature?ut(i):'<p class="xp__empty">Sin firma todavía.</p>';return}d.innerHTML='<p class="xp__empty">Abriendo el documento…</p>';try{if(H.startsWith("blob:")&&URL.revokeObjectURL(H),H=await be.fileUrl(i,s),j!==s)return;d.innerHTML=pt(i,s,H)}catch(f){d.innerHTML=`<p class="xp__empty">No se pudo abrir: ${o(f.message)}</p>`}}},je=(s,i)=>{var c;const d=V(s).filter(p=>p.file),f=d.findIndex(p=>p.type===i);return((c=[...d.slice(f+1),...d.slice(0,f+1)].find(p=>p.file.status==="cargado"))==null?void 0:c.type)||i},ie=async(s,i)=>{const d=_.find(f=>f.id===s);if(!(!d||d.status===i)){if(i==="aprobado"&&!d.memberId){g("Para aprobar usa «Aprobar y crear acceso» en la ficha.","error"),x(s);return}if(i==="activo"&&!d.partnerCode){g("Para activar usa «Activar aliado» en la ficha: asigna su código.","error"),x(s);return}if(i==="correccion"){g("La corrección se pide desde el expediente, marcando qué documento corregir.","error"),x(s);return}if(i==="rechazado"){g("Para rechazar usa «Rechazar» en la ficha: pide el motivo y le avisa al aliado.","error"),x(s);return}try{h(await T("status",{id:s,status:i})),g(`${d.company}: ${I[i].label}.`,"success")}catch(f){g(f.message,"error")}r()}};l.addEventListener("dragstart",s=>{const i=s.target.closest(".kanban-card");i&&(s.dataTransfer.effectAllowed="move",s.dataTransfer.setData("text/plain",i.dataset.id),i.classList.add("is-dragging"))}),l.addEventListener("dragend",s=>{var i,d,f;return(f=(d=(i=s.target).closest)==null?void 0:d.call(i,".kanban-card"))==null?void 0:f.classList.remove("is-dragging")}),l.addEventListener("dragover",s=>{const i=s.target.closest(".kanban-column");i&&(s.preventDefault(),l.querySelectorAll(".is-drop-target").forEach(d=>d.classList.remove("is-drop-target")),i.querySelector(".kanban-column__body").classList.add("is-drop-target"))}),l.addEventListener("drop",s=>{const i=s.target.closest(".kanban-column");l.querySelectorAll(".is-drop-target").forEach(d=>d.classList.remove("is-drop-target")),i&&(s.preventDefault(),ie(s.dataTransfer.getData("text/plain"),i.dataset.status))}),l.addEventListener("change",s=>{const i=s.target.closest("[data-board-status]");i&&ie(i.dataset.boardStatus,i.value)}),l.addEventListener("click",s=>{if(s.target.closest("select"))return;const i=s.target.closest(".kanban-card");i&&x(i.dataset.id)}),n&&n.addEventListener("click",s=>{if(s.target.closest("#ct-export")){ft(Ne(_).signed);return}const i=s.target.closest("#ct-opensign");if(i){bt(i,n.querySelector("#ct-opensign-out"));return}const d=s.target.closest(".ct-pending__btn");if(d){D="list",document.querySelectorAll(".ally-mode [data-mode]").forEach(S=>S.classList.toggle("is-active",S.dataset.mode==="list")),r(),x(d.dataset.id);return}const f=s.target.closest("tr[data-id]");f&&x(f.dataset.id)}),document.querySelectorAll(".ally-mode [data-mode]").forEach(s=>s.addEventListener("click",()=>{D=s.dataset.mode,document.querySelectorAll(".ally-mode [data-mode]").forEach(i=>i.classList.toggle("is-active",i===s)),r()})),a.addEventListener("click",s=>{const i=s.target.closest("tr[data-id]");i&&x(i.dataset.id)}),t.addEventListener("click",async s=>{var d,f,S;const i=s.target.closest("button");if(!(!i||!b)){if(i.id==="close-detail")return y();if(i.dataset.xpDoc)return oe(i.dataset.xpDoc);if(i.id==="xp-approve"||i.id==="xp-flag"){const c=i.dataset.type,p=i.id==="xp-approve",w=[...document.querySelectorAll("[data-xp-check]")],v=w.filter(A=>A.checked).map(A=>A.value),E=((d=document.getElementById("xp-doc-note"))==null?void 0:d.value.trim())||"";if(p&&v.length<w.length)return g("Confirma cada punto de la lista antes de aprobar.","error");if(!p&&!E)return(f=document.getElementById("xp-doc-note"))==null||f.focus(),g("Escribe qué debe corregir: el aliado lo verá tal cual.","error");i.disabled=!0;try{const A=await T("review",{id:b,type:c,decision:p?"aprobado":"rechazado",note:E,checks:v});h(A),j=je(A,c),x(b,!1);const F=O(A);F.approved===F.total&&A.signature?g("Todo el expediente está aprobado. Ya puedes activar el convenio.","success",{title:"Expediente aprobado"}):g(p?"Documento aprobado.":"Documento marcado para corregir.","success")}catch(A){g(A.message,"error"),i.disabled=!1}return}if(i.id==="xp-return"){const c=_.find(E=>E.id===b),p=O(c),w=document.getElementById("xp-message").value.trim();if(!await B({title:"Devolver para corrección",message:p.rejected===1?`<p>Le llegará un correo a <strong>${o(c.email)}</strong> con el documento que debe corregir y el motivo.</p><p>Su acceso temporal sigue abierto para que lo reemplace.</p>`:`<p>Le llegará un correo a <strong>${o(c.email)}</strong> con los ${p.rejected} documentos que debe corregir y el motivo de cada uno.</p><p>Su acceso temporal sigue abierto para que los reemplace.</p>`,confirmLabel:"Sí, devolver"}))return;i.disabled=!0;try{h(await T("request-correction",{id:b,note:w})),g("Le pedimos la corrección al aliado.","success"),x(b,!1)}catch(E){g(E.message,"error"),i.disabled=!1}return}if(i.id==="xp-reject"){const c=_.find(v=>v.id===b),p=document.getElementById("xp-message").value.trim();if(!p)return document.getElementById("xp-message").focus(),g("Escribe el motivo: le llega al aliado en el correo.","error");if(!await B({title:"Rechazar solicitud",message:`<p>El convenio de <strong>${o(c.company)}</strong> no se activará y su acceso temporal se cerrará. Le enviaremos el motivo por correo.</p><p>Podrá volver a registrarse más adelante.</p>`,confirmLabel:"Sí, rechazar",danger:!0}))return;i.disabled=!0;try{h(await T("reject",{id:b,reason:p})),g("Solicitud rechazada.","success"),x(b,!1)}catch(v){g(v.message,"error"),i.disabled=!1}return}if(i.id==="save-status"){const c=document.getElementById("ally-status").value;i.disabled=!0;try{h(await T("status",{id:b,status:c})),g(`Estado actualizado: ${I[c].label}.`,"success"),x(b)}catch(p){g(p.message,"error")}finally{i.disabled=!1}return}if(i.id==="save-followup"){i.disabled=!0;try{h(await T("follow-up",{id:b,nextAction:document.getElementById("fu-action").value.trim(),nextActionAt:document.getElementById("fu-date").value,owner:document.getElementById("fu-owner").value.trim(),tags:document.getElementById("fu-tags").value})),g("Seguimiento guardado.","success"),x(b)}catch(c){g(c.message,"error")}finally{i.disabled=!1}return}if(i.id==="add-note"){const c=document.getElementById("ally-note").value.trim();if(!c)return g("Escribe la nota.","error");i.disabled=!0;try{h(await T("note",{id:b,text:c})),g("Nota guardada.","success"),x(b)}catch(p){g(p.message,"error")}finally{i.disabled=!1}return}if(i.id==="copy-link"){const c=_.find(p=>p.id===b);await((S=navigator.clipboard)==null?void 0:S.writeText(ee(c.partnerCode)).catch(()=>{})),g("Enlace del aliado copiado.","success");return}if(i.id==="download-qr"){const c=_.find(w=>w.id===b),p=document.querySelector("#ally-qr canvas");if(!p)return g("El QR todavía se está generando.","error");Ge(p,`qr-${c.partnerCode}.png`);return}if(i.id==="activate-btn"){const c=_.find(A=>A.id===b),p=document.getElementById("ally-code").value.trim(),w=document.getElementById("ally-target").value,v=he(p);if(v)return g(v,"error");if(!await B({title:"Activar aliado",message:`<p>Se creará el enlace <strong>cstravelgroup.com/${o(p)}</strong> para <strong>${o(c.company)}</strong>, con su QR.</p><p>El código no se puede cambiar después: queda impreso en su material.</p>`,confirmLabel:"Sí, activar"}))return;i.disabled=!0;try{h(await T("activate",{id:b,code:p,target:w})),g(`Aliado activo. Su enlace es cstravelgroup.com/${p}`,"success",{title:"Listo"}),x(b)}catch(A){g(A.message,"error"),i.disabled=!1}return}if(i.id==="contract-btn"){const c=_.find(w=>w.id===b);if(!await B({title:"Enviar contrato a firma",message:`<p>Se le enviara el acuerdo a <strong>${o(c.contactName)}</strong> (${o(c.email)}) para que lo firme en linea.</p><p>Esto consume <strong>1 credito</strong> de los ${$?$.left:0} que quedan. Al firmarlo, su codigo y su enlace se activan automaticamente.</p>`,confirmLabel:"Sí, enviar"}))return;i.disabled=!0;try{if(h(await T("contract",{id:b})),$){const w=$.used+1;$={...$,used:w,left:Math.max(0,$.left-1),alert:w>=$.alertAt}}g("El aliado ya puede firmar su contrato.","success",{title:"Contrato enviado"}),x(b)}catch(w){g(w.message,"error"),i.disabled=!1}}if(i.id==="approve-btn"){const c=_.find(v=>v.id===b),p=K.includes(c.status);if(!await B({title:p?"Crear acceso":"Aprobar solicitud",message:`<p>Se creará el acceso al portal para <strong>${o(c.contactName)}</strong> (${o(c.email)}) como empresa <strong>${o(c.company)}</strong>, y le llegará un correo para crear su contraseña.</p>`,confirmLabel:p?"Sí, crear acceso":"Sí, aprobar"}))return;i.disabled=!0;try{h(await T("approve",{id:b})),g(p?"Le enviamos el correo para crear su contraseña. Sigue completando su expediente.":"Acceso creado. Le enviamos el correo para crear su contraseña.","success",{title:p?"Acceso creado":"Aprobado"}),x(b)}catch(v){g(v.message,"error"),i.disabled=!1}}}}),document.querySelectorAll("[data-kpi-status]").forEach(s=>s.addEventListener("click",()=>{var d;m.status=s.dataset.kpiStatus;const i=document.getElementById("ally-status-filter");i&&(i.value=m.status),r(),(d=document.getElementById("ally-list"))==null||d.scrollIntoView({behavior:"smooth",block:"start"})})),(ne=document.getElementById("ally-search"))==null||ne.addEventListener("input",s=>{m.q=s.target.value,r()}),(re=document.getElementById("ally-status-filter"))==null||re.addEventListener("change",s=>{m.status=s.target.value,r()}),(le=document.getElementById("ally-origin-filter"))==null||le.addEventListener("change",s=>{m.origin=s.target.value,r()});const q=document.getElementById("ally-more-filters"),N=document.getElementById("ally-filters-extra"),se=()=>{if(!q)return;const s=[m.from,m.to,m.owner!=="todos",m.idle!=="0",m.due].filter(Boolean).length;q.textContent=s?`Más filtros (${s})`:"Más filtros"};q==null||q.addEventListener("click",()=>{N.hidden=!N.hidden,q.setAttribute("aria-expanded",String(!N.hidden))}),N==null||N.addEventListener("change",()=>setTimeout(se)),se(),(de=document.getElementById("ally-from"))==null||de.addEventListener("change",s=>{m.from=s.target.value,r()}),(ce=document.getElementById("ally-to"))==null||ce.addEventListener("change",s=>{m.to=s.target.value,r()}),(pe=document.getElementById("ally-owner-filter"))==null||pe.addEventListener("change",s=>{m.owner=s.target.value,r()}),(ue=document.getElementById("ally-idle-filter"))==null||ue.addEventListener("change",s=>{m.idle=s.target.value,r()}),(me=document.getElementById("ally-due-filter"))==null||me.addEventListener("change",s=>{m.due=s.target.checked,r()}),(ge=document.getElementById("ally-export"))==null||ge.addEventListener("click",()=>{if(!_.length)return g("No hay solicitudes para exportar.","error");ht(_)}),Object.assign(m,Ce),D="list",r()}};export{At as AdminAlliesView};

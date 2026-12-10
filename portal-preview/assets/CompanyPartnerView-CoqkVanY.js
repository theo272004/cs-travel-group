import{ax as ae,s as u,K as D,i as q,e as n,ay as I,a as T,az as k,aA as te,D as oe,W as re,Q as P,H as ne,B as Z,aB as ie,R as C,aC as se}from"./index-CIoCc3HP.js";import{s as de}from"./sello-cst-MYG9-1O_.js";import{c as pe}from"./ConfirmDialog-Budl7xlM.js";import{p as z,a as le,d as ce}from"./partnerQr-CWIQ2AYo.js";const ue=["Registro","Expediente","Revisión","Activo"],me={"/":"la página de inicio","/empresas":"la página de Empresas","/medicos":"la página de Médicos","/reservas":"Reservas","/contacto":"Contacto"},ve=["ene","feb","mar","abr","may","jun","jul","ago","sep","oct","nov","dic"];let r=null,y=null;const ge={title:"Acuerdo del Programa de Aliados",version:"2026-09-17-borrador",notice:"Texto preliminar en revisión legal. Si el texto definitivo cambia, te lo enviaremos para que lo firmes.",intro:"Este documento resume las condiciones del Programa de Aliados de CS Travel Group Colombia S.A.S. Léelo completo antes de firmarlo. Al firmar, tu empresa queda en periodo de evaluación.",sections:[{title:"1. Quiénes somos",body:["CS Travel Group Colombia S.A.S., NIT 902.096.878-3, RNT 299.130, Barranquilla, Colombia.","La empresa que se registra actúa como Aliado del programa."]},{title:"2. Qué hace cada parte",body:["El Aliado difunde el beneficio con el enlace y el material que le entregamos.","CS Travel Group atiende a cada persona que llegue por ese enlace. El Aliado no vende viajes ni maneja dinero de los viajeros."]},{title:"3. Periodo de evaluación",body:["Al firmar, la solicitud entra en evaluación. La activación depende del aval de CS Travel Group."]},{title:"4. Código y enlace",body:["Con el aval se asigna un código con la marca del Aliado y su enlace propio, junto con el código QR."]},{title:"5. Firma electrónica",body:["Al marcar las casillas y escribir nombre y documento, el firmante acepta el acuerdo conforme a la Ley 527 de 1999."]}]};async function H(){return y||(q()?(y=await(await fetch("/api/aliados/firma",{credentials:"same-origin"})).json().catch(()=>({sections:[]})),y):(y=ge,y))}const fe=e=>[e.title,e.intro,...(e.sections||[]).flatMap(o=>[o.title,...o.body])].join(`
`);async function W(){const e=await fetch("/api/aliados/expediente",{method:"POST",credentials:"same-origin",headers:{"Content-Type":"application/json"},body:"{}"}),o=await e.json().catch(()=>({}));if(!e.ok||!o.ok)throw new Error(o.error||`Error ${e.status}`);return o.ally}let E="activo";function be(){const e=new Date,o={};return[3,5,2,7,4,6].forEach((a,t)=>{const d=new Date(e.getFullYear(),e.getMonth()-5+t,1);o[d.toISOString().slice(0,7)]=a}),{company:"Empresa Demo",channel:"colaboradores",status:"activo",partnerCode:"demo",partnerTarget:"/",personType:"juridica",signature:{name:"Camila Torres",doc:"1.045.678.912",signedAt:new Date(Date.now()-35*864e5).toISOString()},since:new Date(Date.now()-40*864e5).toISOString(),tracking:{totalLeads:27,leadsThisMonth:6,byMonth:o,referredAllies:1},leadsByLevel:{comunidad:20,ejecutivo:3,colaboradores:4}}}function he(e){const o=new Date,a=[];for(let t=5;t>=0;t--){const d=new Date(o.getFullYear(),o.getMonth()-t,1),m=`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}`;a.push({label:ve[d.getMonth()],value:Number((e==null?void 0:e[m])||0)})}return a}function xe(e){const o=I(e).step??0;return o<0?"":`
    <ol class="pv-steps">
      ${ue.map((a,t)=>`<li class="${t<o||e==="activo"?"is-done":t===o?"is-current":""}"><span>${t+1}</span>${a}</li>`).join("")}
    </ol>`}const L=[{suffix:"",key:"comunidad",label:"Comunidad / Clientes",audience:"Para la base de clientes de tu empresa."},{suffix:"-vip",key:"ejecutivo",label:"Ejecutivo",audience:"Para dueños, socios y representante legal, con su núcleo familiar."},{suffix:"-team",key:"colaboradores",label:"Colaboradores",audience:"Para la nómina de tu empresa, con su núcleo familiar."}],ye=[{label:"WhatsApp",text:e=>N(e)},{label:"Correo a tu equipo",text:e=>`Asunto: Beneficio de viajes para nuestro equipo

Hola equipo: gracias a nuestra alianza con CS Travel Group tenemos tarifas y acompañamiento preferencial en vuelos, hoteles y paquetes. Para usar el beneficio, cotiza desde este enlace: ${z(e)}`},{label:"Redes sociales",text:e=>`✈️ Viaja con beneficios: somos aliados de CS Travel Group. Cotiza tus vuelos, hoteles y paquetes con acompañamiento de principio a fin desde ${z(e)}`}];async function _e(e){const o=await H(),a=e.signature||{},t=n,d=o.version&&a.agreementVersion&&o.version!==a.agreementVersion?`<p class="note">Firmaste la versión ${t(a.agreementVersion)}. Esta copia muestra el texto vigente (${t(o.version)}); la huella de abajo corresponde al texto que firmaste.</p>`:"",m=`<!doctype html><html lang="es"><head><meta charset="utf-8"><title>Acuerdo firmado · ${t(e.company||"")}</title>
  <style>
    body{font-family:Arial,Helvetica,sans-serif;color:#0a1f50;max-width:760px;margin:32px auto;padding:0 24px;line-height:1.55;font-size:13px}
    header{border-bottom:3px solid #0a1f50;padding-bottom:10px;margin-bottom:18px}
    header strong{font-size:18px;letter-spacing:.04em} header span{display:block;color:#5b6880;font-size:11.5px}
    h1{font-size:20px;margin:0 0 6px} h2{font-size:14px;margin:18px 0 6px} p{margin:0 0 8px}
    .note{background:#fff4d6;padding:8px 10px;border-radius:6px}
    .firma{margin-top:26px;border:1.5px solid #0a1f50;border-radius:8px;padding:14px 16px}
    .firma table{width:100%;border-collapse:collapse} .firma td{padding:4px 0;vertical-align:top} .firma td:first-child{color:#5b6880;width:38%}
    .hash{font-family:Consolas,monospace;font-size:10.5px;word-break:break-all}
    .sello{display:block;width:112px;height:112px;margin:10px 0 0 auto}
    footer{margin-top:22px;color:#8a92a0;font-size:10.5px}
    @media print{body{margin:0}}
  </style></head><body>
  <header><strong>CS TRAVEL GROUP</strong><span>CS Travel Group Colombia S.A.S. · NIT 902.096.878-3 · RNT 299.130 · CR 64 No. 91-105, Barranquilla</span></header>
  <h1>${t(o.title||"Acuerdo del Programa de Aliados")}</h1>
  ${d}
  ${o.intro?`<p>${t(o.intro)}</p>`:""}
  ${(o.sections||[]).map(c=>`<h2>${t(c.title)}</h2>${(c.body||[]).map(l=>`<p>${t(l)}</p>`).join("")}`).join("")}
  <div class="firma">
    <h2 style="margin-top:0">Constancia de firma electrónica</h2>
    <table>
      <tr><td>Aliado</td><td>${t(e.company||"")}${e.nit?` · ${t(e.nit)}`:""}</td></tr>
      <tr><td>Firmado por</td><td>${t(a.name||"")}${a.position?` · ${t(a.position)}`:""}</td></tr>
      ${a.doc?`<tr><td>Documento</td><td>${t(a.doc)}</td></tr>`:""}
      <tr><td>Fecha y hora</td><td>${t(a.signedAt?new Date(a.signedAt).toLocaleString("es-CO",{dateStyle:"long",timeStyle:"short",timeZone:"America/Bogota"}):"")}</td></tr>
      <tr><td>Método</td><td>${a.method==="opensign"?"Firma electrónica con OpenSign":"Firma electrónica en el portal de CS Travel Group"}</td></tr>
      <tr><td>Versión del acuerdo</td><td>${t(a.agreementVersion||o.version||"")}</td></tr>
      ${a.agreementHash?`<tr><td>Huella del texto (SHA-256)</td><td class="hash">${t(a.agreementHash)}</td></tr>`:""}
    </table>
    <img class="sello" src="${t(new URL(de,window.location.href).href)}" alt="Sello de CS Travel Group Colombia S.A.S." />
  </div>
  <footer>Documento generado desde el portal de aliados de CS Travel Group el ${t(new Date().toLocaleString("es-CO",{timeZone:"America/Bogota"}))}</footer>
  <script>window.addEventListener('load',function(){setTimeout(function(){window.print()},300)})<\/script>
  </body></html>`,v=URL.createObjectURL(new Blob([m],{type:"text/html"}));window.open(v,"_blank")||u("Permite las ventanas emergentes para descargar la constancia.","info"),setTimeout(()=>URL.revokeObjectURL(v),6e4)}function N(e){return`¡Hola! Como parte de nuestra comunidad tienes acceso preferencial a CS Travel Group. Conoce tu beneficio aquí: ${z(e)}`}function $e(){return`
    <div class="page-header">
      <div>
        <h1 class="page-title">Mi convenio</h1>
        <p class="page-subtitle">Tu expediente como aliado de CS Travel Group.</p>
      </div>
    </div>
    <section class="panel" style="text-align:center; padding:48px 24px;">
      <h2 class="panel__title" style="justify-content:center;">Todavía no tienes un convenio de aliado</h2>
      <p class="muted" style="max-width:480px; margin:10px auto 22px;">
        Si tu empresa quiere ofrecer los beneficios de CS Travel Group a su equipo o a su comunidad,
        regístrala y completa tu expediente en línea.
      </p>
      <a class="btn btn--primary" href="#/registro">Registrar mi empresa</a>
    </section>`}const j={ok:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>',fix:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 8v5" /><path d="M12 16.5v.5" /><circle cx="12" cy="12" r="9" /></svg>'},R={cloud:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 18a4.5 4.5 0 0 1-.6-8.96A6 6 0 0 1 18 8.5a4 4 0 0 1-.5 9.5" /><path d="m9 13 3-3 3 3" /><path d="M12 10v9" /></svg>',eye:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg>',swap:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h13l-3-3" /><path d="M20 17H7l3 3" /></svg>'},X=()=>`
  <span class="pv-pdf" aria-hidden="true">
    <svg viewBox="0 0 40 48"><path d="M6 2h20l10 10v32a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Z" /><path d="M26 2v10h10" /></svg>
    <b>PDF</b>
  </span>`,O=e=>`${e.images?"PDF o fotos (frente y reverso)":"Solo PDF"} · hasta ${se} MB${e.maxAgeDays?` · expedido hace ${e.maxAgeDays} días o menos`:""}`,we=e=>e.images?"application/pdf,.pdf,image/jpeg,image/png,image/webp,image/heic,image/heif":"application/pdf,.pdf";function V(e,o,a){const t=a?Math.min(100,Math.round(o/a*100)):0;return`
    <div class="pv-filecard is-uploading">
      ${X()}
      <div class="pv-filecard__text">
        <span class="pv-filecard__name">${n(e)}</span>
        <span class="pv-filecard__meta">${n(C(o))} de ${n(C(a))} · <span class="pv-spin" aria-hidden="true"></span> Subiendo…</span>
        <span class="pv-progress" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${n(t)}"><span style="width:${n(t)}%"></span></span>
      </div>
    </div>`}function ke(e,o){const a=e.file,t=a?a.status==="aprobado"?"approved":a.status==="rechazado"?"fix":"ready":"missing",d=o&&t!=="approved",m={missing:'<span class="pv-status is-missing">Pendiente</span>',approved:`<span class="pv-status is-ok">${j.ok} Aprobado</span>`,fix:`<span class="pv-status is-fix">${j.fix} Por corregir</span>`,ready:o?`<span class="pv-status is-ok">${j.ok} Listo</span>`:'<span class="pv-status is-review">En revisión</span>'}[t],v=`<input type="file" data-pv-upload="${n(e.type)}" accept="${we(e)}" ${e.images?"multiple":""} />`;return`
    <li class="pv-upload is-${n(t)}" data-slot="${n(e.type)}">
      <div class="pv-upload__head">
        <div class="pv-upload__title">
          <strong>${n(e.title)}</strong>
          <span class="pv-upload__hint">${n(e.hint)}</span>
        </div>
        ${m}
      </div>
      ${t==="fix"&&a.reviewNote?`<p class="pv-upload__note"><strong>Corrige:</strong> ${n(a.reviewNote)}</p>`:""}
      <div class="pv-upload__body" data-pv-body="${n(e.type)}">
        ${!a&&d?`
          <label class="pv-drop" data-pv-drop="${n(e.type)}">
            <span class="pv-drop__cloud">${R.cloud}</span>
            <strong>Arrastra el archivo aquí o elige uno</strong>
            <span class="pv-drop__rules">${O(e)}</span>
            <span class="btn btn--ghost btn--sm pv-drop__btn">Buscar archivo</span>
            ${v}
          </label>`:""}
        ${a?`
          <div class="pv-filecard" ${d?`data-pv-drop="${n(e.type)}"`:""}>
            ${X()}
            <div class="pv-filecard__text">
              <span class="pv-filecard__name">${n(a.fileName)}</span>
              <span class="pv-filecard__meta">${n(C(a.size||0))} · ${T(a.uploadedAt)}</span>
            </div>
            <div class="pv-filecard__actions">
              <button type="button" class="pv-icon-btn" data-pv-view="${n(e.type)}" title="Ver el archivo" aria-label="Ver ${n(e.title)}">${R.eye}</button>
              ${d?`<label class="pv-icon-btn" title="Reemplazar" aria-label="Reemplazar ${n(e.title)}">${R.swap}${v}</label>`:""}
            </div>
          </div>`:""}
      </div>
      <span class="pv-file__error" data-pv-error="${n(e.type)}" hidden></span>
      ${!a&&!d?`<p class="pv-upload__hint">${O(e)}</p>`:""}
    </li>`}function J(e){const o=D.includes(e.status);return Z(e).map(a=>ke(a,o)).join("")}function K(e){const o=P(e);return`<span class="badge ${o.complete?"badge--green":"badge--amber"}">${o.uploaded} de ${o.total} documentos</span>`}function Ee(e){const o=e.status==="correccion",a=re(e),t=P(e),d=ne(e.personType)==="natural",m=e.allyType==="medico"?d?"tu consulta":"tu clínica":d?"tu negocio":"tu empresa";return`
    <section class="panel pv-xp" id="pv-expediente">
      <div class="panel__header">
        <h2 class="panel__title">${o?"Corrige tu expediente":"Completa tu expediente"}</h2>
        <span id="pv-progress-badge">${K(e)}</span>
      </div>
      <p class="muted pv-xp__lead">
        ${o?"Revisamos tu expediente y hay que cambiar lo que está marcado. Reemplázalo y vuelve a enviarlo: tu firma sigue vigente.":`Sube los documentos de ${m} y firma el acuerdo en esta misma pantalla. Todo queda guardado: puedes salir y volver cuando quieras.`}
        ${a!==null?`<br><strong>Tu acceso temporal vence el ${T(e.accessExpiresAt)}</strong> (${a===0?"hoy":a===1?"mañana":`en ${a} días`}).`:""}
      </p>
      ${o&&e.correctionNote?`<p class="pv-doc-note">${n(e.correctionNote)}</p>`:""}
      <div class="pv-meter" aria-hidden="true"><span id="pv-meter-fill" style="width:${Math.round(t.uploaded/t.total*100)}%"></span></div>
      <ul class="pv-files" id="pv-files">${J(e)}</ul>

      ${o?`
        <div class="pv-xp__submit">
          <button type="button" class="btn btn--primary" id="pv-resubmit" ${t.complete?"":"disabled"}>Reenviar a revisión</button>
          <span class="muted" id="pv-submit-hint">${t.complete?"Todo listo para reenviar.":"Reemplaza lo marcado para poder reenviar."}</span>
        </div>`:e.signUrl?`
        <div class="pv-xp__sign">
          <h3 class="pv-xp__subtitle">Tu acuerdo está listo para firmar</h3>
          <p class="muted">Ábrelo y fírmalo en línea. También te enviamos el enlace por correo. Cuando termines, tu expediente pasa a revisión.</p>
          <div class="pv-xp__submit">
            ${/^https:\/\//i.test(e.signUrl)?`<a class="btn btn--primary" href="${n(e.signUrl)}" target="_blank" rel="noopener noreferrer">Abrir y firmar el acuerdo</a>`:""}
            <button type="button" class="btn btn--ghost" id="pv-signed-refresh">Ya firmé</button>
          </div>
        </div>`:`
        <div class="pv-xp__sign">
          <h3 class="pv-xp__subtitle">Lee y firma el acuerdo</h3>
          <div class="pv-doc-box" id="pv-agreement"><p class="muted">Cargando el acuerdo…</p></div>
          <label class="checkbox pv-check"><input type="checkbox" id="pv-accept-terms" /> <span>He leído y acepto el acuerdo del Programa de Aliados${d?".":` en nombre de ${m.replace("tu ","mi ")}.`}</span></label>
          <label class="checkbox pv-check"><input type="checkbox" id="pv-accept-authority" /> <span>${d?"Firmo en mi propio nombre, como titular.":`Declaro que soy el representante legal de ${m.replace("tu ","la ")} o tengo facultades para firmar en su nombre.`}</span></label>
          <label class="checkbox pv-check"><input type="checkbox" id="pv-accept-data" /> <span>Autorizo el tratamiento de mis datos y de los documentos que subí conforme a la Ley 1581 de 2012, para verificar la información y gestionar el convenio.</span></label>
          <div class="pv-sign-grid">
            <div class="form__group">
              <label class="form__label" for="pv-name">Nombre de quien firma</label>
              <input id="pv-name" class="form__input" maxlength="120" autocomplete="name" placeholder="Como aparece en la cédula" value="${n(e.contactName||"")}" />
            </div>
            <div class="form__group">
              <label class="form__label" for="pv-doc">Cédula</label>
              <input id="pv-doc" class="form__input" maxlength="20" inputmode="numeric" placeholder="Número de cédula" />
            </div>
            <div class="form__group">
              <label class="form__label" for="pv-position">Cargo</label>
              <input id="pv-position" class="form__input" maxlength="80" placeholder="${d?"Titular":"Representante legal"}" value="${n(d?"Titular":e.position||"")}" />
            </div>
          </div>
          <div class="pv-xp__submit">
            <button type="button" class="btn btn--primary" id="pv-sign-btn" ${t.complete?"":"disabled"}>Firmar y enviar a revisión</button>
            <span class="muted" id="pv-submit-hint">${t.complete?"Todo listo: firma y envía.":`Sube los ${t.total-t.uploaded===1?"documento que falta":`${t.total-t.uploaded} documentos que faltan`} para poder enviar.`}</span>
          </div>
        </div>`}
    </section>`}const U=e=>q()&&!Array.isArray(e==null?void 0:e.documents);function Te(){return`
    <section class="panel" id="pv-sign">
      <div class="panel__header">
        <h2 class="panel__title">Lee y firma tu acuerdo</h2>
        <span class="badge badge--amber">Paso pendiente</span>
      </div>
      <p class="muted" style="margin-top:0;">Sin este paso no podemos evaluar tu solicitud ni activar tu código.</p>
      <div class="pv-doc-box" id="pv-agreement"><p class="muted">Cargando el acuerdo…</p></div>
      <label class="checkbox pv-check"><input type="checkbox" id="pv-accept-terms" /> <span>He leído y acepto el acuerdo del Programa de Aliados en nombre de mi empresa.</span></label>
      <label class="checkbox pv-check"><input type="checkbox" id="pv-accept-data" /> <span>Autorizo el tratamiento de mis datos conforme a la Ley 1581 de 2012.</span></label>
      <div class="pv-sign-grid">
        <div class="form__group">
          <label class="form__label" for="pv-name">Nombre de quien firma</label>
          <input id="pv-name" class="form__input" maxlength="120" placeholder="Como aparece en tu documento" />
        </div>
        <div class="form__group">
          <label class="form__label" for="pv-doc">Documento</label>
          <input id="pv-doc" class="form__input" maxlength="30" placeholder="Cédula o NIT" />
        </div>
      </div>
      <button type="button" class="btn btn--primary" id="pv-legacy-sign">Firmar y enviar a evaluación</button>
    </section>`}function Q(e){var o;if(e.status==="en_evaluacion")return`
      <section class="panel">
        <div class="panel__header">
          <h2 class="panel__title">Tu expediente está en revisión</h2>
          <span class="badge badge--blue">En curso</span>
        </div>
        <p class="muted" style="margin:0;">
          Lo recibimos el ${T(e.submittedAt||((o=e.signature)==null?void 0:o.signedAt)||e.signedAt,!0)} y estamos verificando la información de tu empresa.
          Te avisamos por correo apenas terminemos: si todo está bien, aquí mismo aparecerán tu código, tu enlace y tu QR.
        </p>
      </section>`;if(e.status==="rechazado"||e.status==="vencido"){const a=e.status==="vencido";return`
      <section class="panel">
        <div class="panel__header"><h2 class="panel__title">${a?"Tu acceso temporal venció":"Tu convenio no fue aprobado"}</h2></div>
        <p class="muted" style="margin:0 0 14px;">
          ${a?"Pasaron los días para completar el expediente sin que lo enviaras.":n(e.rejectReason||"Revisamos tu expediente y por ahora no podemos activar el convenio.")}
          Puedes volver a registrar tu empresa cuando quieras.
        </p>
        <a class="btn btn--primary" href="#/registro">Registrarme de nuevo</a>
      </section>`}return""}async function Ce(){return q()?W():E==="expediente"?oe():be()}async function $(){const e=document.querySelector(".content");e&&(e.innerHTML=await Y.render(),await Y.afterRender())}const Y={async render(){const e=q();let o="";r=null;try{r=await Ce()}catch(l){o=l.message}if(o)return`<section class="panel"><p class="empty-state">No se pudo cargar tu expediente: ${n(o)}</p></section>`;if(!r)return $e();const a=I(r.status),t=r.tracking||{},d=he(t.byMonth),m=Math.max(1,...d.map(l=>l.value)),v=r.partnerCode,b=D.includes(r.status),c=b||r.status==="en_evaluacion";return`
      <style>
        .pv-grid { display: grid; grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr); gap: var(--space-5, 20px); }
        @media (max-width: 960px) { .pv-grid { grid-template-columns: 1fr; } }
        .pv-steps { list-style: none; display: flex; gap: 8px; margin: 0; padding: 0; flex-wrap: wrap; }
        .pv-steps li { display: flex; align-items: center; gap: 8px; padding: 8px 12px; border-radius: 999px; background: #f2f5fa; color: #667386; font-size: .84rem; font-weight: 600; }
        .pv-steps li span { display: grid; place-items: center; width: 22px; height: 22px; border-radius: 50%; background: #dfe6f0; color: #45546b; font-size: .75rem; font-weight: 800; }
        .pv-steps li.is-done { background: #e3f3ea; color: #1a7f4b; }
        .pv-steps li.is-done span { background: #1a7f4b; color: #fff; }
        .pv-steps li.is-current { background: #e8efff; color: #0a2d66; }
        .pv-steps li.is-current span { background: #0058c1; color: #fff; }
        .pv-levels { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; margin-bottom: 14px; }
        .pv-level { text-align: left; border: 1.5px solid #e3e9f2; background: #fff; border-radius: 12px; padding: 9px 11px; cursor: pointer; font: inherit; transition: border-color .15s, box-shadow .15s; }
        .pv-level strong { display: block; font-size: .86rem; color: #0a1f50; }
        .pv-level span { display: block; font-size: .74rem; color: #6b7787; margin-top: 2px; word-break: break-all; }
        .pv-level.is-on { border-color: #0a2d66; box-shadow: 0 0 0 3px rgba(13,47,98,.09); background: #fbfdff; }
        .pv-audience { margin: 0 0 6px; font-size: .84rem; font-weight: 700; color: #0058c1; }
        @media (max-width: 560px) { .pv-levels { grid-template-columns: 1fr; } }
        .pv-code { display: grid; grid-template-columns: 170px 1fr; gap: 18px; align-items: center; }
        @media (max-width: 560px) { .pv-code { grid-template-columns: 1fr; justify-items: center; text-align: center; } }
        .pv-doc__actions { display: flex; gap: 8px; flex-wrap: wrap; margin-top: 10px; }
        .pv-share { display: grid; gap: 10px; margin-top: 10px; }
        .pv-share__item { border: 1px solid #e3e9f2; border-radius: 12px; padding: 10px 12px; background: #fbfdff; }
        .pv-share__label { font-size: .74rem; font-weight: 800; letter-spacing: .04em; text-transform: uppercase; color: #5b6880; }
        .pv-share__text { margin: 6px 0 8px; font-size: .86rem; color: #16233a; white-space: pre-line; }
        .pv-materials { margin: 6px 0 0; padding-left: 18px; }
        .pv-materials a { color: #0058c1; font-weight: 700; }
        .pv-qr { display: grid; place-items: center; padding: 10px; background: #fff; border: 1px dashed #cfdbe8; border-radius: 12px; min-height: 150px; }
        .pv-qr canvas { width: 150px; height: auto; display: block; }
        .pv-link { font-size: 1.15rem; font-weight: 800; color: #0a2d66; word-break: break-all; margin: 6px 0 4px; }
        .pv-actions { display: flex; gap: 8px; flex-wrap: wrap; margin-top: 14px; }
        .pv-bars { display: grid; grid-template-columns: repeat(6, 1fr); gap: 10px; align-items: end; height: 150px; margin-top: 8px; }
        .pv-bar { display: flex; flex-direction: column; align-items: center; gap: 6px; height: 100%; justify-content: flex-end; }
        .pv-bar__fill { width: 100%; max-width: 38px; border-radius: 8px 8px 3px 3px; background: linear-gradient(180deg, #2f7de1, #0a2d66); min-height: 4px; }
        .pv-bar__value { font-size: .8rem; font-weight: 800; color: #0a2540; }
        .pv-bar__label { font-size: .75rem; color: #667386; text-transform: capitalize; }
        .pv-doc { display: flex; gap: 14px; align-items: center; padding: 14px; border: 1px solid #e6ecf4; border-radius: 12px; background: #fbfcfe; }
        .pv-doc + .pv-doc { margin-top: 10px; }
        .pv-upload__icon { display: grid; place-items: center; width: 40px; height: 40px; border-radius: 10px; background: #eef2fb; color: #0a2d66; flex: none; }
        .pv-upload__text { flex: 1; min-width: 0; }
        .pv-upload__text strong { display: block; color: #0a2540; }
        .pv-doc-box { max-height: 300px; overflow-y: auto; padding: 20px 22px; border: 1px solid #e6ecf4; border-radius: 14px; background: #fbfcfe; margin: 4px 0 18px; }
        .pv-doc-box h3 { font-size: .98rem; margin: 18px 0 8px; color: #061953; }
        .pv-doc-box h3:first-child { margin-top: 0; }
        .pv-doc-box p { margin: 0 0 8px; font-size: .9rem; line-height: 1.65; color: #45546b; }
        .pv-doc-note { margin: 0 0 14px; padding: 10px 14px; border-radius: 10px; background: #fdf0e3; color: #a35b12; font-size: .84rem; }
        .pv-check { display: flex; gap: 10px; align-items: flex-start; margin-bottom: 10px; font-size: .9rem; line-height: 1.5; }
        .pv-demo-bar { display: flex; gap: 8px; align-items: center; flex-wrap: wrap; margin-bottom: 16px; padding: 10px 14px; border-radius: 12px; background: #fdf6ec; border: 1px solid #f3dfc2; font-size: .84rem; color: #a35b12; font-weight: 600; }
        .pv-demo-bar button { border: 1px solid #e6cfa8; background: #fff; color: #a35b12; border-radius: 999px; padding: 5px 13px; font-weight: 700; font-size: .82rem; cursor: pointer; }
        .pv-demo-bar button.is-active { background: #0a2d66; border-color: #0a2d66; color: #fff; }
        .pv-sign-grid { display: grid; grid-template-columns: 1.3fr 1fr 1fr; gap: 16px; margin: 16px 0 18px; }
        @media (max-width: 760px) { .pv-sign-grid { grid-template-columns: 1fr; } }

        .pv-xp__lead { margin: 0 0 14px; line-height: 1.6; }
        .pv-meter { height: 6px; border-radius: 999px; background: #e8edf5; overflow: hidden; margin-bottom: 16px; }
        .pv-meter span { display: block; height: 100%; border-radius: inherit; background: linear-gradient(90deg, #0058c1, #1a7f4b); transition: width .5s var(--ease-panel, ease); }
        .pv-files { list-style: none; margin: 0; padding: 0; display: grid; gap: 10px; }
        .pv-file { display: grid; grid-template-columns: 40px minmax(0, 1fr) auto; gap: 14px; align-items: center; padding: 14px 16px; border: 1px solid #e3e9f2; border-radius: 14px; background: #fff; transition: border-color .2s ease, background .2s ease; }
        .pv-file.is-approved { background: #f5fbf7; border-color: #cfe9da; }
        .pv-file.is-fix { background: #fff8f1; border-color: #f3cfa8; }
        .pv-file.is-busy { opacity: .6; pointer-events: none; }
        .pv-file__icon { display: grid; place-items: center; width: 40px; height: 40px; border-radius: 12px; background: #eef2fb; color: #0a2d66; }
        .pv-file.is-approved .pv-file__icon { background: #1a7f4b; color: #fff; }
        .pv-file.is-fix .pv-file__icon { background: #f0b90f; color: #3b2500; }
        .pv-file.is-ready .pv-file__icon { background: #0a2d66; color: #fff; }
        .pv-file__icon svg { width: 20px; height: 20px; fill: none; stroke: currentColor; stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round; }
        .pv-file__text { display: grid; gap: 2px; min-width: 0; }
        .pv-file__text strong { color: #0a2540; font-size: .92rem; }
        .pv-file__hint { color: #45546b; font-size: .82rem; line-height: 1.45; }
        .pv-file__rules { color: #7a8699; font-size: .76rem; }
        .pv-file__name { margin-top: 4px; font-size: .8rem; font-weight: 600; color: #0a2d66; word-break: break-all; }
        .pv-file__note { margin-top: 6px; padding: 7px 10px; border-radius: 8px; background: #fdf0e3; color: #8a4b0f; font-size: .8rem; }
        .pv-file__error { margin-top: 4px; color: #b3261e; font-size: .8rem; font-weight: 600; }
        .pv-file__side { display: flex; gap: 8px; align-items: center; justify-content: flex-end; }
        .pv-file__btn { position: relative; overflow: hidden; cursor: pointer; margin: 0; }
        .pv-file__btn input { position: absolute; inset: 0; opacity: 0; cursor: pointer; font-size: 0; }
        .pv-file__btn:focus-within { box-shadow: 0 0 0 3px rgba(0, 88, 193, .25); }
        .pv-link-btn { border: 0; background: none; padding: 0; color: #0058c1; font: inherit; font-weight: 700; cursor: pointer; text-decoration: underline; }
        @media (max-width: 560px) {
          .pv-file { grid-template-columns: 36px minmax(0, 1fr); }
          .pv-file__side { grid-column: 1 / -1; justify-content: stretch; }
          .pv-file__side .btn { flex: 1; }
        }
        /* --- Documento: zona para soltar, tarjeta del archivo y estado --- */
        .pv-upload { display: grid; gap: 10px; padding: 16px; border: 1px solid #e3e9f2; border-radius: 16px; background: #fff; transition: border-color .2s ease, background .2s ease; }
        .pv-upload.is-approved { background: #f7fcf9; border-color: #d3ebdd; }
        .pv-upload.is-fix { background: #fffaf4; border-color: #f3cfa8; }
        .pv-upload__head { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; }
        .pv-upload__title { display: grid; gap: 2px; min-width: 0; }
        .pv-upload__title strong { color: #0a2540; font-size: .95rem; }
        .pv-upload__hint { color: #5b6878; font-size: .82rem; line-height: 1.45; margin: 0; }
        .pv-upload__note { margin: 0; padding: 8px 11px; border-radius: 10px; background: #fdf0e3; color: #8a4b0f; font-size: .82rem; }
        .pv-status { display: inline-flex; align-items: center; gap: 5px; flex: none; font-size: .76rem; font-weight: 700; padding: 4px 10px; border-radius: 999px; white-space: nowrap; }
        .pv-status svg { width: 14px; height: 14px; fill: none; stroke: currentColor; stroke-width: 2.6; stroke-linecap: round; stroke-linejoin: round; }
        .pv-status.is-missing { background: #f1f4f9; color: #5b6878; }
        .pv-status.is-ok { background: #e6f5ec; color: #1a7f4b; }
        .pv-status.is-fix { background: #fdf0e3; color: #a35b12; }
        .pv-status.is-review { background: #e8f0fc; color: #0058c1; }

        .pv-drop { position: relative; display: grid; justify-items: center; gap: 6px; padding: 22px 16px; border: 1.5px dashed #c5cfdd; border-radius: 14px; background: #fafbfd; text-align: center; cursor: pointer; transition: border-color .2s ease, background .2s ease, transform .2s ease; }
        .pv-drop:hover, .pv-drop:focus-within { border-color: #0058c1; background: #f4f8ff; }
        .pv-drop.is-over { border-color: #0058c1; background: #eaf2ff; transform: scale(1.01); }
        .pv-drop__cloud { display: grid; place-items: center; width: 42px; height: 42px; border-radius: 50%; background: #fff; border: 1px solid #e3e9f2; color: #0a2d66; }
        .pv-drop__cloud svg { width: 22px; height: 22px; fill: none; stroke: currentColor; stroke-width: 1.9; stroke-linecap: round; stroke-linejoin: round; }
        .pv-drop strong { color: #0a2540; font-size: .9rem; }
        .pv-drop__rules { color: #7a8699; font-size: .78rem; }
        .pv-drop__btn { margin-top: 6px; pointer-events: none; }
        .pv-drop input { position: absolute; inset: 0; opacity: 0; cursor: pointer; font-size: 0; }

        .pv-filecard { display: grid; grid-template-columns: 40px minmax(0, 1fr) auto; gap: 12px; align-items: center; padding: 12px 14px; border: 1px solid #e3e9f2; border-radius: 14px; background: #fff; transition: border-color .2s ease, background .2s ease; }
        .pv-filecard.is-over { border-color: #0058c1; background: #f4f8ff; }
        .pv-filecard__text { display: grid; gap: 3px; min-width: 0; }
        .pv-filecard__name { color: #0a2540; font-weight: 700; font-size: .88rem; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
        .pv-filecard__meta { display: inline-flex; align-items: center; gap: 6px; color: #6b7789; font-size: .78rem; }
        .pv-filecard__actions { display: flex; gap: 4px; }
        .pv-pdf { position: relative; display: block; width: 34px; height: 40px; }
        .pv-pdf svg { width: 34px; height: 40px; fill: #fff; stroke: #c3ccd8; stroke-width: 1.8; stroke-linejoin: round; }
        .pv-pdf b { position: absolute; left: -4px; bottom: 5px; padding: 1px 4px; border-radius: 4px; background: #e5383b; color: #fff; font-size: .58rem; font-weight: 800; letter-spacing: .02em; }
        .pv-icon-btn { position: relative; display: grid; place-items: center; width: 34px; height: 34px; border: 0; border-radius: 10px; background: transparent; color: #45546b; cursor: pointer; overflow: hidden; }
        .pv-icon-btn:hover, .pv-icon-btn:focus-within { background: #eef2f8; color: #0a2d66; }
        .pv-icon-btn svg { width: 18px; height: 18px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
        .pv-icon-btn input { position: absolute; inset: 0; opacity: 0; cursor: pointer; font-size: 0; }
        .pv-progress { display: block; height: 6px; margin-top: 6px; border-radius: 999px; background: #e8edf5; overflow: hidden; }
        .pv-progress span { display: block; height: 100%; border-radius: inherit; background: linear-gradient(90deg, #0058c1, #2f7df0); transition: width .18s linear; }
        .pv-spin { width: 12px; height: 12px; border-radius: 50%; border: 2px solid #c9d6ea; border-top-color: #0058c1; animation: pv-spin .8s linear infinite; }
        @keyframes pv-spin { to { transform: rotate(360deg); } }
        .pv-upload.is-just-done .pv-filecard { animation: pv-done .5s var(--ease-panel, ease) both; }
        @keyframes pv-done { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }
        @media (prefers-reduced-motion: reduce) { .pv-drop, .pv-upload.is-just-done .pv-filecard { transition: none; animation: none; } .pv-spin { animation-duration: 2s; } }

        .pv-xp__sign { margin-top: 24px; padding-top: 22px; border-top: 1px solid #e6ecf4; }
        .pv-xp__subtitle { margin: 0 0 10px; font-size: 1rem; font-weight: 800; color: #061953; }
        .pv-xp__submit { display: flex; gap: 14px; align-items: center; flex-wrap: wrap; margin-top: 18px; }
      </style>

      ${e?"":`
      <div class="pv-demo-bar">
        <span>Vista de demostración:</span>
        <button type="button" data-demo-mode="expediente" class="${E==="expediente"?"is-active":""}">Llenar el expediente</button>
        <button type="button" data-demo-mode="activo" class="${E==="activo"?"is-active":""}">Convenio activo</button>
        ${E==="expediente"?'<button type="button" id="pv-demo-reset">Empezar de nuevo</button><span style="font-weight:500;">Lo que envíes aquí lo revisa el admin demo en «Aliados», en este navegador.</span>':""}
      </div>`}

      <div class="qb-page-hero">
        <div>
          <h1 class="page-title">Mi convenio</h1>
          <p class="page-subtitle"><span class="badge ${n(a.badge)}">${n(a.allyLabel)}</span>
            ${c?"Acceso temporal mientras revisamos tu empresa":`Aliado desde ${T(r.since||r.createdAt)}`}${r.caseNumber?` · Caso <strong>${n(r.caseNumber)}</strong>`:""}</p>
        </div>
        ${c?"":`
        <div class="qb-hero-kpis">
          <div class="qb-hero-kpi"><strong>${Number(t.totalLeads||0)}</strong><span>Solicitudes por tu enlace</span></div>
          <div class="qb-hero-kpi qb-hero-kpi--sep"><strong>${Number(t.leadsThisMonth||0)}</strong><span>Este mes</span></div>
          <div class="qb-hero-kpi qb-hero-kpi--sep"><strong>${Number(t.referredAllies||0)}</strong><span>Empresas referidas</span></div>
        </div>`}
      </div>

      ${I(r.status).step>=0?`
      <section class="panel">
        <div class="panel__header"><h2 class="panel__title">Estado del convenio</h2></div>
        ${xe(r.status)}
      </section>`:""}

      ${U(r)?r.needsSignature?Te():Q(r):b?Ee(r):Q(r)}

      ${c?"":`
      <div class="pv-grid">
        <section class="panel">
          <div class="panel__header"><h2 class="panel__title">Tu código y enlace</h2></div>
          ${v?`
            <div class="pv-levels" role="tablist" aria-label="Nivel del enlace">
              ${L.map((l,h)=>`
                <button type="button" class="pv-level${h===0?" is-on":""}" role="tab" aria-selected="${h===0}" data-level="${h}">
                  <strong>${n(l.label)}</strong>
                  <span>/${n(v+l.suffix)}${r.leadsByLevel?` · ${Number(r.leadsByLevel[l.key]||0)} solicitudes`:""}</span>
                </button>`).join("")}
            </div>
            <div class="pv-code">
              <div class="pv-qr" id="pv-qr"><span class="muted">Generando QR…</span></div>
              <div>
                <span class="code-chip" id="pv-code-chip" style="font-family:ui-monospace,Menlo,monospace;font-weight:800;background:#eef2fb;color:#0a2d66;border:1px solid #d8e0f2;border-radius:7px;padding:3px 9px;">${n(v)}</span>
                <p class="pv-link" id="pv-link-text">cstravelgroup.com/${n(v)}</p>
                <p class="pv-audience" id="pv-audience">${n(L[0].audience)}</p>
                <p class="muted" style="margin:0;">Quien entre por este enlace o escanee el QR llega a ${n(me[r.partnerTarget]||"la página de inicio")} y queda registrado como tuyo, en este nivel.</p>
                <div class="pv-actions">
                  <a class="btn btn--wa btn--sm" id="pv-wa" href="https://wa.me/?text=${encodeURIComponent(N(v))}" target="_blank" rel="noopener noreferrer">Compartir por WhatsApp</a>
                  <button type="button" class="btn btn--ghost btn--sm" id="pv-copy">Copiar enlace</button>
                  <button type="button" class="btn btn--primary btn--sm" id="pv-download">Descargar QR</button>
                </div>
              </div>
            </div>`:`
            <p class="empty-state" style="padding:20px 12px;">Tu código y tu enlace se generan cuando CS Travel Group da el aval.</p>`}
        </section>

        <section class="panel">
          <div class="panel__header">
            <h2 class="panel__title">Seguimiento</h2>
            <span class="muted">Solicitudes por mes</span>
          </div>
          ${v?`
            <div class="pv-bars">
              ${d.map(l=>`
                <div class="pv-bar">
                  <span class="pv-bar__value">${l.value}</span>
                  <div class="pv-bar__fill" style="height:${Math.round(l.value/m*100)}%"></div>
                  <span class="pv-bar__label">${l.label}</span>
                </div>`).join("")}
            </div>
            <p class="panel__footnote">Cuenta las solicitudes de cotización que llegaron por tu enlace o tu QR.</p>`:`
            <p class="empty-state" style="padding:20px 12px;">El seguimiento empieza cuando tu enlace esté activo.</p>`}
        </section>
      </div>`}

      <section class="panel">
        <div class="panel__header"><h2 class="panel__title">Documentos</h2></div>
        <div class="pv-doc">
          <div class="pv-upload__icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M9 15l2 2 4-4"/></svg></div>
          <div class="pv-upload__text">
            <strong>Acuerdo del Programa de Aliados</strong>
            <span class="muted">${r.signature?`Firmado el ${T(r.signature.signedAt)} por ${n(r.signature.name)}.`:"Lo firmas en línea junto con tu expediente, sin imprimir ni escanear."}</span>
            ${r.signature?`
            <div class="pv-doc__actions">
              <button type="button" class="btn btn--primary btn--sm" id="pv-contract">Descargar constancia firmada</button>
              ${r.signature.certificateUrl?`<a class="btn btn--ghost btn--sm" href="${n(r.signature.certificateUrl)}" target="_blank" rel="noopener noreferrer">Certificado de firma (OpenSign)</a>`:""}
            </div>`:""}
          </div>
        </div>
        <div class="pv-doc">
          <div class="pv-upload__icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="M21 15l-5-5L5 21"/></svg></div>
          <div class="pv-upload__text">
            <strong>Material comercial</strong>
            ${r.partnerCode?`
            <span class="muted">Textos listos para compartir tu enlace. Cópialos y pégalos donde quieras.</span>
            <div class="pv-share">
              ${ye.map((l,h)=>`
                <div class="pv-share__item">
                  <span class="pv-share__label">${n(l.label)}</span>
                  <p class="pv-share__text" id="pv-share-${h}">${n(l.text(r.partnerCode))}</p>
                  <button type="button" class="btn btn--ghost btn--sm" data-share-copy="${h}">Copiar</button>
                </div>`).join("")}
            </div>
            ${(r.materials||[]).length?`
            <span class="pv-share__label" style="margin-top:12px;display:block;">Piezas gráficas</span>
            <ul class="pv-materials">
              ${r.materials.map(l=>`<li><a href="${n(l.url)}" target="_blank" rel="noopener noreferrer" download>${n(l.title)}</a>${l.kind?` <span class="muted">· ${n(l.kind)}</span>`:""}</li>`).join("")}
            </ul>`:'<span class="muted" style="display:block;margin-top:10px;">Las piezas gráficas (banners e imágenes) aparecerán aquí cuando el equipo de CS Travel las publique.</span>'}
            `:'<span class="muted">Disponible cuando tu convenio esté activo y tengas tu enlace.</span>'}
          </div>
        </div>
      </section>
    `},async afterRender(){var d,m,v,b;if(document.querySelectorAll("[data-demo-mode]").forEach(c=>c.addEventListener("click",async()=>{E=c.dataset.demoMode,y=null,await $()})),(d=document.getElementById("pv-demo-reset"))==null||d.addEventListener("click",async()=>{await ae(),u("Expediente del demo vacío otra vez.","success"),await $()}),U(r)?Se():D.includes(r==null?void 0:r.status)&&Ae(),(m=document.getElementById("pv-contract"))==null||m.addEventListener("click",()=>{_e(r).catch(()=>u("No pudimos preparar la constancia.","error"))}),document.querySelectorAll("[data-share-copy]").forEach(c=>c.addEventListener("click",async()=>{var h,w;const l=((h=document.getElementById(`pv-share-${c.dataset.shareCopy}`))==null?void 0:h.textContent)||"";await((w=navigator.clipboard)==null?void 0:w.writeText(l).catch(()=>{})),u("Texto copiado.","success")})),!(r!=null&&r.partnerCode))return;let e=0;const o=()=>`${r.partnerCode}${L[e].suffix}`,a=document.getElementById("pv-qr"),t=()=>{const c=o();document.getElementById("pv-code-chip").textContent=c,document.getElementById("pv-link-text").textContent=`cstravelgroup.com/${c}`,document.getElementById("pv-audience").textContent=L[e].audience,document.getElementById("pv-wa").href=`https://wa.me/?text=${encodeURIComponent(N(c))}`,document.querySelectorAll(".pv-level").forEach(l=>{const h=Number(l.dataset.level)===e;l.classList.toggle("is-on",h),l.setAttribute("aria-selected",String(h))}),a&&(a.innerHTML='<span class="muted">Generando QR…</span>',ce(a,c).catch(l=>{a.innerHTML=`<span class="muted">${n(l.message)}</span>`}))};document.querySelectorAll(".pv-level").forEach(c=>c.addEventListener("click",()=>{e=Number(c.dataset.level)||0,t()})),t(),(v=document.getElementById("pv-copy"))==null||v.addEventListener("click",async()=>{var c;await((c=navigator.clipboard)==null?void 0:c.writeText(z(o())).catch(()=>{})),u("Enlace copiado.","success")}),(b=document.getElementById("pv-download"))==null||b.addEventListener("click",()=>{const c=document.querySelector("#pv-qr canvas");if(!c)return u("El QR todavía se está generando.","error");le(c,`qr-${o()}.png`)})}};async function Se(){var o;const e=document.getElementById("pv-agreement");if(e){try{const a=await H();e.innerHTML=`
      ${a.notice?`<p class="pv-doc-note">${n(a.notice)}</p>`:""}
      <p>${n(a.intro||"")}</p>
      ${(a.sections||[]).map(t=>`
        <h3>${n(t.title)}</h3>
        ${t.body.map(d=>`<p>${n(d)}</p>`).join("")}`).join("")}`}catch{e.innerHTML='<p class="muted">No pudimos cargar el acuerdo. Recarga la página.</p>'}(o=document.getElementById("pv-legacy-sign"))==null||o.addEventListener("click",async a=>{const t=a.currentTarget,d={acceptTerms:document.getElementById("pv-accept-terms").checked,acceptData:document.getElementById("pv-accept-data").checked,name:document.getElementById("pv-name").value.trim(),doc:document.getElementById("pv-doc").value.trim()};if(!d.acceptTerms||!d.acceptData)return u("Marca las dos casillas para firmar.","error");if(!d.name||!d.doc)return u("Escribe tu nombre y tu documento.","error");t.disabled=!0;try{const m=await fetch("/api/aliados/firma",{method:"POST",credentials:"same-origin",headers:{"Content-Type":"application/json"},body:JSON.stringify(d)}),v=await m.json().catch(()=>({}));if(!m.ok||!v.ok)throw new Error(v.error||`Error ${m.status}`);u("Acuerdo firmado. Tu solicitud pasó a evaluación.","success",{title:"Listo"}),window.location.reload()}catch(m){u(m.message,"error"),t.disabled=!1}})}}async function Ae(){var c,l,h,w;const e=document.getElementById("pv-files");if(!e)return;const o=()=>{e.innerHTML=J(r);const s=P(r);document.getElementById("pv-progress-badge").innerHTML=K(r),document.getElementById("pv-meter-fill").style.width=`${Math.round(s.uploaded/s.total*100)}%`;const i=document.getElementById("pv-sign-btn")||document.getElementById("pv-resubmit");i&&(i.disabled=!s.complete);const p=document.getElementById("pv-submit-hint");if(p){const f=s.total-s.uploaded;p.textContent=s.complete?r.status==="correccion"?"Todo listo para reenviar.":"Todo listo: firma y envía.":r.status==="correccion"?"Reemplaza lo marcado para poder reenviar.":`Sube ${f===1?"el documento que falta":`los ${f} documentos que faltan`} para poder enviar.`}};let a=!1;const t=[],d=async(s,i)=>{var M;if(!(i!=null&&i.length))return;const p=Z(r).find(g=>g.type===s);if(a){t.push([s,i]),u(`${(p==null?void 0:p.title)||"Documento"}: se sube en cuanto termine el anterior.`,"info");return}const f=e.querySelector(`[data-pv-body="${s}"]`),x=e.querySelector(`[data-pv-error="${s}"]`);if(!p||!f)return;a=!0,x.hidden=!0;const _=f.innerHTML,S=i.length===1?i[0].name:`${i.length} fotos`;f.innerHTML=V(S,0,[...i].reduce((g,A)=>g+A.size,0));try{const g=await ie(p,i);f.innerHTML=V(g.name,0,g.size);const A=f.querySelector(".pv-progress"),ee=f.querySelector(".pv-filecard__meta");r=await k.upload(s,g,(F,B)=>{const G=B?Math.min(100,Math.round(F/B*100)):0;A.firstElementChild.style.width=`${G}%`,A.setAttribute("aria-valuenow",String(G)),ee.innerHTML=`${n(C(F))} de ${n(C(B))} · <span class="pv-spin" aria-hidden="true"></span> Subiendo…`}),o(),(M=e.querySelector(`[data-slot="${s}"]`))==null||M.classList.add("is-just-done"),u(`${p.title}: listo.`,"success")}catch(g){f.innerHTML=_,x.textContent=g.message,x.hidden=!1}finally{a=!1;const g=t.shift();g&&d(...g)}};e.addEventListener("change",s=>{const i=s.target.closest("[data-pv-upload]");if(!i||!i.files.length)return;const p=[...i.files];i.value="",d(i.dataset.pvUpload,p)});const m=s=>{var i,p;return(p=(i=s.target).closest)==null?void 0:p.call(i,"[data-pv-drop]")};e.addEventListener("dragover",s=>{const i=m(s);i&&(s.preventDefault(),s.dataTransfer.dropEffect="copy",i.classList.add("is-over"))}),e.addEventListener("dragleave",s=>{const i=m(s);i&&!i.contains(s.relatedTarget)&&i.classList.remove("is-over")}),e.addEventListener("drop",s=>{var p;const i=m(s);i&&(s.preventDefault(),i.classList.remove("is-over"),d(i.dataset.pvDrop,[...((p=s.dataTransfer)==null?void 0:p.files)||[]]))}),e.addEventListener("click",async s=>{const i=s.target.closest("[data-pv-view]");if(!i)return;const p=window.open("","_blank");p&&(p.opener=null);try{const f=await k.fileUrl(i.dataset.pvView);if(!f)throw new Error("No encontramos el archivo. Vuelve a subirlo.");p?p.location.href=f:window.location.href=f}catch(f){p==null||p.close(),u(f.message,"error")}}),(c=document.getElementById("pv-resubmit"))==null||c.addEventListener("click",async s=>{const i=s.currentTarget;i.disabled=!0;try{r=await k.resubmit(),u("Recibimos la corrección. Te avisamos por correo cuando terminemos de revisar.","success",{title:"Expediente enviado"}),await $()}catch(p){u(p.message,"error"),i.disabled=!1}}),(l=document.getElementById("pv-signed-refresh"))==null||l.addEventListener("click",async s=>{s.currentTarget.disabled=!0;const i=r==null?void 0:r.status;try{r=await W(),(r==null?void 0:r.status)===i&&u("Todavía no nos llega tu firma. Puede tardar unos minutos.","info"),await $()}catch(p){u(p.message,"error")}});const v=document.getElementById("pv-agreement");if(!v)return;let b;try{if(b=await H(),v.innerHTML=`
      ${b.notice?`<p class="pv-doc-note">${n(b.notice)}</p>`:""}
      <p>${n(b.intro||"")}</p>
      ${(b.sections||[]).map(s=>`
        <h3>${n(s.title)}</h3>
        ${s.body.map(i=>`<p>${n(i)}</p>`).join("")}`).join("")}`,b.electronic){(h=document.querySelector("#pv-expediente .pv-sign-grid"))==null||h.setAttribute("hidden","");const s=document.getElementById("pv-sign-btn");s&&(s.textContent="Continuar a la firma")}}catch{v.innerHTML='<p class="muted">No pudimos cargar el acuerdo. Recarga la página.</p>'}(w=document.getElementById("pv-sign-btn"))==null||w.addEventListener("click",async s=>{const i=s.currentTarget,p=g=>document.getElementById(g).value.trim(),f=g=>document.getElementById(g).checked;if(!b)return u("El acuerdo no cargó. Recarga la página.","error");if(!f("pv-accept-terms")||!f("pv-accept-authority")||!f("pv-accept-data"))return u("Marca las tres casillas para firmar.","error");if(b.electronic){i.disabled=!0;try{r=(await k.startSignature({acceptTerms:!0,acceptAuthority:!0,acceptData:!0})).ally,await $()}catch(g){u(g.message,"error"),i.disabled=!1}return}const x=p("pv-name"),_=p("pv-doc").replace(/[^\d]/g,""),S=p("pv-position");if(x.split(/\s+/).length<2)return u("Escribe tu nombre completo, como aparece en la cédula.","error");if(_.length<5||_.length>12)return u("Revisa el número de cédula.","error");if(!S)return u("Escribe tu cargo.","error");if(await pe({title:"Firmar y enviar",message:`<p>Vas a firmar el acuerdo como <strong>${n(x)}</strong>, cédula <strong>${n(_)}</strong>, y a enviar tu expediente a revisión.</p><p>Después de enviarlo no podrás cambiar los documentos, salvo que te pidamos corregir alguno.</p>`,confirmLabel:"Firmar y enviar"})){i.disabled=!0;try{r=await k.submit({acceptTerms:!0,acceptAuthority:!0,acceptData:!0,name:x,doc:_,position:S,agreementVersion:b.version||"",agreementHash:await te(fe(b))}),u("Recibimos tu expediente. Te avisamos por correo cuando terminemos de revisarlo.","success",{title:"Expediente enviado"}),await $()}catch(g){u(g.message,"error"),i.disabled=!1}}})}export{Y as CompanyPartnerView};

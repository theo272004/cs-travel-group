import{i as E,e as n,l as $,a as k,s as p}from"./index-CIoCc3HP.js";import{b as w,S as x}from"./SectionTabs-Dp0_ZOTR.js";const C={sent:{label:"Enviado",badge:"badge--blue"},deferred:{label:"En cola",badge:"badge--amber"},delivered:{label:"Entregado",badge:"badge--teal"},opened:{label:"Abierto",badge:"badge--green"},clicked:{label:"Clic",badge:"badge--green"},soft_bounce:{label:"Rebote temporal",badge:"badge--amber"},hard_bounce:{label:"Rebotado",badge:"badge--red"},blocked:{label:"Bloqueado",badge:"badge--red"},spam:{label:"Marcado spam",badge:"badge--red"},unsubscribed:{label:"Se dio de baja",badge:"badge--gray"},error:{label:"Error",badge:"badge--red"},skipped:{label:"Omitido",badge:"badge--gray"}};let o=null;async function m(e,a={}){const t=await fetch("/api/correos/admin",{method:"POST",credentials:"same-origin",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:e,...a})}),l=await t.json().catch(()=>({}));if(!t.ok||!l.ok)throw new Error(l.error||`Error ${t.status}`);return l}function S(){const e=(l,b,i)=>({label:l,description:b,params:i}),a={solicitud_recibida:e("Solicitud recibida","Acuse al prospecto y enlace de agenda.",["NOMBRE","EMPRESA","ENLACE_AGENDA"]),solicitud_aprobada:e("Solicitud aprobada","Acceso al portal.",["NOMBRE","EMPRESA","ENLACE_PORTAL"]),contrato_listo:e("Contrato listo para firma","Enlace directo al sobre de firma.",["NOMBRE","EMPRESA","ENLACE_FIRMA"]),contrato_firmado:e("Contrato firmado · bienvenida","Bienvenida formal con código y enlace.",["NOMBRE","EMPRESA","CODIGO","ENLACE","ENLACE_PORTAL"]),recordatorio_firma:e("Recordatorio de firma","A los 3 y a los 7 días.",["NOMBRE","EMPRESA","DIAS","ENLACE_FIRMA"]),pago_aprobado:e("Pago aprobado","Confirmación del pago.",["NOMBRE","CONCEPTO","VALOR","REFERENCIA","FECHA"])},t=Object.fromEntries(Object.keys(a).map(l=>[l,{event:l,templateId:"",enabled:!1}]));return{status:{brevo:!1,sender:!1,webhook:!1,cron:!1},events:a,settings:t,templates:[],templatesError:"",log:[{id:"d1",event:"solicitud_recibida",toEmail:"laura@empresa.co",status:"skipped",detail:"Brevo sin configurar (falta BREVO_API_KEY)",sentAt:new Date().toISOString()}]}}const B=e=>{const a=C[e]||{label:e,badge:"badge--gray"};return`<span class="badge ${n(a.badge)}">${n(a.label)}</span>`};function f(e,a,t){return`
    <li class="em-check ${e?"is-ok":""}">
      <span class="em-check__dot">${e?$("check",{stroke:2.6}):$("alert")}</span>
      <div style="min-width:0;overflow-wrap:anywhere;"><strong>${n(a)}</strong><div class="muted">${n(t)}</div></div>
    </li>`}function R(e,a,t){return t.length?`
      <select class="form__input" data-template="${n(e)}">
        <option value="">Sin plantilla</option>
        ${t.map(l=>`<option value="${n(l.id)}" ${l.id===a.templateId?"selected":""}>#${n(l.id)} · ${n(l.name)}</option>`).join("")}
      </select>`:`<input class="form__input" data-template="${n(e)}" inputmode="numeric" maxlength="10" placeholder="ID de plantilla" value="${n(a.templateId||"")}" />`}function _(e){return e.length?e.map(a=>{var t;return`
    <tr>
      <td data-label="Fecha">${k(a.sentAt,!0)}</td>
      <td data-label="Correo">${n(((t=o.events[a.event])==null?void 0:t.label)||a.event)}${a.refType==="prueba"?' <span class="badge badge--outline">prueba</span>':""}</td>
      <td data-label="Para">${n(a.toEmail)}</td>
      <td data-label="Estado">${B(a.status)}${a.openedAt?`<div class="muted">abierto ${k(a.openedAt,!0)}</div>`:""}</td>
      <td class="muted" data-label="Detalle">${n(a.detail||"")}</td>
    </tr>`}).join(""):'<tr><td colspan="5" class="empty-state">Todavía no hay envíos registrados.</td></tr>'}function O(e){if(!e)return"";const a=e.configured&&e.ready;return`
    <details class="panel panel--collapse" id="em-contactos" ${e.configured&&!e.ready?"open":""}>
      <summary>
        <h2 class="panel__title">Contactos en Brevo</h2>
        <span class="panel__collapse-right"><span class="muted">${a?"Sincronización activa":e.configured?"Falta preparar las listas":"Brevo sin configurar"}</span><span class="collapse-caret" aria-hidden="true">▾</span></span>
      </summary>
      <p class="muted" style="margin:0 0 12px;">
        Cada lead del sitio, aliado, cliente que paga y usuario del portal queda como contacto en Brevo, en la lista
        de su segmento (carpeta «CS Travel Group (portal)»), con su origen, empresa y estado.
        <strong>Estar en una lista no autoriza enviar publicidad:</strong> para campañas comerciales, usa solo a quienes
        lo autorizaron de forma expresa.
      </p>
      <div class="em-row-actions" style="justify-content:flex-start;">
        <button type="button" class="btn btn--ghost btn--sm" id="ct-preparar" ${e.configured?"":"disabled"}>${a?"Revisar listas y atributos":"Preparar listas y atributos"}</button>
        <button type="button" class="btn btn--primary btn--sm" id="ct-sync" ${a?"":"disabled"}>Sincronizar contactos existentes</button>
      </div>
      <p class="muted" id="ct-progreso" style="margin:10px 0 0;"></p>
    </details>`}const A={async render(){const e=E();let a="";if(o=null,e){try{o=await m("overview")}catch(s){a=s.message}o&&(o.contactos=await m("contactos-estado").then(s=>s.contactos).catch(()=>null))}else o=S(),o.contactos={configured:!1,ready:!1,missingLists:[]};if(a)return`<section class="panel"><p class="empty-state">No se pudo cargar: ${n(a)}</p></section>`;const t=o.status,l=Object.values(o.settings).filter(s=>s.enabled&&s.templateId).length,b=o.log.filter(s=>!["skipped","error"].includes(s.status)).length,i=o.log.filter(s=>["opened","clicked"].includes(s.status)).length;return`
      <style>
        .em-checks { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(230px, 1fr)); gap: 12px; }
        .em-check { display: flex; gap: 10px; align-items: flex-start; padding: 12px 14px; border-radius: 12px; background: #fdf6ec; border: 1px solid #f3dfc2; font-size: .88rem; }
        .em-check.is-ok { background: #eef8f2; border-color: #cfe9da; }
        .em-check__dot { display: grid; place-items: center; width: 22px; height: 22px; border-radius: 50%; background: #a35b12; color: #fff; font-weight: 800; font-size: .78rem; flex: none; }
        .em-check.is-ok .em-check__dot { background: #1a7f4b; }
        .em-params { display: flex; gap: 4px; flex-wrap: wrap; margin-top: 6px; }
        .em-params code { font-size: .72rem; background: #eef2fb; color: #0a2d66; border-radius: 6px; padding: 2px 6px; }
        .em-row-actions { display: flex; gap: 6px; justify-content: flex-end; flex-wrap: wrap; }
        .em-table td { vertical-align: top; }
        .em-table .form__input { min-width: 170px; }
      </style>

      ${x("comunicacion","#/admin/emails")}
      <div class="qb-page-hero">
        <div>
          <h1 class="page-title">Correos automáticos</h1>
          <p class="page-subtitle">Las plantillas se diseñan en Brevo. Aquí eliges cuál sale en cada momento y ves qué pasó con cada envío.</p>
        </div>
        <div class="qb-hero-kpis">
          <div class="qb-hero-kpi ${t.brevo?"":"qb-hero-kpi--alert"}"><strong>${t.brevo?"Sí":"No"}</strong><span>Brevo conectado</span></div>
          <div class="qb-hero-kpi qb-hero-kpi--sep"><strong>${l}/${Object.keys(o.events).length}</strong><span>Eventos activos</span></div>
          <div class="qb-hero-kpi qb-hero-kpi--sep"><strong>${b}</strong><span>Enviados</span></div>
          <div class="qb-hero-kpi qb-hero-kpi--sep"><strong>${i}</strong><span>Abiertos</span></div>
        </div>
      </div>

      <details class="panel panel--collapse" ${t.brevo&&t.sender?"":"open"}>
        <summary>
          <h2 class="panel__title">Estado de la conexión</h2>
          <span class="panel__collapse-right">
            <span class="muted">${t.brevo&&t.sender?"Conectado":"Falta configurar"}</span>
            <span class="collapse-caret" aria-hidden="true">▾</span>
          </span>
        </summary>
        <ul class="em-checks">
          ${f(t.brevo,"Llave de Brevo",t.brevo?"Configurada en el servidor.":"Falta la llave de Brevo. Pídesela a quien administra el portal.")}
          ${f(t.sender,"Remitente",t.sender?"Correo remitente definido.":"Falta definir el correo que envía los mensajes.")}
          ${f(t.webhook,"Seguimiento de estados",t.webhook?"Activo: se registra si el correo se entregó, se abrió o rebotó.":"Sin activar: no verás si el correo se entregó o se abrió.")}
          ${f(t.cron,"Recordatorios diarios",t.cron?"Activos.":"Opcional: también se revisan cada vez que abres Aliados.")}
        </ul>
        ${o.templatesError?`<p class="empty-state">Brevo respondió con un error al listar plantillas: ${n(o.templatesError)}</p>`:""}
      </details>

      ${O(o.contactos)}

      <section class="panel">
        <div class="panel__header">
          <h2 class="panel__title">Eventos</h2>
          <span class="muted">Variables disponibles en cada plantilla: <code>{{ params.NOMBRE }}</code></span>
        </div>
        <div class="table-wrapper">
          <table class="data-table em-table stack-table">
            <thead><tr><th>Evento</th><th>Plantilla</th><th class="col-center">Activo</th><th></th></tr></thead>
            <tbody>
              ${Object.entries(o.events).map(([s,d])=>{const r=o.settings[s]||{templateId:"",enabled:!1};return`
                  <tr data-event="${n(s)}">
                    <td>
                      <strong>${n(d.label)}</strong>
                      <div class="muted">${n(d.description)}</div>
                      <div class="em-params">${d.params.map(u=>`<code>${n(u)}</code>`).join("")}</div>
                    </td>
                    <td data-label="Plantilla">${R(s,r,o.templates)}</td>
                    <td class="col-center" data-label="Activo"><input type="checkbox" data-enabled="${n(s)}" ${r.enabled?"checked":""} aria-label="Activo" /></td>
                    <td>
                      <div class="em-row-actions">
                        <button type="button" class="btn btn--ghost btn--sm" data-test="${n(s)}">Enviar prueba</button>
                        <button type="button" class="btn btn--primary btn--sm" data-save="${n(s)}">Guardar</button>
                      </div>
                    </td>
                  </tr>`}).join("")}
            </tbody>
          </table>
        </div>
        <p class="panel__footnote">Cada plantilla comercial debe incluir enlace de baja, razón social, NIT y dirección, y la referencia a la política de datos. Las de credenciales y pagos son transaccionales: no mezcles publicidad en ellas.</p>
      </section>

      <section class="panel">
        <div class="panel__header">
          <h2 class="panel__title">Registro de envíos</h2>
          <span class="muted">Evidencia ante un «no me llegó»</span>
        </div>
        <div class="table-wrapper">
          <table class="data-table stack-table">
            <thead><tr><th>Fecha</th><th>Correo</th><th>Para</th><th>Estado</th><th>Detalle</th></tr></thead>
            <tbody id="em-log">${_(o.log)}</tbody>
          </table>
        </div>
      </section>
    `},async afterRender(){var l;if(w(),!o)return;const e=E(),a=document.querySelector(".em-table"),t=async()=>{if(e)try{o.log=(await m("log")).items||[],document.getElementById("em-log").innerHTML=_(o.log)}catch{}};(l=document.getElementById("em-contactos"))==null||l.addEventListener("click",async b=>{const i=b.target.closest("button");if(!i||i.disabled)return;if(!e)return p("Demo: en el portal real esto sincroniza con Brevo.","info");const s=document.getElementById("ct-progreso");i.disabled=!0;try{if(i.id==="ct-preparar"){const d=await m("contactos-preparar");p(d.created.length?`Creado en Brevo: ${d.created.length} elemento(s).`:"Todo estaba listo en Brevo.","success");const r=document.querySelector(".content");r&&(r.innerHTML=await A.render(),await A.afterRender());return}if(i.id==="ct-sync"){let d=0;const r={synced:0,skipped:0,failed:0,errors:[]};for(let u=0;u<200;u+=1){const c=await m("contactos-sync",{offset:d});if(r.synced+=c.synced,r.skipped+=c.skipped,r.failed+=c.failed,r.errors.push(...c.errors||[]),d=c.nextOffset,s.textContent=`Sincronizando… ${Math.min(d,c.total)} de ${c.total}`,c.done)break}s.textContent=`Listo: ${r.synced} sincronizado(s), ${r.skipped} omitido(s) por correo inválido, ${r.failed} con error.${r.errors[0]?` Primer error: ${r.errors[0]}`:""}`,p("Contactos sincronizados con Brevo.",r.failed?"info":"success")}}catch(d){p(d.message,"error")}finally{i.disabled=!1}}),a==null||a.addEventListener("click",async b=>{var u,c,v,h;const i=b.target.closest("button");if(!i)return;const s=i.dataset.save||i.dataset.test;if(!s)return;const d=String(((u=document.querySelector(`[data-template="${s}"]`))==null?void 0:u.value)||"").trim(),r=!!((c=document.querySelector(`[data-enabled="${s}"]`))!=null&&c.checked);if(!e)return p("Demo: en el portal real esto guarda y envía con Brevo.","info");i.disabled=!0;try{if(i.dataset.save){if(r&&!d)throw new Error("Elige una plantilla antes de activar el evento.");const g=await m("save",{event:s,templateId:d,enabled:r});o.settings=g.settings,p(`«${o.events[s].label}» guardado.`,"success")}else{const g=await m("test",{event:s,templateId:d}),y=(v=g.entry)==null?void 0:v.status;y==="sent"?p("Prueba enviada a tu correo.","success"):p(`No se envió: ${((h=g.entry)==null?void 0:h.detail)||y||"revisa la configuración"}.`,"error"),await t()}}catch(g){p(g.message,"error")}finally{i.disabled=!1}})}};export{A as AdminEmailsView};

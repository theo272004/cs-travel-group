import{c as G,d as Q,r as R,m as U,e as i,o as q,M as D,a as J,f as K}from"./index-CIoCc3HP.js";import{p as W,c as Z}from"./ConfirmDialog-Budl7xlM.js";import{s as N}from"./StatusBadge-DVU-j1Es.js";import{b as aa,S as ta}from"./SectionTabs-Dp0_ZOTR.js";const _=[{label:"Solicitud enviada",values:["solicitud enviada","caso enviado","en revision","en cotizacion"]},{label:"Cotización enviada",values:["cotizacion enviada"]},{label:"Aprobada",values:["aprobada"]},{label:"En gestión",values:["en gestion"]},{label:"Finalizada",values:["finalizada"]},{label:"Cancelada",values:["cancelada"]}],ea={alta:"Alta",normal:"Normal",baja:"Baja"},S={START:0,QUOTED:1,MANAGING:3,DONE:4,CANCELLED:5};function Y(e){return _.findIndex(o=>o.values.includes(e))}function na(e,o,l){return e===o?{ok:!1,silent:!0}:o===S.CANCELLED?e===S.DONE?{ok:!1,msg:"Una operación finalizada no se cancela."}:{ok:!0,needsReason:!0}:e===S.CANCELLED?o===S.START?{ok:!0,confirm:'¿Reabrir esta operación cancelada? Volverá a "Solicitud enviada".'}:{ok:!1,msg:'Una operación cancelada solo se reabre a "Solicitud enviada".'}:o===e+1?o===S.QUOTED&&(Number(l.cost)||0)<=0?{ok:!1,msg:"Asigna primero el costo de la cotización (en el detalle) antes de marcarla como enviada."}:o===S.MANAGING?{ok:!0,confirm:'¿La operación ya fue pagada? Al pasar a "En gestión" se da por pagada y en curso.'}:o===S.DONE?{ok:!0,confirm:"¿Marcar como finalizada? Esto cierra la operación."}:{ok:!0}:o===e-1?{ok:!0,confirm:"¿Devolver la operación al estado anterior?"}:{ok:!1,msg:`No puedes saltar de "${_[e].label}" a "${_[o].label}". Avanza paso a paso.`}}let F=null;function C(e,o="info"){let l=document.getElementById("kanban-toast");l||(l=document.createElement("div"),l.id="kanban-toast",l.style.cssText="position:fixed;left:50%;bottom:28px;transform:translateX(-50%) translateY(8px);z-index:9999;max-width:90vw;padding:12px 18px;border-radius:12px;font-size:14px;font-weight:600;color:#fff;box-shadow:0 12px 30px rgba(0,0,0,.25);opacity:0;transition:opacity .2s ease,transform .2s ease;pointer-events:none;",document.body.appendChild(l));const p={success:"#1a7f4b",error:"#c0392b",info:"#0a2540"};l.style.background=p[o]||p.info,l.textContent=e,requestAnimationFrame(()=>{l.style.opacity="1",l.style.transform="translateX(-50%) translateY(0)"}),clearTimeout(F),F=setTimeout(()=>{l.style.opacity="0"},2800)}let $="todos",w="todas",T="",h=[];const ua={async render(){const[e,o,l,p]=await Promise.all([G.getAll(),Q.getAll(),R.getAll(),U.getAll()]),y=Object.fromEntries(e.map(n=>[n.id,n.name])),A=Object.fromEntries(o.map(n=>[n.id,n.clinicName]));return h=[...l.map(n=>({id:n.id,kind:"request",code:n.requestCode,type:n.requestType||"paquete completo",owner:y[n.companyId]||`Empresa #${n.companyId}`,origin:n.origin,destination:n.destination,travelDate:n.travelDate,status:n.status,cost:n.estimatedCost,priority:n.priority||"normal",detailHref:`#/admin/requests/${n.id}`})),...p.map(n=>({id:n.id,kind:"case",code:n.caseCode,type:"caso médico",owner:A[n.doctorId]||`Medico #${n.doctorId}`,origin:n.origin,destination:n.destination,travelDate:n.travelDate,status:n.status,cost:n.finalPatientValue,priority:n.priority||"normal",detailHref:`#/admin/medical-cases/${n.id}`}))],`
      ${ta("operaciones","#/admin/kanban")}
      <div class="page-header">
        <div>
          <h1 class="page-title">Seguimiento operativo</h1>
          <p class="page-subtitle">Arrastra las tarjetas entre columnas para actualizar su estado.</p>
        </div>
      </div>

      <section class="toolbar toolbar--kanban">
        <input id="kanban-search" class="form__input table-toolbar__search" type="search"
          placeholder="Buscar código, cliente o destino..." value="${i(T)}" />
        <div class="chip-group" id="kanban-type-chips">
          <button type="button" class="chip-btn" data-kanban-filter="todos">Todos</button>
          <button type="button" class="chip-btn" data-kanban-filter="requests">Solicitudes</button>
          <button type="button" class="chip-btn" data-kanban-filter="cases">Casos médicos</button>
        </div>
        <div class="chip-group" id="kanban-priority-chips">
          <button type="button" class="chip-btn" data-kanban-priority="todas">Toda prioridad</button>
          <button type="button" class="chip-btn" data-kanban-priority="alta">Alta</button>
          <button type="button" class="chip-btn" data-kanban-priority="normal">Normal</button>
          <button type="button" class="chip-btn" data-kanban-priority="baja">Baja</button>
        </div>
        <span class="table-toolbar__count" id="kanban-count"></span>
      </section>

      <section class="kanban-board" id="kanban-board"></section>
    `},async afterRender(){aa();const e=document.getElementById("kanban-board"),o=document.getElementById("kanban-search"),l=document.getElementById("kanban-count"),p=()=>{const a=T.trim().toLowerCase();return h.filter(t=>{const s=$==="todos"||$==="requests"&&t.kind==="request"||$==="cases"&&t.kind==="case",c=w==="todas"||t.priority===w,d=!a||[t.code,t.owner,t.origin,t.destination,t.type].join(" ").toLowerCase().includes(a);return s&&c&&d})},y=()=>{document.querySelectorAll("[data-kanban-filter]").forEach(a=>{a.classList.toggle("is-active",a.dataset.kanbanFilter===$)}),document.querySelectorAll("[data-kanban-priority]").forEach(a=>{a.classList.toggle("is-active",a.dataset.kanbanPriority===w)})},A=async(a,t,s,c={})=>{const d=h.find(b=>b.kind===a&&String(b.id)===String(t)),u=e.querySelector(`.kanban-card[data-kind="${a}"][data-id="${t}"]`);u&&(u.style.opacity="0.5",u.style.pointerEvents="none");try{a==="request"?await R.update(t,{status:s,...c}):await U.update(t,{status:s,...c}),d&&(d.status=s),C("Estado actualizado.","success"),v()}catch(b){u&&(u.style.opacity="",u.style.pointerEvents=""),C(`No se pudo cambiar el estado: ${b.message}`,"error")}},n=async(a,t)=>{const s=Y(a.status),c=Y(t),d=na(s,c,a);if(!d.ok){d.silent||C(d.msg,"error"),v();return}const u={};if(d.needsReason){const b=await W({title:`Cancelar ${a.code}`,message:'<p class="cst-modal__note">Cuéntanos por qué no se cerró. Sirve para el análisis.</p>',label:"Motivo",required:!0,confirmLabel:"Cancelar operación",cancelLabel:"Volver",danger:!0});if(b===null){v();return}u.lostReason=b}else if(d.confirm&&!await Z({title:"Confirmar cambio de estado",message:`
            <p class="cst-modal__change">
              <strong>${i(a.code)}</strong>
              <span class="cst-modal__from">${i(N(a.status))}</span>
              <span class="cst-modal__arrow">→</span>
              <span class="cst-modal__to">${i(N(t))}</span>
            </p>
            <p class="cst-modal__note">${i(d.confirm)}</p>`,confirmLabel:"Confirmar",cancelLabel:"Cancelar"})){v();return}await A(a.kind,a.id,t,u)},X=(a,t)=>{const s=_[Number(a==null?void 0:a.dataset.colIndex)];if(!s)return null;const c=t==="request"?q:D;return s.values.find(d=>c.includes(d))||null},P=(a,t)=>{const s=a.pointerId,c=a.clientX,d=a.clientY,u=t.getBoundingClientRect(),b=c-u.left,E=d-u.top;let k=!1,L=null,f=null;const x=(r,g)=>{const m=document.elementFromPoint(r,g);return m?m.closest(".kanban-column"):null},V=r=>{var g,m;r!==f&&((g=f==null?void 0:f.querySelector(".kanban-column__body"))==null||g.classList.remove("is-drop-target"),f=r,(m=f==null?void 0:f.querySelector(".kanban-column__body"))==null||m.classList.add("is-drop-target"))},z=()=>{var r;window.removeEventListener("pointermove",M),window.removeEventListener("pointerup",j),window.removeEventListener("pointercancel",O),t.classList.remove("is-dragging"),(r=f==null?void 0:f.querySelector(".kanban-column__body"))==null||r.classList.remove("is-drop-target"),L==null||L.remove()},M=r=>{if(r.pointerId!==s)return;const g=r.clientX-c,m=r.clientY-d;if(!k){if(Math.abs(g)<8||Math.abs(g)<=Math.abs(m))return;k=!0,t.classList.add("is-dragging"),L=t.cloneNode(!0),L.classList.add("kanban-card--ghost"),L.style.cssText+=`position:fixed;left:0;top:0;width:${u.width}px;margin:0;z-index:9998;pointer-events:none;`,document.body.appendChild(L)}r.preventDefault(),L.style.transform=`translate(${r.clientX-b}px, ${r.clientY-E}px) rotate(2.5deg)`,V(x(r.clientX,r.clientY))},j=async r=>{if(r.pointerId!==s)return;const g=k?x(r.clientX,r.clientY):null;if(z(),!g)return;const m=h.find(I=>I.kind===t.dataset.kind&&String(I.id)===String(t.dataset.id));if(!m)return;const B=X(g,m.kind);B&&await n(m,B)},O=r=>{r.pointerId===s&&z()};window.addEventListener("pointermove",M,{passive:!1}),window.addEventListener("pointerup",j),window.addEventListener("pointercancel",O)},H=()=>{e.querySelectorAll('.kanban-card[draggable="true"]').forEach(a=>{a.addEventListener("dragstart",t=>{t.dataTransfer.effectAllowed="move",t.dataTransfer.setData("text/plain",JSON.stringify({id:a.dataset.id,kind:a.dataset.kind})),a.classList.add("is-dragging")}),a.addEventListener("dragend",()=>a.classList.remove("is-dragging")),a.addEventListener("pointerdown",t=>{t.pointerType==="touch"&&(t.target.closest("a, select, button")||P(t,a))})}),e.querySelectorAll(".kanban-column").forEach(a=>{const t=a.querySelector(".kanban-column__body");a.addEventListener("dragover",s=>{s.preventDefault(),s.dataTransfer.dropEffect="move",t.classList.add("is-drop-target")}),a.addEventListener("dragleave",s=>{a.contains(s.relatedTarget)||t.classList.remove("is-drop-target")}),a.addEventListener("drop",async s=>{s.preventDefault(),t.classList.remove("is-drop-target");let c;try{c=JSON.parse(s.dataTransfer.getData("text/plain"))}catch{return}const d=_[Number(a.dataset.colIndex)];if(!d||!(c!=null&&c.id))return;const u=c.kind==="request"?q:D,b=d.values.find(k=>u.includes(k));if(!b)return;const E=h.find(k=>k.kind===c.kind&&String(k.id)===String(c.id));E&&await n(E,b)})}),e.querySelectorAll("[data-kanban-status]").forEach(a=>{a.addEventListener("change",async()=>{const t=h.find(s=>s.kind===a.dataset.kind&&String(s.id)===String(a.dataset.id));if(!t){v();return}await n(t,a.value)})})},v=()=>{const a=p();l.textContent=`${a.length} tarjeta(s)`,e.innerHTML=_.map((t,s)=>sa(t,s,a)).join(""),H(),y()};o.addEventListener("input",()=>{T=o.value,v()}),document.querySelectorAll("[data-kanban-filter]").forEach(a=>{a.addEventListener("click",()=>{$=a.dataset.kanbanFilter,v()})}),document.querySelectorAll("[data-kanban-priority]").forEach(a=>{a.addEventListener("click",()=>{w=a.dataset.kanbanPriority,v()})}),v()}};function sa(e,o,l){const p=l.filter(y=>e.values.includes(y.status));return`
    <article class="kanban-column" data-col-index="${i(o)}">
      <header class="kanban-column__header">
        <h2>${i(e.label)}</h2>
        <span>${p.length}</span>
      </header>
      <div class="kanban-column__body" data-col-index="${i(o)}">
        ${p.length?p.map(ra).join(""):'<p class="empty-state">Sin elementos.</p>'}
      </div>
    </article>
  `}const oa=e=>e?e.charAt(0).toUpperCase()+e.slice(1):"";function ra(e){const l=(e.kind==="request"?q:D).map(y=>`<option value="${i(y)}" ${y===e.status?"selected":""}>${N(y)}</option>`).join(""),p=String(e.priority).toLowerCase();return`
    <div class="kanban-card" draggable="true" data-id="${i(e.id)}" data-kind="${i(e.kind)}">
      <div class="kanban-card__top">
        <a href="${i(e.detailHref)}"><strong>${i(e.code)}</strong></a>
        <span class="badge priority--${i(p)}">${i(ea[p]||p)}</span>
      </div>
      <p class="kanban-card__owner">${i(e.owner)}</p>
      <p class="kanban-card__route muted">${i(oa(e.type))} · ${i(e.origin)} → ${i(e.destination)}</p>
      <div class="kanban-card__footer">
        <span>Viaje: ${J(e.travelDate)}</span>
        <strong>${K(e.cost||0)}</strong>
      </div>
      <select class="form__input only-mobile" data-kanban-status data-kind="${i(e.kind)}" data-id="${i(e.id)}" aria-label="Cambiar estado">
        ${l}
      </select>
    </div>
  `}export{ua as AdminKanbanView};

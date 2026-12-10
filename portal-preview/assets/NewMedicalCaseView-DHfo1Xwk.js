import{m as c,n as r,aF as i,aE as d,aG as n}from"./index-CIoCc3HP.js";const m={async render(e){var a;const s=!!((a=e==null?void 0:e.query)!=null&&a.edit);return`
      <div class="page-header">
        <div>
          <h1 class="page-title">${s?"Editar caso médico":"Nuevo caso médico"}</h1>
          <p class="page-subtitle">${s?"Ajusta los datos antes de que CS Travel Group prepare la cotización.":"Registra una necesidad logística para tu paciente."}</p>
        </div>
        <a href="#/doctor/cases" class="btn btn--ghost">← Volver</a>
      </div>

      <section class="panel">
        <form id="medical-case-form" class="form form--grid" novalidate>
          ${n()}
          <div class="form__alert form__group--full" hidden></div>
          <div class="form__actions form__group--full">
            <a href="#/doctor/cases" class="btn btn--ghost">Cancelar</a>
            <button type="submit" class="btn btn--primary">${s?"Guardar cambios":"Crear caso"}</button>
          </div>
        </form>
      </section>
    `},async afterRender(e){var t;const s=document.getElementById("medical-case-form"),a=(t=e==null?void 0:e.query)==null?void 0:t.edit;if(a){let o=null;try{o=await c.getById(a)}catch{o=null}if(!o||o.status!=="solicitud enviada"){r(o?`#/doctor/cases/${a}`:"#/doctor/cases");return}i(s,{onSuccess:()=>r(`#/doctor/cases/${a}`),editId:a}),d(s,o);return}i(s,{onSuccess:()=>r("#/doctor/cases")})}};export{m as NewMedicalCaseView};

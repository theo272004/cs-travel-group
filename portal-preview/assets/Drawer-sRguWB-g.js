import{e as n,l}from"./index-CIoCc3HP.js";let r=null;function i(){if(r)return r;const e=document.createElement("div");e.className="drawer-overlay",e.innerHTML=`
    <aside class="drawer" role="dialog" aria-modal="true" aria-labelledby="drawer-title">
      <div class="drawer__head">
        <h2 class="drawer__title" id="drawer-title"></h2>
        <button type="button" class="drawer__close" aria-label="Cerrar">${l("x",{stroke:2.2})}</button>
      </div>
      <div class="drawer__body"></div>
      <div class="drawer__foot"></div>
    </aside>`,document.body.appendChild(e);const a=()=>s();return e.addEventListener("click",t=>{t.target===e&&a()}),e.querySelector(".drawer__close").addEventListener("click",a),document.addEventListener("keydown",t=>{t.key==="Escape"&&e.classList.contains("is-open")&&a()}),r={host:e,title:e.querySelector(".drawer__title"),body:e.querySelector(".drawer__body"),foot:e.querySelector(".drawer__foot")},r}function u({title:e="",bodyHtml:a="",primary:t=null}={}){const o=i();o.title.textContent=e,o.body.innerHTML=a,t?(o.foot.hidden=!1,o.foot.innerHTML=`<button type="button" class="btn btn--primary drawer__primary">${n(t.label)}</button>`,o.foot.querySelector(".drawer__primary").onclick=()=>{var d;s(),(d=t.onClick)==null||d.call(t)}):(o.foot.hidden=!0,o.foot.innerHTML=""),o.host.offsetWidth,o.host.classList.add("is-open")}function s(){r&&r.host.classList.remove("is-open")}export{s as c,u as o};

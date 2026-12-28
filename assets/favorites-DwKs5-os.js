import{c as e,l as t,s as n,u as r}from"./index-DPn3sk0h.js";import{c as i,d as a,i as o,n as s,p as c,t as l}from"./ui-CKzV5MXm.js";var u=`favorites`;function d(){let t=e(u,[]);return Array.isArray(t)?t:[]}function f(e){r(u,e)}function p(e){let t=String(e||``).trim();if(!t)return null;let n;try{n=new URL(t.includes(`://`)?t:`https://${t}`)}catch{return null}return![`http:`,`https:`].includes(n.protocol)||!n.hostname.includes(`.`)?null:{url:n.href,host:n.hostname.replace(/^www\./,``)}}function m(){let e=document.getElementById(`favorites-list`),t=document.getElementById(`favorites-count`);if(!e||!t)return;let r=d();t.textContent=`${r.length} enlace${r.length===1?``:`s`}`,r.length===0?e.innerHTML=`<li class="empty-state">
      ${i(`icon-star`,{size:28,className:`empty-state__icon`})}
      <p class="empty-state__title">Sin favoritos</p>
      <p class="empty-state__text">Guarda tu primer enlace con el formulario de arriba.</p>
    </li>`:(e.innerHTML=r.map(e=>`
      <li class="favorite" data-id="${e.id}">
        <a class="favorite__link" href="${o(e.url)}" target="_blank" rel="noopener noreferrer">
          <img
            class="favorite__logo"
            src="${a(e.host)}"
            alt=""
            width="36"
            height="36"
          />
          <span class="favorite__body">
            ${e.name&&e.name!==e.host?`<span class="favorite__name">${o(e.name)}</span>`:``}
            <span class="favorite__host">${o(e.host)}</span>
          </span>
          ${i(`icon-external`,{size:16,className:`favorite__external`})}
        </a>
        <button class="icon-button icon-button--small favorite__remove" type="button" aria-label="Eliminar favorito ${o(e.name)}">
          ${i(`icon-trash`,{size:16})}
        </button>
      </li>`).join(``),e.querySelectorAll(`.favorite__remove`).forEach(e=>{let t=e.closest(`.favorite`).dataset.id;l(e,{label:e.getAttribute(`aria-label`),confirmLabel:`Confirmar eliminación`,onConfirm:()=>{f(d().filter(e=>e.id!==t)),n(`Favorito eliminado`)}})}))}var h={meta:{title:`Favoritos`},render(e){e.innerHTML=`
      <section class="app app--favorites">
        <header class="app__header">
          <div>
            <h1 class="app__title">Favoritos</h1>
          </div>
          <p class="app__count" id="favorites-count"></p>
        </header>

        <form class="favorites__form" id="favorites-form">
          <div class="field">
            <label class="field__label" for="favorite-url">URL</label>
            ${s(`<input class="field__control" id="favorite-url" name="url" type="text" inputmode="url" placeholder="https://ejemplo.com" autocomplete="off" required />`)}
          </div>
          <button class="button button--primary" type="submit">${i(`icon-plus`)}<span>Guardar</span></button>
        </form>

        <ul class="favorites__grid" id="favorites-list"></ul>
      </section>`;let r=e.querySelector(`#favorites-form`);m(),r.addEventListener(`submit`,e=>{e.preventDefault();let t=new FormData(r),i=p(String(t.get(`url`)||``));if(!i){n(`Esa URL no parece válida. Incluye un dominio, por ejemplo https://ejemplo.com`);return}let a=d();a.some(e=>e.url===i.url)?n(`Ese enlace ya está guardado.`):(a.unshift({id:c(),name:i.host,url:i.url,host:i.host,createdAt:Date.now()}),f(a),r.reset(),n(`Favorito guardado`))});let a=t(u,m);return()=>a()}};export{h as default};
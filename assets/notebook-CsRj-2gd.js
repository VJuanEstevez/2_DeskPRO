import{c as e,l as t,s as n,u as r}from"./index-DPn3sk0h.js";import{c as i,i as a,n as o,o as s,p as c,t as l}from"./ui-CKzV5MXm.js";var u=`notebook`,d=500,f=null,p=``,m=null,h=null;function g(){let t=e(u,[]);return Array.isArray(t)?t:[]}function _(e){r(u,e)}function v(e){return g().find(t=>t.id===e)||null}function y(){let e=document.getElementById(`notebook-list`),t=document.getElementById(`notebook-count`);if(!e||!t)return;let n=g().sort((e,t)=>t.updatedAt-e.updatedAt),r=n.filter(e=>!p||`${e.title} ${e.body}`.toLowerCase().includes(p.toLowerCase()));t.textContent=p?`${r.length} de ${n.length} nota${n.length===1?``:`s`}`:`${n.length} nota${n.length===1?``:`s`}`,e.innerHTML=r.length===0?`<li class="empty-state empty-state--compact">
      ${i(`icon-note`,{size:24})}
      <p class="empty-state__title">${n.length===0?`Sin notas`:`Sin coincidencias`}</p>
      <p class="empty-state__text">${n.length===0?`Crea la primera con «Nueva nota».`:`Prueba con otra búsqueda.`}</p>
    </li>`:r.map(e=>{let t=e.body.trim().split(`
`)[0]||`Sin contenido`;return`
      <li class="notebook__item${e.id===f?` is-active`:``}">
        <button class="notebook__item-button" type="button" data-id="${e.id}">
          <span class="notebook__item-title">${a(e.title||`Sin título`)}</span>
          <span class="notebook__item-preview">${a(t)}</span>
          <span class="notebook__item-date">${s(e.updatedAt)}</span>
        </button>
      </li>`}).join(``)}function b(){let e=document.getElementById(`notebook-editor`);if(!e)return;let t=f?v(f):null;if(!t){e.innerHTML=`<div class="empty-state">
      ${i(`icon-note`,{size:28,className:`empty-state__icon`})}
      <p class="empty-state__title">Ninguna nota abierta</p>
      <p class="empty-state__text">Elige una de la lista o crea una nueva.</p>
    </div>`;return}e.innerHTML=`
    <div class="notebook__editor-head">
      <label class="sr-only" for="notebook-title">Título de la nota</label>
      ${o(`<input class="notebook__title-input" id="notebook-title" type="text" maxlength="80" placeholder="Título de la nota" value="${a(t.title)}" />`)}
      <button class="icon-button" id="notebook-delete" type="button" aria-label="Eliminar nota ${a(t.title||`sin título`)}">
        ${i(`icon-trash`)}
      </button>
    </div>
    <label class="sr-only" for="notebook-body">Contenido de la nota</label>
    <textarea class="notebook__body" id="notebook-body" placeholder="Escribe aquí…">${a(t.body)}</textarea>
    <p class="notebook__meta" id="notebook-meta">Editada ${s(t.updatedAt)}</p>`;let r=e.querySelector(`#notebook-title`),c=e.querySelector(`#notebook-body`),u=e.querySelector(`#notebook-delete`),p=()=>{window.clearTimeout(m),h={...t,title:r.value,body:c.value,updatedAt:Date.now()},m=window.setTimeout(()=>{let e=h;h=null,e&&_(g().map(t=>t.id===e.id?e:t))},d)};r.addEventListener(`input`,p),c.addEventListener(`input`,p),l(u,{label:u.getAttribute(`aria-label`),confirmLabel:`Confirmar eliminación`,onConfirm:()=>{window.clearTimeout(m),h=null,_(g().filter(e=>e.id!==t.id)),f=null,y(),b(),n(`Nota eliminada`)}})}function x(){if(window.clearTimeout(m),!h)return;let e=h;h=null,_(g().map(t=>t.id===e.id?e:t))}function S(e){x(),f=e,y(),b()}var C={meta:{title:`Notebook`},render(e){e.innerHTML=`
      <section class="app app--notebook">
        <header class="app__header">
          <div>
            <h1 class="app__title">Notebook</h1>
          </div>
          <div class="notebook__toolbar">
            <label class="field__label sr-only" for="notebook-search">Buscar notas</label>
            ${o(`
            <span class="input-with-icon">
              ${i(`icon-search`,{size:16})}
              <input class="field__control" id="notebook-search" type="search" placeholder="Buscar…" autocomplete="off" />
            </span>`)}
            <button class="button button--primary" id="notebook-new" type="button">${i(`icon-plus`)}<span>Nueva nota</span></button>
          </div>
        </header>

        <div class="notebook__layout">
          <aside class="notebook__list-pane">
            <p class="notebook__count" id="notebook-count"></p>
            <ul class="notebook__list" id="notebook-list"></ul>
          </aside>
          <section class="notebook__editor card" id="notebook-editor"></section>
        </div>
      </section>`,y(),b(),e.querySelector(`#notebook-search`).addEventListener(`input`,e=>{p=e.target.value,y()}),e.querySelector(`#notebook-new`).addEventListener(`click`,()=>{x();let t={id:c(),title:``,body:``,updatedAt:Date.now()};_([t,...g()]),f=t.id,y(),b();let r=e.querySelector(`#notebook-title`);r&&r.focus(),n(`Nota creada`)}),e.querySelector(`#notebook-list`).addEventListener(`click`,e=>{let t=e.target.closest(`[data-id]`);t&&S(t.dataset.id)});let r=t(u,()=>{y();let e=document.getElementById(`notebook-meta`);if(e&&f){let t=v(f);t&&(e.textContent=`Editada ${s(t.updatedAt)}`)}});return()=>{x(),r()}}};export{C as default};
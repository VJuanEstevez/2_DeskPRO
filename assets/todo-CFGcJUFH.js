import{c as e,l as t,s as n,u as r}from"./index-DPn3sk0h.js";import{c as i,i as a,n as o,p as s,t as c}from"./ui-CKzV5MXm.js";var l=`todo`,u={all:`Todas`,pending:`Pendientes`,done:`Hechas`},d=`all`;function f(){let t=e(l,[]);return Array.isArray(t)?t:[]}function p(e){r(l,e)}function m(){let e=document.getElementById(`todo-list`),t=document.getElementById(`todo-count`);if(!e||!t)return;let r=f(),o=r.filter(e=>!e.done).length,s=r.filter(e=>d===`pending`?!e.done:d!==`done`||e.done);t.textContent=`${o} pendiente${o===1?``:`s`} de ${r.length}`,s.length===0?e.innerHTML=`<li class="empty-state">
      ${i(`icon-inbox`,{size:28,className:`empty-state__icon`})}
      <p class="empty-state__title">${r.length===0?`Sin tareas todavía`:`Nada por aquí`}</p>
      <p class="empty-state__text">${r.length===0?`Añade la primera con el campo de arriba.`:`Prueba con otro filtro.`}</p>
    </li>`:(e.innerHTML=s.map(e=>`
      <li class="todo__item${e.done?` is-done`:``}" data-id="${e.id}">
        <label class="todo__check">
          <input type="checkbox" class="todo__checkbox" data-id="${e.id}" ${e.done?`checked`:``} />
          <span class="todo__text">${a(e.text)}</span>
        </label>
        <button class="icon-button icon-button--small todo__remove" type="button" data-remove="${e.id}" aria-label="Eliminar tarea ${a(e.text)}">
          ${i(`icon-trash`,{size:16})}
        </button>
      </li>`).join(``),e.querySelectorAll(`[data-remove]`).forEach(e=>{c(e,{label:e.getAttribute(`aria-label`),confirmLabel:`Confirmar eliminación`,onConfirm:()=>{p(f().filter(t=>t.id!==e.dataset.remove)),n(`Tarea eliminada`)}})}))}var h={meta:{title:`To do List`},render(e){e.innerHTML=`
      <section class="app app--todo">
        <header class="app__header">
          <div>
            <h1 class="app__title">To do List</h1>
          </div>
          <p class="todo__count" id="todo-count"></p>
        </header>

        <form class="todo__form" id="todo-form">
          <label class="field__label" for="todo-input">Nueva tarea</label>
          <div class="todo__row">
            ${o(`<input class="field__control" id="todo-input" name="text" type="text" maxlength="140" placeholder="Ej. Revisar el informe trimestral" autocomplete="off" required />`)}
            <button class="button button--primary" type="submit">${i(`icon-plus`)}<span>Añadir</span></button>
          </div>
        </form>

        <fieldset class="segmented" id="todo-filters">
          <legend class="sr-only">Filtrar tareas</legend>
          ${Object.entries(u).map(([e,t])=>`
            <input class="segmented__input" type="radio" name="todo-filter" id="todo-filter-${e}" value="${e}" ${e===d?`checked`:``} />
            <label class="segmented__label" for="todo-filter-${e}">${t}</label>`).join(``)}
        </fieldset>

        <ul class="todo__list" id="todo-list"></ul>
      </section>`;let r=e.querySelector(`#todo-form`),a=e.querySelector(`#todo-input`),c=e.querySelector(`#todo-filters`);m(),r.addEventListener(`submit`,e=>{e.preventDefault();let t=a.value.trim();if(!t)return;let r=f();r.unshift({id:s(),text:t,done:!1,createdAt:Date.now()}),p(r),a.value=``,a.focus(),n(`Tarea añadida`)}),c.addEventListener(`change`,e=>{e.target.name===`todo-filter`&&(d=e.target.value,m())}),e.querySelector(`#todo-list`).addEventListener(`change`,e=>{let t=e.target.closest(`.todo__checkbox`);t&&p(f().map(e=>e.id===t.dataset.id?{...e,done:t.checked}:e))});let h=t(l,m);return()=>{h()}}};export{h as default};
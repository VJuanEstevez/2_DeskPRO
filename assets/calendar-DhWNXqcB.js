import{c as e,l as t,s as n,u as r}from"./index-DPn3sk0h.js";import{c as i,f as a,i as o,l as s,n as c,p as l,s as u,t as d,u as f}from"./ui-CKzV5MXm.js";var p=`calendar`,m=[`lun`,`mar`,`mié`,`jue`,`vie`,`sáb`,`dom`],h=new Intl.DateTimeFormat(`es-ES`,{month:`long`,year:`numeric`}),g=new Intl.DateTimeFormat(`es-ES`,{weekday:`long`,day:`numeric`,month:`long`}),_=new Date,v=a(new Date);function y(){let t=e(p,{});return t&&typeof t==`object`?t:{}}function b(e){r(p,e)}function x(e){let t=y()[e];return Array.isArray(t)?t:[]}function S(){let e=document.getElementById(`calendar-panel`);if(!e)return;let t=s(v),r=x(v);e.innerHTML=`
    <h2 class="calendar__panel-title">${D(g.format(t))}</h2>

    <form class="event-form" id="event-form">
      <div class="field">
        <label class="field__label" for="event-title">Nuevo evento</label>
        ${c(`<input class="field__control" id="event-title" name="title" type="text" maxlength="80" placeholder="Ej. Reunión de equipo" autocomplete="off" required />`)}
      </div>
      <div class="field event-form__row">
        <label class="field__label" for="event-time">Hora</label>
        <input class="field__control" id="event-time" name="time" type="time" />
        <button class="button button--primary" type="submit">${i(`icon-plus`)}<span>Añadir</span></button>
      </div>
    </form>

    ${r.length===0?`<p class="empty-state empty-state--compact">${i(`icon-calendar`,{size:22})}<span>Sin eventos este día.</span></p>`:`<ul class="event-list">
            ${r.map(e=>`
              <li class="event-list__item" data-id="${e.id}">
                <span class="event-list__time">${e.time?o(e.time):`Todo el día`}</span>
                <span class="event-list__title">${o(e.title)}</span>
                <button class="icon-button icon-button--small" type="button" aria-label="Eliminar evento ${o(e.title)}">
                  ${i(`icon-trash`,{size:16})}
                </button>
              </li>`).join(``)}
          </ul>`}`;let a=e.querySelector(`#event-form`);a.addEventListener(`submit`,t=>{t.preventDefault();let r=new FormData(a),i=String(r.get(`title`)||``).trim();if(!i)return;let o=y(),s=Array.isArray(o[v])?o[v]:[];o[v]=[...s,{id:l(),title:i,time:String(r.get(`time`)||``)}].sort((e,t)=>(e.time||`99:99`).localeCompare(t.time||`99:99`)),b(o),n(`Evento añadido`);let c=e.querySelector(`#event-title`);c&&c.focus()}),e.querySelectorAll(`.event-list__item`).forEach(e=>{let t=e.querySelector(`button`);d(t,{label:t.getAttribute(`aria-label`),confirmLabel:`Confirmar eliminación`,onConfirm:()=>{let t=y();t[v]=(t[v]||[]).filter(t=>t.id!==e.dataset.id),b(t),n(`Evento eliminado`)}})})}function C(){let e=document.getElementById(`calendar-table`),t=document.getElementById(`calendar-month`);if(!e||!t)return;u();let n=_.getFullYear(),r=_.getMonth();t.textContent=D(h.format(_));let i=(new Date(n,r,1).getDay()+6)%7,c=new Date(n,r+1,0).getDate(),l=y(),d=a(new Date),p=[];for(let e=0;e<i;e+=1)p.push(`<td class="calendar__cell calendar__cell--outside"></td>`);for(let e=1;e<=c;e+=1){let t=a(new Date(n,r,e)),i=Array.isArray(l[t])?l[t]:[],c=t===v,u=t===d,f=D(g.format(s(t))),m=i.map(e=>`${e.time?`${e.time} · `:``}${e.title}`).join(` | `),h=`${f}${i.length>0?`, ${i.length} evento${i.length===1?``:`s`}: ${m}`:``}`;p.push(`
      <td class="calendar__cell${c?` is-selected`:``}${u?` is-today`:``}">
        <button
          class="calendar__day"
          type="button"
          data-date="${t}"
          ${i.length>0?`data-events="${o(m)}"`:``}
          tabindex="${c?`0`:`-1`}"
          aria-label="${o(h)}"
        >
          <span class="calendar__day-number">${e}</span>
          ${i.length>0?`<span class="calendar__badge">${i.length}</span>`:``}
        </button>
      </td>`)}for(;p.length%7!=0;)p.push(`<td class="calendar__cell calendar__cell--outside"></td>`);let m=[];for(let e=0;e<p.length;e+=7)m.push(`<tr>${p.slice(e,e+7).join(``)}</tr>`);if(e.querySelector(`tbody`).innerHTML=m.join(``),e.querySelectorAll(`[data-events]`).forEach(e=>{let t=()=>f(e.dataset.events,e);e.addEventListener(`pointerenter`,t),e.addEventListener(`focus`,t),e.addEventListener(`click`,t),e.addEventListener(`pointerleave`,u),e.addEventListener(`blur`,u)}),!e.querySelector(`.calendar__day[tabindex="0"]`)){let t=e.querySelector(`.calendar__day`);t&&(t.tabIndex=0)}}function w(){C(),S()}function T(e){let t=s(e);(t.getMonth()!==_.getMonth()||t.getFullYear()!==_.getFullYear())&&(_=new Date(t.getFullYear(),t.getMonth(),1)),v=e,w()}var E={meta:{title:`Calendario`},render(e){e.innerHTML=`
      <section class="app app--calendar">
        <header class="app__header">
          <div>
            <h1 class="app__title">Calendario</h1>
          </div>
          <div class="calendar__controls">
            <button class="button button--ghost" id="calendar-today" type="button">Hoy</button>
          </div>
        </header>

        <div class="calendar__layout">
          <div class="calendar__main">
            <div class="calendar__month-nav">
              <button class="icon-button" id="calendar-prev" type="button" aria-label="Mes anterior">
                ${i(`icon-chevron-left`)}
              </button>
              <h2 class="calendar__month" id="calendar-month"></h2>
              <button class="icon-button" id="calendar-next" type="button" aria-label="Mes siguiente">
                ${i(`icon-chevron-right`)}
              </button>
            </div>
            <table class="calendar__table" id="calendar-table">
              <caption class="sr-only">Vista mensual del calendario</caption>
              <thead>
                <tr>
                  ${m.map(e=>`<th scope="col">${e}</th>`).join(``)}
                </tr>
              </thead>
              <tbody></tbody>
            </table>
          </div>
          <aside class="calendar__panel card" id="calendar-panel"></aside>
        </div>
      </section>`;let n=e.querySelector(`#calendar-table`);e.querySelector(`#calendar-prev`).addEventListener(`click`,()=>{_=new Date(_.getFullYear(),_.getMonth()-1,1),C()}),e.querySelector(`#calendar-next`).addEventListener(`click`,()=>{_=new Date(_.getFullYear(),_.getMonth()+1,1),C()}),e.querySelector(`#calendar-today`).addEventListener(`click`,()=>{T(a(new Date))}),n.addEventListener(`click`,e=>{let t=e.target.closest(`.calendar__day`);t&&T(t.dataset.date)}),n.addEventListener(`keydown`,t=>{let n=t.target.closest(`.calendar__day`);if(!n)return;let r={ArrowLeft:-1,ArrowRight:1,ArrowUp:-7,ArrowDown:7},i=null;if(t.key in r){let e=s(n.dataset.date);e.setDate(e.getDate()+r[t.key]),i=a(e)}else if(t.key===`Home`){let e=s(n.dataset.date);e.setDate(e.getDate()-(e.getDay()+6)%7),i=a(e)}else if(t.key===`End`){let e=s(n.dataset.date);e.setDate(e.getDate()+(6-(e.getDay()+6)%7)),i=a(e)}else return;t.preventDefault(),T(i);let o=e.querySelector(`.calendar__day[data-date="${i}"]`);o&&o.focus()}),w();let r=t(p,w);return()=>r()}};function D(e){return e.charAt(0).toUpperCase()+e.slice(1)}export{E as default};
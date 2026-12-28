import{a as e,c as t,i as n,l as r,s as i,t as a,u as o}from"./index-DPn3sk0h.js";import{a as s,c,d as l,f as u,i as d,n as f,o as p,p as m,r as h,s as g,t as _,u as v}from"./ui-CKzV5MXm.js";import{a as y,c as b,n as x,o as S,r as C,s as w,t as T}from"./pomodoro-bZPTHqWI.js";import{n as E,t as D}from"./weather-DOLdjR6z.js";import{n as O}from"./youtube-C1TOkvfK.js";import{i as k,n as A,t as j}from"./password-Bugl0mSu.js";import{a as M,n as N,o as P,r as F,t as I}from"./color-BzPwNoBd.js";import{r as L,t as R}from"./textgen-lCW3j5T0.js";import{a as z,i as B,n as V,r as H,t as U}from"./fonts-CJSO5aua.js";var W=[`lun`,`mar`,`mié`,`jue`,`vie`,`sáb`,`dom`],G=new Intl.DateTimeFormat(`es-ES`,{month:`long`,year:`numeric`}),K=54,q=2*Math.PI*K,J=1,Y=`typography`,X=`color-studio`;function Z(){let e=t(Y,{}),n=e&&typeof e==`object`?e:{},r=B(n.headingFont),i=z(r.id),a=i.find(e=>e.id===n.bodyFont)||i[0],o=(e,t)=>Number.isFinite(Number(e))?Number(e):t;return{headingFont:r.id,bodyFont:a.id,headingSize:o(n.headingSize,U.headingSize),bodySize:o(n.bodySize,U.bodySize),lineHeight:o(n.lineHeight,U.lineHeight)}}function Q(e,t){return z(e).map(e=>`<option value="${e.id}" ${e.id===t?`selected`:``}>${d(e.label)}</option>`).join(``)}function ee(e){let t=B(e.headingFont),n=H(e.bodyFont);return`:root {
  --font-heading: ${t.stack};
  --font-body: ${n.stack};
  --font-size-heading: ${e.headingSize}px;
  --font-size-body: ${e.bodySize}px;
  --line-height-body: ${e.lineHeight.toFixed(2)};
}`}function te(e){let t=F(e);return`:root {
  --color-background: ${t.background.hex};
  --color-surface: ${t.surface.hex};
  --color-surface-2: ${t.surface2.hex};
  --color-border: ${t.border.hex};
  --color-text: ${t.text.hex};
  --color-text-muted: ${t.muted.hex};
  --color-accent: ${t.accent.hex};
  --color-on-accent: ${t.onAccent};
}`}var ne={calendar(e){let n=new Date,i=()=>{let r=new Date,a=n.getFullYear(),o=n.getMonth(),s=t(`calendar`,{}),l=s&&typeof s==`object`?s:{},f=(new Date(a,o,1).getDay()+6)%7,p=new Date(a,o+1,0).getDate(),m=u(r),h=[];for(let e=0;e<f;e+=1)h.push(`<li class="widget-calendar__day widget-calendar__day--outside" aria-hidden="true"></li>`);let _=0,y=0;for(let e=1;e<=p;e+=1){let t=u(new Date(a,o,e)),r=Array.isArray(l[t])?l[t]:[];_+=r.length,r.length>0&&(y+=1);let i=[`widget-calendar__day`];t===m&&i.push(`is-today`),r.length>0&&i.push(`has-events`);let s=r.map(e=>`${e.time?`${e.time} · `:``}${e.title}`).join(` | `),c=`${e} de ${$(G.format(n))}: ${s}`,f=r.length>0?`<button class="widget-calendar__day-button" type="button" data-events="${d(s)}" aria-label="${d(c)}">${e}</button>`:String(e);h.push(`<li class="${i.join(` `)}">${f}</li>`)}let b=_===0?`Sin citas este mes`:`${_} cita${_===1?``:`s`} en ${y} día${y===1?``:`s`}`;e.innerHTML=`
        <div class="widget-calendar">
          <div class="widget-calendar__head">
            <button class="icon-button icon-button--small" type="button" data-month-prev aria-label="Mes anterior">
              ${c(`icon-chevron-left`,{size:16})}
            </button>
            <p class="widget-calendar__month">${d($(G.format(n)))}</p>
            <button class="icon-button icon-button--small" type="button" data-month-next aria-label="Mes siguiente">
              ${c(`icon-chevron-right`,{size:16})}
            </button>
          </div>
          <ol class="widget-calendar__weekdays" aria-hidden="true">
            ${W.map(e=>`<li>${e}</li>`).join(``)}
          </ol>
          <ol class="widget-calendar__grid">${h.join(``)}</ol>
          <p class="widget-calendar__summary">${d(b)}</p>
        </div>`,e.querySelector(`[data-month-prev]`).addEventListener(`click`,()=>{n=new Date(n.getFullYear(),n.getMonth()-1,1),i()}),e.querySelector(`[data-month-next]`).addEventListener(`click`,()=>{n=new Date(n.getFullYear(),n.getMonth()+1,1),i()}),e.querySelectorAll(`[data-events]`).forEach(e=>{let t=()=>v(e.dataset.events,e);e.addEventListener(`pointerenter`,t),e.addEventListener(`focus`,t),e.addEventListener(`click`,t),e.addEventListener(`pointerleave`,g),e.addEventListener(`blur`,g)})};return i(),r(`calendar`,i)},pomodoro(e){e.innerHTML=`
      <div class="widget-pomodoro">
        <div class="widget-pomodoro__ring">
          <svg viewBox="0 0 120 120" aria-hidden="true" focusable="false">
            <circle class="widget-pomodoro__track" cx="60" cy="60" r="${K}" />
            <circle
              class="widget-pomodoro__progress"
              data-ring
              cx="60"
              cy="60"
              r="${K}"
              stroke-dasharray="${q.toFixed(2)}"
              stroke-dashoffset="0"
            />
          </svg>
          <div class="widget-pomodoro__readout">
            <time class="widget-pomodoro__time" data-time datetime="PT25M">25:00</time>
            <span class="widget-pomodoro__phase" data-phase>Foco</span>
          </div>
        </div>
        <div class="widget-pomodoro__actions">
          <button class="button button--primary" type="button" data-toggle>
            ${c(`icon-play`,{size:16})}<span>Iniciar</span>
          </button>
          <button class="button button--ghost" type="button" data-reset>
            ${c(`icon-refresh`,{size:16})}<span>Reiniciar</span>
          </button>
          <button class="button button--ghost widget-pomodoro__alarm" type="button" data-stop-alarm hidden>
            ${c(`icon-stop`,{size:16})}<span>Detener alarma</span>
          </button>
        </div>
      </div>`;let t=e.querySelector(`[data-ring]`),n=e.querySelector(`[data-time]`),r=e.querySelector(`[data-phase]`),a=e.querySelector(`[data-toggle]`),o=e.querySelector(`[data-stop-alarm]`),l=e=>{let i=e||x(),l=T.find(e=>e.id===i.phase)||T[0],u=l.minutes*60,d=u>0?Math.min(1,Math.max(0,i.remaining/u)):0,f=Math.max(0,Math.round(i.remaining));if(t.style.strokeDashoffset=String(q*(1-d)),n.textContent=s(i.remaining),n.dateTime=`PT${Math.floor(f/60)}M${f%60}S`,r.textContent=l.label,a.dataset.running!==String(i.running)){a.dataset.running=String(i.running);let e=i.running?`Pausar`:`Iniciar`;a.innerHTML=`${i.running?c(`icon-pause`,{size:16}):c(`icon-play`,{size:16})}<span>${e}</span>`}o.hidden=!i.alarm};return a.addEventListener(`click`,()=>{x().running?C():S()}),e.querySelector(`[data-reset]`).addEventListener(`click`,()=>{y(),i(`Temporizador reiniciado`)}),o.addEventListener(`click`,()=>{w(),i(`Alarma detenida`)}),l(),b(l)},weather(e){let t=!1;return e.innerHTML=`<p class="widget-status" role="status">Cargando el tiempo…</p>`,a().then(n=>{if(!t)return n.latitude===null||!Number.isFinite(n.latitude)?(e.innerHTML=`<p class="widget-status">Sin ubicación. Activa la ubicación o elige una ciudad.</p>`,null):E(n.latitude,n.longitude).then(r=>{if(t)return;let i=D(r.weatherCode);e.innerHTML=`
            <div class="widget-weather">
              <svg class="icon widget-weather__icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <use href="#${i.icon===`wmo-clear`&&!r.isDay?`icon-moon`:i.icon}"></use>
              </svg>
              <div class="widget-weather__body">
                <p class="widget-weather__temp">${Number.isFinite(r.temperature)?`${Math.round(r.temperature)}°`:`—`}</p>
                <p class="widget-weather__condition">${d(i.label)}</p>
                <p class="widget-weather__place">${d(n.name)}</p>
              </div>
            </div>`})}).catch(()=>{t||(e.innerHTML=`<p class="widget-status">No se pudo cargar el tiempo.</p>`)}),()=>{t=!0}},todo(e){let n=null,a=null,s=!1,l=null,u=null;e.innerHTML=`
      <form class="widget-form" data-todo-form>
        <label class="sr-only" for="widget-todo-input">Nueva tarea</label>
        ${f(`
        <input
          class="field__control"
          id="widget-todo-input"
          name="text"
          type="text"
          maxlength="140"
          placeholder="Nueva tarea…"
          autocomplete="off"
          required
        />`)}
        <button class="button button--primary" type="submit">${c(`icon-plus`,{size:16})}<span>Añadir</span></button>
      </form>
      <ul class="widget-list" data-todo-list></ul>`;let p=e.querySelector(`[data-todo-form]`),h=e.querySelector(`#widget-todo-input`),g=e.querySelector(`[data-todo-list]`),v=()=>{let e=t(`todo`,[]);return Array.isArray(e)?e:[]},y=(e,t)=>{let n=String(t).trim();if(!n)return;let r=v(),i=r.find(t=>t.id===e);i&&i.text!==n&&(s=!0,o(`todo`,r.map(t=>t.id===e?{...t,text:n}:t)),s=!1)},b=()=>{l!==null&&(window.clearTimeout(l),l=null),u=null},x=()=>{u&&(y(u.id,u.text),b())},S=()=>{if(s)return;let e=document.activeElement,t=e instanceof HTMLInputElement&&e.dataset.edit?{id:e.dataset.edit,start:e.selectionStart,end:e.selectionEnd}:null,r=g.contains(e),l=e instanceof HTMLInputElement&&e.dataset.id?e.dataset.id:null,u=v().filter(e=>!e.done);if(u.length===0){n=null,a=null,g.innerHTML=`<li class="widget-empty">Sin tareas pendientes</li>`;return}if(g.innerHTML=u.map(e=>`
            <li class="widget-list__item">
              ${e.id===n?f(`<input class="widget-list__edit" data-edit="${d(e.id)}" type="text" maxlength="140" value="${d(e.text)}" aria-label="Editar tarea ${d(e.text)}" />`):`<label class="widget-list__label">
                  <input type="checkbox" data-id="${d(e.id)}" />
                  <span>${d(e.text)}</span>
                </label>`}
              <span class="widget-list__actions">
                <button class="icon-button icon-button--small" type="button" data-edit-action="${d(e.id)}" aria-label="Editar ${d(e.text)}">
                  ${c(`icon-edit`,{size:16})}
                </button>
                <button class="icon-button icon-button--small" type="button" data-delete="${d(e.id)}" aria-label="Eliminar ${d(e.text)}">
                  ${c(`icon-trash`,{size:16})}
                </button>
              </span>
            </li>`).join(``),g.querySelectorAll(`[data-delete]`).forEach(e=>{_(e,{label:e.getAttribute(`aria-label`),confirmLabel:`Confirmar eliminación`,onConfirm:()=>{let t=e.dataset.delete;n===t&&(n=null,a=null),o(`todo`,v().filter(e=>e.id!==t)),i(`Tarea eliminada`)}})}),!r)return;let p=t?g.querySelector(`input[data-edit="${t.id}"]`):null;p?(p.focus(),p.setSelectionRange(t.start,t.end)):(!t&&l&&g.querySelector(`input[data-id="${l}"]`)||g.querySelector(`input[type="checkbox"]`)||h).focus()};p.addEventListener(`submit`,e=>{e.preventDefault();let t=h.value.trim();t&&(o(`todo`,[{id:m(),text:t,done:!1,createdAt:Date.now()},...v()]),h.value=``,h.focus(),i(`Tarea añadida`))}),g.addEventListener(`change`,e=>{let t=e.target.closest(`input[type="checkbox"]`);t&&o(`todo`,v().map(e=>e.id===t.dataset.id?{...e,done:t.checked}:e))}),g.addEventListener(`click`,e=>{let t=e.target.closest(`[data-edit-action]`);if(!t)return;let r=t.dataset.editAction;x();let i=v().find(e=>e.id===r);if(!i)return;n=r,a=i.text,S();let o=g.querySelector(`input[data-edit="${r}"]`);o&&(o.focus(),o.setSelectionRange(o.value.length,o.value.length))}),g.addEventListener(`input`,e=>{let t=e.target.closest(`[data-edit]`);t&&(u={id:t.dataset.edit,text:t.value},l!==null&&window.clearTimeout(l),l=window.setTimeout(()=>{l=null;let e=u;u=null,e&&y(e.id,e.text)},300))}),g.addEventListener(`keydown`,e=>{let t=e.target.closest(`[data-edit]`);t&&(e.key===`Enter`?(e.preventDefault(),x(),n=null,a=null,S(),i(`Tarea actualizada`)):e.key===`Escape`&&(e.preventDefault(),b(),a!==null&&y(t.dataset.edit,a),n=null,a=null,S()))}),g.addEventListener(`focusout`,e=>{let t=e.target.closest(`[data-edit]`);if(!t)return;let r=t.dataset.edit;u?x():y(r,t.value);let i=e.relatedTarget;i instanceof Element&&i.matches(`[data-edit-action], [data-delete]`)||n===r&&(n=null,a=null,S())}),S();let C=r(`todo`,S);return()=>{C(),x()}},notebook(e){let n=null,a=null,s=null,l=null,u=()=>{let e=t(`notebook`,[]);return Array.isArray(e)?e:[]},h=e=>u().find(t=>t.id===e)||null,g=()=>{s!==null&&(window.clearTimeout(s),s=null);let e=l;l=null,e&&o(`notebook`,u().map(t=>t.id===e.id?{...t,body:e.body,updatedAt:e.updatedAt}:t))},_=(t,n)=>{l={id:t.id,body:n,updatedAt:Date.now()},s!==null&&window.clearTimeout(s),s=window.setTimeout(g,300);let r=e.querySelector(`[data-note-meta]`);r&&(r.textContent=`Editada ahora mismo`)},v=t=>{let n=e.querySelector(`[data-note-list]`);if(!n)return;let r=t.slice().sort((e,t)=>t.updatedAt-e.updatedAt).slice(0,20);n.innerHTML=r.length===0?`<li class="widget-empty">Sin notas todavía</li>`:r.map(e=>`
          <li class="widget-list__item">
            <button class="widget-list__button" type="button" data-note="${e.id}">
              <span class="widget-list__title">${d(e.title||`Sin título`)}</span>
              <span class="widget-list__meta">${d(p(e.updatedAt))}</span>
            </button>
          </li>`).join(``)},y=t=>{e.querySelector(`[data-note-list]`)||(e.innerHTML=`
          <form class="widget-form" data-note-form>
            <label class="sr-only" for="widget-note-input">Nueva nota</label>
            ${f(`
            <input
              class="field__control"
              id="widget-note-input"
              name="title"
              type="text"
              maxlength="80"
              placeholder="Título de la nota…"
              autocomplete="off"
              required
            />`)}
            <button class="button button--primary" type="submit">${c(`icon-plus`,{size:16})}<span>Añadir</span></button>
          </form>
          <ul class="widget-list" data-note-list></ul>`),v(t)},b=t=>{a=t.id,e.innerHTML=`
        <div class="widget-note" data-note-editor>
          <div class="widget-note__head">
            <p class="widget-note__title">${d(t.title||`Sin título`)}</p>
            <button class="icon-button icon-button--small" type="button" data-note-close aria-label="Cerrar nota">
              ${c(`icon-close`,{size:16})}
            </button>
          </div>
          <label class="sr-only" for="widget-note-body">Contenido de la nota</label>
          <textarea class="field__control widget-note__body" id="widget-note-body" data-note-body placeholder="Escribe aquí…">${d(t.body)}</textarea>
          <p class="widget-note__meta" data-note-meta>Editada ${d(p(t.updatedAt))}</p>
        </div>`;let n=e.querySelector(`[data-note-body]`);n.focus(),n.setSelectionRange(n.value.length,n.value.length)},x=()=>{g(),n=null,a=null,y(u())},S=()=>{if(n){let t=h(n);if(!t)n=null,a=null;else if(a===n&&e.querySelector(`[data-note-body]`))return;else{b(t);return}}y(u())};e.addEventListener(`submit`,e=>{let t=e.target.closest(`[data-note-form]`);if(!t)return;e.preventDefault();let n=t.querySelector(`#widget-note-input`),r=n.value.trim();r&&(o(`notebook`,[{id:m(),title:r,body:``,updatedAt:Date.now()},...u()]),n.value=``,n.focus(),i(`Nota creada`))}),e.addEventListener(`click`,e=>{if(e.target.closest(`[data-note-close]`)){x();return}let t=e.target.closest(`[data-note]`);if(!t)return;g(),n=t.dataset.note;let r=h(n);r?b(r):n=null}),e.addEventListener(`input`,e=>{let t=e.target.closest(`[data-note-body]`);if(!t||!n)return;let r=h(n);r&&_(r,t.value)}),S();let C=r(`notebook`,S);return()=>{C(),g()}},player(e){e.innerHTML=`
      <div class="widget-player">
        <div class="widget-player__frame" data-frame></div>
        <div class="widget-player__controls">
          <button class="icon-button widget-player__toggle" type="button" data-toggle aria-label="Reproducir" disabled>
            ${c(`icon-play`)}
          </button>
          <span class="widget-player__title" data-title>Sin vídeos en la cola</span>
        </div>
      </div>`;let n=e.querySelector(`[data-frame]`),i=e.querySelector(`[data-toggle]`),a=e.querySelector(`[data-title]`),o=null,s=!1,l=-1,u=null,f=!1,p=!1,m=!1,h=0,g=e=>{n.innerHTML=`<p class="widget-player__placeholder">${d(e)}</p>`},_=(e,t)=>{u=e,n.innerHTML=`
        <button class="widget-player__facade" type="button" data-play aria-label="Reproducir ${d(t||e)}">
          ${c(`icon-play`,{size:32,className:`widget-player__facade-icon`})}
          <span class="widget-player__facade-label">Reproducir</span>
        </button>`},v=(e,t=!1)=>{n.innerHTML=`<iframe
        class="widget-player__iframe"
        src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(e)}?rel=0${t?`&autoplay=1`:``}"
        title="Vídeo de YouTube"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowfullscreen
      ></iframe>`},y=()=>{let e=l===J;i.innerHTML=c(e?`icon-pause`:`icon-play`),i.setAttribute(`aria-label`,e?`Pausar el vídeo`:`Reproducir el vídeo`)},b=()=>{if(h+=1,m=!1,o&&typeof o.destroy==`function`)try{o.destroy()}catch{}o=null,s=!1,l=-1,u=null,f=!1},x=e=>{if(p||m||o)return;if(f){v(e,!0);return}m=!0;let t=++h;n.innerHTML=`<div data-player-target></div>`,O().then(r=>{if(p||t!==h)return;m=!1;let i=n.querySelector(`[data-player-target]`);i&&(o=new r.Player(i,{width:`100%`,height:`100%`,host:`https://www.youtube-nocookie.com`,videoId:e,playerVars:{autoplay:1,controls:0,rel:0,modestbranding:1,playsinline:1,origin:window.location.origin},events:{onReady:()=>{s=!0,y()},onStateChange:e=>{l=e.data,y()}}}))}).catch(()=>{p||t!==h||(m=!1,f=!0,v(e,!0),i.disabled=!0,i.setAttribute(`aria-label`,`Controles del reproductor embebido`))})},S=()=>{!p&&u&&(o&&s?o.playVideo():x(u))},C=()=>{let e=t(`player`,null),r=e&&Array.isArray(e.queue)?e.queue:[],c=e&&e.currentId?e.currentId:null,d=r.find(e=>e.id===c)||r[0]||null;if(!d){b(),g(`Sin vídeos en la cola`),a.textContent=`Añade un vídeo desde la app Reproductor`,i.disabled=!0,y();return}let p=d.title||d.videoId;a.textContent=p,i.disabled=!1,y(),o&&s&&typeof o.cueVideoById==`function`?d.videoId!==u&&(u=d.videoId,l=-1,o.cueVideoById(d.videoId),y()):m||o||(f?d.videoId!==u&&(u=d.videoId,v(d.videoId,!1)):d.videoId===u&&n.querySelector(`[data-play]`)||_(d.videoId,p))};n.addEventListener(`click`,e=>{e.target.closest(`[data-play]`)&&S()}),i.addEventListener(`click`,()=>{u&&(o&&s?l===J?o.pauseVideo():o.playVideo():S())});let w=r(`player`,C);return C(),()=>{w(),p=!0,b()}},favorites(e){let n=()=>{let n=t(`favorites`,[]),r=Array.isArray(n)?n:[];e.innerHTML=r.length===0?`<p class="widget-empty">Sin favoritos guardados</p>`:`
        <div class="widget-favorites">
          ${r.slice(0,10).map(e=>`
              <a class="widget-favorite-card" href="${d(e.url)}" target="_blank" rel="noopener noreferrer">
                <span class="widget-favorite-card__top">
                  <img
                    class="widget-favorite-card__logo"
                    src="${l(e.host)}"
                    alt=""
                    width="32"
                    height="32"
                  />
                  ${c(`icon-external`,{size:14,className:`widget-favorite-card__external`})}
                </span>
                ${e.name&&e.name!==e.host?`<span class="widget-favorite-card__name">${d(e.name)}</span>`:``}
                <span class="widget-favorite-card__host">${d(e.host||e.url)}</span>
              </a>`).join(``)}
        </div>`},i=r(`favorites`,n);return n(),()=>{i()}},password(e){e.innerHTML=`
      <form class="widget-password" data-password-form>
        <fieldset class="widget-password__toggles">
          <legend class="sr-only">Caracteres de la contraseña</legend>
          ${Object.entries(j).map(([e,t])=>`
              <label class="check">
                <input class="check__input" type="checkbox" name="${e}" checked />
                <span class="check__box" aria-hidden="true">${c(`icon-check-circle`,{size:14})}</span>
                <span class="check__label">${t.label}</span>
              </label>`).join(``)}
        </fieldset>
        <button class="button button--primary" type="submit">${c(`icon-refresh`,{size:16})}<span>Generar</span></button>
      </form>
      <output class="widget-password__result" data-password-result>
        <span class="widget-password__value" data-password-value>Pulsa «Generar»</span>
        <span class="widget-password__meta" data-password-meta></span>
        <span class="password__meter widget-password__meter" aria-hidden="true">
          <span class="password__meter-bar widget-password__meter-bar" data-level="0"></span>
          <span class="password__meter-bar widget-password__meter-bar" data-level="1"></span>
          <span class="password__meter-bar widget-password__meter-bar" data-level="2"></span>
          <span class="password__meter-bar widget-password__meter-bar" data-level="3"></span>
        </span>
        <span class="widget-password__strength" data-password-strength>Aún sin generar</span>
      </output>`;let n=e.querySelector(`[data-password-form]`),r=e.querySelector(`[data-password-value]`),a=e.querySelector(`[data-password-meta]`),s=e.querySelector(`[data-password-strength]`),l=[...e.querySelectorAll(`.widget-password__meter-bar`)],u=t(`password-meta`,null);return u&&typeof u.entropy==`number`&&(a.textContent=`Última generación: ${u.level} · ${u.entropy} bits`,s.textContent=`Última generación: ${u.level} · ${u.entropy} bits`),n.addEventListener(`submit`,e=>{e.preventDefault();let t=new FormData(n),c=A({length:20,lower:t.has(`lower`),upper:t.has(`upper`),digits:t.has(`digits`),symbols:t.has(`symbols`),avoidAmbiguous:!1});if(!c){i(`Selecciona al menos un tipo de carácter.`);return}let u=k(c.entropy),d=[`weak`,`fair`,`strong`,`excellent`].indexOf(u.tone);r.textContent=c.password,a.textContent=`${u.label} · ${c.entropy} bits · ${c.pool} caracteres posibles`,l.forEach((e,t)=>{e.dataset.filled=t<=d?`true`:`false`}),s.dataset.tone=u.tone,s.textContent=`${u.label} · ${c.entropy} bits de entropía`,o(`password-meta`,{entropy:c.entropy,length:c.password.length,level:u.label,at:Date.now()}),i(`Contraseña generada`)}),()=>{}},typography(e){let t=Z();e.innerHTML=`
      <div class="widget-type">
        <div class="widget-type__preview">
          <p class="widget-type__meta" data-type-meta></p>
          <p class="widget-type__sample" data-type-sample aria-hidden="true">Aa</p>
          <p class="widget-type__body" data-type-example>El titular marca el tono; el texto hace que la lectura fluya.</p>
        </div>
        <div class="widget-type__controls">
          <label class="field">
            <span class="field__label">Tipografía de titulares</span>
            <select class="field__control" data-type-heading>
              ${V.map(e=>`<option value="${e.id}" ${e.id===t.headingFont?`selected`:``}>${d(e.label)}</option>`).join(``)}
            </select>
          </label>
          <label class="field">
            <span class="field__label">Tipografía de textos</span>
            <select class="field__control" data-type-body data-heading="${t.headingFont}">
              ${Q(t.headingFont,t.bodyFont)}
            </select>
          </label>
          <button class="button button--ghost widget-type__export" type="button" data-type-export>
            ${c(`icon-copy`,{size:16})}<span>Exportar CSS</span>
          </button>
        </div>
      </div>`;let n=e.querySelector(`[data-type-meta]`),a=e.querySelector(`[data-type-sample]`),s=e.querySelector(`[data-type-example]`),l=e.querySelector(`[data-type-heading]`),u=e.querySelector(`[data-type-body]`),f=e.querySelector(`[data-type-export]`),p=()=>{let e=Z(),t=B(e.headingFont),r=H(e.bodyFont);n.textContent=`${t.label} + ${r.label}`,a.style.fontFamily=t.stack,s.style.fontFamily=r.stack,l.value!==e.headingFont&&(l.value=e.headingFont),u.dataset.heading!==e.headingFont&&(u.innerHTML=Q(e.headingFont,e.bodyFont),u.dataset.heading=e.headingFont),u.value=e.bodyFont},m=e=>{o(Y,{...Z(),...e})};return l.addEventListener(`change`,()=>{let e=Z(),t=z(l.value),n=t.some(t=>t.id===e.bodyFont)?e.bodyFont:t[0].id;m({headingFont:l.value,bodyFont:n}),n!==e.bodyFont&&i(`Tipografía de textos ajustada a ${H(n).label}`)}),u.addEventListener(`change`,()=>{m({bodyFont:u.value})}),f.addEventListener(`click`,async()=>{try{await h(ee(Z())),i(`CSS de tipografía copiado`)}catch{i(`No se pudo copiar el CSS`)}}),p(),r(Y,p)},color(e){e.innerHTML=`
      <div class="widget-color">
        <div class="widget-color__row" data-color-swatches aria-hidden="true"></div>
        <p class="widget-color__meta" data-color-meta></p>
        <fieldset class="segmented widget-color__rules" data-color-rules>
          <legend class="sr-only">Armonía de color</legend>
          ${I.map(e=>`
            <input
              class="segmented__input"
              type="radio"
              name="widget-color-harmony"
              id="widget-color-harmony-${e.id}"
              value="${e.id}"
            />
            <label class="segmented__label" for="widget-color-harmony-${e.id}">${d(e.label)}</label>`).join(``)}
        </fieldset>
        <button class="button button--ghost widget-color__export" type="button" data-color-export>
          ${c(`icon-copy`,{size:16})}<span>Exportar CSS</span>
        </button>
      </div>`;let t=e.querySelector(`[data-color-swatches]`),n=e.querySelector(`[data-color-meta]`),a=e.querySelector(`[data-color-rules]`),s=()=>{let e=P(),r=N(e),i=r.find(e=>e.name===`Base`)||r[0],o=M(e.harmony);t.innerHTML=r.slice(0,5).map(e=>`<span class="widget-color__swatch" style="--widget-swatch:${e.hex}"></span>`).join(``),n.innerHTML=`${d(o.label)} · <span class="widget-color__base">${i.hex.toUpperCase()}</span>`,a.querySelectorAll(`input[type="radio"]`).forEach(t=>{t.checked=t.value===e.harmony})};return a.addEventListener(`change`,e=>{let t=e.target.closest(`input[name="widget-color-harmony"]`);t&&o(X,{...P(),harmony:t.value})}),e.querySelector(`[data-color-export]`).addEventListener(`click`,async()=>{try{await h(te(P())),i(`CSS de color copiado`)}catch{i(`No se pudo copiar el CSS`)}}),s(),r(X,s)},textgen(e){let t=()=>{let t=R(),n=L(t.theme),r=t.output.paragraphs[0]||``,a=t.includeTitle?t.output.title:``;r?(e.innerHTML=`
        <div class="widget-textgen">
          <p class="widget-textgen__meta">${d(n.label)} · ${t.output.paragraphs.length} párrafo${t.output.paragraphs.length===1?``:`s`}</p>
          ${a?`<p class="widget-textgen__title">${d(a)}</p>`:``}
          <p class="widget-textgen__excerpt">${d(r)}</p>
          <button class="button button--ghost widget-textgen__copy" type="button" data-copy-text>
            ${c(`icon-copy`,{size:16})}<span>Copiar texto</span>
          </button>
        </div>`,e.querySelector(`[data-copy-text]`).addEventListener(`click`,async()=>{let e=R(),t=[];e.includeTitle&&e.output.title&&t.push(e.output.title),t.push(...e.output.paragraphs);let n=t.join(`

`);if(!n)i(`Genera una sinopsis primero`);else try{await h(n),i(`Texto copiado al portapapeles`)}catch{i(`No se pudo copiar el texto`)}})):e.innerHTML=`<p class="widget-empty">Genera tu primera sinopsis desde la app de texto.</p>`};return t(),r(`text-generator`,t)}};function $(e){return e.charAt(0).toUpperCase()+e.slice(1)}var re={meta:{title:`Panel`},render(t){let i=[],a=null,o=()=>{for(let e of i)e();i=[]},s=e=>e.map(e=>e.id).join(`|`),l=()=>{let e=t.querySelector(`.dashboard__grid`);if(!e)return;let r=n().gridColumns;e.style.setProperty(`--dashboard-columns`,String(r))},u=()=>{o();let n=e();a=s(n),n.length===0?(t.innerHTML=`
          <section class="app app--dashboard">
            <div class="empty-state">
              ${c(`icon-grid`,{size:30,className:`empty-state__icon`})}
              <p class="empty-state__title">No hay aplicaciones visibles</p>
              <p class="empty-state__text">Activa al menos una desde el botón de ajustes.</p>
              <button class="button button--primary" type="button" id="dashboard-open-settings">
                ${c(`icon-settings`)}<span>Abrir ajustes</span>
              </button>
            </div>
          </section>`,t.querySelector(`#dashboard-open-settings`).addEventListener(`click`,()=>{document.getElementById(`settings-toggle`).click()})):(t.innerHTML=`
        <section class="app app--dashboard">
          <div class="dashboard__grid">
            ${n.map(e=>`
              <article class="card dashboard__card">
                <h2 class="dashboard__title">
                  <a class="dashboard__link" href="#/${e.id}">${d(e.label)}</a>
                </h2>
                <div class="dashboard__widget scrollable-y" data-widget="${e.id}">
                  <span class="skeleton" aria-hidden="true"></span>
                </div>
              </article>`).join(``)}
          </div>
        </section>`,l(),i=[...t.querySelectorAll(`[data-widget]`)].map(e=>{let t=ne[e.dataset.widget];return t?t(e):(e.textContent=``,null)}).filter(e=>typeof e==`function`))};u();let f=r(`settings`,()=>{let t=e();s(t)===a?l():u()});return()=>{f(),o()}}};export{re as default};
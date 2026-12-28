import{n as e,o as t,r as n,t as r}from"./index-DPn3sk0h.js";import{i,r as a,t as o}from"./weather-DOLdjR6z.js";import{c as s,i as c,n as l}from"./ui-CKzV5MXm.js";var u=[{id:`summary`,label:`Resumen`},{id:`daily`,label:`7 días`},{id:`cities`,label:`Ciudades`}],d=null,f=`summary`,p=0,m=null,h=null;function g(e,t){let n=o(e);return n.icon===`wmo-clear`&&!t?{iconName:`icon-moon`,label:n.label}:{iconName:n.icon,label:n.label}}function _(e,t=``,n=0){return e==null||Number.isNaN(Number(e))?`—`:`${Number(e).toFixed(n)}${t}`}function v(e){return`<p class="status-line" role="status">${s(`icon-refresh`,{size:16})}<span>${c(e)}</span></p>`}function y(e,t={}){let n=t.retry!==!1;return`<div class="alert" role="alert">
    ${s(`icon-alert`,{size:18})}
    <span>${c(e)}</span>
    ${n?`<button class="button button--ghost" type="button" data-retry>Reintentar</button>`:``}
  </div>`}function b(){let e=document.getElementById(`weather-panel`);if(!e||!d)return;let t=++p;e.innerHTML=v(`Cargando el tiempo de ${d.name}…`),i(d.latitude,d.longitude).then(e=>{t===p&&(m=e,x(e,t))}).catch(()=>{t===p&&(e.innerHTML=y(`No se pudo cargar el tiempo de ${d.name}. Comprueba tu conexión.`))})}function x(e,t){let n=document.getElementById(`weather-panel`);n&&(f===`cities`?T(t):n.innerHTML=f===`summary`?S(e):w(e))}function S(e){let t=e.current||{},n=e.daily||{},r=g(t.weather_code??0,t.is_day===1),i=n.sunrise&&n.sunrise[0]||``,a=n.sunset&&n.sunset[0]||``;return`
    <div class="weather__hero card">
      <div class="weather__hero-main">
        <svg class="icon weather__hero-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><use href="#${r.iconName}"></use></svg>
        <div>
          <p class="weather__place">${c(d.name)}</p>
          <p class="weather__temperature">${_(t.temperature_2m,`°`,1)}</p>
          <p class="weather__condition">${r.label}</p>
        </div>
      </div>
      <dl class="weather__metrics">
        <div class="weather__metric"><dt>Sensación</dt><dd>${_(t.apparent_temperature,`°`,1)}</dd></div>
        <div class="weather__metric"><dt>Humedad</dt><dd>${_(t.relative_humidity_2m,`%`)}</dd></div>
        <div class="weather__metric"><dt>Viento</dt><dd>${_(t.wind_speed_10m,` km/h`)}</dd></div>
        <div class="weather__metric"><dt>Precipitación</dt><dd>${_(t.precipitation,` mm`,1)}</dd></div>
        <div class="weather__metric"><dt>Amanece</dt><dd>${i?c(i.slice(11,16)):`—`}</dd></div>
        <div class="weather__metric"><dt>Anochece</dt><dd>${a?c(a.slice(11,16)):`—`}</dd></div>
      </dl>
    </div>

    <h2 class="weather__section-title">Hoy y mañana</h2>
    <ul class="weather__outlook">
      ${(n.time||[]).slice(0,2).map((e,t)=>{let r=g(n.weather_code[t],!0),i=new Date(`${e}T12:00:00`);return`<li class="weather__outlook-item">
            <span class="weather__outlook-day">${O(new Intl.DateTimeFormat(`es-ES`,{weekday:`long`}).format(i))}</span>
            <svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><use href="#${r.iconName}"></use></svg>
            <span class="weather__outlook-range">${_(n.temperature_2m_min[t],`°`)} / ${_(n.temperature_2m_max[t],`°`)}</span>
            <span class="weather__outlook-note">${r.label} · ${_(n.precipitation_probability_max[t],`%`)} lluvia</span>
          </li>`}).join(``)}
    </ul>`}function C(e,t){let n=e.hourly||{},r=(Array.isArray(n.time)?n.time:[]).map((e,t)=>({time:e,index:t})).filter(({time:e})=>e.slice(0,10)===t);return r.length===0?`<p class="weather__day-empty">Sin previsión por horas para este día.</p>`:`<ol class="weather__day-hours">
    ${r.map(({time:e,index:t})=>{let r=Number(e.slice(11,13)),i=g(n.weather_code[t],r>=6&&r<19);return`<li class="weather__day-hour">
          <span class="weather__day-hour-time">${c(e.slice(11,16))}</span>
          <svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><use href="#${i.iconName}"></use></svg>
          <span class="weather__day-hour-temp">${_(n.temperature_2m[t],`°`)}</span>
          <span class="weather__day-hour-rain">${_(n.precipitation_probability[t],`%`)}</span>
        </li>`}).join(``)}
  </ol>`}function w(e){let t=e.daily||{},n=t.time||[];return n.length===0?y(`No hay previsión de 7 días disponible.`):`
    <ul class="weather__days">
      ${n.map((n,r)=>{let i=new Date(`${n}T12:00:00`),a=new Intl.DateTimeFormat(`es-ES`,{weekday:`long`}).format(i),o=g(t.weather_code[r],!0),s=h===n;return`<li class="weather__day-card${s?` is-expanded`:``}">
            <button class="weather__day" type="button" data-day="${c(n)}" aria-expanded="${s}">
              <span class="weather__day-name">${O(a)}</span>
              <span class="weather__day-date">${new Intl.DateTimeFormat(`es-ES`,{day:`numeric`,month:`short`}).format(i)}</span>
              <svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><use href="#${o.iconName}"></use></svg>
              <span class="weather__day-condition">${o.label}</span>
              <span class="weather__day-min">${_(t.temperature_2m_min[r],`°`)}</span>
              <span class="weather__day-max">${_(t.temperature_2m_max[r],`°`)}</span>
              <span class="weather__day-rain">${_(t.precipitation_probability_max[r],`%`)}<span class="sr-only"> de lluvia</span></span>
            </button>
            ${s?C(e,n):``}
          </li>`}).join(``)}
    </ul>`}function T(e){let n=document.getElementById(`weather-panel`);if(!n)return;let r=k(t,10);n.innerHTML=v(`Cargando ciudades del mundo…`),a(r).then(t=>{let n=document.getElementById(`weather-panel`);n&&e===p&&(n.innerHTML=`
        <ul class="weather__cities">
          ${t.map((e,t)=>{let n=r[t];if(!n)return``;let i=g(e.weatherCode,e.isDay);return`<li>
                <button class="weather__city" type="button" data-city="${c(n.name)}" data-lat="${n.latitude}" data-lon="${n.longitude}">
                  <span class="weather__city-name">${c(n.name)}</span>
                  <span class="weather__city-temp">${_(e.temperature,`°`)}</span>
                  <svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><use href="#${i.iconName}"></use></svg>
                  <span class="weather__city-condition">${i.label}</span>
                </button>
              </li>`}).join(``)}
        </ul>`,n.querySelectorAll(`[data-city]`).forEach(e=>{e.addEventListener(`click`,()=>E(e.dataset.city,Number(e.dataset.lat),Number(e.dataset.lon)))}))}).catch(()=>{let t=document.getElementById(`weather-panel`);t&&e===p&&(t.innerHTML=y(`No se pudieron cargar las ciudades del mundo.`))})}function E(e,t,n){if(!Number.isFinite(t)||!Number.isFinite(n))return;d={name:e,latitude:t,longitude:n},m=null,h=null,f=`summary`;let r=document.getElementById(`weather-tab-summary`);r&&(r.checked=!0),b()}var D={meta:{title:`Clima`},render(i){i.innerHTML=`
      <section class="app app--weather">
        <header class="app__header">
          <div>
            <h1 class="app__title">Clima</h1>
          </div>
          <form class="weather__search" id="weather-search">
            <label class="field__label sr-only" for="weather-query">Buscar ciudad</label>
            ${l(`
            <span class="input-with-icon">
              ${s(`icon-search`,{size:16})}
              <input class="field__control" id="weather-query" name="query" type="search" placeholder="Buscar ciudad…" autocomplete="off" list="weather-city-options" />
            </span>`)}
            <datalist id="weather-city-options">
              ${t.map(e=>`<option value="${c(e.name)}"></option>`).join(``)}
            </datalist>
            <button class="button button--primary" type="submit">Buscar</button>
            <button class="button button--ghost" type="button" id="weather-locate">${s(`icon-pin`)}<span>Mi ubicación</span></button>
          </form>
        </header>

        <fieldset class="segmented" id="weather-tabs">
          <legend class="sr-only">Sección del clima</legend>
          ${u.map(e=>`
            <input class="segmented__input" type="radio" name="weather-tab" id="weather-tab-${e.id}" value="${e.id}" ${e.id===f?`checked`:``} />
            <label class="segmented__label" for="weather-tab-${e.id}">${e.label}</label>`).join(``)}
        </fieldset>

        <div id="weather-panel"></div>
      </section>`;let a=i.querySelector(`#weather-search`),o=i.querySelector(`#weather-tabs`),g=i.querySelector(`#weather-locate`),_=i.querySelector(`#weather-panel`);return _.addEventListener(`click`,e=>{if(e.target.closest(`[data-retry]`)){b();return}let t=e.target.closest(`[data-day]`);if(!t)return;let n=t.dataset.day;h=h===n?null:n,m&&x(m,p);let r=_.querySelector(`[data-day="${n}"]`);r&&r.focus()}),a.addEventListener(`submit`,e=>{e.preventDefault();let t=String(new FormData(a).get(`query`)||``).trim();if(!t)return;let r=document.getElementById(`weather-panel`);r&&(r.innerHTML=v(`Buscando ${t}…`)),n(t).then(e=>{!e.latitude||!e.longitude?r&&(r.innerHTML=y(`No encontré «${t}». Prueba con otra grafía.`,{retry:!1})):E(e.name,e.latitude,e.longitude)})}),g.addEventListener(`click`,()=>{let t=document.getElementById(`weather-panel`);t&&(t.innerHTML=v(`Usando tu ubicación…`)),e(),r().then(e=>{e.latitude===null||!Number.isFinite(e.latitude)?t&&(t.innerHTML=y(`No pude obtener tu ubicación. Busca una ciudad por nombre.`,{retry:!1})):E(e.name,e.latitude,e.longitude)})}),o.addEventListener(`change`,e=>{e.target.name===`weather-tab`&&(f=e.target.value,p+=1,f===`cities`?T(p):m?x(m,p):b())}),d?b():r().then(e=>{if(e.latitude===null||!Number.isFinite(e.latitude)){let e=document.getElementById(`weather-panel`);e&&(e.innerHTML=y(`Activa la ubicación o elige una ciudad para ver el tiempo.`,{retry:!1}))}else d={name:e.name,latitude:e.latitude,longitude:e.longitude},b()}),()=>{p+=1}}};function O(e){return e.charAt(0).toUpperCase()+e.slice(1)}function k(e,t){let n=[...e];for(let e=n.length-1;e>0;--e){let t=Math.floor(Math.random()*(e+1));[n[e],n[t]]=[n[t],n[e]]}return n.slice(0,t)}export{D as default};
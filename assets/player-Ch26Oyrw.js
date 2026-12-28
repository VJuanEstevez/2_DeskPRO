import{c as e,l as t,s as n,u as r}from"./index-DPn3sk0h.js";import{n as i,r as a,t as o}from"./youtube-C1TOkvfK.js";import{a as s,c,i as l,n as u,p as d,t as f}from"./ui-CKzV5MXm.js";var p=`player`,m=1,h=0,g={queue:[],currentId:null},_=null,v=!1,y=null,b=null,x=-1,S=null,C=!1,w=!1,T=0;function E(){let t=e(p,g);return{queue:Array.isArray(t.queue)?t.queue:[],currentId:t.currentId||null}}function D(e){r(p,{...E(),...e})}function O(){let e=E();return e.queue.find(t=>t.id===e.currentId)||null}function k(){let e=document.getElementById(`player-queue`),t=document.getElementById(`player-queue-count`);if(!e||!t)return;let r=E();t.textContent=`${r.queue.length} en cola`,r.queue.length===0?e.innerHTML=`<li class="empty-state empty-state--compact">
      ${c(`icon-play`,{size:24})}
      <p class="empty-state__title">Cola vacía</p>
      <p class="empty-state__text">Añade enlaces con «Reproducir» o «Añadir a la cola».</p>
    </li>`:(e.innerHTML=r.queue.map(e=>`
      <li class="queue__item${e.id===r.currentId?` is-current`:``}" data-id="${e.id}">
        <button class="queue__play" type="button" data-play="${e.id}">
          ${c(`icon-play`,{size:14})}
          <span class="queue__title">${l(e.title)}</span>
        </button>
        <button class="icon-button icon-button--small" type="button" data-remove="${e.id}" aria-label="Quitar de la cola ${l(e.title)}">
          ${c(`icon-close`,{size:16})}
        </button>
      </li>`).join(``),e.querySelectorAll(`[data-remove]`).forEach(e=>{f(e,{label:e.getAttribute(`aria-label`),confirmLabel:`Confirmar quitar`,onConfirm:()=>{let t=E(),r=t.queue.filter(t=>t.id!==e.dataset.remove),i=t.currentId===e.dataset.remove?null:t.currentId;D({queue:r,currentId:i}),i||N(),n(`Vídeo quitado de la cola`)}})}),e.querySelectorAll(`[data-play]`).forEach(e=>{e.addEventListener(`click`,()=>H(e.dataset.play))}))}function A(){let e=document.getElementById(`player-toggle`),t=document.getElementById(`player-time`),n=document.getElementById(`player-progress`);if(!e)return;let r=x===m;if(S!==r&&(S=r,e.innerHTML=c(r?`icon-pause`:`icon-play`),e.setAttribute(`aria-label`,r?`Pausar`:`Reproducir`)),!_||!v||typeof _.getCurrentTime!=`function`)return;let i=_.getCurrentTime()||0,a=_.getDuration()||0;t&&(t.textContent=`${s(i)} / ${s(a)}`),n&&document.activeElement!==n&&(n.max=String(Math.max(1,Math.round(a))),n.value=String(Math.round(i)),n.setAttribute(`aria-valuetext`,`${s(i)} de ${s(a)}`))}function j(){b===null&&(b=window.setInterval(A,500))}function M(){b!==null&&(window.clearInterval(b),b=null)}function N(){M(),x=-1,T+=1,w=!1;let e=document.getElementById(`player-frame`);if(e&&(e.innerHTML=P()),_&&typeof _.destroy==`function`)try{_.destroy()}catch{_=null}_=null,v=!1}function P(){return`<div class="player__placeholder">
    ${c(`icon-play`,{size:32,className:`player__placeholder-icon`})}
    <p class="player__placeholder-title">Sin reproduciendo</p>
    <p class="player__placeholder-text">Pega un enlace de YouTube en el campo de arriba para empezar.</p>
  </div>`}function F(e,t=!1){return`<iframe
    class="player__iframe"
    src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(e)}?rel=0${t?`&autoplay=1`:``}"
    title="Reproductor de YouTube"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
    allowfullscreen
  ></iframe>`}function I(e,t){let n=document.getElementById(`player-frame`);n&&(n.innerHTML=`<div class="player__placeholder">
    <button class="player__facade-button" type="button" id="player-start">
      ${c(`icon-play`,{size:32,className:`player__placeholder-icon`})}
      <span class="player__placeholder-title">Reproducir</span>
    </button>
    <p class="player__placeholder-text">${l(t||`Vídeo de YouTube`)}</p>
  </div>`,n.querySelector(`#player-start`).addEventListener(`click`,()=>L(e)))}function L(e,t={}){let r=document.getElementById(`player-frame`);if(!r)return;if(_&&v&&typeof _.loadVideoById==`function`){t.autoplay===!1?_.cueVideoById(e):_.loadVideoById(e);return}if(y=e,_||w)return;if(C){r.innerHTML=F(e,t.autoplay!==!1);return}w=!0;let a=++T;r.innerHTML=`<div class="player__target" id="player-target"></div>`,i().then(e=>{a===T&&(w=!1,_||C||document.getElementById(`player-target`)&&(_=new e.Player(`player-target`,{width:`100%`,height:`100%`,host:`https://www.youtube-nocookie.com`,videoId:y,playerVars:{autoplay:t.autoplay===!1?0:1,controls:0,rel:0,modestbranding:1,playsinline:1,origin:window.location.origin},events:{onReady:R,onStateChange:z,onError:B}})))}).catch(()=>{if(a!==T)return;w=!1;let e=document.getElementById(`player-frame`);e&&(C=!0,e.innerHTML=F(y,!0),n(`Sin controles propios: se usa el reproductor embebido de YouTube`))})}function R(e){v=!0,e.target&&typeof e.target.setVolume==`function`&&e.target.setVolume(80);let t=e.target.getVideoData?e.target.getVideoData().video_id:y;V(t,e.target.getVideoData?e.target.getVideoData().title:``),j(),A(),y&&t!==y&&e.target.loadVideoById(y),y=null}function z(e){if(x=e.data,A(),e.data===m){j();let t=e.target.getVideoData?e.target.getVideoData():null;t&&V(t.video_id,t.title)}e.data===h&&U()}function B(){let e=document.getElementById(`player-frame`);e&&(e.innerHTML=`<div class="player__placeholder" role="alert">
      ${c(`icon-alert`,{size:28,className:`player__placeholder-icon`})}
      <p class="player__placeholder-title">No se pudo reproducir</p>
      <p class="player__placeholder-text">El vídeo no está disponible o su autor ha bloqueado la reproducción incrustada.</p>
    </div>`),M()}function V(e,t){let n=E();n.queue.some(t=>t.videoId===e)&&t&&D({queue:n.queue.map(n=>n.videoId===e?{...n,title:t}:n)})}function H(e){let t=E().queue.find(t=>t.id===e);t&&(D({currentId:t.id}),L(t.videoId),k())}function U(){let e=E(),t=e.queue.findIndex(t=>t.id===e.currentId),r=e.queue[t+1];r?H(r.id):n(`Fin de la cola`)}async function W(e,t={}){let r=E(),i=r.queue.find(t=>t.videoId===e);if(i)return t.enqueueOnly?(n(`Ese vídeo ya está en la cola`),i):(D({currentId:i.id}),L(i.videoId),k(),i);let a={id:d(),videoId:e,title:`Vídeo ${e}`},s={queue:[...r.queue,a]};return t.enqueueOnly||(s.currentId=a.id),D(s),k(),t.enqueueOnly&&n(`Añadido a la cola`),o(e).then(t=>{t&&V(e,t)}),t.enqueueOnly||L(e),a}var G={meta:{title:`Reproductor`},render(e){e.innerHTML=`
      <section class="app app--player">
        <header class="app__header">
          <div>
            <h1 class="app__title">Reproductor</h1>
          </div>
        </header>

        <form class="player__form" id="player-form">
          <div class="field">
            <label class="field__label" for="player-url">Enlace de YouTube</label>
            <div class="player__row">
              ${u(`
              <input
                class="field__control"
                id="player-url"
                name="url"
                type="text"
                inputmode="url"
                placeholder="https://www.youtube.com/watch?v=…"
                autocomplete="off"
              />`)}
              <button class="button button--primary" type="submit">${c(`icon-play`)}<span>Reproducir</span></button>
              <button class="button button--ghost" type="button" id="player-enqueue">${c(`icon-plus`)}<span>Añadir a la cola</span></button>
            </div>
          </div>
        </form>

        <div class="player__layout">
          <div class="player__stage card scrollable-y">
            <div class="player__frame" id="player-frame">${P()}</div>

            <div class="player__controls">
              <button class="icon-button player__toggle" id="player-toggle" type="button" aria-label="Reproducir">
                ${c(`icon-play`)}
              </button>
              <span class="player__time" id="player-time">0:00 / 0:00</span>
              <label class="sr-only" for="player-progress">Progreso de reproducción</label>
              <input class="player__progress" id="player-progress" type="range" min="0" max="100" value="0" step="1" />
              <button class="icon-button" id="player-mute" type="button" aria-label="Silenciar">
                ${c(`icon-volume`)}
              </button>
              <label class="sr-only" for="player-volume">Volumen</label>
              <input class="player__volume" id="player-volume" type="range" min="0" max="100" value="80" step="1" />
            </div>
          </div>

          <aside class="player__queue card">
            <div class="player__queue-head">
              <h2 class="player__queue-title">Cola</h2>
              <p class="player__queue-count" id="player-queue-count"></p>
            </div>
            <ol class="queue scrollable-y" id="player-queue"></ol>
          </aside>
        </div>
      </section>`;let r=e.querySelector(`#player-form`),i=e.querySelector(`#player-url`),o=e.querySelector(`#player-progress`),s=e.querySelector(`#player-volume`),l=e.querySelector(`#player-mute`);k();let d=()=>{let e=String(new FormData(r).get(`url`)||``).trim();return a(e)||(n(`Ese enlace no parece un vídeo de YouTube válido.`),null)};r.addEventListener(`submit`,async e=>{e.preventDefault();let t=d();t&&(await W(t),i.value=``,i.focus())}),e.querySelector(`#player-enqueue`).addEventListener(`click`,async()=>{let e=d();e&&(await W(e,{enqueueOnly:!0}),i.value=``)}),e.querySelector(`#player-toggle`).addEventListener(`click`,()=>{if(_&&v){x===m?_.pauseVideo():_.playVideo();return}let e=O();e&&L(e.videoId)}),o.addEventListener(`change`,()=>{_&&v&&_.seekTo(Number(o.value),!0)}),s.addEventListener(`input`,()=>{_&&v&&(_.setVolume(Number(s.value)),Number(s.value)>0&&l.dataset.muted===`true`&&(l.dataset.muted=`false`,l.innerHTML=c(`icon-volume`),l.setAttribute(`aria-label`,`Silenciar`)))}),l.addEventListener(`click`,()=>{if(!_||!v)return;let e=l.dataset.muted===`true`;e?_.unMute():_.mute(),l.dataset.muted=String(!e),l.innerHTML=c(e?`icon-volume`:`icon-mute`),l.setAttribute(`aria-label`,e?`Silenciar`:`Activar sonido`)});let f=t(p,k);if(E().currentId){let e=O();e&&I(e.videoId,e.title)}return()=>{if(f(),M(),T+=1,w=!1,_&&typeof _.destroy==`function`)try{_.destroy()}catch{_=null}_=null,v=!1,y=null,x=-1,S=null,C=!1}}};export{G as default};
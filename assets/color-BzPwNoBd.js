import{t as e}from"./rolldown-runtime-DK3Fl9T5.js";import{c as t,s as n,u as r}from"./index-DPn3sk0h.js";import{c as i,i as a,r as o}from"./ui-CKzV5MXm.js";var s=e({DEFAULT_COLOR:()=>l,HARMONIES:()=>u,buildHarmony:()=>E,buildNeutrals:()=>k,contrastRatio:()=>b,default:()=>j,findHarmony:()=>C,getColorState:()=>T,hexToHsl:()=>_,hslToHex:()=>v}),c=`color-studio`,l={hue:214,saturation:76,lightness:56,harmony:`analogous`,scheme:`dark`},u=[{id:`complementary`,label:`Complementaria`,description:`Dos tonos opuestos en la rueda. Máximo contraste cromático.`,offsets:[0,180],names:[`Base`,`Complementario`]},{id:`analogous`,label:`Análoga`,description:`Tonos vecinos en la rueda. Una paleta serena y cohesionada.`,offsets:[-30,0,30],names:[`Análogo frío`,`Base`,`Análogo cálido`]},{id:`triadic`,label:`Triádica`,description:`Tres tonos equidistantes. Vitalidad sin perder el equilibrio.`,offsets:[0,120,240],names:[`Base`,`Tríada +120°`,`Tríada +240°`]},{id:`tetradic`,label:`Tetrádica`,description:`Cuatro tonos en dos parejas complementarias. Rica y versátil.`,offsets:[0,90,180,270],names:[`Base`,`Tetra +90°`,`Oposición`,`Tetra +270°`]},{id:`monochromatic`,label:`Monocromática`,description:`Un solo matiz con distintas luminosidades. Orden y profundidad.`,offsets:[0],names:[`Sombra`,`Sombra suave`,`Base`,`Luz suave`,`Luz`]}],d={dark:{background:7,surface:11,surface2:16,border:28,text:95,muted:72,tint:16,direction:1},light:{background:97,surface:100,surface2:94,border:85,text:12,muted:42,tint:14,direction:-1}};function f(e,t,n){return Math.min(n,Math.max(t,e))}function p(e){return(e%360+360)%360}function m(e,t,n){let r=p(e)/360,i=f(t,0,100)/100,a=f(n,0,100)/100;if(i===0){let e=Math.round(a*255);return{r:e,g:e,b:e}}let o=a<.5?a*(1+i):a+i-a*i,s=2*a-o,c=e=>{let t=e;return t<0&&(t+=1),t>1&&--t,t<1/6?s+(o-s)*6*t:t<1/2?o:t<2/3?s+(o-s)*(2/3-t)*6:s};return{r:Math.round(c(r+1/3)*255),g:Math.round(c(r)*255),b:Math.round(c(r-1/3)*255)}}function h(e){return`#${[e.r,e.g,e.b].map(e=>f(Math.round(e),0,255).toString(16).padStart(2,`0`)).join(``)}`}function g(e){let t=String(e).replace(`#`,``),n=t.length===3?t.split(``).map(e=>e+e).join(``):t,r=Number.parseInt(n,16);return Number.isFinite(r)?{r:r>>16&255,g:r>>8&255,b:r&255}:{r:0,g:0,b:0}}function _(e){let{r:t,g:n,b:r}=g(e),i=t/255,a=n/255,o=r/255,s=Math.max(i,a,o),c=Math.min(i,a,o),l=s-c,u=(s+c)/2,d=0,f=0;return l!==0&&(f=u>.5?l/(2-s-c):l/(s+c),d=s===i?(a-o)/l+(a<o?6:0):s===a?(o-i)/l+2:(i-a)/l+4,d*=60),{h:Math.round(d),s:Math.round(f*100),l:Math.round(u*100)}}function v(e,t,n){return h(m(e,t,n))}function y(e){let{r:t,g:n,b:r}=g(e),i=e=>{let t=e/255;return t<=.03928?t/12.92:((t+.055)/1.055)**2.4};return .2126*i(t)+.7152*i(n)+.0722*i(r)}function b(e,t){let n=y(e),r=y(t),i=Math.max(n,r),a=Math.min(n,r);return(i+.05)/(a+.05)}function x(e){return b(`#000000`,e)>=b(`#ffffff`,e)?`#000000`:`#ffffff`}function S(e,t,n){let r=Math.round(p(e)),i=Math.round(f(t,0,100)),a=Math.round(f(n,0,100)),o=v(r,i,a);return{h:r,s:i,l:a,hex:o,ink:x(o)}}function C(e){return u.find(t=>t.id===e)||u[0]}function w(e,t){let n=Number(e);return Number.isFinite(n)?n:t}function T(){let e=t(c,{}),n=e&&typeof e==`object`?e:{};return{hue:Math.round(f(w(n.hue,l.hue),0,360)),saturation:Math.round(f(w(n.saturation,l.saturation),0,100)),lightness:Math.round(f(w(n.lightness,l.lightness),0,100)),harmony:C(n.harmony).id,scheme:n.scheme===`light`?`light`:`dark`}}function E(e){let t=C(e.harmony);return t.id===`monochromatic`?[-28,-14,0,14,28].map((n,r)=>({...S(e.hue,e.saturation,e.lightness+n),name:t.names[r]})):t.offsets.map((n,r)=>({...S(e.hue+n,e.saturation,e.lightness),name:t.names[r]}))}function D(e,t,n,r){let i=e.l,a=v(e.h,e.s,i),o=0;for(;b(a,t)<n&&o<100&&(i=f(i+r,0,100),a=v(e.h,e.s,i),o+=1,i!==0&&i!==100););return{...e,l:Math.round(i),hex:a,ink:x(a)}}function O(e,t){return e>=7?{level:`aaa`,label:`AAA`,pass:!0}:e>=4.5?{level:`aa`,label:`AA`,pass:!0}:e>=3&&t<=3?{level:`aa`,label:`AA · 3:1`,pass:!0}:{level:`fail`,label:`No cumple`,pass:!1}}function k(e){let t=d[e.scheme]||d.dark,n=e.hue,r=t.tint,i=t.direction,a=S(n,r,t.background),o=S(n,r,t.surface),s=S(n,Math.max(8,r-2),t.surface2),c=s.hex,l=D(S(n,Math.max(6,r-3),t.border),c,3,i),u=D(S(n,Math.max(8,r-4),t.text),c,4.5,i),f=D(S(n,Math.max(8,r-6),t.muted),c,4.5,i),p=D(S(n,e.saturation,e.lightness),c,4.5,i);return{background:a,surface:o,surface2:s,border:l,text:u,muted:f,accent:p,onAccent:p.ink,checks:{text:{ratio:b(u.hex,c),target:4.5,...O(b(u.hex,c),4.5)},muted:{ratio:b(f.hex,c),target:4.5,...O(b(f.hex,c),4.5)},border:{ratio:b(l.hex,c),target:3,...O(b(l.hex,c),3)},accent:{ratio:b(p.hex,c),target:4.5,...O(b(p.hex,c),4.5)}}}}function A(e){return[{id:`background`,name:`Fondo`,color:e.background},{id:`surface`,name:`Superficie`,color:e.surface},{id:`surface-2`,name:`Superficie 2`,color:e.surface2},{id:`border`,name:`Borde`,color:e.border,check:e.checks.border},{id:`text`,name:`Texto`,color:e.text,check:e.checks.text},{id:`muted`,name:`Texto secundario`,color:e.muted,check:e.checks.muted},{id:`accent`,name:`Acento`,color:e.accent,check:e.checks.accent}]}var j={meta:{title:`Color`},render(e){let t=T(),s=null,d=()=>{window.clearTimeout(s),s=window.setTimeout(()=>{s=null,r(c,t)},200)},f=u.map(e=>`
        <input class="segmented__input" type="radio" name="color-harmony" id="color-harmony-${e.id}" value="${e.id}" ${e.id===t.harmony?`checked`:``} />
        <label class="segmented__label" for="color-harmony-${e.id}">${a(e.label)}</label>`).join(``);e.innerHTML=`
      <section class="app app--color">
        <header class="app__header">
          <div>
            <h1 class="app__title">Laboratorio de color</h1>
            <p class="app__count">Elige un color base, explora armonías y genera neutros con contraste WCAG AA.</p>
          </div>
          <button class="button button--ghost" id="color-reset" type="button">
            ${i(`icon-refresh`)}<span>Restablecer</span>
          </button>
        </header>

        <div class="color__layout">
          <section class="color__panel color__picker card" aria-labelledby="color-picker-title">
            <header class="color__panel-head">
              <h2 class="color__panel-title" id="color-picker-title">Color base</h2>
              <output class="color__base-hex" id="color-base-hex" for="color-base-input"></output>
            </header>

            <div class="color__wheel-wrap">
              <div class="color__wheel" id="color-wheel" aria-hidden="true">
                <span class="color__wheel-handle" id="color-wheel-handle"></span>
              </div>

              <label class="color__native-control">
                <span class="field__label">Selector preciso</span>
                <input class="color__native" id="color-base-input" type="color" value="${v(t.hue,t.saturation,t.lightness)}" />
              </label>
            </div>

            <p class="field__hint">Arrastra sobre la rueda o usa los deslizadores. El selector y los controles de rango funcionan con teclado.</p>

            <details class="color__sliders-panel">
              <summary class="color__sliders-summary">Matiz, saturación y luminosidad</summary>

              <div class="color__sliders">
                <div class="field">
                  <div class="field__inline">
                    <label class="field__label" for="color-hue">Matiz</label>
                    <output class="field__value" id="color-hue-output" for="color-hue"></output>
                  </div>
                  <input class="field__control" id="color-hue" type="range" min="0" max="360" step="1" value="${t.hue}" />
                </div>

                <div class="field">
                  <div class="field__inline">
                    <label class="field__label" for="color-saturation">Saturación</label>
                    <output class="field__value" id="color-saturation-output" for="color-saturation"></output>
                  </div>
                  <input class="field__control" id="color-saturation" type="range" min="0" max="100" step="1" value="${t.saturation}" />
                </div>

                <div class="field">
                  <div class="field__inline">
                    <label class="field__label" for="color-lightness">Luminosidad</label>
                    <output class="field__value" id="color-lightness-output" for="color-lightness"></output>
                  </div>
                  <input class="field__control" id="color-lightness" type="range" min="0" max="100" step="1" value="${t.lightness}" />
                </div>
              </div>
            </details>
          </section>

          <section class="color__panel card" aria-labelledby="color-harmony-title">
            <header class="color__panel-head">
              <div>
                <h2 class="color__panel-title" id="color-harmony-title">Armonía</h2>
                <p class="field__hint" id="color-harmony-note"></p>
              </div>
              <div class="color__harmony-actions">
                <output class="color__harmony-name" id="color-harmony-name"></output>
                <button class="button button--ghost" id="color-copy-harmony" type="button">
                  ${i(`icon-copy`,{size:16})}<span>Copiar armonía</span>
                </button>
              </div>
            </header>

            <fieldset class="segmented color__rules" id="color-rules">
              <legend class="sr-only">Regla de armonía</legend>
              ${f}
            </fieldset>

            <ul class="color__swatches" id="color-swatches"></ul>
            <p class="field__hint">Selecciona una muestra para copiar su valor HEX.</p>
          </section>

          <section class="color__panel color__neutrals card" aria-labelledby="color-neutral-title">
            <header class="color__panel-head">
              <div>
                <h2 class="color__panel-title" id="color-neutral-title">Neutros de interfaz</h2>
                <p class="field__hint">Tonos de baja saturación derivados del color base, con pares ajustados a WCAG 2.1 AA.</p>
              </div>

              <button class="button button--ghost" id="color-copy-neutrals" type="button">
                ${i(`icon-copy`,{size:16})}<span>Seleccionar paleta</span>
              </button>

              <fieldset class="segmented color__scheme" id="color-scheme">
                <legend class="sr-only">Esquema de la interfaz</legend>
                <input class="segmented__input" type="radio" name="color-scheme" id="color-scheme-dark" value="dark" ${t.scheme===`dark`?`checked`:``} />
                <label class="segmented__label" for="color-scheme-dark">Oscuro</label>
                <input class="segmented__input" type="radio" name="color-scheme" id="color-scheme-light" value="light" ${t.scheme===`light`?`checked`:``} />
                <label class="segmented__label" for="color-scheme-light">Claro</label>
              </fieldset>
            </header>

            <div class="color__neutral-layout">
              <ul class="color__tokens" id="color-tokens"></ul>

              <div class="color__preview" id="color-preview">
                <p class="color__preview-eyebrow">Vista previa</p>
                <div class="color__preview-card">
                  <h3 class="color__preview-title">Interfaz con contraste AA</h3>
                  <p class="color__preview-body">
                    Los colores neutros mantienen la jerarquía visual y garantizan la lectura incluso en
                    pantallas con poca luz.
                  </p>
                  <p class="color__preview-actions">
                    <span class="color__preview-button">Acción principal</span>
                    <span class="color__preview-muted">Texto secundario</span>
                  </p>
                </div>
                <p class="color__preview-caption" id="color-contrast-summary"></p>
              </div>
            </div>
          </section>
        </div>
      </section>`;let p=e.querySelector(`#color-wheel`),m=e.querySelector(`#color-wheel-handle`),h=e.querySelector(`#color-base-input`),g=e.querySelector(`#color-base-hex`),y=e.querySelector(`#color-harmony-name`),b=e.querySelector(`#color-harmony-note`),x=e.querySelector(`#color-swatches`),S=e.querySelector(`#color-rules`),w=e.querySelector(`#color-scheme`),D=e.querySelector(`#color-tokens`),O=e.querySelector(`#color-preview`),j=e.querySelector(`#color-contrast-summary`),M=e.querySelector(`.app--color`),N=e.querySelector(`#color-hue`),P=e.querySelector(`#color-saturation`),F=e.querySelector(`#color-lightness`),I=e.querySelector(`#color-hue-output`),L=e.querySelector(`#color-saturation-output`),R=e.querySelector(`#color-lightness-output`),z=(e,t)=>{e.querySelectorAll(`input[type="radio"]`).forEach(e=>{e.checked=e.value===t})},B=()=>{let e=v(t.hue,t.saturation,t.lightness),n=t.hue*Math.PI/180,r=t.saturation*.46;m.style.left=`${50+Math.cos(n)*r}%`,m.style.top=`${50+Math.sin(n)*r}%`,m.style.setProperty(`--wheel-color`,e),p.style.setProperty(`--wheel-color`,e),h.value=e,g.textContent=e.toUpperCase(),N.value=String(t.hue),P.value=String(t.saturation),F.value=String(t.lightness),I.textContent=`${t.hue}°`,L.textContent=`${t.saturation}%`,R.textContent=`${t.lightness}%`},V=()=>{let e=C(t.harmony),n=E(t);y.textContent=e.label,b.textContent=e.description,x.classList.toggle(`color__swatches--five`,e.id===`monochromatic`),x.innerHTML=n.map(e=>`
          <li class="color__swatch-item">
            <button
              class="color__swatch"
              type="button"
              data-copy="${e.hex}"
              aria-label="Copiar ${e.hex.toUpperCase()} (${a(e.name)})"
              style="--swatch-color:${e.hex};--swatch-ink:${e.ink}"
            >
              <span class="color__swatch-name">${a(e.name)}</span>
              <span class="color__swatch-hex">${e.hex.toUpperCase()}</span>
              <span class="color__swatch-hsl">H ${e.h}° · S ${e.s}% · L ${e.l}%</span>
            </button>
          </li>`).join(``)},H=()=>{let e=k(t),n=A(e);D.innerHTML=n.map(e=>`
          <li class="color__token">
            <button
              class="color__token-button"
              type="button"
              data-copy="${e.color.hex}"
              aria-label="Copiar ${e.color.hex.toUpperCase()} (${a(e.name)})"
            >
              <span class="color__token-chip" style="--token-color:${e.color.hex}" aria-hidden="true"></span>
              <span class="color__token-body">
                <span class="color__token-name">${a(e.name)}</span>
                <span class="color__token-hex">${e.color.hex.toUpperCase()}</span>
              </span>
              ${e.check?`<span class="color__token-badge" data-level="${e.check.level}">${e.check.ratio.toFixed(2)}:1 · ${e.check.label}</span>`:`<span class="color__token-badge" data-level="base">Neutro</span>`}
            </button>
          </li>`).join(``),O.style.setProperty(`--preview-bg`,e.background.hex),O.style.setProperty(`--preview-surface`,e.surface.hex),O.style.setProperty(`--preview-surface-2`,e.surface2.hex),O.style.setProperty(`--preview-border`,e.border.hex),O.style.setProperty(`--preview-text`,e.text.hex),O.style.setProperty(`--preview-muted`,e.muted.hex),O.style.setProperty(`--preview-accent`,e.accent.hex),O.style.setProperty(`--preview-on-accent`,e.onAccent);let r=Object.values(e.checks).filter(e=>!e.pass);j.textContent=r.length===0?`Todos los pares de texto y componentes cumplen AA en fondo y superficies.`:`Ajusta el color base: algún par no alcanza el mínimo AA.`},U=()=>{z(S,t.harmony),z(w,t.scheme),B(),V(),H()},W=e=>{t={...t,...e},d(),U()},G=null,K=e=>{let t=p.getBoundingClientRect(),n=t.left+t.width/2,r=t.top+t.height/2,i=e.clientX-n,a=e.clientY-r,o=Math.max(1,t.width/2),s=Math.min(o,Math.hypot(i,a)),c=Math.round((Math.atan2(a,i)*180/Math.PI+360)%360),l=Math.round(s/o*100);W({hue:c,saturation:l})};p.addEventListener(`pointerdown`,e=>{(e.pointerType!==`mouse`||e.button===0)&&(G=e.pointerId,p.setPointerCapture(e.pointerId),K(e),e.preventDefault())}),p.addEventListener(`pointermove`,e=>{G===e.pointerId&&K(e)});let q=e=>{G===e.pointerId&&(G=null,p.hasPointerCapture(e.pointerId)&&p.releasePointerCapture(e.pointerId))};return p.addEventListener(`pointerup`,q),p.addEventListener(`pointercancel`,q),h.addEventListener(`input`,()=>{let e=_(h.value);W({hue:e.h,saturation:e.s,lightness:e.l})}),N.addEventListener(`input`,()=>W({hue:Number(N.value)})),P.addEventListener(`input`,()=>W({saturation:Number(P.value)})),F.addEventListener(`input`,()=>W({lightness:Number(F.value)})),S.addEventListener(`change`,e=>{e.target.name===`color-harmony`&&W({harmony:e.target.value})}),w.addEventListener(`change`,e=>{e.target.name===`color-scheme`&&W({scheme:e.target.value})}),M.addEventListener(`click`,async e=>{let t=e.target.closest(`[data-copy]`);if(t)try{await o(t.dataset.copy),n(`Color ${t.dataset.copy.toUpperCase()} copiado`)}catch{n(`No se pudo copiar el color`)}}),e.querySelector(`#color-copy-harmony`).addEventListener(`click`,async()=>{let e=C(t.harmony),r=E(t).map(e=>e.hex.toUpperCase());try{await o(r.join(`, `)),n(`Armonía ${e.label} copiada`)}catch{n(`No se pudo copiar la armonía`)}}),e.querySelector(`#color-copy-neutrals`).addEventListener(`click`,async()=>{let e=A(k(t)).map(e=>`${e.name}: ${e.color.hex.toUpperCase()}`).join(`
`);try{await o(e),n(`Paleta de neutros copiada`)}catch{n(`No se pudo copiar la paleta`)}}),e.querySelector(`#color-reset`).addEventListener(`click`,()=>{t={...l},r(c,t),U(),n(`Laboratorio de color restablecido`)}),U(),()=>{s!==null&&(window.clearTimeout(s),s=null,r(c,t))}}};export{C as a,s as i,E as n,T as o,k as r,u as t};
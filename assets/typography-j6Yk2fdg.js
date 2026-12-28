import{c as e,s as t,u as n}from"./index-DPn3sk0h.js";import{c as r,i}from"./ui-CKzV5MXm.js";import{a,i as o,n as s,r as c,t as l}from"./fonts-CJSO5aua.js";var u=`typography`,d={min:28,max:80,fallback:l.headingSize},f={min:14,max:24,fallback:l.bodySize},p={min:1.2,max:2,fallback:l.lineHeight};function m(e,t){let n=Number(e);return Number.isFinite(n)?Math.min(t.max,Math.max(t.min,n)):t.fallback}function h(){let t=e(u,{}),n=t&&typeof t==`object`?t:{},r=o(n.headingFont),i=a(r.id).map(e=>e.id);return{headingFont:r.id,bodyFont:i.includes(n.bodyFont)?n.bodyFont:i[0],headingSize:m(n.headingSize,d),bodySize:m(n.bodySize,f),lineHeight:Math.round(m(n.lineHeight,p)*100)/100}}function g(e){n(u,{...h(),...e})}var _={meta:{title:`Tipografía`},render(e){let m=h(),_=s.map(e=>`<option value="${e.id}" ${e.id===m.headingFont?`selected`:``}>${i(e.label)}</option>`).join(``);e.innerHTML=`
      <section class="app app--typography">
        <header class="app__header">
          <div>
            <h1 class="app__title">Tipografía</h1>
            <p class="app__count">Encuentra una pareja para titulares y textos, y ajusta la escala en vivo.</p>
          </div>
          <button class="button button--ghost" id="type-reset" type="button">
            ${r(`icon-refresh`)}<span>Restablecer</span>
          </button>
        </header>

        <div class="type__layout">
          <div class="type__controls card">
            <div class="field">
              <label class="field__label" for="type-heading-font">Tipografía para titulares</label>
              <select class="field__control" id="type-heading-font" name="headingFont">
                ${_}
              </select>
              <p class="field__hint" id="type-heading-note"></p>
            </div>

            <div class="field">
              <label class="field__label" for="type-body-font">Tipografía para textos</label>
              <select class="field__control" id="type-body-font" name="bodyFont"></select>
              <p class="field__hint" id="type-body-note"></p>
            </div>

            <div class="type__pairings">
              <p class="field__label">Combinaciones sugeridas</p>
              <ul class="type__pair-list" id="type-pairings"></ul>
            </div>

            <fieldset class="type__sizes">
              <legend class="field__label">Escala de la muestra</legend>

              <div class="field">
                <div class="field__inline">
                  <label class="field__label" for="type-heading-size">Tamaño del titular</label>
                  <output class="field__value" id="type-heading-size-output" for="type-heading-size"></output>
                </div>
                <input
                  class="field__control"
                  id="type-heading-size"
                  name="headingSize"
                  type="range"
                  min="${d.min}"
                  max="${d.max}"
                  step="1"
                  value="${m.headingSize}"
                />
              </div>

              <div class="field">
                <div class="field__inline">
                  <label class="field__label" for="type-body-size">Tamaño del texto</label>
                  <output class="field__value" id="type-body-size-output" for="type-body-size"></output>
                </div>
                <input
                  class="field__control"
                  id="type-body-size"
                  name="bodySize"
                  type="range"
                  min="${f.min}"
                  max="${f.max}"
                  step="1"
                  value="${m.bodySize}"
                />
              </div>

              <div class="field">
                <div class="field__inline">
                  <label class="field__label" for="type-line-height">Interlineado</label>
                  <output class="field__value" id="type-line-height-output" for="type-line-height"></output>
                </div>
                <input
                  class="field__control"
                  id="type-line-height"
                  name="lineHeight"
                  type="range"
                  min="${p.min}"
                  max="${p.max}"
                  step="0.05"
                  value="${m.lineHeight}"
                />
              </div>
            </fieldset>

            <p class="field__hint">Los ajustes se guardan y se aplican solo a esta muestra tipográfica.</p>
          </div>

          <section class="type__preview card" aria-labelledby="type-preview-title">
            <header class="type__preview-head">
              <div>
                <h2 class="type__preview-title" id="type-preview-title">Muestra en vivo</h2>
                <p class="type__preview-subtitle" id="type-pair-label"></p>
              </div>
              <p class="type__scale" id="type-scale-readout"></p>
            </header>

            <div class="type__specimen" id="type-specimen">
              <p class="type__eyebrow">Muestra tipográfica</p>
              <h3 class="type__headline">Historias que se leen solas</h3>
              <p class="type__lead">
                Una buena pareja tipográfica no se nota: se siente. El titular marca el tono y el texto
                hace que la lectura fluya sin esfuerzo, incluso después de varios párrafos.
              </p>
              <blockquote class="type__quote">
                «El titular marca el tono; el texto hace que la lectura fluya.»
              </blockquote>
              <p class="type__caption" id="type-caption"></p>
            </div>
          </section>
        </div>
      </section>`;let v=e.querySelector(`#type-heading-font`),y=e.querySelector(`#type-body-font`),b=e.querySelector(`#type-heading-note`),x=e.querySelector(`#type-body-note`),S=e.querySelector(`#type-pairings`),C=e.querySelector(`#type-pair-label`),w=e.querySelector(`#type-scale-readout`),T=e.querySelector(`#type-specimen`),E=e.querySelector(`#type-caption`),D=e.querySelector(`#type-heading-size`),O=e.querySelector(`#type-body-size`),k=e.querySelector(`#type-line-height`),A=e.querySelector(`#type-heading-size-output`),j=e.querySelector(`#type-body-size-output`),M=e.querySelector(`#type-line-height-output`),N=e=>{let t=a(v.value);return y.innerHTML=t.map(t=>`<option value="${t.id}" ${t.id===e?`selected`:``}>${i(t.label)}</option>`).join(``),t.some(t=>t.id===e)?e:t[0].id},P=()=>{let e=a(v.value);S.innerHTML=e.map(e=>`<li class="type__pair-chip${e.id===y.value?` is-active`:``}">${i(e.label)}</li>`).join(``)},F=()=>{let e=h(),t=o(e.headingFont),n=c(e.bodyFont),r=(e.headingSize/16).toFixed(3).replace(/0+$/,``).replace(/\.$/,``),i=(e.bodySize/16).toFixed(3).replace(/0+$/,``).replace(/\.$/,``);T.style.setProperty(`--specimen-heading-font`,t.stack),T.style.setProperty(`--specimen-body-font`,n.stack),T.style.setProperty(`--specimen-heading-size`,`${r}rem`),T.style.setProperty(`--specimen-body-size`,`${i}rem`),T.style.setProperty(`--specimen-line-height`,String(e.lineHeight)),A.textContent=`${e.headingSize} px`,j.textContent=`${e.bodySize} px`,M.textContent=e.lineHeight.toFixed(2),w.textContent=`${e.headingSize} / ${e.bodySize} px · ${e.lineHeight.toFixed(2)}`,E.textContent=`Titular: ${t.label} · Texto: ${n.label}`,C.textContent=`${t.label} + ${n.label}`,b.textContent=t.description,x.textContent=n.description},I=()=>{let e=h(),t=N(e.bodyFont);t!==e.bodyFont&&g({bodyFont:t}),P(),F()};v.addEventListener(`change`,()=>{let e=h(),n=a(v.value),r=n.some(t=>t.id===e.bodyFont)?e.bodyFont:n[0].id;g({headingFont:v.value,bodyFont:r}),I(),r!==e.bodyFont&&t(`Tipografía de textos ajustada a ${c(r).label}`)}),y.addEventListener(`change`,()=>{g({bodyFont:y.value}),P(),F()}),D.addEventListener(`input`,()=>{g({headingSize:Number(D.value)}),F()}),O.addEventListener(`input`,()=>{g({bodySize:Number(O.value)}),F()}),k.addEventListener(`input`,()=>{g({lineHeight:Number(k.value)}),F()}),e.querySelector(`#type-reset`).addEventListener(`click`,()=>{n(u,{...l});let e=h();v.value=e.headingFont,y.value=N(e.bodyFont),D.value=String(e.headingSize),O.value=String(e.bodySize),k.value=String(e.lineHeight),P(),F(),t(`Tipografía restablecida`)}),I()}};export{_ as default};
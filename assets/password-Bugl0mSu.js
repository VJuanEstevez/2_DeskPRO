import{t as e}from"./rolldown-runtime-DK3Fl9T5.js";import{c as t,s as n,u as r}from"./index-DPn3sk0h.js";import{c as i,r as a}from"./ui-CKzV5MXm.js";var o=e({CHARACTER_SETS:()=>c,default:()=>g,generate:()=>m,strengthFor:()=>h}),s=`password-meta`,c={lower:{label:`Minúsculas`,chars:`abcdefghijklmnopqrstuvwxyz`},upper:{label:`Mayúsculas`,chars:`ABCDEFGHIJKLMNOPQRSTUVWXYZ`},digits:{label:`Números`,chars:`0123456789`},symbols:{label:`Símbolos`,chars:`!@#$%^&*()-_=+[]{};:,.?/`}},l=`0OoIl1|\`'"{}[]()/\\`,u=[{min:0,label:`Débil`,tone:`weak`},{min:40,label:`Aceptable`,tone:`fair`},{min:60,label:`Fuerte`,tone:`strong`},{min:80,label:`Muy fuerte`,tone:`excellent`}];function d(e){let t=Math.floor(4294967296/e)*e,n=new Uint32Array(1),r=0;do window.crypto.getRandomValues(n),r=n[0];while(r>=t);return r%e}function f(e){return e.charAt(d(e.length))}function p(e){let t=[...e];for(let e=t.length-1;e>0;--e){let n=d(e+1);[t[e],t[n]]=[t[n],t[e]]}return t}function m(e){let t=Object.keys(c).filter(t=>e[t]).map(e=>c[e].chars).map(t=>e.avoidAmbiguous?[...t].filter(e=>!l.includes(e)).join(``):t).filter(e=>e.length>0);if(t.length===0||e.length<t.length)return null;let n=t.join(``),r=t.map(e=>f(e));for(;r.length<e.length;)r.push(f(n));let i=p(r).join(``),a=Math.round(e.length*Math.log2(n.length));return{password:i,pool:n.length,entropy:a}}function h(e){return[...u].reverse().find(t=>e>=t.min)||u[0]}var g={meta:{title:`Contraseñas`},render(e){e.innerHTML=`
      <section class="app app--password">
        <header class="app__header">
          <div>
            <h1 class="app__title">Generador de contraseñas</h1>
          </div>
        </header>

        <div class="password__layout">
          <div class="password__result card">
            <label class="field__label" for="password-output">Contraseña generada</label>
            <div class="password__row">
              <output class="password__value" id="password-output" for="password-length">Pulsa «Generar»</output>
              <button class="icon-button" id="password-copy" type="button" aria-label="Copiar contraseña al portapapeles">
                ${i(`icon-copy`)}
              </button>
            </div>
            <div class="password__meter" id="password-meter" aria-hidden="true">
              <span class="password__meter-bar" data-level="0"></span>
              <span class="password__meter-bar" data-level="1"></span>
              <span class="password__meter-bar" data-level="2"></span>
              <span class="password__meter-bar" data-level="3"></span>
            </div>
            <p class="password__strength" id="password-strength">Aún sin generar</p>
          </div>

          <form class="password__options card" id="password-form">
            <div class="field">
              <div class="field__inline">
                <label class="field__label" for="password-length">Longitud</label>
                <output class="field__value" id="password-length-output" for="password-length">20</output>
              </div>
              <input class="field__control" id="password-length" name="length" type="range" min="8" max="64" value="20" step="1" />
            </div>

            <fieldset class="password__toggles">
              <legend class="field__label">Caracteres</legend>
              ${Object.entries(c).map(([e,t])=>`
                <label class="check">
                  <input class="check__input" type="checkbox" name="${e}" checked />
                  <span class="check__box" aria-hidden="true">${i(`icon-check-circle`,{size:14})}</span>
                  <span class="check__label">${t.label}</span>
                </label>`).join(``)}
              <label class="check">
                <input class="check__input" type="checkbox" name="avoidAmbiguous" />
                <span class="check__box" aria-hidden="true">${i(`icon-check-circle`,{size:14})}</span>
                <span class="check__label">Evitar ambiguos (0, O, l, 1)</span>
              </label>
            </fieldset>

            <div class="password__actions">
              <button class="button button--primary" type="submit">${i(`icon-refresh`)}<span>Generar</span></button>
            </div>
          </form>
        </div>
      </section>`;let o=e.querySelector(`#password-form`),l=e.querySelector(`#password-output`),d=e.querySelector(`#password-strength`),f=e.querySelector(`#password-length`),p=e.querySelector(`#password-length-output`),g=[...e.querySelectorAll(`.password__meter-bar`)],_=e.querySelector(`#password-copy`),v=``,y=null,b=()=>{let e=new FormData(o);return{length:Number(e.get(`length`)),lower:e.has(`lower`),upper:e.has(`upper`),digits:e.has(`digits`),symbols:e.has(`symbols`),avoidAmbiguous:e.has(`avoidAmbiguous`)}},x=e=>{v=e.password,l.textContent=e.password;let t=h(e.entropy),n=u.findIndex(e=>e.tone===t.tone);g.forEach((e,t)=>{e.dataset.filled=t<=n?`true`:`false`}),d.dataset.tone=t.tone,d.textContent=`${t.label} · ${e.entropy} bits de entropía · ${e.pool} caracteres posibles`,r(s,{entropy:e.entropy,length:e.password.length,level:t.label,at:Date.now()})};o.addEventListener(`submit`,e=>{e.preventDefault();let t=m(b());t?(x(t),n(`Contraseña generada`)):n(`Selecciona al menos un tipo de carácter y una longitud suficiente.`)}),f.addEventListener(`input`,()=>{p.textContent=f.value}),_.addEventListener(`click`,async()=>{if(!v)n(`Genera una contraseña primero`);else try{await a(v),n(`Contraseña copiada al portapapeles`),window.clearTimeout(y),_.setAttribute(`aria-label`,`Contraseña copiada`),y=window.setTimeout(()=>_.setAttribute(`aria-label`,`Copiar contraseña al portapapeles`),2500)}catch{n(`No se pudo copiar la contraseña`)}});let S=t(s,null);return S&&typeof S.entropy==`number`&&(d.textContent=`Última generación: ${S.level} · ${S.entropy} bits`),()=>window.clearTimeout(y)}};export{h as i,m as n,o as r,c as t};
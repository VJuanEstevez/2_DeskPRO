import{t as e}from"./rolldown-runtime-DK3Fl9T5.js";import{c as t,l as n,s as r,u as i}from"./index-DPn3sk0h.js";import{a,c as o,i as s}from"./ui-CKzV5MXm.js";var c=e({PHASES:()=>d,default:()=>U,getPomodoroState:()=>F,isAlarmActive:()=>N,pausePomodoro:()=>L,resetPomodoro:()=>R,selectPhase:()=>z,skipPhase:()=>B,startAlarm:()=>j,startPomodoro:()=>I,stopAlarm:()=>M,subscribePomodoro:()=>P}),l=`pomodoro`,u=`DeskPRO · Dashboard de productividad`,d=[{id:`focus`,label:`Foco`,minutes:25,next:`short`},{id:`short`,label:`Descanso corto`,minutes:5,next:`focus`},{id:`long`,label:`Descanso largo`,minutes:15,next:`focus`}],f=54,p=2*Math.PI*f,m=new Set,h=null,g=null,_=null,v=new Set,y={phase:`focus`,remaining:d[0].minutes*60,running:!1,endsAt:0,alarm:!1,completed:t(l,{completed:0}).completed||0};function b(e){return d.find(t=>t.id===e)||d[0]}function x(){return b(y.phase).minutes*60}function S(e=!1){let t=Math.ceil(y.remaining);if(e||y.lastNotifiedSecond!==t){y.lastNotifiedSecond=t,C();for(let e of Array.from(m))try{e({...y})}catch(e){console.error(`DeskPRO pomodoro listener failed`,e)}}}function C(){let e=b(y.phase);document.title=y.running?`${a(y.remaining)} · ${e.label} · DeskPRO`:u}function w(){i(l,{completed:y.completed})}function T(){if(!y.running)return;let e=Math.max(0,(y.endsAt-Date.now())/1e3);y.remaining=e,e<=0?E():S()}function E(e=!0){let t=b(y.phase),n=t.id===`focus`;n&&e&&(y.completed+=1),w(),y.running=!1,y.phase=t.next,y.remaining=x(),y.endsAt=0,O(),j(),S(!0);let i=b(y.phase).label,a=e?`${n?`Foco completado`:`Descanso terminado`}. Sigue: ${i}`:`Fase saltada. Sigue: ${i}`;r(a),document.title=u}function D(){h===null&&(h=window.setInterval(T,250))}function O(){h!==null&&(window.clearInterval(h),h=null)}function k(e,t){let n=e.createOscillator(),r=e.createGain();n.type=`sine`,n.frequency.value=880,r.gain.setValueAtTime(1e-4,t),r.gain.exponentialRampToValueAtTime(.2,t+.02),r.gain.exponentialRampToValueAtTime(1e-4,t+.3),n.connect(r),r.connect(e.destination),n.onended=()=>v.delete(n),v.add(n),n.start(t),n.stop(t+.35)}function A(){if(!y.alarm||!_)return;if(_.state===`suspended`){let e=_.resume();e&&typeof e.catch==`function`&&e.catch(()=>{})}let e=_.currentTime;k(_,e),k(_,e+.32)}function j(){if(y.alarm)return;let e=window.AudioContext||window.webkitAudioContext;if(e)try{_||=new e}catch{_=null}y.alarm=!0,A(),g=window.setInterval(A,1600),S(!0)}function M(){if(y.alarm){y.alarm=!1,g!==null&&(window.clearInterval(g),g=null);for(let e of v)try{e.stop()}catch{}if(v.clear(),_&&_.state!==`closed`){let e=_.close();e&&typeof e.catch==`function`&&e.catch(()=>{})}_=null,S(!0)}}function N(){return y.alarm}function P(e){return m.add(e),()=>m.delete(e)}function F(){return{...y}}function I(){y.running||(y.remaining<=0&&(y.remaining=x()),y.endsAt=Date.now()+y.remaining*1e3,y.running=!0,D(),S(!0))}function L(){y.running&&(y.running=!1,y.endsAt=0,O(),document.title=u,S(!0))}function R(){y.running=!1,y.endsAt=0,y.remaining=x(),O(),document.title=u,S(!0)}function z(e){y.phase=e,y.running=!1,y.endsAt=0,y.remaining=x(),O(),document.title=u,S(!0)}function B(){E(!1)}function V(e){let t=Math.max(0,Math.round(e));return`PT${Math.floor(t/60)}M${t%60}S`}function H(){let e=document.getElementById(`pomodoro-app`);if(!e)return;let t=b(y.phase),n=x(),r=p*(1-(n>0?y.remaining/n:0)),i=e.querySelector(`#pomodoro-time`),s=e.querySelector(`#pomodoro-ring`),c=e.querySelector(`#pomodoro-toggle`),l=e.querySelector(`#pomodoro-status`),u=e.querySelector(`#pomodoro-completed`),d=e.querySelector(`#pomodoro-next`),f=e.querySelector(`#pomodoro-stop-alarm`);i&&(i.textContent=a(y.remaining),i.dateTime=V(y.remaining));let m=e.querySelector(`#pomodoro-phase-label`);if(m&&(m.textContent=t.label),s&&(s.style.strokeDashoffset=String(r)),c&&(c.innerHTML=y.running?`${o(`icon-pause`)}<span>Pausar</span>`:`${o(`icon-play`)}<span>Iniciar</span>`),l&&(l.textContent=y.running?`En curso`:`En pausa`),u&&(u.textContent=String(y.completed)),d){let e=b(t.next);d.textContent=`Siguiente: ${e.label.toLowerCase()} (${e.minutes} min)`}f&&(f.hidden=!y.alarm),e.querySelectorAll(`input[name="pomodoro-phase"]`).forEach(e=>{e.checked=e.value===y.phase})}var U={meta:{title:`Pomodoro`},render(e){e.innerHTML=`
      <section class="app app--pomodoro" id="pomodoro-app">
        <header class="app__header">
          <div>
            <h1 class="app__title">Pomodoro</h1>
          </div>
          <p class="pomodoro__status" id="pomodoro-status"></p>
        </header>

        <div class="pomodoro__layout">
          <fieldset class="segmented pomodoro__phases">
            <legend class="sr-only">Fase del temporizador</legend>
            ${d.map(e=>`
              <input class="segmented__input" type="radio" name="pomodoro-phase" id="pomodoro-phase-${e.id}" value="${e.id}" ${e.id===y.phase?`checked`:``} />
              <label class="segmented__label" for="pomodoro-phase-${e.id}">${e.label}</label>`).join(``)}
          </fieldset>

          <div class="pomodoro__timer card">
            <div class="pomodoro__ring">
              <svg viewBox="0 0 120 120" role="img" aria-label="Progreso de la fase actual">
                <circle class="pomodoro__track" cx="60" cy="60" r="${f}" />
                <circle
                  class="pomodoro__progress"
                  id="pomodoro-ring"
                  cx="60"
                  cy="60"
                  r="${f}"
                  stroke-dasharray="${p.toFixed(2)}"
                  stroke-dashoffset="0"
                />
              </svg>
              <div class="pomodoro__readout">
                <time class="pomodoro__time" id="pomodoro-time" datetime="PT25M">25:00</time>
                <span class="pomodoro__phase" id="pomodoro-phase-label">${s(b(y.phase).label)}</span>
              </div>
            </div>

            <div class="pomodoro__controls">
              <button class="button button--primary" id="pomodoro-toggle" type="button">${o(`icon-play`)}<span>Iniciar</span></button>
              <button class="button button--ghost" id="pomodoro-reset" type="button">${o(`icon-refresh`)}<span>Reiniciar</span></button>
              <button class="button button--ghost" id="pomodoro-skip" type="button">${o(`icon-chevron-right`)}<span>Saltar</span></button>
              <button class="button button--ghost pomodoro__stop-alarm" id="pomodoro-stop-alarm" type="button" hidden>
                ${o(`icon-stop`)}<span>Detener alarma</span>
              </button>
            </div>
          </div>

          <div class="pomodoro__stats">
            <div class="stat">
              <span class="stat__value" id="pomodoro-completed">0</span>
              <span class="stat__label">Focos completados</span>
            </div>
            <div class="stat">
              <span class="stat__value" id="pomodoro-next"></span>
              <span class="stat__label">Próxima fase</span>
            </div>
          </div>
        </div>
      </section>`;let t=n(l,e=>{y.completed=e&&e.completed||0,H()});e.querySelector(`#pomodoro-toggle`).addEventListener(`click`,()=>{y.running?L():I()}),e.querySelector(`#pomodoro-reset`).addEventListener(`click`,()=>{R(),r(`Temporizador reiniciado`)}),e.querySelector(`#pomodoro-skip`).addEventListener(`click`,()=>{B()}),e.querySelector(`#pomodoro-stop-alarm`).addEventListener(`click`,()=>{M(),r(`Alarma detenida`)}),e.querySelectorAll(`input[name="pomodoro-phase"]`).forEach(e=>{e.addEventListener(`change`,()=>z(e.value))});let i=P(H);return H(),()=>{i(),t()}}};export{R as a,P as c,c as i,F as n,I as o,L as r,M as s,d as t};
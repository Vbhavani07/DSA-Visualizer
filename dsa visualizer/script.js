/* ============================================================
   script.js — shared utilities for every page
   ============================================================ */

/* ---------- THEME TOGGLE ---------- */
(function initTheme(){
  const saved = localStorage.getItem('dsv-theme');
  if(saved) document.documentElement.setAttribute('data-theme', saved);
  document.addEventListener('DOMContentLoaded', () => {
    const toggle = document.querySelector('.theme-toggle');
    if(!toggle) return;
    toggle.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
      const next = current === 'light' ? 'dark' : 'light';
      if(next === 'light'){ document.documentElement.setAttribute('data-theme','light'); }
      else { document.documentElement.removeAttribute('data-theme'); }
      localStorage.setItem('dsv-theme', next);
    });
  });
})();

/* ---------- LOGGER ----------
   Reusable console-style operation log used on every structure page.
   Usage: const log = new OpLogger(document.getElementById('logBody'));
          log.start('Push 40');  log.compare('40 vs TOP');  log.done('Pushed 40 at index 3');  log.err('Stack Overflow');
*/
class OpLogger{
  constructor(bodyEl){
    this.body = bodyEl;
  }
  _stamp(){
    const d = new Date();
    return d.toLocaleTimeString('en-GB',{hour12:false});
  }
  _write(msg, cls){
    const line = document.createElement('div');
    line.className = 'log-line ' + (cls||'');
    line.innerHTML = `<span class="ts">${this._stamp()}</span>${msg}`;
    this.body.appendChild(line);
    this.body.scrollTop = this.body.scrollHeight;
  }
  start(msg){ this._write('▶ ' + msg, 'start'); }
  info(msg){ this._write(msg, ''); }
  compare(msg){ this._write('⇄ ' + msg, 'compare'); }
  done(msg){ this._write('✔ ' + msg, 'done'); }
  err(msg){ this._write('✖ ' + msg, 'err'); }
  clear(){ this.body.innerHTML=''; }
}

/* ---------- helper: trigger shake + flash error on a container ---------- */
function flashError(container){
  container.classList.remove('shake');
  // restart animation
  void container.offsetWidth;
  container.classList.add('shake');
  setTimeout(()=>container.classList.remove('shake'), 420);
}

/* ---------- helper: sleep for sequencing animations with async/await ---------- */
function sleep(ms){ return new Promise(r=>setTimeout(r, ms)); }

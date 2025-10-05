let startTime = 0;
let elapsed = 0;
let timerId = null;


const timeEl = document.getElementById('time');
const statusLabel = document.getElementById('statusLabel');
const toggleBtn = document.getElementById('toggleBtn');
const refreshBtn = document.getElementById('refreshBtn');


function format(ms){
const total = Math.floor(ms/1000);
const h = String(Math.floor(total/3600)).padStart(2,'0');
const m = String(Math.floor((total%3600)/60)).padStart(2,'0');
const s = String(total%60).padStart(2,'0');
return `${h}:${m}:${s}`;
}


function render(){
const now = performance.now();
const current = timerId ? (now - startTime + elapsed) : elapsed;
timeEl.textContent = format(current);
}


function start(){
if (timerId) return;
startTime = performance.now();
timerId = setInterval(render, 100);
statusLabel.textContent = 'RUNNING';
toggleBtn.setAttribute('aria-pressed','true');
render();
}


function stop(){
if (!timerId) return;
clearInterval(timerId);
timerId = null;
elapsed += performance.now() - startTime;
statusLabel.textContent = 'PAUSED';
toggleBtn.setAttribute('aria-pressed','false');
render();
}


function clearAll(){
clearInterval(timerId);
timerId = null;
startTime = 0;
elapsed = 0;
statusLabel.textContent = 'CLEAR';
toggleBtn.setAttribute('aria-pressed','false');
render();
}


// Events
toggleBtn.addEventListener('click', ()=> timerId ? stop() : start());
refreshBtn.addEventListener('click', clearAll);


// Keyboard shortcuts
addEventListener('keydown', (e)=>{
if (e.code === 'Space'){ e.preventDefault(); timerId ? stop() : start(); }
if (e.key.toLowerCase() === 'r') clearAll();
});


render();
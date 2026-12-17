import './nightfall.js?v=1';
// One persistent player for the map, dossiers and gallery.
const sound = document.querySelector('#sound');
const msg = document.querySelector('#msg');
const track = new Audio();
track.preload = 'none';
track.loop = true;
track.src = new URL('../assets/Nightfall-Tide.mp3', import.meta.url).href;
let wanted = false;
let attempt = 0;
function state(playing) {
  sound.setAttribute('aria-pressed', String(playing));
  sound.setAttribute('aria-label', playing ? '배경음악 끄기' : '배경음악 켜기');
  sound.querySelector('span').textContent = playing ? 'ON' : 'OFF';
}
async function update() {
  const id = ++attempt;
  msg.textContent = '';
  if (!wanted || document.hidden) {
    track.pause();
    state(false);
    return;
  }
  sound.querySelector('span').textContent = '…';
  try {
    await track.play();
    if (attempt === id) state(true);
  } catch (error) {
    if (id !== attempt) return;
    wanted = false;
    state(false);
    if (error.name !== 'NotAllowedError') msg.textContent = '음악을 불러오지 못했습니다. 다시 눌러 주세요.';
  }
}
sound.onclick = () => { wanted = !wanted; update(); };
track.addEventListener('pause', () => {
  if (!document.hidden && track.paused) { wanted = false; state(false); }
});
document.addEventListener('visibilitychange', update);
// The searchable archive is its own document. Transfer playback only for this tab.
const key = 'black-sails/nightfall';
window.addEventListener('pagehide', () => {
  try { sessionStorage.setItem(key, JSON.stringify({wanted, time: track.currentTime, at: Date.now()})); } catch {}
});
window.addEventListener('pageshow', () => {
  try {
    const saved = JSON.parse(sessionStorage.getItem(key));
    sessionStorage.removeItem(key);
    if (!saved || Date.now() - saved.at > 30000) return;
    wanted = saved.wanted;
    if (saved.time > 0) track.currentTime = saved.time;
    update();
  } catch {}
});
const nav = document.querySelector('#nav');
const menu = document.querySelector('#toggle');
function expand(on) {
  menu.setAttribute('aria-expanded',String(on));
  nav.classList.toggle('open', on);
}
menu.onclick = () => expand(!nav.classList.contains('open'));
document.addEventListener('click', e => { if (!menu.contains(e.target)) expand(false); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && nav.classList.contains('open')) { expand(false); menu.focus(); }
});
if (document.body.classList.contains('reader')) nav.lastElementChild.setAttribute('aria-current','page');

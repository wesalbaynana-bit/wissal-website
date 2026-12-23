{
const $ = id => document.getElementById(id);
const all = COLLECTIONS.flatMap(c => c.items);
let L = 1, only = 'all';
try { L = localStorage.getItem('wisal-language-v2') === '0' ? 0 : 1; } catch {}
const statics = [...document.querySelectorAll('[data-en]')].map(el => [el, el.textContent, el.dataset.en]);

const card = it => `<article class="item" data-i="${all.indexOf(it)}"><button type="button" class="stage ${it.cover}" aria-haspopup="dialog" aria-label="${['افتح الدعوة: ', 'Open invitation: '][L]+it.name[L]}">${COVERS[it.cover]}</button><div class="info"><div class="top"><h3>${it.name[L]}</h3></div><p>${it.text[L]}</p><div class="buy"><span class="price"><b>${it.price}</b><span>${CURRENCY[L]}</span></span><button type="button" class="view-link" aria-haspopup="dialog">View</button></div></div></article>`;
function draw() {
  document.documentElement.lang = ['ar', 'en'][L]; document.documentElement.dir = ['rtl', 'ltr'][L];
  $('lang').textContent = L ? 'العربية' : 'English';
  statics.forEach(([el, ar, en]) => el.textContent = L ? en : ar);
  $('filters').innerHTML = [{ id: 'all', filter: ['الكل', 'All'] }, ...COLLECTIONS].map(c => `<button type="button" data-f="${c.id}" aria-pressed="${c.id === only}">${c.filter[L]}</button>`).join('');
  $('collections').innerHTML = COLLECTIONS.map(c => `<section class="room" id="${c.id}" ${only !== 'all' && only !== c.id ? 'hidden' : ''}><header>${L ? '' : `<small lang="en" dir="ltr">${c.label}</small>`}<h2>${c.title[L]}</h2><p>${c.text[L]}</p></header><div class="grid${c.items.length < 2 ? ' one' : ''}">${c.items.map(card).join('')}</div></section>`).join('');
}
function filter(id) {
  only = id;
  document.querySelectorAll('[data-f]').forEach(b => b.setAttribute('aria-pressed', b.dataset.f === id));
  document.querySelectorAll('.room').forEach(r => r.hidden = id !== 'all' && r.id !== id);
}
draw();
$('filters').addEventListener('click', e => { const b = e.target.closest('[data-f]'); if (b) filter(b.dataset.f); });

/* الشريط العلوي */
const glass = document.querySelector('.glass'), menu = on => { glass.classList.toggle('menu', on); $('burger').setAttribute('aria-expanded', on); };
$('burger').addEventListener('click', () => menu(!glass.classList.contains('menu')));
$('menu').addEventListener('click', e => { if (e.target.closest('a')) { filter('all'); menu(false); } });
document.addEventListener('click', e => { if (!glass.contains(e.target)) menu(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') menu(false); });
$('lang').addEventListener('click', () => { L = 1 - L; try { localStorage.setItem('wisal-language-v2', L); } catch {} draw(); });

/* المعاينة الحية */
const viewer = $('viewer'), frame = $('viewer-frame'), audio = $('viewer-audio');
const tell = () => frame.contentWindow?.postMessage({ type: 'wisal-music-state', playing: !audio.paused }, '*');
$('collections').addEventListener('click', e => {
  const b = e.target.closest('.item'); if (!b) return;
  const it = all[b.dataset.i];
  $('viewer-name').textContent = frame.title = it.name[L];
  frame.classList.remove('ready'); frame.src = it.src; viewer.showModal();
  if (it.music) { audio.src = it.music; audio.volume = .55; audio.play().catch(tell); }
});
frame.addEventListener('load', () => { if (frame.getAttribute('src')) frame.classList.add('ready'); });
audio.addEventListener('play', tell); audio.addEventListener('pause', tell);
$('viewer-close').addEventListener('click', () => viewer.close());
viewer.addEventListener('click', e => { if (e.target === viewer) viewer.close(); });
viewer.addEventListener('close', () => { audio.pause(); audio.removeAttribute('src'); frame.removeAttribute('src'); frame.classList.remove('ready'); });
addEventListener('message', e => {
  if (e.source !== frame.contentWindow || !viewer.open) return;
  const t = e.data?.type;
  if (t === 'wisal-close') viewer.close();
  else if (t === 'wisal-preview-ready') tell();
  else if (t === 'wisal-music-toggle' && audio.src) audio.paused ? audio.play().catch(tell) : audio.pause();
});

/* الظرف في البداية */
const env = $('envelope'), rig = env.querySelector('.envelope-parallax');
env.addEventListener('click', () => {
  const open = env.classList.contains('open');
  env.classList.toggle('open', !open); env.classList.toggle('closed', open);
  env.setAttribute('aria-expanded', String(!open));
});
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  let tick = false;
  addEventListener('scroll', () => { if (tick) return; tick = true; requestAnimationFrame(() => {
    const y = Math.min(1, scrollY / (innerHeight * .9));
    rig.style.setProperty('--drift', y * -31 + 'px'); rig.style.setProperty('--tilt', y * 7 + 'deg'); tick = false; }); }, { passive: true });
}

}

for(const card of document.querySelectorAll('.journey-card')){card.addEventListener('click',()=>{const open=card.classList.toggle('is-open');card.setAttribute('aria-expanded',String(open));});}


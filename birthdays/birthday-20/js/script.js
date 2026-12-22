const $ = id => document.getElementById(id);
const cover = $('cover'), openBtn = $('open'), envCard = $('envCard'), gift = $('gift'), heroCard = $('heroCard');
const hero = heroCard.closest('.hero'), song = $('song'), music = $('music');
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const part = name => cover.querySelector(name);
document.documentElement.classList.add('js');

/* ---------- Music ---------- */
song.volume = .6;
const musicState = on => { music.setAttribute('aria-pressed', String(on)); music.setAttribute('aria-label', on ? 'Pause music' : 'Play music'); };
song.addEventListener('pause', () => musicState(false));
song.addEventListener('playing', () => musicState(true));
const play = () => song.play().catch(() => musicState(false));
music.addEventListener('click', () => song.paused ? play() : song.pause());

/* ---------- Opening the envelope ---------- */
let running = [];
const move = (el, frames, duration, easing = 'cubic-bezier(.45,.05,.3,1)', delay = 0) => {
  const a = el.animate(frames, { duration, easing, delay, fill: 'both' });
  running.push(a);
  return a.finished;
};
async function openEnvelope() {
  if (cover.classList.contains('opening')) return;
  openBtn.disabled = true;
  play();
  await Promise.all([...cover.querySelectorAll('img')].map(i => i.decode().catch(() => {})));
  cover.classList.add('opening');
  if (reduced) return finish();
  const W = openBtn.offsetWidth;

  // the seal gives way and the envelope settles lower, making room for the card
  move(part('.env-closed'), [{ opacity: 1 }, { opacity: 0 }], 260, 'linear');
  move(part('.env-float'), [{ transform: 'translateY(0)' }, { transform: `translateY(${innerHeight * .15}px)` }], 2100, undefined, 150);
  move(part('.env-seal'), [{ transform: 'scale(1)' }, { transform: 'scale(1.07)', offset: .4 }, { transform: `translate(${W * .005}px,${W * .0595}px) scale(1)` }], 750, 'ease-in-out', 120);

  // the pink flap turns to 90 degrees, then its olive lining takes over
  await move(part('.env-flap-closed'), [{ transform: 'rotateX(0)', filter: 'drop-shadow(0 5px 5px #5a37344d) brightness(1)' }, { transform: 'rotateX(90deg)', filter: 'drop-shadow(0 16px 10px #5a373433) brightness(.86)' }], 620, 'cubic-bezier(.5,0,.9,.6)', 380);
  move(part('.env-flap-closed'), [{ opacity: 0 }, { opacity: 0 }], 1);
  await move(part('.env-flap-open'), [{ opacity: 1, transform: 'rotateX(-90deg)', filter: 'brightness(.78)' }, { transform: 'rotateX(5deg)', filter: 'brightness(1.02)', offset: .8 }, { opacity: 1, transform: 'rotateX(0)', filter: 'brightness(1)' }], 760, 'cubic-bezier(.15,.6,.35,1)');

  // the card slides up out of the pocket
  const rise = W * .8;
  await move(envCard, [{ transform: 'translateY(0)' }, { transform: `translateY(${-rise}px)` }], 1450, 'cubic-bezier(.35,0,.2,1)');

  // and travels to its place on the page
  part('.env-card-window').classList.add('free');
  document.body.classList.remove('closed');
  scrollTo({ top: 0, behavior: 'instant' });
  const a = envCard.getBoundingClientRect(), b = heroCard.getBoundingClientRect(), s = b.width / a.width;
  const dx = b.left + b.width / 2 - a.left - a.width / 2, dy = b.top + b.height / 2 - a.top - a.height / 2;
  for (const n of ['.env-inside', '.env-flap-open', '.env-pocket', '.env-seal'])
    move(part(n), [{ opacity: 1, translate: '0 0' }, { opacity: 0, translate: `0 ${innerHeight * .28}px` }], 850, 'cubic-bezier(.5,0,.8,.5)');
  await move(envCard, [{ transform: `translateY(${-rise}px)` }, { transform: `translate(${dx}px,${dy - rise}px) scale(${s})` }], 1150, 'cubic-bezier(.4,0,.15,1)');
  finish();
}
function finish() {
  document.body.classList.remove('closed');
  gift.inert = false;
  cover.style.display = 'none';
  hero.classList.add('arrived');
  watch();
}
openBtn.addEventListener('click', openEnvelope);

$('again').addEventListener('click', () => {
  song.pause(); song.currentTime = 0;
  scrollTo({ top: 0, behavior: 'instant' });
  running.forEach(a => a.cancel()); running = [];
  part('.env-card-window').classList.remove('free');
  cover.classList.remove('opening');
  cover.style.display = '';
  document.body.classList.add('closed');
  hero.classList.remove('arrived');
  document.querySelectorAll('.reveal.shown,.piece.shown').forEach(e => e.classList.remove('shown'));
  gift.inert = true; openBtn.disabled = false; openBtn.focus({ preventScroll: true });
});

/* ---------- Scroll reveals ---------- */
let io;
function watch() {
  io?.disconnect();
  io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('shown'); io.unobserve(e.target); } }), { threshold: .14 });
  document.querySelectorAll('.reveal,.piece').forEach(e => io.observe(e));
}

/* ---------- Look at a photograph up close ---------- */
const viewer = $('viewer');
document.querySelectorAll('.photo').forEach(p => p.addEventListener('click', () => {
  const words = document.createElement('span'); words.textContent = p.dataset.caption || '';
  viewer.querySelector('.viewer-photo').replaceChildren(p.querySelector('img').cloneNode(), words); viewer.showModal();
}));
viewer.addEventListener('click', () => viewer.close());

window.addEventListener('keydown',e=>{if(e.key==='Escape'&&!document.getElementById('viewer').open&&parent!==window)parent.postMessage({type:'wisal-birthday-close'},'*')});

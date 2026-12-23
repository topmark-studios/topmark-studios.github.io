const $ = s => document.querySelector(s), all = s => [...document.querySelectorAll(s)];
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
$('#yr').textContent = new Date().getFullYear();

/* smooth wheel scrolling (Lenis, MIT, darkroom.engineering); phones keep their own touch scrolling */
if (window.Lenis && !still) new Lenis({ autoRaf: true, anchors: true });

/* light or dark: the head script applies the saved choice before the page shows */
const root = document.documentElement, swap = $('#theme');
const themed = () => { swap.setAttribute('aria-pressed', root.dataset.theme === 'dark'); ink = getComputedStyle(root).getPropertyValue('--ink'); paint(); };
swap.onclick = () => { root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark'; try { localStorage.theme = root.dataset.theme; } catch {} themed(); };

/* the name, built out of code symbols; a few keep changing, and each flashes orange as it does */
const cv = $('#ascii'), cx = cv.getContext('2d'), SYM = '#%&$@{}[]=+*?<>01', sym = () => SYM[Math.random() * SYM.length | 0];
let cells = [], wide = 0, ink;
const paint = () => { cx.clearRect(0, 0, cv.width, cv.height); for (const p of cells) { cx.fillStyle = p.hot ? '#ff5a2e' : ink; cx.fillText(p.c, p.x, p.y); } };
const build = () => {
  const w = cv.parentElement.clientWidth; if (w === wide) return; wide = w;
  const face = s => `800 expanded ${s}px Archivo, "Arial Black", sans-serif`, m = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
  m.font = face(100); let b = m.measureText('Maaz'); const size = 100 * w / (b.actualBoundingBoxLeft + b.actualBoundingBoxRight);
  m.font = face(size); b = m.measureText('Maaz'); const h = Math.ceil(b.actualBoundingBoxAscent + b.actualBoundingBoxDescent);
  m.canvas.width = w; m.canvas.height = h; m.font = face(size); m.fillText('Maaz', b.actualBoundingBoxLeft, b.actualBoundingBoxAscent);
  const data = m.getImageData(0, 0, w, h).data, cw = w / (w < 500 ? 125 : 160), ch = cw * 1.5, dpr = devicePixelRatio || 1; cells = [];
  for (let y = 0; y < h; y += ch) for (let x = 0; x < w; x += cw) if (data[(Math.min(h - 1, y + ch / 2 | 0) * w + Math.min(w - 1, x + cw / 2 | 0)) * 4 + 3] > 110) cells.push({ x, y: y + ch * .82, c: sym() });
  cv.width = w * dpr; cv.height = (h + 4) * dpr; cv.style.height = h + 4 + 'px'; cx.setTransform(dpr, 0, 0, dpr, 0, 0); cx.font = `700 ${cw * 1.75}px Consolas, Menlo, monospace`; paint();
};
themed();
document.fonts.load('800 expanded 100px Archivo', 'Maz').catch(() => {}).then(() => { build(); addEventListener('resize', build); });
if (!still) setInterval(() => { if (document.hidden || scrollY > innerHeight) return; for (const p of cells) { p.hot = Math.random() < .025; if (p.hot) p.c = sym(); } paint(); }, 140);

/* clips play only while they're on screen; a click gives one its sound */
const seen = new IntersectionObserver(es => es.forEach(({ target: v, isIntersecting: on }) => on && (!still || !v.muted) ? v.play().catch(() => {}) : v.pause()));
all('video').forEach(v => { if (still) v.autoplay = false; seen.observe(v); });
const clips = all('.clip');
clips.forEach(b => b.onclick = () => {
  const loud = b.querySelector('video').muted;
  clips.forEach(o => { const v = o.querySelector('video'), on = o === b && loud; v.muted = !on; o.setAttribute('aria-pressed', on); o.querySelector('.snd b').textContent = on ? 'Mute' : 'Play with sound'; });
  if (loud) { const v = b.querySelector('video'); v.currentTime = 0; v.play(); }
});

/* arrows slide the row of work; each one goes away at its end */
const reel = $('#reel'), arrows = all('.go');
const ends = () => arrows.forEach(b => { b.disabled = b.dataset.go < 0 ? reel.scrollLeft < 4 : reel.scrollLeft > reel.scrollWidth - reel.clientWidth - 4; });
arrows.forEach(b => b.onclick = () => reel.scrollBy({ left: b.dataset.go * reel.clientWidth * .7, behavior: still ? 'auto' : 'smooth' }));
reel.addEventListener('scroll', ends, { passive: true }); addEventListener('resize', ends); addEventListener('load', ends); ends();

/* screenshots open full size */
const lb = $('#lb');
all('.shot').forEach(b => b.onclick = () => { const i = lb.querySelector('img'), from = b.querySelector('img'); i.src = from.src; i.alt = from.alt; lb.querySelector('p').textContent = b.dataset.cap; lb.showModal(); });
lb.onclick = e => { if (e.target === lb) lb.close(); };

/* RustClient's own rust, drawn the way the launcher draws it: it creeps down from the top, one cell at a time */
const rust = (c, w, h, depth, seed) => {
  const face = ['#d9652a', '#c9551f', '#c4501d', '#b9481a', '#ae4217']; let n = seed * 7919 + 11; const rnd = () => (n = n * 16807 % 2147483647) / 2147483647;
  c.width = w; c.height = h; const g = c.getContext('2d'), mid = depth * h; let d = mid;
  for (let x = 0; x < w; x++) { d = Math.min(mid + 3, Math.max(mid - 3, d + (rnd() - .5) * 3.2));
    for (let y = 0; y < h; y++) { const e = d - y;
      g.fillStyle = y === 0 && e > 0 ? '#ee8440' : e > 2.4 || e > 1.2 && rnd() >= .6 ? face[Math.min(4, Math.floor(rnd() * 3 + y / h * 2.2))] : e > 1.2 ? '#93380f' : e > 0 || e > -3 && rnd() < .1 ? '#6f2a11' : 'transparent';
      g.fillRect(x, y, 1, 1); } }
};
const edge = () => rust($('#edge'), Math.ceil(innerWidth / 6), 12, .55, 4); edge(); addEventListener('resize', edge);
const shots = all('#win img');
shots.forEach((img, i) => {
  const b = document.createElement('button'), c = document.createElement('canvas'), s = document.createElement('span');
  rust(c, 48, 14, .8, i + 5); s.textContent = img.dataset.v; b.append(c, s); b.setAttribute('aria-pressed', !i);
  b.onclick = () => { shots.forEach(o => { o.classList.toggle('on', o === img); o.alt = o === img ? `RustClient\u2019s Play page with ${img.dataset.v} picked` : ''; }); all('#bar button').forEach(o => o.setAttribute('aria-pressed', o === b)); };
  $('#bar').append(b);
});

/* the lagroute demo's frame grows to fit its page */
const f = $('.route iframe'); f.addEventListener('load', () => { const d = f.contentDocument; if (!d) return; const fit = () => { f.style.height = Math.max(620, d.documentElement.scrollHeight) + 'px'; }; new ResizeObserver(fit).observe(d.body); fit(); });

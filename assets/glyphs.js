// ponytail.dev-style touches: a faint symbol grid behind the page, the name drawn out of ASCII symbols
// (orange to blue, gently shimmering) and section headings that decode from symbols when they scroll in.
(() => {
  const SYM = '{}[]<>/\\*+=#$%&!?;:01~^|';
  const rnd = () => SYM[Math.random() * SYM.length | 0];
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // background grid of dim symbols (static: redrawn only on resize)
  const bg = document.getElementById('glyphs'), bx = bg.getContext('2d');
  function drawBg() { bg.width = innerWidth; bg.height = innerHeight; bx.fillStyle = '#efe8dc'; bx.font = '12px JetBrains Mono, monospace';
    for (let y = 14; y < bg.height; y += 18) for (let x = 0; x < bg.width; x += 14) if (Math.random() < .55) bx.fillText(rnd(), x, y); }
  drawBg(); addEventListener('resize', drawBg);

  // "Maaz." as ASCII: sample the shape on a hidden canvas, fill it with symbols, colour by x
  const cv = document.getElementById('ascii'), cx = cv.getContext('2d'); let cells = [];
  function build() { const w = Math.min(cv.parentElement.clientWidth, 760), h = Math.round(w * .42), dpr = devicePixelRatio || 1;
    cv.width = w * dpr; cv.height = h * dpr; cv.style.height = h + 'px'; cx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const m = document.createElement('canvas'); m.width = w; m.height = h; const mx = m.getContext('2d');
    mx.font = `800 ${h * .9}px Inter, "Arial Black", sans-serif`; /* heavy shape so the symbols read as letters */ const fit = Math.min(1, w * .98 / mx.measureText('Maaz.').width); if (fit < 1) mx.font = `800 ${h * .9 * fit}px Inter, "Arial Black", sans-serif`; mx.textBaseline = 'alphabetic'; mx.fillText('Maaz.', 0, h * .82);
    const data = mx.getImageData(0, 0, w, h).data, cw = Math.max(5, w / 115), ch = cw * 1.45; cells = [];
    for (let y = 0; y < h; y += ch) for (let x = 0; x < w; x += cw) if (data[((y + ch / 2 | 0) * w + (x + cw / 2 | 0)) * 4 + 3] > 90) cells.push({ x, y: y + ch * .8, c: rnd(), t: x / w });
    cx.font = `600 ${cw * 1.25}px JetBrains Mono, monospace`; paint(); }
  const mix = t => `rgb(${255 + (46 - 255) * t | 0},${90 + (125 - 90) * t | 0},${46 + (255 - 46) * t | 0})`; // #ff5a2e -> #2e7dff
  function paint() { cx.clearRect(0, 0, cv.width, cv.height); for (const p of cells) { cx.fillStyle = mix(p.t); cx.fillText(p.c, p.x, p.y); } }
  document.fonts.ready.then(build); addEventListener('resize', build);
  if (!still) setInterval(() => { for (let i = 0; i < cells.length * .04; i++) { const p = cells[Math.random() * cells.length | 0]; if (p) p.c = rnd(); } paint(); }, 90);

  // headings decode from symbols the first time they scroll into view
  const decode = el => { const nodes = []; const walk = n => n.nodeType === 3 ? nodes.push([n, n.textContent]) : n.childNodes.forEach(walk); walk(el);
    let f = 0; const total = 22, id = setInterval(() => { f++; for (const [n, txt] of nodes) n.textContent = [...txt].map((c, i) => c === ' ' || f / total > i / txt.length + .15 ? c : rnd()).join('');
      if (f >= total + 8) { clearInterval(id); for (const [n, txt] of nodes) n.textContent = txt; } }, 35); };
  if (!still) { const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { io.unobserve(e.target); decode(e.target); } }), { threshold: .4 });
    document.querySelectorAll('.head h2').forEach(h => io.observe(h)); }
})();

// Animated "how it works" demos for the two engines. Each demo types an idea, then steps through the pipeline;
// every step is a small SVG drawing whose CSS animations restart when it is shown. Click a step to jump to it.
(() => {
  const F = { bg: '#f3ede2', paper: '#fffaf1', ink: '#2a1c13', acc: '#ff5a2e', soft: '#d9cdb9', skin: '#f2c9a0' };
  const B = { bg: '#e9edf3', paper: '#ffffff', ink: '#111216', acc: '#2e7dff', soft: '#c5cdd9' };
  const svg = (bg, body) => `<svg viewBox="0 0 480 270" xmlns="http://www.w3.org/2000/svg" font-family="Inter, Segoe UI, sans-serif"><rect width="480" height="270" fill="${bg}"/>${body}</svg>`;
  const T = (x, y, s, o = {}) => `<text x="${x}" y="${y}" font-size="${o.size || 12}" font-weight="${o.w || 500}" fill="${o.fill || '#000'}" ${o.anchor ? `text-anchor="${o.anchor}"` : ''} ${o.mono ? 'font-family="Consolas, Courier New, monospace"' : ''} ${o.cls ? `class="${o.cls}" style="--d:${o.d || 0}s"` : ''}>${s}</text>`;
  const fade = (d, inner) => `<g class="fade" style="--d:${d}s">${inner}</g>`;
  // waveform: bars that pulse like speech
  const wave = (x0, x1, y, h, color, n, seed = 1) => { let s = ''; for (let i = 0; i < n; i++) { const r = Math.abs(Math.sin(i * 1.7 + seed) * Math.cos(i * 0.6 + seed * 2)); const bh = 6 + r * h; const x = x0 + i * (x1 - x0) / n;
    s += `<rect class="bar" style="--d:${(i % 7) * 0.09}s" x="${x.toFixed(1)}" y="${(y - bh / 2).toFixed(1)}" width="${((x1 - x0) / n * 0.55).toFixed(1)}" height="${bh.toFixed(1)}" rx="2" fill="${color}"/>`; } return s; };
  const check = (x, y, d, c = '#2f9e44', tick = '#fff') => `<g class="pop" style="--d:${d}s"><circle cx="${x}" cy="${y}" r="11" fill="${c}"/><path d="M${x - 5} ${y} l4 4 l7 -8" stroke="${tick}" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`;

  /* ---------- FlatReels: a paper cut-out character ---------- */
  const cutout = (x, y, shirt = F.acc, hat = true) => { const parts = (st, sw) => `
    <rect x="${x - 13}" y="${y - 34}" width="10" height="34" rx="4" fill="#3d4a6b" stroke="${st}" stroke-width="${sw}"/><rect x="${x + 3}" y="${y - 34}" width="10" height="34" rx="4" fill="#3d4a6b" stroke="${st}" stroke-width="${sw}"/>
    <rect x="${x - 20}" y="${y - 84}" width="40" height="54" rx="12" fill="${shirt}" stroke="${st}" stroke-width="${sw}"/>
    <circle cx="${x}" cy="${y - 108}" r="24" fill="${F.skin}" stroke="${st}" stroke-width="${sw}"/>
    ${hat ? `<rect x="${x - 17}" y="${y - 146}" width="34" height="18" rx="5" fill="#fff" stroke="${st}" stroke-width="${sw}"/>` : ''}`;
    return `${parts('#fff', 9)}${parts(F.ink, 3)}<circle cx="${x - 8}" cy="${y - 110}" r="2.6" fill="${F.ink}"/><circle cx="${x + 8}" cy="${y - 110}" r="2.6" fill="${F.ink}"/><path d="M${x - 7} ${y - 99} q7 6 14 0" stroke="${F.ink}" stroke-width="2.4" fill="none" stroke-linecap="round"/><circle cx="${x - 14}" cy="${y - 102}" r="4" fill="#f4a3a3" opacity=".7"/><circle cx="${x + 14}" cy="${y - 102}" r="4" fill="#f4a3a3" opacity=".7"/>`; };
  const miniSet = (x, y, w, h, i) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="#e8dcc6" stroke="${F.ink}" stroke-width="2"/><rect x="${x}" y="${y + h * .66}" width="${w}" height="${h * .34}" rx="0" fill="#cbb994"/><circle cx="${x + w * (.3 + (i % 3) * .2)}" cy="${y + h * .42}" r="${h * .1}" fill="${F.skin}" stroke="${F.ink}" stroke-width="1.6"/><rect x="${x + w * (.3 + (i % 3) * .2) - h * .09}" y="${y + h * .5}" width="${h * .18}" height="${h * .22}" rx="3" fill="${F.acc}" stroke="${F.ink}" stroke-width="1.6"/>`;

  const flat = { idea: 'A baker accidentally saves a town', steps: [
    { t: 'Script', d: 'An AI turns the idea into a narrated screenplay: scenes, lines and what every character does. A list of banned clichés keeps it sounding human.',
      s: svg(F.bg, `<rect x="80" y="16" width="320" height="238" rx="6" fill="${F.paper}" stroke="${F.ink}" stroke-width="3"/>
        ${fade(.1, T(104, 48, 'SCENE 1 · THE BAKERY · 5 A.M.', { size: 11.5, w: 700, fill: F.acc, mono: 1 }))}
        ${fade(.5, T(104, 74, 'NARRATOR', { size: 11, w: 700, fill: F.ink, mono: 1 }))}${fade(.8, T(104, 92, 'Nobody in town had ever tasted bread', { size: 12, fill: F.ink, mono: 1 }) + T(104, 108, "like Omar's. Not even Omar.", { size: 12, fill: F.ink, mono: 1 }))}
        ${fade(1.3, T(104, 140, 'SCENE 2 · THE FLOOD', { size: 11.5, w: 700, fill: F.acc, mono: 1 }))}
        ${fade(1.7, T(104, 166, 'OMAR', { size: 11, w: 700, fill: F.ink, mono: 1 }) + T(150, 166, '(panicking, lifts the tray)', { size: 11, fill: '#8a7865', mono: 1 }))}
        ${fade(2.1, T(104, 184, 'The river is in the kitchen!', { size: 12, fill: F.ink, mono: 1 }))}
        ${fade(2.5, T(104, 216, 'NARRATOR', { size: 11, w: 700, fill: F.ink, mono: 1 }) + T(104, 234, 'The only dry thing was the oven.', { size: 12, fill: F.ink, mono: 1 }))}`) },
    { t: 'Voice', d: 'The narration is recorded on the PC with a free neural voice. Each line is measured, and those timings drive when everything on screen happens.',
      s: svg(F.bg, `${T(240, 52, 'NARRATOR · recorded on this PC', { size: 12, w: 700, fill: F.ink, anchor: 'middle' })}
        <rect x="40" y="76" width="400" height="110" rx="10" fill="${F.paper}" stroke="${F.ink}" stroke-width="3"/>${wave(58, 422, 131, 70, F.ink, 46, 2)}
        <rect class="sweep" x="58" y="80" width="3" height="102" fill="${F.acc}"/>
        <rect x="40" y="200" width="400" height="40" rx="8" fill="${F.paper}" stroke="${F.soft}" stroke-width="2"/>
        ${T(240, 225, "Nobody in town had ever tasted bread like Omar's.", { size: 12.5, w: 600, fill: F.ink, anchor: 'middle' })}`) },
    { t: 'Animate', d: 'Paper cut-out characters walk, act and react on drawn sets while a virtual camera frames each moment, drawn with the 2D canvas at 24 frames a second.',
      s: svg('#e8dcc6', `<rect x="0" y="176" width="480" height="94" fill="#cbb994"/><rect x="40" y="40" width="88" height="72" rx="4" fill="#bfe0f2" stroke="${F.ink}" stroke-width="3"/><line x1="84" y1="40" x2="84" y2="112" stroke="${F.ink}" stroke-width="3"/>
        <rect x="300" y="118" width="150" height="66" rx="4" fill="#9c6b44" stroke="${F.ink}" stroke-width="3"/><ellipse cx="350" cy="112" rx="24" ry="10" fill="#e0a85a" stroke="${F.ink}" stroke-width="3"/><ellipse cx="404" cy="112" rx="20" ry="9" fill="#e0a85a" stroke="${F.ink}" stroke-width="3"/>
        <g class="walk">${cutout(230, 206)}</g>
        <rect class="cam" x="20" y="14" width="440" height="242" rx="6" fill="none" stroke="${F.acc}" stroke-width="3" stroke-dasharray="10 7"/>${T(30, 32, 'CAMERA', { size: 10, w: 700, fill: F.acc })}
        ${fade(1.4, `<rect x="118" y="222" width="244" height="32" rx="5" fill="${F.paper}" stroke="${F.ink}" stroke-width="3"/>${T(240, 243, 'The only dry thing was the oven.', { size: 13, w: 700, fill: F.ink, anchor: 'middle' })}`)}`) },
    { t: 'Check', d: 'Every frame is scanned so no character, prop or piece of furniture passes through another. Scenes with problems are restaged automatically.',
      s: svg(F.bg, `${[0, 1, 2, 3, 4, 5].map(i => { const x = 50 + (i % 3) * 132, y = 34 + Math.floor(i / 3) * 96; return miniSet(x, y, 116, 80, i) + check(x + 108, y + 8, .3 + i * .28); }).join('')}
        ${fade(2.1, `<rect x="140" y="230" width="200" height="28" rx="6" fill="${F.ink}"/>${T(240, 249, 'CLIPPING: none', { size: 13, w: 700, fill: '#fff', anchor: 'middle', mono: 1 })}`)}`) },
    { t: 'Render', d: 'Frames and soundtrack become an MP4, on this PC or on GitHub’s computers, with a title, description and tags ready to upload.',
      s: svg(F.bg, `<g class="strip">${Array.from({ length: 9 }, (_, i) => miniSet(i * 112 - 40, 36, 100, 74, i)).join('')}</g>
        <rect x="60" y="134" width="360" height="16" rx="8" fill="${F.paper}" stroke="${F.ink}" stroke-width="2.5"/><rect class="grow" x="62" y="136" width="356" height="12" rx="6" fill="${F.acc}"/>
        ${T(240, 172, '24 fps · drawn on GitHub or this PC', { size: 11.5, fill: '#7b6a5b', anchor: 'middle' })}
        ${fade(2.2, `<rect x="76" y="192" width="150" height="50" rx="8" fill="${F.paper}" stroke="${F.ink}" stroke-width="3"/>${T(151, 214, '▶ baker-saves-town', { size: 11.5, w: 700, fill: F.ink, anchor: 'middle' })}${T(151, 230, '.mp4 · 2:14', { size: 10.5, fill: '#7b6a5b', anchor: 'middle' })}`)}
        ${fade(2.5, `<rect x="254" y="192" width="150" height="50" rx="8" fill="${F.paper}" stroke="${F.ink}" stroke-width="3"/>${T(329, 214, 'Upload text', { size: 11.5, w: 700, fill: F.ink, anchor: 'middle' })}${T(329, 230, 'title · description · tags', { size: 10.5, fill: '#7b6a5b', anchor: 'middle' })}`)}`) },
  ] };

  /* ---------- BlockReels: isometric 3D room ---------- */
  const S = 15, OX = 240, OY = 70;
  const P = (x, y, z) => [OX + (x - y) * S, OY + (x + y) * S * .5 - z * S];
  const poly = (pts, fill, st = B.ink) => `<polygon points="${pts.map(p => p.map(n => n.toFixed(1)).join(',')).join(' ')}" fill="${fill}" stroke="${st}" stroke-width="1.6" stroke-linejoin="round"/>`;
  const cube = (x, y, z, w, d, h, top, left, right) => poly([P(x, y, z + h), P(x + w, y, z + h), P(x + w, y + d, z + h), P(x, y + d, z + h)], top)
    + poly([P(x, y + d, z), P(x + w, y + d, z), P(x + w, y + d, z + h), P(x, y + d, z + h)], left) + poly([P(x + w, y, z), P(x + w, y + d, z), P(x + w, y + d, z + h), P(x + w, y, z + h)], right);
  const room = () => poly([P(0, 0, 0), P(10, 0, 0), P(10, 10, 0), P(0, 10, 0)], '#d9b98f') + poly([P(0, 0, 0), P(0, 0, 6), P(10, 0, 6), P(10, 0, 0)], '#dfe7f2') + poly([P(0, 0, 0), P(0, 10, 0), P(0, 10, 6), P(0, 0, 6)], '#c9d5e6')
    + poly([P(6, 0, 0), P(6, 0, 3.6), P(7.8, 0, 3.6), P(7.8, 0, 0)], '#9c6b44') + cube(1.5, 6, 0, 3, 2, 1.6, '#b07a4f', '#8a5a36', '#9c6b44');
  // a blocky person drawn around (0,0) = feet, so it can be moved as a group
  const blocky = (shirt, hair = '#3b2a20') => { const q = (x, y, z) => { const [a, b] = P(x, y, z); const [c, d] = P(0, 0, 0); return [a - c, b - d]; };
    const pc = (x, y, z, w, d, h, t, l, r) => [[q(x, y, z + h), q(x + w, y, z + h), q(x + w, y + d, z + h), q(x, y + d, z + h)], t, [q(x, y + d, z), q(x + w, y + d, z), q(x + w, y + d, z + h), q(x, y + d, z + h)], l, [q(x + w, y, z), q(x + w, y + d, z), q(x + w, y + d, z + h), q(x + w, y, z + h)], r];
    const draw = c => poly(c[0], c[1]) + poly(c[2], c[3]) + poly(c[4], c[5]);
    return draw(pc(-.45, -.25, 0, .9, .5, 1.3, '#2b3550', '#1f2740', '#262f49')) + draw(pc(-.6, -.3, 1.3, 1.2, .6, 1.4, shirt, shirt, shirt)) + draw(pc(-.45, -.4, 2.7, .9, .8, .9, '#e9c39b', '#d9ae84', '#e2b88e'))
      + draw(pc(-.47, -.42, 3.45, .94, .84, .22, hair, hair, hair)); };
  const path = 'M' + [P(7, 1, 0), P(7, 4.5, 0), P(6.3, 6.3, 0), P(5.4, 6.9, 0)].map(p => p.join(' ')).join(' L');
  const rel = path.replace(/([\d.]+) ([\d.]+)/g, (_, a, b) => `${(+a - P(7, 1, 0)[0]).toFixed(1)} ${(+b - P(7, 1, 0)[1]).toFixed(1)}`);

  const block = { idea: 'Dad tries to cook dinner without a recipe', steps: [
    { t: 'Cast', d: 'The AI casts original blocky characters and writes the scene line by line, with an emotion and a gesture for every line.',
      s: svg(B.bg, `${[['Dad', '#2e7dff'], ['Maya', '#e64980'], ['Grandma', '#2f9e44']].map(([n, c], i) => fade(.15 + i * .25, `<rect x="${44 + i * 136}" y="22" width="120" height="44" rx="4" fill="#fff" stroke="${B.ink}" stroke-width="2"/><rect x="${56 + i * 136}" y="30" width="18" height="16" rx="2" fill="#e9c39b" stroke="${B.ink}" stroke-width="1.5"/><rect x="${54 + i * 136}" y="46" width="22" height="14" rx="2" fill="${c}" stroke="${B.ink}" stroke-width="1.5"/>${T(86 + i * 136, 50, n, { size: 13, w: 700, fill: B.ink })}`)).join('')}
        <rect x="44" y="82" width="392" height="170" rx="4" fill="#fff" stroke="${B.ink}" stroke-width="2"/>
        ${fade(1, T(64, 108, 'KITCHEN · EVENING', { size: 11, w: 700, fill: B.acc, mono: 1 }))}
        ${fade(1.4, T(64, 136, 'DAD', { size: 11.5, w: 700, fill: '#2e7dff', mono: 1 }) + T(130, 136, 'How hard can lasagna be?', { size: 12, fill: B.ink, mono: 1 }) + T(400, 136, 'proud', { size: 10, fill: '#8a93a6', anchor: 'end' }))}
        ${fade(1.9, T(64, 164, 'MAYA', { size: 11.5, w: 700, fill: '#e64980', mono: 1 }) + T(130, 164, 'Dad. The pan is on fire.', { size: 12, fill: B.ink, mono: 1 }) + T(400, 164, 'deadpan', { size: 10, fill: '#8a93a6', anchor: 'end' }))}
        ${fade(2.4, T(64, 192, 'GRANDMA', { size: 11.5, w: 700, fill: '#2f9e44', mono: 1 }) + T(130, 192, "I'll get the bucket.", { size: 12, fill: B.ink, mono: 1 }) + T(400, 192, 'calm', { size: 10, fill: '#8a93a6', anchor: 'end' }))}
        ${fade(2.8, T(64, 226, '→ Dad walks to the stove, Maya points', { size: 11, fill: '#5d6575', mono: 1 }))}`) },
    { t: 'Voices', d: 'Every character gets their own voice. Mouth movements are generated from the audio, so the lip-sync matches each word.',
      s: svg(B.bg, `${[['Dad', '#2e7dff', 2], ['Maya', '#e64980', 5], ['Grandma', '#2f9e44', 8]].map(([n, c, seed], i) => { const y = 58 + i * 74; return `<rect x="30" y="${y - 30}" width="420" height="60" rx="4" fill="#fff" stroke="${B.ink}" stroke-width="2"/>
        <rect x="44" y="${y - 18}" width="28" height="26" rx="3" fill="#e9c39b" stroke="${B.ink}" stroke-width="1.5"/><rect x="50" y="${y - 11}" width="4" height="5" rx="1" fill="${B.ink}"/><rect x="62" y="${y - 11}" width="4" height="5" rx="1" fill="${B.ink}"/><rect class="mouth" style="--d:${i * .15}s" x="52" y="${y - 2}" width="12" height="6" rx="2" fill="#7a2f2f"/>
        ${T(84, y + 5, n, { size: 12.5, w: 700, fill: c })}${wave(150, 436, y, 34, c, 40, seed)}`; }).join('')}`) },
    { t: '3D scene', d: 'A 3D set is built, characters find their way around furniture with A* pathfinding, and the camera keeps every face on screen. Built on three.js.',
      s: svg(B.bg, `${room()}<path d="${path}" fill="none" stroke="${B.acc}" stroke-width="3" stroke-dasharray="2 7" stroke-linecap="round" class="trail"/>
        <g transform="translate(${P(7, 1, 0).join(' ')})"><g>${blocky('#2e7dff')}<animateMotion dur="2.6s" begin="indefinite" fill="freeze" path="${rel}" calcMode="spline" keyTimes="0;1" keySplines=".4 0 .2 1"/></g></g>
        ${fade(.2, T(28, 30, 'A* path around the furniture', { size: 11, w: 600, fill: B.acc }))}<g transform="translate(430 34)"><rect x="-18" y="-11" width="30" height="22" rx="3" fill="${B.ink}"/><polygon points="12,-5 22,-10 22,10 12,5" fill="${B.ink}"/></g>${T(420, 62, 'camera', { size: 10, fill: '#5d6575', anchor: 'middle' })}`) },
    { t: 'Collisions', d: 'Bodies, props and furniture are checked for overlaps in every frame. If an arm goes through the table, that moment is restaged before rendering.',
      s: svg(B.bg, `${room()}<g transform="translate(${P(3.6, 5.6, 0).join(' ')})"><g class="shift">${blocky('#2e7dff')}</g></g>
        <g class="bad"><rect x="${P(3.6, 5.6, 0)[0] - 26}" y="${P(3.6, 5.6, 0)[1] - 70}" width="40" height="72" fill="none" stroke="#e03131" stroke-width="2.5" stroke-dasharray="6 4"/>${T(P(3.6, 5.6, 0)[0] + 22, P(3.6, 5.6, 0)[1] - 72, 'inside the table', { size: 11, w: 700, fill: '#e03131' })}</g>
        <g class="good">${check(P(3.6, 5.6, 0)[0] + 40, P(3.6, 5.6, 0)[1] - 76, 1.6, '#2f9e44')}${T(P(3.6, 5.6, 0)[0] + 56, P(3.6, 5.6, 0)[1] - 72, 'restaged', { size: 11, w: 700, fill: '#2f9e44' })}</g>
        ${fade(2.2, `<rect x="160" y="232" width="160" height="26" rx="4" fill="${B.ink}"/>${T(240, 250, 'CLIPPING: none', { size: 12.5, w: 700, fill: '#fff', anchor: 'middle', mono: 1 })}`)}`) },
    { t: 'Render', d: 'Lit with soft shadows and rendered into a vertical Short, on GitHub’s computers or this PC, with upload text ready.',
      s: svg(B.bg, `<g class="strip">${Array.from({ length: 9 }, (_, i) => `<rect x="${i * 80 - 30}" y="26" width="68" height="104" rx="3" fill="#dfe7f2" stroke="${B.ink}" stroke-width="2"/><rect x="${i * 80 - 30}" y="96" width="68" height="34" fill="#d9b98f" stroke="${B.ink}" stroke-width="2"/><rect x="${i * 80 - 6 + (i % 3) * 6}" y="70" width="14" height="12" fill="#e9c39b" stroke="${B.ink}" stroke-width="1.4"/><rect x="${i * 80 - 8 + (i % 3) * 6}" y="82" width="18" height="18" fill="${['#2e7dff', '#e64980', '#2f9e44'][i % 3]}" stroke="${B.ink}" stroke-width="1.4"/>`).join('')}</g>
        <rect x="60" y="148" width="360" height="16" rx="3" fill="#fff" stroke="${B.ink}" stroke-width="2.5"/><rect class="grow" x="62" y="150" width="356" height="12" rx="2" fill="${B.acc}"/>
        ${T(240, 184, '9:16 · 30 fps · drawn on GitHub or this PC', { size: 11.5, fill: '#5d6575', anchor: 'middle' })}
        ${fade(2.2, `<rect x="76" y="200" width="150" height="50" rx="4" fill="#fff" stroke="${B.ink}" stroke-width="2.5"/>${T(151, 222, '▶ dad-cooks-dinner', { size: 11.5, w: 700, fill: B.ink, anchor: 'middle' })}${T(151, 238, '.mp4 · 1:12', { size: 10.5, fill: '#5d6575', anchor: 'middle' })}`)}
        ${fade(2.5, `<rect x="254" y="200" width="150" height="50" rx="4" fill="#fff" stroke="${B.ink}" stroke-width="2.5"/>${T(329, 222, 'Upload text', { size: 11.5, w: 700, fill: B.ink, anchor: 'middle' })}${T(329, 238, 'title · description · tags', { size: 10.5, fill: '#5d6575', anchor: 'middle' })}`)}`) },
  ] };


  /* ---------- Reelwright: long video in, posted vertical clips out ---------- */
  const R = { bg: '#14121c', panel: '#1e1b29', line: '#2f2a44', ink: '#ece9f5', dim: '#8f88a8', acc: '#ffd43b', hot: '#f43f5e' };
  const face = (cx, cy, r) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#e9c39b"/><circle cx="${cx - r * .35}" cy="${cy - r * .1}" r="${r * .1}" fill="#222"/><circle cx="${cx + r * .35}" cy="${cy - r * .1}" r="${r * .1}" fill="#222"/><path d="M${cx - r * .35} ${cy + r * .3} q${r * .35} ${r * .35} ${r * .7} 0" stroke="#222" stroke-width="${r * .1}" fill="none" stroke-linecap="round"/>`;
  const game = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#243659"/><rect x="${x}" y="${y + h * .62}" width="${w}" height="${h * .38}" fill="#2f6b4f"/><rect x="${x + w * .18}" y="${y + h * .38}" width="${w * .1}" height="${h * .26}" fill="#f2b705"/><rect x="${x + w * .62}" y="${y + h * .3}" width="${w * .14}" height="${h * .34}" fill="#e64980"/><circle cx="${x + w * .82}" cy="${y + h * .18}" r="${h * .08}" fill="#fff6c2"/>`;
  const reel = { label: 'Link', idea: 'twitch.tv/somestreamer  (live)', steps: [
    { t: 'Paste', d: 'Paste a YouTube, Twitch or Kick link, upload a file, or point it at a stream while it is still live.',
      s: svg(R.bg, `<rect x="56" y="46" width="368" height="178" rx="14" fill="${R.panel}" stroke="${R.line}" stroke-width="2"/>
        ${T(240, 84, 'Paste a link, upload a file, or go live', { size: 13, w: 600, fill: R.dim, anchor: 'middle' })}
        <rect x="82" y="102" width="316" height="42" rx="10" fill="${R.bg}" stroke="${R.acc}" stroke-width="2"/>${fade(.2, T(100, 128, 'https://twitch.tv/somestreamer', { size: 13, fill: R.ink, mono: 1 }))}
        <g class="pulse"><rect x="340" y="113" width="46" height="20" rx="5" fill="${R.hot}"/>${T(363, 127, 'LIVE', { size: 11, w: 700, fill: '#fff', anchor: 'middle' })}</g>
        ${['YouTube', 'Twitch', 'Kick', 'Upload'].map((n, i) => fade(.6 + i * .2, `<rect x="${100 + i * 72}" y="164" width="64" height="26" rx="13" fill="none" stroke="${R.line}" stroke-width="2"/>${T(132 + i * 72, 181, n, { size: 11, w: 600, fill: R.dim, anchor: 'middle' })}`)).join('')}`) },
    { t: 'Transcribe', d: 'Every word is turned into text with Whisper, with timestamps, so the AI can read the whole stream.',
      s: svg(R.bg, `<rect x="30" y="26" width="420" height="64" rx="10" fill="${R.panel}"/>${wave(44, 436, 58, 40, R.acc, 52, 3)}
        ${[['01:12:08', "okay chat, last try, I promise"], ['01:12:15', 'no way. NO WAY he just did that'], ['01:12:19', "I'm actually shaking right now"], ['01:12:26', 'clip that, somebody clip that']].map(([ts, l], i) => fade(.3 + i * .45, `<rect x="30" y="${108 + i * 38}" width="420" height="30" rx="7" fill="${R.panel}"/>${T(44, 128 + i * 38, ts, { size: 11.5, fill: R.acc, mono: 1 })}${T(118, 128 + i * 38, l, { size: 12.5, fill: R.ink })}`)).join('')}`) },
    { t: 'Find moments', d: 'AI reads the transcript, picks the funniest and most exciting parts and scores each clip. When the live chat goes wild, that moment gets clipped too.',
      s: svg(R.bg, `${T(30, 34, 'chat activity', { size: 11, w: 600, fill: R.dim })}
        <polyline class="draw" points="30,140 70,132 110,136 150,128 190,134 222,120 238,58 256,112 290,126 330,130 352,96 368,128 410,134 450,130" fill="none" stroke="${R.hot}" stroke-width="2.5" stroke-linejoin="round"/>
        <rect x="30" y="172" width="420" height="20" rx="10" fill="${R.panel}"/>${T(30, 214, '0:00', { size: 10.5, fill: R.dim, mono: 1 })}${T(450, 214, '3:42:10', { size: 10.5, fill: R.dim, mono: 1, anchor: 'end' })}
        ${[[222, 34, 94, .6], [338, 30, 88, 1], [96, 26, 81, 1.4]].map(([x, w, sc, d]) => `<g class="pop" style="--d:${d}s"><rect x="${x}" y="170" width="${w}" height="24" rx="6" fill="${R.acc}"/><rect x="${x + w / 2 - 20}" y="226" width="40" height="24" rx="12" fill="${R.panel}" stroke="${R.acc}" stroke-width="2"/>${T(x + w / 2, 242, String(sc), { size: 12, w: 700, fill: R.ink, anchor: 'middle' })}</g>`).join('')}`) },
    { t: 'Make clips', d: 'Each moment is cut vertical: the speaker\u2019s face is followed or split above the gameplay, every word is captioned, silences are cut and loud moments zoom in.',
      s: svg(R.bg, `<g>${game(30, 74, 200, 112)}<rect x="168" y="140" width="56" height="40" rx="4" fill="#3a3550" stroke="#fff" stroke-width="1.5"/>${face(196, 160, 13)}</g>${T(130, 206, 'stream · 16:9', { size: 11, fill: R.dim, anchor: 'middle' })}
        <path d="M246 130 h28 m-8 -8 l8 8 l-8 8" stroke="${R.acc}" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
        <g class="fade" style="--d:.3s"><rect x="296" y="14" width="134" height="238" rx="14" fill="#000" stroke="${R.line}" stroke-width="2"/>
          <rect x="304" y="24" width="118" height="104" rx="6" fill="#3a3550"/>${face(363, 76, 30)}${game(304, 134, 118, 110)}</g>
        ${fade(.9, `<rect x="306" y="118" width="114" height="26" rx="6" fill="rgba(0,0,0,.75)"/>${T(334, 136, 'NO', { size: 13, w: 800, fill: '#fff', anchor: 'middle' })}${T(372, 136, 'WAY', { size: 13, w: 800, fill: '#f2b705', anchor: 'middle' })}${T(400, 136, '😱', { size: 12, anchor: 'middle' })}`)}
        ${fade(1.4, `<rect x="40" y="222" width="104" height="24" rx="12" fill="${R.panel}"/>${T(92, 238, 'silences cut', { size: 10.5, w: 600, fill: R.ink, anchor: 'middle' })}`)}${fade(1.7, `<rect x="152" y="222" width="118" height="24" rx="12" fill="${R.panel}"/>${T(211, 238, 'zoom on loud bits', { size: 10.5, w: 600, fill: R.ink, anchor: 'middle' })}`)}`) },
    { t: 'Post', d: 'Connect YouTube, TikTok or Instagram and it posts now, on a schedule, or fully on autopilot, with captions and hashtags it writes itself.',
      s: svg(R.bg, `${[['YouTube Shorts', 'Posted now'], ['TikTok', 'Today 6:00 pm'], ['Reels', 'Autopilot']].map(([n, w], i) => { const x = 60 + i * 130; return fade(.15 + i * .3, `<rect x="${x}" y="22" width="100" height="168" rx="12" fill="#000" stroke="${R.line}" stroke-width="2"/><rect x="${x + 6}" y="30" width="88" height="70" rx="5" fill="#3a3550"/>${face(x + 50, 64, 20)}${game(x + 6, 104, 88, 78)}
          ${T(x + 50, 212, n, { size: 12, w: 700, fill: R.ink, anchor: 'middle' })}${T(x + 50, 230, w, { size: 11, fill: R.dim, anchor: 'middle' })}`) + check(x + 92, 28, .6 + i * .3, R.acc, '#14121c'); }).join('')}
        ${fade(1.6, T(240, 258, '#clips #gaming #highlights  ·  captions written for each platform', { size: 11, fill: R.dim, anchor: 'middle' }))}`) },
  ] };

  const DEMOS = { flat, block, reel };
  for (const el of document.querySelectorAll('.demo[data-demo]')) {
    const D = DEMOS[el.dataset.demo]; const stage = el.querySelector('.dm-stage'), desc = el.querySelector('.dm-desc'), rail = el.querySelector('.dm-steps'), typed = el.querySelector('.typed');
    el.querySelector('.lab').textContent = D.label || 'Idea'; rail.innerHTML = D.steps.map((s, i) => `<button data-i="${i}"><span>0${i + 1}</span>${s.t}<i></i></button>`).join('');
    let cur = -1, timer = null, started = false;
    const show = i => { cur = i; stage.innerHTML = D.steps[i].s; desc.textContent = D.steps[i].d; stage.querySelectorAll('animateMotion').forEach(a => { try { a.beginElement(); } catch {} });
      rail.querySelectorAll('button').forEach((b, k) => { b.classList.toggle('on', k === i); b.classList.toggle('done', k < i); }); };
    const auto = () => { clearTimeout(timer); timer = setTimeout(() => { show((cur + 1) % D.steps.length); auto(); }, 4200); };
    rail.onclick = e => { const b = e.target.closest('button'); if (!b) return; started = true; typed.textContent = D.idea; show(+b.dataset.i); auto(); };
    const start = () => { if (started) return; started = true; let n = 0; const go = () => { typed.textContent = D.idea.slice(0, ++n); if (n < D.idea.length) setTimeout(go, 38); else setTimeout(() => { show(0); auto(); }, 500); }; go(); };
    desc.textContent = D.steps[0].d; stage.innerHTML = D.steps[0].s; // never an empty box, even before it starts
    rail.querySelector('button').classList.add('on');
    // start as soon as any part is on screen (and anyway after a moment, in case the browser never reports it)
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && start()), { threshold: 0.05 }); io.observe(el);
    setTimeout(() => { const r = el.getBoundingClientRect(); if (r.top < innerHeight && r.bottom > 0) start(); }, 1200);
    addEventListener('scroll', () => { if (!started) { const r = el.getBoundingClientRect(); if (r.top < innerHeight && r.bottom > 0) start(); } }, { passive: true });
  }
})();

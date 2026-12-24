// The collage maker: layouts with lines you can move, one look for all photos, text anywhere, stickers and drawing.
{
  const h = 1 / 2, box = (x, y, w, hh, more) => ({ x, y, w, h: hh, ...more }), POLY = (p) => ({ poly: p });
  const rows = (n) => { const a = Math.ceil(n / 2); return n < 4 ? [n] : [n - a, a]; };
  // Every shape for 2 to 6 photos, in parts of the room there is.
  const MORE = {
    slant: ['Slanted', (n) => rows(n).flatMap((c, r, all) => Array.from({ length: c }, (_, i) => { const y = r / all.length, H = 1 / all.length, s = 0.09 * (r % 2 ? -1 : 1), L = i / c, Rr = (i + 1) / c, a = i ? s : 0, b = i < c - 1 ? s : 0; return box(L - Math.abs(a), y, Rr - L + Math.abs(a) + Math.abs(b), H, POLY([[L + a, y], [Rr + b, y], [Rr - b, y + H], [L - a, y + H]])); }))],
    middle: ['Centerpiece', (n) => { const L = n === 2 ? [[0, 0, 1, 1]] : LAYOUTS[n - 1]?.[0] || [[0, 0, h, 1], [h, 0, h, 1]]; return [...L.map((r) => box(...r)), box(0.28, 0.28, 0.44, 0.44, { round: true, rim: true })]; }],
    steps: ['Steps', (n) => { const c = n < 5 ? 2 : 3, per = Array.from({ length: c }, (_, i) => Math.floor((n + c - 1 - i) / c)); return per.flatMap((k, i) => { const low = i % 2 ? 0.1 : 0, H = 0.9 / k; return Array.from({ length: k }, (_, j) => box(i / c, low + j * H, 1 / c, H)); }); }],
    strip: ['Big and strip', (n) => [box(0, 0, 1, 0.74), ...Array.from({ length: n - 1 }, (_, i) => box(i / (n - 1), 0.74, 1 / (n - 1), 0.26))]],
    prints: ['Prints', (n) => { const c = n < 3 ? 1 : 2, r = Math.ceil(n / c), k = 0.94; return Array.from({ length: n }, (_, i) => { const R = Math.floor(i / c), last = R === r - 1 && n % c ? 0.25 : 0; return box((i % c) / c + last + (1 - k) / c / 2, R / r + (1 - k) / r / 2, k / c, k / r, { turn: [-5, 4, 3, -4, -3, 5][i], paper: true }); }); }],
    rounds: ['Bubbles', (n) => [[[0.02, 0.05, 0.6], [0.45, 0.5, 0.5]], [[0, 0.02, 0.58], [0.52, 0.3, 0.46], [0.08, 0.58, 0.5]], [[0, 0, 0.55], [0.54, 0.12, 0.44], [0.02, 0.5, 0.4], [0.42, 0.52, 0.54]], [[0, 0, 0.52], [0.53, 0.04, 0.42], [0.3, 0.36, 0.38], [0, 0.6, 0.42], [0.5, 0.62, 0.46]], [[0, 0, 0.46], [0.5, 0, 0.36], [0.56, 0.3, 0.42], [0.1, 0.38, 0.4], [0, 0.7, 0.36], [0.44, 0.64, 0.44]]][n - 2].map(([x, y, s]) => box(x, y, s, s, { round: true, even: true }))],
  };
  const PAPER = ['#ffffff', '#f3e3c8', '#17181b', '#27506b', '#b8443c', '#f6c9c4', '#c9d8bd'], cuts = (v, o) => o[Math.round(v * 100)] ?? v;
  const count = 9, NAMES = ['Grid 1', 'Grid 2', 'Grid 3', ...Object.values(MORE).map(([n]) => n)];
  const frames = (lay, n, C = { x: {}, y: {} }) => lay < 3
    ? LAYOUTS[n][lay % LAYOUTS[n].length].map(([x, y, w, hh]) => { const a = cuts(x, C.x), b = cuts(y, C.y); return box(a, b, cuts(x + w, C.x) - a, cuts(y + hh, C.y) - b, { grid: true }); })
    : Object.values(MORE)[lay - 3][1](n);
  // The lines between photos of a grid. One line moves every edge that stands on it.
  const lines = (lay, n) => {
    if (lay > 2) return []; const out = new Map();
    for (const [x, y, w, hh] of LAYOUTS[n][lay % LAYOUTS[n].length]) for (const [a, v, s, e] of [['x', x, y, y + hh], ['y', y, x, x + w]]) { if (v < 0.02) continue; const id = a + Math.round(v * 100), o = out.get(id) || { a, v, s: 1, e: 0 }; o.s = Math.min(o.s, s); o.e = Math.max(o.e, e); out.set(id, o); }
    return [...out.values()];
  };
  const icon = (lay, n) => `<svg viewBox="0 0 80 100" aria-hidden="true">${frames(lay, n).map((f) => { const g = 2; if (f.poly) return `<polygon points="${f.poly.map(([x, y]) => `${3 + x * 74},${3 + y * 94}`).join(' ')}" fill="#aeb2bd" stroke="#1d1f24" stroke-width="3"/>`; const s = f.even ? 74 : 0; return f.round ? `<ellipse cx="${3 + (f.x + f.w / 2) * 74}" cy="${3 + (f.y + f.h / 2) * 94}" rx="${f.w * 37 - 1}" ry="${s ? f.w * 37 - 1 : f.w * 37 - 1}" fill="#aeb2bd" stroke="#1d1f24" stroke-width="${f.rim ? 5 : 0}"/>` : `<rect x="${3 + f.x * 74 + g}" y="${3 + f.y * 94 + g}" width="${f.w * 74 - 2 * g}" height="${f.h * 94 - 2 * g}" rx="3" fill="#aeb2bd" transform="rotate(${f.turn || 0} ${3 + (f.x + f.w / 2) * 74} ${3 + (f.y + f.h / 2) * 94})"/>`; }).join('')}</svg>`;

  window.Collage = (dev, view, panel, { picked, opt, fit, R }) => {
    const ST = Object.assign({}, ...Object.values(STICKERS)), D = opt.design ||= { cuts: { x: {}, y: {} }, look: 'none', lookAmt: 100, text: opt.title ? { t: opt.title, f: 'system', w: 62, c: '', at: 'below', p: [0.5, 0.9] } : null, stk: [], marks: [] };
    D.cuts = { x: {}, y: {} }; if (opt.lay >= count) opt.lay = 0;
    const pics = {}, done = new Map(); let tab = 'layout', hot = -1, sel = -1, alive = true, raf = 0, W = 1, H = 1, past = [], shelf = 'Emoji', onText = false;
    const snap = () => JSON.stringify({ opt: { ...opt, design: D }, picked }); let last = snap();
    const keep = () => { const s = snap(); if (s !== last) { past.push(last); last = s; } undo.disabled = !past.length; };
    const back = () => { const s = past.pop(); if (!s) return; last = s; const o = JSON.parse(s); Object.assign(opt, o.opt, { design: D }); Object.assign(D, o.opt.design); picked.splice(0, 9, ...o.picked); Markup.S.sel = sel = hot = -1; all(); };
    const undo = document.createElement('button'); undo.className = 'ib'; undo.setAttribute('aria-label', 'Undo'); undo.innerHTML = I.undo; undo.onclick = back; undo.disabled = true; $('.bar .sp', dev).after(undo);
    const ink = () => (opt.bg === '#17181b' || opt.bg === '#27506b' || opt.bg === '#b8443c' ? '#ffffff' : '#1b1c20');
    const band = () => (D.text && D.text.at !== 'free' ? Math.max(0.07 * H, D.text.w / 1000 * W * 1.7) : 0), top = () => (D.text?.at === 'above' ? band() : 0);
    const pad = () => opt.gap * W / 420, room = () => ({ x: pad() / 2, y: pad() / 2 + top(), w: W - pad(), h: H - pad() - band() });
    const place = (f) => { const r = room(), g = pad() / 2; if (f.even) { const s = f.w * Math.min(r.w, r.h / 1.16); return { x: r.x + (r.w - Math.min(r.w, r.h / 1.16)) / 2 + f.x * Math.min(r.w, r.h / 1.16), y: r.y + f.y * r.h, w: s, h: s }; } if (f.rim) { const s = Math.min(f.w * r.w, f.h * r.h) * 1.1; return { x: r.x + (r.w - s) / 2, y: r.y + (r.h - s) / 2, w: s, h: s }; } if (f.poly) return { x: r.x + f.x * r.w, y: r.y + f.y * r.h, w: f.w * r.w, h: f.h * r.h }; return { x: r.x + f.x * r.w + g, y: r.y + f.y * r.h + g, w: f.w * r.w - 2 * g, h: f.h * r.h - 2 * g }; };
    const tile = (k, ar, w) => { const id = [k, ar.toFixed(3), Math.round(w), D.look, D.lookAmt].join(); if (!done.has(id)) { if (done.size > 60) done.clear(); const c = document.createElement('canvas'); Engine.draw(c, pics[k], { ...Engine.blank(), aspect: 'free', free: ar, cy: 0.44, look: D.look, lookAmt: D.lookAmt }, Math.max(2, Math.round(w)), 0.6); done.set(id, c); } return done.get(id); };
    const textAt = () => { const t = D.text, b = band(); return t.at === 'free' ? [t.p[0] * W, t.p[1] * H] : [W / 2, t.at === 'above' ? b * 0.56 : H - b * 0.56]; };
    const paint = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => { if (alive) render(); }); };
    const render = () => {
      const cv = $('.cpage>canvas', view); if (!cv || picked.some((k) => !pics[k])) return; const d = Math.min(2, devicePixelRatio || 1); cv.width = W * d; cv.height = H * d; const c = cv.getContext('2d'); c.scale(d, d); c.fillStyle = opt.bg; c.fillRect(0, 0, W, H);
      frames(opt.lay, picked.length, D.cuts).forEach((f, i) => {
        const b = place(f), r = room(); c.save();
        if (f.turn) { c.translate(b.x + b.w / 2, b.y + b.h / 2); c.rotate(f.turn * Math.PI / 180); c.translate(-b.x - b.w / 2, -b.y - b.h / 2); }
        if (f.paper) { const s = Math.min(b.w, b.h / 1.16), e = s * 0.05; b.x += (b.w - s) / 2; b.y += (b.h - s * 1.12) / 2; c.shadowColor = '#0005'; c.shadowBlur = 12; c.shadowOffsetY = 3; c.fillStyle = '#fff'; c.fillRect(b.x, b.y, s, s * 1.12); c.shadowColor = '#0000'; b.x += e; b.y += e; b.w = b.h = s - 2 * e; }
        if (f.rim) { c.fillStyle = opt.bg; c.beginPath(); c.arc(b.x + b.w / 2, b.y + b.h / 2, b.w / 2 + Math.max(4, pad()), 0, 7); c.fill(); }
        c.beginPath(); if (f.poly) f.poly.forEach(([x, y], j, P4) => { const cx = P4.reduce((s, p) => s + p[0], 0) / 4, g = pad() / 2; c.lineTo(r.x + x * r.w + (x < cx ? g : -g), r.y + y * r.h + (j < 2 ? g : -g)); }); else if (f.round) c.ellipse(b.x + b.w / 2, b.y + b.h / 2, b.w / 2, b.h / 2, 0, 0, 7); else c.roundRect(b.x, b.y, Math.max(1, b.w), Math.max(1, b.h), f.paper ? 0 : opt.round); c.closePath(); c.clip();
        c.drawImage(tile(picked[i], b.w / b.h, b.w * d), b.x, b.y, b.w, b.h); c.restore();
      });
      if (D.text) { const [x, y] = textAt(); Markup.draw(c, [{ t: 'text', text: D.text.t, f: D.text.f, w: D.text.w, c: D.text.c || (D.text.at === 'free' ? '#ffffff' : ink()), o: 100, fill: D.text.fill, p: [[0, 0]] }], () => [x, y], W / 1000); }
      Markup.draw(c, D.marks, (x, y) => [x * W, y * H], W / 1000);
    };
    const on = { marks: () => D.marks, to: (x, y) => [x * W, y * H], from: (x, y) => [x / W, y / H], ratio: () => W / H, unit: () => W / 1000, paint, commit: keep, refresh: () => all(), panel: () => { const e = $('.inks', panel); if (e) Markup.panel(e, on, dev); }, touch: () => attach(), hands: () => {} };
    const attach = () => { const p = $('.cpage', view); $('.inkpad', p)?.remove(); on.hands = () => {}; if (tab === 'draw') on.hands = Markup.attach(p, on).hands; };
    const stickers = () => {
      const p = $('.cpage', view); $$('.stk', p).forEach((e) => e.remove());
      D.stk.forEach((k, i) => {
        const el = document.createElement('div'); el.className = 'stk' + (i === sel ? ' on' : ''); el.innerHTML = (k.emoji ? `<svg viewBox="0 0 100 100"><text x="50" y="82" text-anchor="middle" font-size="84">${k.emoji}</text></svg>` : stickerArt(k.id)) + `<button class="x" aria-label="Remove">${I.x}</button><div class="h" title="Resize and turn">${I.size}</div>`;
        const put = () => Object.assign(el.style, { left: k.x * 100 + '%', top: k.y * 100 + '%', width: k.w * 100 + '%', transform: `translate(-50%,-50%) rotate(${k.r}deg)` }); put(); p.append(el);
        drag(el, { start: (e) => { if (e.target.closest('.h,.x')) return false; e.stopPropagation(); if (sel !== i) { sel = i; $$('.stk', p).forEach((o, j) => o.classList.toggle('on', i === j)); } return [k.x, k.y]; }, move: (dx, dy, o) => { k.x = clamp(o[0] + dx / W, 0, 1); k.y = clamp(o[1] + dy / H, 0, 1); put(); }, end: keep });
        drag($('.h', el), { start: (e) => { e.stopPropagation(); const b = p.getBoundingClientRect(), cx = b.left + k.x * W, cy = b.top + k.y * H; return { cx, cy, w: k.w, r: k.r, d: Math.hypot(e.clientX - cx, e.clientY - cy), a: Math.atan2(e.clientY - cy, e.clientX - cx) }; }, move: (_, __, o, e) => { k.w = clamp(o.w * Math.hypot(e.clientX - o.cx, e.clientY - o.cy) / o.d, 0.05, 1.2); k.r = o.r + (Math.atan2(e.clientY - o.cy, e.clientX - o.cx) - o.a) * 57.3; if (Math.abs(k.r) < 4) k.r = 0; put(); }, end: keep });
        $('.x', el).onclick = () => { D.stk.splice(i, 1); sel = -1; keep(); stickers(); };
      });
    };
    const over = () => {
      const p = $('.cpage', view); $$('.ct,.cutl,.ctext', p).forEach((e) => e.remove());
      if (tab === 'layout') {
        frames(opt.lay, picked.length, D.cuts).forEach((f, i) => { const b = place(f), e = document.createElement('button'); e.className = 'ct' + (hot === i ? ' on' : ''); e.setAttribute('aria-label', `Photo ${i + 1}`); Object.assign(e.style, { left: b.x + 'px', top: b.y + 'px', width: b.w + 'px', height: b.h + 'px', borderRadius: f.round ? '50%' : opt.round + 'px' }); e.onclick = () => { if (hot < 0) hot = i; else { [picked[hot], picked[i]] = [picked[i], picked[hot]]; hot = -1; keep(); } paint(); over(); }; p.append(e); });
        const L = lines(opt.lay, picked.length); L.forEach((l) => {
          const C = D.cuts[l.a], id = Math.round(l.v * 100), val = () => C[id] ?? l.v, o = l.a === 'x' ? 'y' : 'x', r = room(), e = document.createElement('div'); e.className = 'cutl ' + l.a; e.setAttribute('role', 'slider'); e.setAttribute('aria-label', 'Move this line'); e.tabIndex = 0;
          const put = () => { const s = cuts(l.s, D.cuts[o]), z = cuts(l.e, D.cuts[o]); Object.assign(e.style, l.a === 'x' ? { left: r.x + val() * r.w + 'px', top: r.y + s * r.h + 'px', height: (z - s) * r.h + 'px' } : { top: r.y + val() * r.h + 'px', left: r.x + s * r.w + 'px', width: (z - s) * r.w + 'px' }); };
          const near = L.filter((q) => q.a === l.a && q !== l).map((q) => D.cuts[l.a][Math.round(q.v * 100)] ?? q.v), lo = () => Math.max(0, ...near.filter((v) => v < val())) + 0.13, hi = () => Math.min(1, ...near.filter((v) => v > val())) - 0.13;
          put(); p.append(e); drag(e, { start: (v) => { v.stopPropagation(); return [val(), lo(), hi()]; }, move: (dx, dy, s) => { let v = clamp(s[0] + (l.a === 'x' ? dx / r.w : dy / r.h), s[1], s[2]); if (Math.abs(v - l.v) < 0.015) v = l.v; C[id] = v; put(); paint(); }, end: () => { keep(); over(); } });
          e.onkeydown = (v) => { const s = { ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1 }[v.key]; if (s) { v.preventDefault(); C[id] = clamp(val() + s * 0.02, lo(), hi()); put(); keep(); paint(); } };
        });
      }
      if (D.text && (tab === 'text' || tab === 'layout')) {
        const e = document.createElement('div'), c = document.createElement('canvas').getContext('2d'), put = () => { c.font = Markup.fontOf(D.text.f, D.text.w / 1000 * W); const w = c.measureText(D.text.t).width, hh = D.text.w / 1000 * W * 1.2, [x, y] = textAt(); Object.assign(e.style, { left: x - w / 2 - 6 + 'px', top: y - hh / 2 - 4 + 'px', width: w + 12 + 'px', height: hh + 8 + 'px' }); };
        e.className = 'ctext' + (tab === 'text' ? ' on' : ''); put(); p.append(e); e.title = 'Drag it anywhere'; let was;
        drag(e, { start: (v) => { v.stopPropagation(); const [x, y] = textAt(); return [x / W, y / H]; }, move: (dx, dy, s) => { was = D.text.at; D.text.at = 'free'; D.text.p = [clamp(s[0] + dx / W, 0.03, 0.97), clamp(s[1] + dy / H, 0.03, 0.97)]; if (Math.abs(D.text.p[0] - 0.5) < 0.015) D.text.p[0] = 0.5; put(); paint(); }, end: (far) => { if (far) { keep(); if (tab === 'text') sheet(); over(); } }, tap: () => { if (tab !== 'text') { tab = 'text'; sheet(); over(); } } });
      }
    };
    const chip = (isOn, a, l) => `<button class="chip${isOn ? ' on' : ''}" aria-pressed="${!!isOn}" ${a}>${l}</button>`, range = (id, l, a, b, v) => `<label class="mr"><span>${l}</span><input type="range" min="${a}" max="${b}" value="${v}" data-r="${id}"></label>`;
    const colors = (list, now, any) => `${list.map((c) => `<button class="sw${now === c ? ' on' : ''}" style="background:${c}" data-c="${c}" aria-label="Color ${c}"></button>`).join('')}<label class="sw any${list.includes(now) ? '' : ' on'}" title="Any color"><input type="color" value="${/^#.{6}$/.test(now) ? now : '#ffffff'}" aria-label="Any color"></label>`;
    const PANES = {
      layout: () => `<div class="clays">${NAMES.map((n, i) => `<button class="${i === opt.lay ? 'on' : ''}" data-l="${i}" aria-label="${n}" title="${n}">${icon(i, picked.length)}</button>`).join('')}</div><p class="mut mid2">${opt.lay < 3 ? 'Pull a line between photos to change their size. Tap two photos to swap them.' : 'Tap two photos to swap them.'}</p><div class="chips tight mid">${Object.keys(R).map((k) => chip(opt.shape === k, `data-sh="${k}"`, k)).join('')}</div>`,
      style: () => `<div class="looks">${Object.keys(Engine.LOOKS).map((k) => `<button class="look${D.look === k ? ' on' : ''}" data-lk="${k}"><canvas></canvas>${Engine.LOOKS[k][0]}</button>`).join('')}</div>${D.look === 'none' ? '' : range('lookAmt', 'Strength', 0, 100, D.lookAmt)}<div class="mcs">${colors(PAPER, opt.bg)}</div>${range('gap', 'Spacing', 0, 28, opt.gap)}${range('round', 'Corners', 0, 60, opt.round)}`,
      text: () => (D.text ? `<div class="row"><textarea rows="1" class="name" aria-label="Text on the page"></textarea><button class="chip" data-no>Remove</button></div><div class="chips tight mid">${[['below', 'Below'], ['above', 'Above'], ['free', 'On the photos']].map(([k, l]) => chip(D.text.at === k, `data-at="${k}"`, l)).join('')}</div>${range('w', 'Size', 24, 190, D.text.w)}<div class="chips tight mid">${Object.entries(Markup.FONTS).map(([k, [n, f]]) => `<button class="chip sm${D.text.f === k ? ' on' : ''}" data-f="${k}" style="font-family:${f}">${n}</button>`).join('')}</div><div class="mcs">${colors(['#1b1c20', '#ffffff', '#b8443c', '#27506b', '#d99a1c', '#2f7a4b'], D.text.c || ink())}${chip(D.text.fill, 'data-fill', 'Label')}</div>` : `<p class="mut mid2">A title, a date, a name.</p><div class="row" style="justify-content:center"><button class="pill pri" data-new>${I.plus} Add text</button></div>`),
      stickers: () => { const S = ['Emoji', ...Object.keys(STICKERS)], all = shelf === 'Emoji' ? Emoji.group('Smileys').slice(0, 60) : null; return `<div class="chips tight">${S.map((k) => `<button class="chip sm${shelf === k ? ' on' : ''}" data-shelf="${k}">${k}</button>`).join('')}</div>${all ? `<div class="emo"><div class="grid">${all.map((k) => `<button data-e="${k.e}" title="${k.n}">${k.e}</button>`).join('')}</div></div>` : `<div class="looks">${Object.entries(STICKERS[shelf]).map(([k, v]) => `<button class="look" data-s="${k}"><span class="pic">${stickerArt(k)}</span>${v.n}</button>`).join('')}</div>`}`; },
      draw: () => '<div class="inks"></div>',
    };
    const TABS = [['layout', 'Layout', 'album'], ['style', 'Style', 'looks'], ['text', 'Text', 'text'], ['stickers', 'Stickers', 'fun'], ['draw', 'Draw', 'mark']];
    const sheet = () => {
      const x = $('.clays', panel)?.scrollLeft; panel.innerHTML = `<div class="cp">${PANES[tab]()}</div><div class="tools">${TABS.map(([k, l, i]) => `<button class="${tab === k ? 'on' : ''}" data-tab="${k}">${I[i] || '<b style="font:700 20px Georgia">T</b>'}${l}</button>`).join('')}</div>`; if (x && tab === 'layout') $('.clays', panel).scrollLeft = x; $$('.tools svg', panel).forEach((v) => { v.style.width = v.style.height = '22px'; });
      const set = (f) => { f(); keep(); sheet(); size(); };
      $$('[data-tab]', panel).forEach((b) => b.onclick = () => { tab = b.dataset.tab; hot = sel = -1; Markup.S.sel = -1; all(); });
      $$('[data-l]', panel).forEach((b) => b.onclick = () => set(() => { opt.lay = +b.dataset.l; D.cuts = { x: {}, y: {} }; hot = -1; })); $$('[data-sh]', panel).forEach((b) => b.onclick = () => set(() => { opt.shape = b.dataset.sh; }));
      $$('[data-lk]', panel).forEach((b) => { Engine.draw($('canvas', b), pics[picked[0]], { ...Engine.blank(), aspect: 'square', look: b.dataset.lk }, 152); b.onclick = () => { const l = b.parentNode.scrollLeft; set(() => { D.look = b.dataset.lk; }); $('.looks', panel).scrollLeft = l; }; });
      const color = (c) => { if (tab === 'text') D.text.c = c; else opt.bg = c; paint(); }; $$('[data-c]', panel).forEach((b) => b.onclick = () => set(() => color(b.dataset.c))); const any = tab !== 'draw' && $('.any input', panel); if (any) { any.oninput = () => color(any.value); any.onchange = () => set(() => {}); }
      if (tab !== 'draw') $$('[data-r]', panel).forEach((r) => { r.oninput = () => { const k = r.dataset.r; (k === 'w' ? D.text : k === 'lookAmt' ? D : opt)[k] = +r.value; paint(); over(); }; r.onchange = keep; });
      const t = $('textarea', panel); if (t && tab === 'text') { t.value = D.text.t; t.oninput = () => { D.text.t = t.value || ' '; paint(); over(); }; t.onchange = keep; $('[data-no]', panel).onclick = () => set(() => { D.text = null; }); $('[data-fill]', panel).onclick = () => set(() => { D.text.fill = !D.text.fill; }); }
      $$('[data-at]', panel).forEach((b) => b.onclick = () => set(() => { if (b.dataset.at === 'free' && D.text.at !== 'free') D.text.p = [0.5, 0.5]; D.text.at = b.dataset.at; })); if (tab === 'text') $$('[data-f]', panel).forEach((b) => b.onclick = () => set(() => { D.text.f = b.dataset.f; }));
      const n = $('[data-new]', panel); if (n) n.onclick = () => set(() => { D.text = { t: 'Good days', f: 'system', w: 62, c: '', at: 'below', p: [0.5, 0.5] }; });
      $$('[data-shelf]', panel).forEach((b) => b.onclick = () => { shelf = b.dataset.shelf; sheet(); }); const drop = (k, w) => { const i = D.stk.length; D.stk.push({ ...k, x: 0.5 + (i % 3 - 1) * 0.12, y: 0.42 + (i % 4) * 0.07, w, r: 0 }); sel = i; keep(); stickers(); };
      $$('[data-e]', panel).forEach((b) => b.onclick = () => drop({ emoji: b.dataset.e }, 0.15)); $$('[data-s]', panel).forEach((b) => b.onclick = () => drop({ id: b.dataset.s }, ST[b.dataset.s].w));
      if (tab === 'draw') Markup.panel($('.inks', panel), on, dev);
    };
    const size = () => { [W, H] = fit(R[opt.shape] || 0.8); const p = $('.cpage', view); p.style.width = W + 'px'; p.style.height = H + 'px'; paint(); over(); stickers(); attach(); };
    const all = () => { sheet(); size(); undo.disabled = !past.length; };
    view.innerHTML = '<div class="cpage"><canvas></canvas></div>'; $('[data-a=shuffle]', dev).onclick = () => { picked.sort(() => Math.random() - 0.5); keep(); paint(); };
    view.addEventListener('pointerdown', (e) => { if (!e.target.closest('.stk') && sel >= 0) { sel = -1; stickers(); } });
    const watch = new ResizeObserver(() => { if (alive) size(); });
    Promise.all(picked.map(async (k) => { pics[k] = await Engine.load(P(k)); })).then(() => { if (!alive) return; all(); watch.observe(view); });
    return () => { alive = false; watch.disconnect(); cancelAnimationFrame(raf); };
  };
}

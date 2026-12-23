{
  const LABEL = { exposure: 'Exposure', contrast: 'Contrast', highlights: 'Highlights', shadows: 'Shadows', warmth: 'Warmth', tint: 'Tint', saturation: 'Saturation', vibrance: 'Vibrance', sharpness: 'Sharpness', fade: 'Fade', vignette: 'Vignette', grain: 'Grain' };
  const FXL = { none: 'None', pixel: 'Pixels', comic: 'Comic', bulge: 'Bulge', mirror: 'Mirror', miniature: 'Miniature', sketch: 'Sketch', glitch: 'Glitch', vhs: 'VHS', water: 'Underwater', thermal: 'Thermal', duotone: 'Duotone' };
  const moving = new Set(['glitch', 'vhs', 'water', 'mirror']);
  const aims = new Set(['bulge', 'mirror', 'miniature']);
  const svg = (w, h, s) => `<svg viewBox="0 0 ${w} ${h}">${s}</svg>`;
  // at: where it sits on a face whose eyes are `d` apart: [x, y, width], in eye distances.
  const STICK = {
    shades: { n: 'Shades', at: [0, 0.05, 2.5], s: svg(100, 36, '<path d="M4 6h92l-3 8H7z" fill="#ff4d6d"/><path d="M6 8h38l-3 18q-3 8-14 8T10 26z" fill="#16171b" stroke="#ff4d6d" stroke-width="3"/><path d="M56 8h38l-4 18q-3 8-14 8T59 26z" fill="#16171b" stroke="#ff4d6d" stroke-width="3"/><path d="M12 12h12l-8 14z" fill="#fff4"/><path d="M62 12h12l-8 14z" fill="#fff4"/>') },
    googly: { n: 'Googly', at: [0, 0, 2.1], s: svg(100, 48, '<circle cx="24" cy="24" r="23" fill="#fff" stroke="#222" stroke-width="2"/><circle cx="76" cy="24" r="23" fill="#fff" stroke="#222" stroke-width="2"/><circle cx="29" cy="31" r="11" fill="#111"/><circle cx="68" cy="29" r="11" fill="#111"/><circle cx="32" cy="27" r="3" fill="#fff"/><circle cx="71" cy="25" r="3" fill="#fff"/>') },
    party: { n: 'Party hat', at: [-0.35, -2.15, 1.7], s: svg(100, 120, '<path d="M50 12L92 112Q50 126 8 112z" fill="#e8476a"/><path d="M50 12L92 112Q76 118 62 119z" fill="#c22f52"/><path d="M36 46l24-10 5 13-36 14zM22 78l52-20 6 14-64 24z" fill="#ffd84d"/><circle cx="50" cy="12" r="11" fill="#fff"/>') },
    crown: { n: 'Crown', at: [-0.35, -1.6, 2], s: svg(100, 66, '<path d="M6 60L2 14l26 20L50 4l22 30 26-20-4 46z" fill="#f6c02d"/><path d="M6 60l-1-10h90l-1 10z" fill="#c98f10"/><circle cx="50" cy="44" r="6" fill="#e2344f"/><circle cx="24" cy="46" r="4" fill="#3f7de0"/><circle cx="76" cy="46" r="4" fill="#3f7de0"/>') },
    tash: { n: 'Moustache', at: [0.1, 1, 1.9], s: svg(100, 34, '<path d="M50 9C42-2 24 0 18 12 13 21 6 21 1 16c2 14 16 19 28 16 10-2 17-8 21-14 4 6 11 12 21 14 12 3 26-2 28-16-5 5-12 5-17-4C76 0 58-2 50 9z" fill="#2a1b14"/>') },
    say: { n: 'Speech', at: [2.6, -2.2, 3], s: svg(100, 70, '<path d="M8 4h84q6 0 6 6v36q0 6-6 6H40L20 68l3-16H8q-6 0-6-6V10q0-6 6-6z" fill="#fff" stroke="#111" stroke-width="2.5"/><text x="50" y="35" text-anchor="middle" font-family="system-ui" font-weight="800" font-size="18" fill="#111">five more</text>') },
    heart: { n: 'Heart', at: [1.9, -1.7, 1], s: svg(100, 90, '<path d="M50 88C6 56-4 30 12 12 26-2 44 4 50 20 56 4 74-2 88 12c16 18 6 44-38 76z" fill="#ef3f5b"/><path d="M20 20q8-10 18-6" stroke="#fff9" stroke-width="6" stroke-linecap="round" fill="none"/>') },
  };
  const FACE = { p1062: { x: 0.47, y: 0.365, d: 0.1 } };
  const E = window.EditorState = {
    media: [{ k: 'p1062' }, { k: 'p1035', clip: 12 }, { k: 'p164' }, { k: 'p961' }, { k: 'p129' }],
    at: 0, states: {}, hist: {}, tool: 'looks', knob: 'exposure', fun: 'effects', paste: null,
  };
  const cur = () => E.media[E.at];
  const st = () => (E.states[cur().k] ||= { ...Engine.blank(), t0: 0, t1: 1, speed: 1, mute: false });
  const hist = () => (E.hist[cur().k] ||= { past: [JSON.stringify(st())], i: 0 });
  const commit = () => { const h = hist(), now = JSON.stringify(st()); if (h.past[h.i] === now) return; h.past = [...h.past.slice(0, h.i + 1), now]; h.i++; };
  const step = (d) => { const h = hist(); if (!h.past[h.i + d]) return; h.i += d; E.states[cur().k] = JSON.parse(h.past[h.i]); };

  const mount = (dev, variant, device) => {
    let alive = true, pic, raf = 0, holding = false, split = variant === 'pro' && device === 'web' ? 0.5 : null, playing = true, t = 0, last = 0, sel = -1, syncs = [];
    dev.innerHTML = `<div class="ed"><div class="bar">${btn('undo', 'undo', 'Undo')}${btn('redo', 'redo', 'Redo')}<div class="sp"></div>${btn('open', 'photo', 'Try your own photo')}${btn('split', 'split', 'Before and after')}<button class="pill pri" data-a="save">Save</button><input type="file" accept="image/*" hidden id="own"></div>
      <div class="pro"><div class="left"><div class="view"><div class="wrap"><canvas></canvas></div></div><div class="under"></div></div>${variant === 'pro' ? '<div class="side"></div>' : ''}</div></div>`;
    const view = $('.view', dev), wrap = $('.wrap', dev), canvas = $('canvas', wrap), under = $('.under', dev), side = $('.side', dev);
    const before = document.createElement('canvas');

    const size = () => { const f = Engine.frame(pic, st()), b = view.getBoundingClientRect(), k = Math.min((b.width - 16) / f.w, (b.height - 16) / f.h); return Math.max(40, f.w * k); };
    const paint = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(frame); };
    const frame = (now) => {
      if (!alive || !pic) return;
      const s = st(), clip = cur().clip, dt = Math.min(0.1, (now - last) / 1000); last = now;
      if (clip && playing) { t += dt * s.speed / clip; if (t > s.t1 || t < s.t0) t = s.t0; }
      const w = size(), pan = clip ? Math.sin(t * Math.PI * 2) : 0;
      const shown = holding ? { ...s, ...Object.fromEntries(Engine.KEYS.map((k) => [k, 0])), look: 'none', fx: 'none' } : s;
      Engine.draw(canvas, pic, shown, w * Math.min(2, devicePixelRatio || 1), now / 1000, pan);
      canvas.style.width = w + 'px'; canvas.style.height = w * canvas.height / canvas.width + 'px';
      if (split != null) {
        Engine.draw(before, pic, { ...s, ...Object.fromEntries(Engine.KEYS.map((k) => [k, 0])), look: 'none', fx: 'none' }, canvas.width, 0, pan);
        const c = canvas.getContext('2d'), x = Math.round(split * canvas.width);
        if (x > 0) c.drawImage(before, 0, 0, x, canvas.height, 0, 0, x, canvas.height);
        const sp = $('.split', wrap); if (sp) sp.style.left = split * 100 + '%';
      }
      const ph = $('.ph', under); if (ph) ph.style.left = t * 100 + '%';
      if ((clip && playing) || moving.has(s.fx)) raf = requestAnimationFrame(frame);
      if (side) histogram();
    };
    let histAt = 0;
    const histogram = () => {
      const h = $('.hist', side); if (!h || performance.now() - histAt < 120) return; histAt = performance.now();
      const c = document.createElement('canvas'); c.width = 96; c.height = 64; const x = c.getContext('2d'); x.drawImage(canvas, 0, 0, 96, 64);
      const d = x.getImageData(0, 0, 96, 64).data, n = [0, 1, 2].map(() => new Float32Array(64));
      for (let i = 0; i < d.length; i += 4) for (let k = 0; k < 3; k++) n[k][d[i + k] >> 2]++;
      const g = h.getContext('2d'); h.width = 560; h.height = 168; g.globalCompositeOperation = 'lighter';
      n.forEach((a, k) => { const m = [...a].sort((p, q) => q - p)[2] || 1; g.fillStyle = ['#c43c3c', '#3a9a4c', '#3b62cf'][k]; g.beginPath(); g.moveTo(0, 168); a.forEach((v, i) => g.lineTo(i * 560 / 63, 168 - Math.min(1, v / m) * 156)); g.lineTo(560, 168); g.fill(); });
    };

    const stickers = () => {
      $$('.stk', wrap).forEach((e) => e.remove());
      st().stickers.forEach((k, i) => {
        const el = document.createElement('div'); el.className = 'stk' + (i === sel ? ' on' : '');
        el.innerHTML = (k.text != null ? '<div class="txt"></div>' : STICK[k.id].s) + `<button class="x" aria-label="Remove">${I.x}</button><div class="h" title="Resize and turn">${I.size}</div>`;
        const tx = $('.txt', el);
        const place = () => { el.style.left = k.x * 100 + '%'; el.style.top = k.y * 100 + '%'; if (tx) { tx.style.fontSize = k.w * wrap.clientWidth * 0.2 + 'px'; } else el.style.width = k.w * 100 + '%'; el.style.transform = `translate(-50%,-50%) rotate(${k.r}deg)`; };
        if (tx) { tx.textContent = k.text; tx.addEventListener('dblclick', () => { tx.contentEditable = 'plaintext-only'; tx.focus(); }); tx.addEventListener('blur', () => { k.text = tx.textContent || 'Text'; tx.contentEditable = 'false'; commit(); }); }
        place(); wrap.append(el);
        drag(el, { start: (e) => { if (e.target.closest('.h,.x') || (tx && tx.isContentEditable)) return false; e.stopPropagation(); if (sel !== i) { sel = i; $$('.stk', wrap).forEach((o, j) => o.classList.toggle('on', j === i)); } return { x: k.x, y: k.y }; }, move: (dx, dy, o) => { k.x = o.x + dx / wrap.clientWidth; k.y = o.y + dy / wrap.clientHeight; place(); }, end: commit });
        drag($('.h', el), { start: (e) => { e.stopPropagation(); const b = wrap.getBoundingClientRect(), cx = b.left + k.x * b.width, cy = b.top + k.y * b.height; return { cx, cy, w: k.w, r: k.r, d: Math.hypot(e.clientX - cx, e.clientY - cy), a: Math.atan2(e.clientY - cy, e.clientX - cx) }; }, move: (_, __, o, e) => { k.w = clamp(o.w * Math.hypot(e.clientX - o.cx, e.clientY - o.cy) / o.d, 0.04, 1.6); k.r = o.r + (Math.atan2(e.clientY - o.cy, e.clientX - o.cx) - o.a) * 180 / Math.PI; if (Math.abs(k.r) < 4) k.r = 0; place(); }, end: commit });
        $('.x', el).onclick = () => { st().stickers.splice(i, 1); sel = -1; commit(); stickers(); };
      });
    };
    const overlay = () => {
      $('.grid', wrap)?.remove(); $('.split', wrap)?.remove();
      if (variant !== 'touch' && E.tool === 'crop' && !side) wrap.insertAdjacentHTML('beforeend', '<div class="grid"></div>');
      if (split != null) { wrap.insertAdjacentHTML('beforeend', '<div class="split" role="slider" aria-label="Before and after" tabindex="0"></div>'); drag($('.split', wrap), { start: (e) => { e.stopPropagation(); return split; }, move: (dx, _, v) => { split = clamp(v + dx / wrap.clientWidth, 0, 1); paint(); } }); }
      stickers();
    };

    const thumbs = (el, list, make, size = 152) => list.forEach((id) => { const c = $(`[data-id="${id}"] canvas`, el); if (c) Engine.draw(c, pic, { ...Engine.blank(), aspect: 'square', ...make(id) }, size, 0.6); });
    const isAuto = () => { const s = st(), a = Engine.auto(pic); return Object.entries(a).every(([k, v]) => s[k] === v); };
    const doAuto = () => { const s = st(), on = isAuto(), a = Engine.auto(pic); for (const k in a) s[k] = on ? 0 : a[k]; commit(); refresh(); toast(dev, on ? 'Auto off' : 'Auto on'); };

    const LK = Object.keys(Engine.LOOKS);
    const looksPanel = (el) => {
      const s = st();
      el.innerHTML = `<div class="looks"><button class="look${isAuto() ? ' on' : ''}" data-auto><canvas></canvas>Auto</button>${LK.map((k) => `<button class="look${s.look === k ? ' on' : ''}" data-id="${k}"><canvas></canvas>${Engine.LOOKS[k][0]}</button>`).join('')}</div><div class="d"></div>`;
      Engine.draw($('[data-auto] canvas', el), pic, { ...Engine.blank(), aspect: 'square', ...Engine.auto(pic) }, 152);
      thumbs(el, LK, (look) => ({ look }));
      $('[data-auto]', el).onclick = doAuto;
      $$('[data-id]', el).forEach((b) => b.onclick = () => { s.look = b.dataset.id; $$('[data-id]', el).forEach((o) => o.classList.toggle('on', o === b)); $('.d', el).hidden = s.look === 'none'; commit(); bar(); paint(); });
      syncs.push(dial($('.d', el), { get: () => s.lookAmt, set: (v) => { s.lookAmt = v; paint(); }, min: 0, done: () => { commit(); bar(); }, unit: '%' }));
      $('.d', el).hidden = s.look === 'none';
    };
    const adjustPanel = (el) => {
      const s = st();
      el.innerHTML = `<div class="d"></div><div class="knobs">${Engine.KEYS.map((k) => `<button class="knob${E.knob === k ? ' on' : ''}" data-k="${k}"><i>${I[k]}</i>${LABEL[k]}</button>`).join('')}</div>`;
      const ring = () => $$('.knob', el).forEach((b) => $('i', b).style.setProperty('--a', Math.abs(s[b.dataset.k]) * 3.6 + 'deg'));
      const show = dial($('.d', el), { get: () => s[E.knob], set: (v) => { s[E.knob] = v; ring(); paint(); }, done: () => { commit(); bar(); } });
      $$('.knob', el).forEach((b) => b.onclick = () => { E.knob = b.dataset.k; $$('.knob', el).forEach((o) => o.classList.toggle('on', o === b)); show(); b.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' }); });
      ring();
    };
    const cropPanel = (el) => {
      const s = st(), A = [['original', 'Original'], ['square', 'Square'], ['4:5', '4:5'], ['5:4', '5:4'], ['3:2', '3:2'], ['16:9', '16:9'], ['9:16', '9:16']];
      el.innerHTML = `<div class="d"></div><div class="row" style="justify-content:center"><button class="pill" data-c="turn">${I.rot} Turn</button><button class="pill" data-c="flip">${I.flip} Mirror</button></div><div class="chips" style="padding-block:6px">${A.map(([k, l]) => `<button class="chip${s.aspect === k ? ' on' : ''}" data-as="${k}">${l}</button>`).join('')}</div>`;
      dial($('.d', el), { get: () => s.tilt, set: (v) => { s.tilt = v; paint(); }, min: -45, max: 45, unit: '°', done: () => { commit(); bar(); } });
      $('[data-c=turn]', el).onclick = () => { s.turn = (s.turn + 1) % 4; commit(); bar(); paint(); };
      $('[data-c=flip]', el).onclick = () => { s.flip *= -1; commit(); bar(); paint(); };
      $$('[data-as]', el).forEach((b) => b.onclick = () => { s.aspect = b.dataset.as; $$('[data-as]', el).forEach((o) => o.classList.toggle('on', o === b)); commit(); bar(); paint(); });
    };
    const addSticker = (id) => {
      const s = st(), f = FACE[cur().k], k = STICK[id], ar = canvas.width / canvas.height;
      s.stickers.push(f && s.aspect === 'original' && !s.turn && s.flip > 0 ? { id, x: f.x + k.at[0] * f.d, y: f.y + k.at[1] * f.d * ar, w: k.at[2] * f.d, r: 4 } : { id, x: 0.5, y: 0.45, w: 0.26, r: 0 });
      sel = s.stickers.length - 1; commit(); bar(); stickers();
    };
    const funPanel = (el) => {
      const s = st(), F = Object.keys(FXL);
      el.innerHTML = `<div class="chips" style="justify-content:center;margin-bottom:8px">${[['effects', 'Effects'], ['stickers', 'Stickers'], ['text', 'Add text']].map(([k, l]) => `<button class="chip${E.fun === k ? ' on' : ''}" data-f="${k}">${l}</button>`).join('')}</div><div class="in"></div>`;
      const box = $('.in', el);
      if (E.fun === 'effects') {
        box.innerHTML = `<div class="looks">${F.map((k) => `<button class="look${s.fx === k ? ' on' : ''}" data-id="${k}"><canvas></canvas>${FXL[k]}</button>`).join('')}</div><div class="d"></div>`;
        thumbs(box, F, (fx) => ({ fx, fxAmt: 70 }));
        dial($('.d', box), { get: () => s.fxAmt, set: (v) => { s.fxAmt = v; paint(); }, min: 0, unit: '%', done: () => { commit(); bar(); } });
        $('.d', box).hidden = s.fx === 'none';
        $$('[data-id]', box).forEach((b) => b.onclick = () => { s.fx = b.dataset.id; if (aims.has(s.fx) && FACE[cur().k]) { s.fxX = FACE[cur().k].x; s.fxY = FACE[cur().k].y + 0.06; } $$('[data-id]', box).forEach((o) => o.classList.toggle('on', o === b)); $('.d', box).hidden = s.fx === 'none'; if (aims.has(s.fx)) toast(dev, 'Drag on the photo to move it'); commit(); bar(); paint(); });
      } else {
        box.innerHTML = `<div class="looks">${Object.entries(STICK).map(([k, v]) => `<button class="look" data-s="${k}"><span class="pic">${v.s}</span>${v.n}</button>`).join('')}</div>`;
        $$('[data-s]', box).forEach((b) => b.onclick = () => addSticker(b.dataset.s));
      }
      $$('[data-f]', el).forEach((b) => b.onclick = () => {
        if (b.dataset.f === 'text') { s.stickers.push({ text: 'Your text', x: 0.5, y: 0.82, w: 0.5, r: 0 }); sel = s.stickers.length - 1; commit(); bar(); stickers(); return toast(dev, 'Double-tap the text to change it'); }
        E.fun = b.dataset.f; funPanel(el);
      });
    };
    const clipPanel = (el) => {
      const s = st(), sec = (v) => `0:${String(Math.round(v * cur().clip)).padStart(2, '0')}`;
      el.innerHTML = `<div class="trim"><div class="fr">${Array(8).fill(`<img src="${P(cur().k)}" alt="">`).join('')}</div><div class="sh a" style="left:0"></div><div class="sh b" style="right:0"></div><div class="box"></div><div class="ph"></div><div class="hd a" role="slider" aria-label="Start"></div><div class="hd b" role="slider" aria-label="End"></div></div>
        <div class="row" style="justify-content:center">${btn('play', playing ? 'pause' : 'play', 'Play or pause')}${btn('mute', s.mute ? 'mute' : 'sound', 'Sound')}<span class="mut" id="len"></span><button class="chip" data-a="grab">Save this frame</button></div>
        <div class="chips" style="justify-content:center">${[0.25, 0.5, 1, 2, 4].map((v) => `<button class="chip${s.speed === v ? ' on' : ''}" data-v="${v}">${v === 0.25 ? '¼' : v === 0.5 ? '½' : v}×</button>`).join('')}</div>`;
      $$('.fr img', el).forEach((im, i) => im.style.objectPosition = `${50 + Math.sin(i / 8 * 6.28) * 40}% 50%`);
      const put = () => { $('.sh.a', el).style.width = s.t0 * 100 + '%'; $('.sh.b', el).style.width = (1 - s.t1) * 100 + '%'; const b = $('.box', el); b.style.left = s.t0 * 100 + '%'; b.style.right = (1 - s.t1) * 100 + '%'; $('.hd.a', el).style.left = s.t0 * 100 + '%'; $('.hd.b', el).style.left = s.t1 * 100 + '%'; $('#len', el).textContent = `${sec(s.t1 - s.t0)} of ${sec(1)}`; };
      const W = () => $('.trim', el).clientWidth;
      drag($('.hd.a', el), { start: () => s.t0, move: (dx, _, v) => { s.t0 = t = clamp(v + dx / W(), 0, s.t1 - 0.08); put(); paint(); }, end: () => { commit(); bar(); } });
      drag($('.hd.b', el), { start: () => s.t1, move: (dx, _, v) => { s.t1 = clamp(v + dx / W(), s.t0 + 0.08, 1); t = s.t1; put(); paint(); }, end: () => { commit(); bar(); } });
      $$('[data-v]', el).forEach((b) => b.onclick = () => { s.speed = +b.dataset.v; $$('[data-v]', el).forEach((o) => o.classList.toggle('on', o === b)); commit(); bar(); });
      put();
    };
    const PANEL = { looks: looksPanel, adjust: adjustPanel, crop: cropPanel, fun: funPanel, clip: clipPanel };

    const strip = () => `<div class="strip">${E.media.map((m, i) => `<button class="${i === E.at ? 'on' : ''}" data-m="${i}" aria-label="Photo ${i + 1}"><img src="${P(m.k)}" alt="">${m.clip ? `<em>0:${m.clip}</em>` : ''}</button>`).join('')}</div>`;
    const wireStrip = (el) => $$('[data-m]', el).forEach((b) => b.onclick = () => open(+b.dataset.m));
    const bar = () => { const h = hist(); $('[data-a=undo]', dev).disabled = h.i === 0; $('[data-a=redo]', dev).disabled = h.i >= h.past.length - 1; $('[data-a=split]', dev).classList.toggle('on', split != null); };

    const refresh = () => {
      const s = st(), clip = cur().clip; syncs = [];
      if (E.tool === 'clip' && !clip) E.tool = 'looks';
      if (variant === 'simple') {
        const T = [...(clip ? [['clip', 'Trim']] : []), ['looks', 'Looks'], ['adjust', 'Adjust'], ['crop', 'Crop'], ['fun', 'Fun']];
        under.innerHTML = `${strip()}<div class="panel"></div><div class="tools">${T.map(([k, l]) => `<button class="${E.tool === k ? 'on' : ''}" data-t="${k}">${I[k]}${l}</button>`).join('')}</div>`;
        $$('.tools svg', under).forEach((v) => { v.style.width = v.style.height = '23px'; });
        PANEL[E.tool]($('.panel', under));
        $$('[data-t]', under).forEach((b) => b.onclick = () => { E.tool = b.dataset.t; sel = -1; refresh(); });
      } else if (variant === 'touch') {
        under.innerHTML = `${strip()}<div class="panel"><p style="text-align:center;margin:4px 20px 26px" class="mut">Slide up or down to pick a setting, left or right to change it. Double-tap for Auto.</p></div>`;
        tag();
      } else {
        under.innerHTML = strip();
        const G = { Light: ['exposure', 'contrast', 'highlights', 'shadows', 'fade'], Colour: ['warmth', 'tint', 'saturation', 'vibrance'], Detail: ['sharpness', 'grain', 'vignette'] };
        const keep = side.scrollTop;
        side.innerHTML = `<canvas class="hist"></canvas>${clip ? '<h4>Trim</h4><div class="c" style="margin:0 -14px"></div>' : ''}<h4>Look</h4><div class="l" style="margin:0 -18px"></div>${Object.entries(G).map(([g, ks]) => `<h4>${g}<button class="mut" data-r="${g}">Reset</button></h4>${ks.map((k) => `<label class="sl${s[k] ? ' ch' : ''}"><span>${LABEL[k]}</span><input type="range" min="-100" max="100" value="${s[k]}" data-k="${k}" id="sl-${k}"><output>${s[k]}</output></label>`).join('')}`).join('')}<h4>Crop</h4><div class="cr" style="margin:0 -18px"></div><h4>Fun</h4><div class="f" style="margin:0 -18px"></div>
          <div class="row" style="padding:16px 0 0"><button class="pill" data-a="copy">${I.copy} Copy edits</button><button class="pill" data-a="paste" ${E.paste ? '' : 'disabled'}>Paste</button></div>
          ${device === 'web' ? '<div class="keys"><kbd>\\</kbd> hold to compare · <kbd>A</kbd> auto · <kbd>R</kbd> turn<br><kbd>C</kbd> copy edits · <kbd>V</kbd> paste · <kbd>←</kbd> <kbd>→</kbd> next photo<br>Double-click a slider to reset it</div>' : ''}`;
        side.scrollTop = keep;
        looksPanel($('.l', side)); cropPanel($('.cr', side)); funPanel($('.f', side)); if (clip) clipPanel($('.c', side));
        $$('[data-k]', side).forEach((r) => { const show = () => { r.nextElementSibling.textContent = r.value; r.parentNode.classList.toggle('ch', +r.value !== 0); }; r.oninput = () => { s[r.dataset.k] = +r.value; show(); paint(); }; r.onchange = () => { commit(); bar(); }; r.ondblclick = () => { r.value = s[r.dataset.k] = 0; show(); commit(); bar(); paint(); }; });
        $$('[data-r]', side).forEach((b) => b.onclick = (e) => { e.preventDefault(); G[b.dataset.r].forEach((k) => s[k] = 0); commit(); refresh(); });
      }
      wireStrip(under); bar(); overlay(); paint();
    };
    const tag = (wheel) => {
      const s = st(); $('.tag', view)?.remove(); $('.wheel', view)?.remove();
      view.insertAdjacentHTML('beforeend', `<div class="tag">${LABEL[E.knob]} ${s[E.knob] > 0 ? '+' : ''}${s[E.knob]}</div>`);
      if (wheel) { const i = Engine.KEYS.indexOf(E.knob), a = clamp(i - 2, 0, Engine.KEYS.length - 5); view.insertAdjacentHTML('beforeend', `<div class="wheel">${Engine.KEYS.slice(a, a + 5).map((k) => `<div class="${k === E.knob ? 'on' : ''}"><span>${LABEL[k]}</span><span>${s[k]}</span></div>`).join('')}</div>`); }
    };
    const open = async (i) => { E.at = i; sel = -1; const p = await Engine.load(P(cur().k)); if (!alive) return; pic = p; hist(); t = st().t0; if (cur().clip && variant === 'simple') E.tool = 'clip'; refresh(); };

    // On the photo: hold to compare, drag to crop or aim an effect; in "On the photo" the drag is the whole editor.
    let lastTap = 0, hold, pinch = new Map();
    drag(view, {
      start: (e) => {
        if (e.target.closest('.stk,.split')) return false;
        if (sel >= 0) { sel = -1; stickers(); }
        const s = st(); clearTimeout(hold);
        const cropping = E.tool === 'crop' && variant !== 'touch', aim = aims.has(s.fx) && (E.tool === 'fun' || side);
        if (!cropping && !(aim && !side)) hold = setTimeout(() => { holding = true; paint(); }, 260);
        return { cx: s.cx, cy: s.cy, fx: s.fxX, fy: s.fxY, v: s[E.knob], i: Engine.KEYS.indexOf(E.knob), mode: variant === 'touch' ? null : aim ? 'aim' : 'crop' };
      },
      move: (dx, dy, o) => {
        clearTimeout(hold); if (holding || pinch.size > 1) return;
        const s = st(), f = Engine.frame(pic, s), w = canvas.clientWidth;
        if (variant === 'touch') {
          o.mode ||= Math.abs(dx) + Math.abs(dy) < 8 ? null : Math.abs(dy) > Math.abs(dx) ? 'pick' : 'set';
          if (o.mode === 'pick') { E.knob = Engine.KEYS[clamp(o.i - Math.round(dy / 34), 0, Engine.KEYS.length - 1)]; tag(true); }
          if (o.mode === 'set') { const v = o.v + dx / 2; s[E.knob] = Math.round(clamp(Math.abs(v) < 4 ? 0 : v, -100, 100)); tag(); paint(); }
        } else if (o.mode === 'aim') { s.fxX = clamp(o.fx + dx / w, 0, 1); s.fxY = clamp(o.fy + dy / canvas.clientHeight, 0, 1); paint(); }
        else if (E.tool === 'crop' || side) { const k = f.w / w, x = -dx * k * s.flip, y = -dy * k; s.cx = o.cx + (Math.cos(f.ang) * x - Math.sin(f.ang) * y) / pic.w; s.cy = o.cy + (Math.sin(f.ang) * x + Math.cos(f.ang) * y) / pic.h; const g = Engine.frame(pic, s); s.cx = g.cx; s.cy = g.cy; paint(); }
      },
      end: () => { clearTimeout(hold); if (holding) { holding = false; paint(); } if (variant === 'touch') tag(); commit(); bar(); },
    });
    view.addEventListener('click', (e) => { if (variant === 'touch' && !e.target.closest('.stk')) { if (e.timeStamp - lastTap < 320) doAuto(); lastTap = e.timeStamp; } });
    const zoom = (k) => { const s = st(); s.zoom = clamp(s.zoom * k, 1, 6); paint(); };
    view.addEventListener('wheel', (e) => { e.preventDefault(); zoom(Math.exp(-e.deltaY / 400)); clearTimeout(hold); hold = setTimeout(() => { commit(); bar(); }, 300); }, { passive: false });
    view.addEventListener('pointerdown', (e) => pinch.set(e.pointerId, e));
    view.addEventListener('pointermove', (e) => { if (!pinch.has(e.pointerId)) return; if (pinch.size === 2) { const o = [...pinch.values()], d0 = Math.hypot(o[0].clientX - o[1].clientX, o[0].clientY - o[1].clientY); pinch.set(e.pointerId, e); const n = [...pinch.values()]; zoom(Math.hypot(n[0].clientX - n[1].clientX, n[0].clientY - n[1].clientY) / (d0 || 1)); } else pinch.set(e.pointerId, e); });
    const lift = (e) => pinch.delete(e.pointerId); addEventListener('pointerup', lift); addEventListener('pointercancel', lift);

    const LOOKKEYS = [...Engine.KEYS, 'look', 'lookAmt', 'fx', 'fxAmt'];
    const act = {
      undo: () => { step(-1); refresh(); }, redo: () => { step(1); refresh(); },
      split: () => { split = split == null ? 0.5 : null; overlay(); bar(); paint(); },
      open: () => $('#own', dev).click(), save: () => toast(dev, 'Saved. The original is kept, undo any time.'),
      play: () => { playing = !playing; $$('[data-a=play]', dev).forEach((b) => b.innerHTML = I[playing ? 'pause' : 'play']); paint(); },
      mute: () => { const s = st(); s.mute = !s.mute; $$('[data-a=mute]', dev).forEach((b) => b.innerHTML = I[s.mute ? 'mute' : 'sound']); },
      grab: () => toast(dev, 'Frame saved as a photo'),
      copy: () => { E.paste = Object.fromEntries(LOOKKEYS.map((k) => [k, st()[k]])); $('[data-a=paste]', dev).disabled = false; toast(dev, 'Edits copied. Open another photo and paste.'); },
      paste: () => { if (!E.paste) return; Object.assign(st(), E.paste); commit(); refresh(); toast(dev, 'Edits pasted'); },
    };
    const click = (e) => { const b = e.target.closest('[data-a]'); if (b) act[b.dataset.a]?.(); };
    dev.addEventListener('click', click);
    $('#own', dev).onchange = (e) => { const f = e.target.files[0]; if (!f) return; const k = URL.createObjectURL(f); E.media.push({ k }); open(E.media.length - 1).catch(() => { E.media.pop(); E.at = 0; open(0); toast(dev, 'This browser cannot open that file'); }); };
    const key = (e) => {
      if (/INPUT|SELECT|TEXTAREA/.test(e.target.tagName) && e.target.type !== 'range') return; if (e.target.isContentEditable) return;
      const mod = e.metaKey || e.ctrlKey;
      if (mod && e.key.toLowerCase() === 'z') { e.preventDefault(); return act[e.shiftKey ? 'redo' : 'undo'](); }
      if (mod || !side) return;
      if (e.key === '\\') { if (!holding) { holding = true; paint(); } } else if (e.key === 'a') doAuto(); else if (e.key === 'c') act.copy(); else if (e.key === 'v') act.paste();
      else if (e.key === 'r') { st().turn = (st().turn + 1) % 4; commit(); bar(); paint(); }
      else if (/^Arrow(Left|Right)$/.test(e.key) && e.target.type !== 'range' && !e.target.closest?.('.dial')) open((E.at + (e.key === 'ArrowRight' ? 1 : E.media.length - 1)) % E.media.length);
    };
    const keyup = (e) => { if (e.key === '\\') { holding = false; paint(); } };
    addEventListener('keydown', key); addEventListener('keyup', keyup);
    const watch = new ResizeObserver(() => pic && paint()); watch.observe(view);
    open(E.at);
    return () => { alive = false; cancelAnimationFrame(raf); watch.disconnect(); dev.removeEventListener('click', click); removeEventListener('keydown', key); removeEventListener('keyup', keyup); removeEventListener('pointerup', lift); removeEventListener('pointercancel', lift); };
  };

  IDEAS.push({
    id: 'editor', title: 'Editor', mount, best: { simple: 'phone', touch: 'phone', pro: 'web' },
    lead: 'One editor with an easy front and a deep back. Every version works on the same edit, so you can switch between them halfway through.',
    variants: [
      ['simple', 'One tap first', 'Pick a look, then nudge it with the dial. Fun has effects and stickers: on the dog they land on the face by themselves. The second item in the strip is a video.'],
      ['touch', 'On the photo', 'No panels. The photo is the control: slide up or down to choose, sideways to change, double-tap for Auto.'],
      ['pro', 'Everything open', 'For photographers: histogram, every slider, copy and paste between photos, before and after, keys. Use the photo button to try one of your own.'],
    ],
    notes: `<div><h2>What to judge</h2><ul><li>Can someone who never edits get a better photo in two taps?</li><li>Is the dial better than plain sliders on a phone?</li><li>Do effects and stickers belong in the editor, or in Create?</li></ul></div>
      <div><h2>My suggestion</h2><p>Ship "One tap first" as the editor on phones and web, and open "Everything open" from a button inside it on wide screens. Keep "On the photo" as an optional gesture, because nobody finds it alone.</p></div>
      <div><h2>What it takes</h2><ul><li>Today the server stores exposure, contrast, saturation and invert. The other sliders and the looks need new fields there and the same maths in four places: server, web, iOS and Android.</li><li>Effects and stickers are safest as a saved copy at first. That leaves the stored edits and sync alone.</li><li>Stickers can use the face boxes Gallery already stores. Eye positions would need the face model's landmarks, which are not stored today.</li></ul></div>`,
  });
}

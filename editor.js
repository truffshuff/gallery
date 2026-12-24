{
  const LABEL = { exposure: 'Exposure', contrast: 'Contrast', highlights: 'Highlights', shadows: 'Shadows', warmth: 'Warmth', tint: 'Tint', saturation: 'Saturation', vibrance: 'Vibrance', sharpness: 'Sharpness', fade: 'Fade', vignette: 'Vignette', grain: 'Grain', dBlur: 'Blur behind', dLight: 'Light behind' };
  const DEPTH = ['dBlur', 'dLight'];
  const FXL = { none: 'None', pixel: 'Pixels', comic: 'Comic', bulge: 'Bulge', mirror: 'Mirror', miniature: 'Miniature', sketch: 'Sketch', glitch: 'Glitch', vhs: 'VHS', water: 'Underwater', thermal: 'Thermal', duotone: 'Duotone' };
  const moving = new Set(['glitch', 'vhs', 'water', 'mirror']);
  const aims = new Set(['bulge', 'mirror', 'miniature']);
  const ST = Object.assign({}, ...Object.values(STICKERS));
  // Where the eyes are, and how far apart: Gallery would have to find these.
  const FACE = { p1062: { x: 0.47, y: 0.365, d: 0.1 }, p659: { x: 0.668, y: 0.262, d: 0.076 }, p237: { x: 0.573, y: 0.4, d: 0.147 } };
  const FOCUS = { p1035: [0.5, 0.87], p164: [0.34, 0.78], p961: [0.48, 0.42], tilted: [0.62, 0.62] };
  const META = { p1062: ['Dec 13, 2026', 'Home', '21:07'], p1035: ['Jul 14, 2025', 'Skógafoss', '16:32'], p659: ['Nov 2, 2026', 'Boulder', '17:18'], p237: ['Mar 8, 2026', 'Home', '18:45'], tilted: ['May 2, 2026', 'San Francisco', '9:12'], p164: ['Sep 12, 2025', 'Bruges', '14:26'], p961: ['Aug 3, 2024', 'Zermatt', '11:03'] };
  const E = window.EditorState = {
    media: [{ k: 'p1062' }, { k: 'p1035', clip: 12 }, { k: 'p659' }, { k: 'tilted' }, { k: 'p237' }, { k: 'p164' }, { k: 'p961' }],
    at: 0, states: {}, hist: {}, tool: 'looks', knob: 'exposure', fun: 'lenses', paste: null,
    shelf: 'Face', own: [], log: false, mood: 'Smileys', tone: 0, used: [], turnOf: 'dBlur', looks: 'ours', grid: 'thirds', gridTurn: 0,
    // Only how it is shown, never part of the edit.
    scope: false, kind: 'rgb', ch: [1, 1, 1], chPhoto: false, clip: false, map: false,
  };
  const cur = () => E.media[E.at];
  const st = () => (E.states[cur().k] ||= { ...Engine.blank(), t0: 0, t1: 1, speed: 1, mute: false });
  const hist = () => (E.hist[cur().k] ||= { past: [{ s: JSON.stringify(st()) }], i: 0 });
  // Every finished change is one step. `n` names it where the difference alone does not say what was done.
  let after;
  const SLIDES = [...Engine.KEYS, ...DEPTH, 'lookAmt', 'lightAmt', 'fxAmt', 'ld', 'tilt', 'zoom'];
  const slid = (a, b) => { const k = Object.keys(b).filter((q) => JSON.stringify(a[q]) !== JSON.stringify(b[q])); return k.length === 1 && SLIDES.includes(k[0]) ? k[0] : ''; };
  // Quick nudges of one slider, as with the arrow keys, are one step.
  const commit = (n) => {
    const h = hist(), s = JSON.stringify(st()), last = h.past[h.i], name = typeof n === 'string' ? n : '', at = Date.now();
    if (last.s !== s) {
      const k = name ? '' : slid(JSON.parse(last.s), JSON.parse(s)), more = k && k === last.k && at - last.at < 900 && h.i === h.past.length - 1;
      h.past = [...h.past.slice(0, more ? h.i : h.i + 1), { s, n: name, k, at }]; h.i = h.past.length - 1;
    }
    after?.();
  };
  const jump = (i) => { const h = hist(); if (!h.past[i]) return; h.i = i; E.states[cur().k] = JSON.parse(h.past[i].s); };
  const step = (d) => jump(hist().i + d);
  const signed = (v) => (v > 0 ? '+' : '') + v, stop = (v) => (v ? `ƒ/${(16 * (1.4 / 16) ** (v / 100)).toFixed(1)}` : 'Off');
  // What one step did, from the edit before and after it: [name, new value].
  const told = (a, b) => {
    const is = (...k) => k.some((q) => a[q] !== b[q]), keys = Engine.KEYS.filter((k) => a[k] !== b[k]), n = b.stickers.length - a.stickers.length, last = b.stickers.at(-1);
    if (n > 0) return last.text != null ? ['Text added', ''] : last.lens ? ['Lens added', ''] : ['Sticker added', last.emoji || (last.tag ?? (last.img ? 'Yours' : ST[last.id]?.n || ''))];
    if (n < 0) return ['Sticker removed', ''];
    if (is('look')) return ['Look', Engine.LOOKS[b.look][0]];
    if (keys.length > 1) return [`${keys.length} sliders`, ''];
    if (keys.length) return [LABEL[keys[0]], signed(b[keys[0]])];
    if (is('lookAmt')) return ['Look strength', b.lookAmt + '%'];
    if (is('light')) return ['Portrait light', Engine.LIGHTS[b.light]];
    if (is('lightAmt')) return ['Light strength', b.lightAmt + '%'];
    if (is('dBlur')) return ['Blur behind', stop(b.dBlur)];
    if (is('dLight')) return ['Light behind', signed(b.dLight)];
    if (is('dAt', 'px', 'py')) return ['Focus moved', ''];
    if (is('lens')) return ['Lens', b.lens === 'none' ? 'Off' : Lens.name(b.lens)];
    if (is('lx', 'ly')) return ['Lens moved', '']; if (is('ld')) return ['Lens size', Math.round(100 * b.ld / (b.l0 || 0.1)) + '%'];
    if (is('fx')) return ['Effect', FXL[b.fx]]; if (is('fxAmt')) return ['Effect strength', b.fxAmt + '%']; if (is('fxX', 'fxY')) return ['Effect moved', ''];
    if (is('tilt')) return ['Straighten', signed(+b.tilt.toFixed(1)) + '°']; if (is('turn')) return ['Turned', b.turn * 90 + '°']; if (is('flip')) return ['Mirrored', b.flip < 0 ? 'On' : 'Off'];
    if (is('aspect', 'free')) return ['Crop', { original: 'Original', square: 'Square', free: 'Drawn' }[b.aspect] || b.aspect]; if (is('zoom')) return ['Zoom', b.zoom.toFixed(1) + '×']; if (is('cx', 'cy')) return ['Crop moved', ''];
    if (is('t0', 't1')) return ['Trim', '']; if (is('speed')) return ['Speed', b.speed + '×']; if (is('mute')) return ['Sound', b.mute ? 'Off' : 'On'];
    return ['Sticker moved', ''];
  };

  // `go` swaps between the simple and the full editor in place, on the same edit.
  const mount = (dev, variant, device) => { let stop; const go = (v) => { stop?.(); stop = edit(dev, v, device, go); }; go(variant); return () => stop(); };
  const edit = (dev, variant, device, go) => {
    let cutting = null, cropping = false, down = null, scopeAt = 0; const small = document.createElement('canvas');
    let alive = true, pic, raf = 0, holding = false, split = variant === 'pro' && device === 'web' ? 0.5 : null, playing = true, t = 0, last = 0, sel = -1, syncs = [];
    dev.innerHTML = `<div class="ed"><div class="bar">${btn('undo', 'undo', 'Undo')}${btn('redo', 'redo', 'Redo')}${btn('log', 'log', 'History')}<div class="sp"></div>${btn('split', 'split', 'Before and after')}${device === 'web' && variant !== 'touch' ? `<button class="pill" data-a="swap">${variant === 'pro' ? `${I.looks} Simple` : `${I.adjust} Everything`}</button>` : ''}<span class="saves"><button class="pill pri" data-a="save">Save</button><button class="pill pri" data-a="ways" aria-label="More ways to save" aria-expanded="false">${I.down}</button></span></div>
      <div class="pro"><div class="left"><div class="view"><div class="wrap"><canvas></canvas></div></div><div class="under"></div></div>${variant === 'pro' ? '<div class="side"></div>' : ''}</div></div>`;
    const view = $('.view', dev), wrap = $('.wrap', dev), canvas = $('canvas', wrap), under = $('.under', dev), side = $('.side', dev);
    const before = document.createElement('canvas');

    const plain = (s) => ({ ...s, ...Object.fromEntries([...Engine.KEYS, ...DEPTH].map((k) => [k, 0])), look: 'none', fx: 'none', lens: 'none', light: 'natural', marks: [] });
    const whole = (s) => ({ ...s, aspect: 'original', zoom: 1, cx: 0.5, cy: 0.5 });
    const now = () => (cutting ? whole(st()) : st());
    const adjusting = () => side || (variant === 'simple' && (E.tool === 'adjust' || E.tool === 'portrait'));
    const size = () => { const f = Engine.frame(pic, now()), b = view.getBoundingClientRect(), k = Math.min((b.width - 16) / f.w, (b.height - 16) / f.h); return Math.max(40, f.w * k); };
    const paint = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(frame); };
    const frame = (at) => {
      if (!alive || !pic) return;
      Lens.stamp = META[cur().k][2];
      const s = now(), clip = cur().clip, dt = Math.min(0.1, (at - last) / 1000); last = at;
      if (clip && playing) { t += dt * s.speed / clip; if (t > s.t1 || t < s.t0) t = s.t0; }
      const w = size(), pan = clip ? Math.sin(t * Math.PI * 2) : 0;
      const shown = holding ? plain(s) : s, how = adjusting() && !holding ? { map: E.map && pic.depth, clip: E.clip, ch: E.chPhoto ? E.ch : null } : {};
      Engine.draw(canvas, pic, shown, w * Math.min(2, devicePixelRatio || 1), at / 1000, pan, how);
      if (shown.lens !== 'none' && !how.map) { const f = Engine.frame(pic, s), [x, y] = Engine.toView(pic, s, s.lx, s.ly); Lens.draw(canvas.getContext('2d'), canvas.width, canvas.height, s.lens, x * canvas.width, y * canvas.height, s.ld * pic.w / f.w * canvas.width, at / 1000); }
      if (s.marks.length && !holding && !how.map) { const f = Engine.frame(pic, s); Markup.draw(canvas.getContext('2d'), s.marks, (x, y) => { const v = Engine.toView(pic, s, x, y); return [v[0] * canvas.width, v[1] * canvas.height]; }, pic.w / f.w * canvas.width / 1000); }
      canvas.style.width = w + 'px'; canvas.style.height = w * canvas.height / canvas.width + 'px';
      if (split != null) {
        Engine.draw(before, pic, plain(s), canvas.width, 0, pan);
        const c = canvas.getContext('2d'), x = Math.round(split * canvas.width);
        if (x > 0) c.drawImage(before, 0, 0, x, canvas.height, 0, 0, x, canvas.height);
        const sp = $('.split', wrap); if (sp) sp.style.left = split * 100 + '%';
      }
      if (!cutting && !holding && variant !== 'touch' && (side ? cropping : E.tool === 'crop')) drawGrid(canvas, E.grid, E.gridTurn);
      const ph = $('.ph', under); if (ph) ph.style.left = t * 100 + '%';
      if ((clip && playing) || moving.has(s.fx) || Lens.moves(s.lens)) raf = requestAnimationFrame(frame);
      scope(at, pan);
    };
    const scope = (at, pan) => {
      const h = $('.hist', dev); if (!h || (at - scopeAt < 90 && !E.fresh)) return; scopeAt = at; E.fresh = false;
      Engine.draw(small, pic, holding ? plain(now()) : now(), 220, 0, pan); drawScope(h, small, E.kind, E.ch);
    };
    const scopeChips = (el) => {
      const c = (on, id, label, extra = '') => `<button class="chip sm${on ? ' on' : ''}" aria-pressed="${!!on}" data-sc="${id}" ${extra}>${label}</button>`;
      el.innerHTML = `<div class="chips tight">${Object.entries(SCOPES).map(([k, l]) => c(E.kind === k, k, l)).join('')}</div><div class="chips tight">${['Red', 'Green', 'Blue'].map((l, k) => c(E.ch[k], k, `<i class="dot" style="background:${['#ff5a5a', '#46d36a', '#5b8cff'][k]}"></i>${l}`)).join('')}${c(E.chPhoto, 'photo', 'In the photo too')}${c(E.clip, 'clip', 'Lost detail')}</div>`;
      $$('[data-sc]', el).forEach((b) => b.onclick = () => {
        const k = b.dataset.sc, x = b.parentNode.scrollLeft, row = b.parentNode === el.firstElementChild ? 0 : 1;
        if (SCOPES[k]) E.kind = k; else if (k === 'photo') E.chPhoto = !E.chPhoto; else if (k === 'clip') { E.clip = !E.clip; if (E.clip) toast(dev, 'Red: too bright. Blue: too dark.'); } else { E.ch[k] = E.ch[k] ? 0 : 1; if (!E.ch.some(Boolean)) E.ch = [1, 1, 1]; }
        E.fresh = true; scopeChips(el); el.children[row].scrollLeft = x; $(`[data-sc="${k}"]`, el).focus(); paint();
      });
    };
    // What stays sharp: a spot on the photo, kept as its depth.
    const focusAt = (x, y) => { const s = st(), f = FACE[cur().k]; Object.assign(s, { dAt: Engine.near(pic, x, y), px: x, py: y, pd: f?.d || 0.1 }); };
    const wantFocus = () => { if (st().dAt == null) { const f = FACE[cur().k]; focusAt(...(f ? [f.x, f.y] : FOCUS[cur().k] || [0.5, 0.5])); } };
    // The map covers the photo, so it goes away as soon as you change something you would want to see.
    const showPhoto = () => { if (!E.map) return; E.map = false; $$('[data-o=map]', dev).forEach((b) => { b.classList.remove('on'); b.setAttribute('aria-pressed', 'false'); }); const b = $('.side [data-a=map]', dev); if (b) { b.textContent = 'Show the map'; b.setAttribute('aria-pressed', 'false'); } };
    const mapHint = () => E.map && toast(dev, 'Light is near. Tap what should stay sharp.');

    const art = (k) => (k.img ? `<img src="${k.img}" alt="">` : k.emoji ? `<svg viewBox="0 0 100 100"><text x="50" y="82" text-anchor="middle" font-size="84">${k.emoji}</text></svg>` : k.tag ? tagArt(k.tag, k.i) : stickerArt(k.id));
    const tagArt = (text, i) => { const w = text.length * 12 + 58; return `<svg viewBox="0 0 ${w} 50"><rect x="2" y="2" width="${w - 4}" height="46" rx="12" fill="#fff"/><g transform="translate(12 13)" fill="none" stroke="#e8476a" stroke-width="2.6">${i ? '<path d="M12 24C4 15 2 12 2 9a10 9 0 0120 0c0 3-2 6-10 15z"/><circle cx="12" cy="9" r="3"/>' : '<rect x="2" y="3" width="20" height="19" rx="4"/><path d="M2 9h20M8 0v5M16 0v5"/>'}</g><text x="44" y="33" font-family="Avenir Next,Trebuchet MS,sans-serif" font-weight="800" font-size="20" fill="#1b1c20">${text}</text></svg>`; };
    const stickers = () => {
      $$('.stk', wrap).forEach((e) => e.remove()); if (cutting) return;
      st().stickers.forEach((k, i) => {
        const el = document.createElement('div'); el.className = 'stk' + (i === sel ? ' on' : '');
        el.innerHTML = (k.text != null ? '<div class="txt"></div>' : art(k)) + `<button class="x" aria-label="Remove">${I.x}</button><div class="h" title="Resize and turn">${I.size}</div>`;
        const tx = $('.txt', el);
        const place = () => { el.style.left = k.x * 100 + '%'; el.style.top = k.y * 100 + '%'; if (tx) { tx.style.fontSize = k.w * wrap.clientWidth * 0.2 + 'px'; } else el.style.width = k.w * 100 + '%'; el.style.transform = `translate(-50%,-50%) rotate(${k.r}deg)`; };
        if (tx) { tx.textContent = k.text; tx.addEventListener('dblclick', () => { tx.contentEditable = 'plaintext-only'; tx.focus(); }); tx.addEventListener('blur', () => { k.text = tx.textContent || 'Text'; tx.contentEditable = 'false'; commit(); }); }
        place(); wrap.append(el);
        drag(el, { start: (e) => { if (e.target.closest('.h,.x') || (tx && tx.isContentEditable)) return false; e.stopPropagation(); if (sel !== i) { sel = i; $$('.stk', wrap).forEach((o, j) => o.classList.toggle('on', j === i)); } return { x: k.x, y: k.y }; }, move: (dx, dy, o) => { k.x = o.x + dx / wrap.clientWidth; k.y = o.y + dy / wrap.clientHeight; place(); }, end: commit });
        drag($('.h', el), { start: (e) => { e.stopPropagation(); const b = wrap.getBoundingClientRect(), cx = b.left + k.x * b.width, cy = b.top + k.y * b.height; return { cx, cy, w: k.w, r: k.r, d: Math.hypot(e.clientX - cx, e.clientY - cy), a: Math.atan2(e.clientY - cy, e.clientX - cx) }; }, move: (_, __, o, e) => { k.w = clamp(o.w * Math.hypot(e.clientX - o.cx, e.clientY - o.cy) / o.d, 0.04, 1.6); k.r = o.r + (Math.atan2(e.clientY - o.cy, e.clientX - o.cx) - o.a) * 180 / Math.PI; if (Math.abs(k.r) < 4) k.r = 0; place(); }, end: commit });
        $('.x', el).onclick = () => { st().stickers.splice(i, 1); sel = -1; commit(); stickers(); };
      });
    };
    // Drawing the crop: the whole photo, and a box that can be drawn anew, moved, or pulled by its corners.
    const cutter = () => {
      $('.cutter', wrap)?.remove(); if (!cutting) return;
      wrap.insertAdjacentHTML('beforeend', `<div class="cutter"><div class="cut" hidden>${['nw', 'ne', 'sw', 'se'].map((k) => `<i class="${k}"></i>`).join('')}<b></b></div></div>`);
      const area = $('.cutter', wrap), box = $('.cut', area), c = cutting;
      const put = () => {
        box.hidden = !c.w; if (!c.w) return; const f = Engine.frame(pic, now()), w = Math.round(c.w * f.w * 3), h = Math.round(c.h * f.h * 3);
        Object.assign(box.style, { left: c.x * 100 + '%', top: c.y * 100 + '%', width: c.w * 100 + '%', height: c.h * 100 + '%' }); $('b', box).textContent = `${w} × ${h}`; const use = $('[data-c=use]', dev); if (use) use.disabled = c.w < 0.04 || c.h < 0.04;
      };
      drag(area, {
        start: (e) => { e.stopPropagation(); e.preventDefault(); const r = area.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height, k = e.target.className; return { x, y, r, was: { ...c }, how: c.w && /^(n|s)[we]$/.test(k) ? k : c.w && e.target.closest('.cut') ? 'move' : 'new' }; },
        move: (dx, dy, o) => {
          const u = dx / o.r.width, v = dy / o.r.height, w = o.was;
          if (o.how === 'move') { c.x = clamp(w.x + u, 0, 1 - w.w); c.y = clamp(w.y + v, 0, 1 - w.h); }
          else { const ax = o.how === 'new' ? clamp(o.x, 0, 1) : o.how[1] === 'w' ? w.x + w.w : w.x, ay = o.how === 'new' ? clamp(o.y, 0, 1) : o.how[0] === 'n' ? w.y + w.h : w.y, bx = clamp(o.how === 'new' ? o.x + u : (o.how[1] === 'w' ? w.x : w.x + w.w) + u, 0, 1), by = clamp(o.how === 'new' ? o.y + v : (o.how[0] === 'n' ? w.y : w.y + w.h) + v, 0, 1); c.x = Math.min(ax, bx); c.y = Math.min(ay, by); c.w = Math.abs(ax - bx); c.h = Math.abs(ay - by); }
          put();
        },
        end: put,
      });
      put();
    };
    const startCut = () => {
      const s = st(), f = Engine.frame(pic, s), F = Engine.frame(pic, whole(s)), [x, y] = Engine.toView(pic, whole(s), f.cx, f.cy), w = f.w / F.w, h = f.h / F.h;
      cutting = w > 0.98 && h > 0.98 ? { x: 0, y: 0, w: 0, h: 0 } : { x: clamp(x - w / 2, 0, 1), y: clamp(y - h / 2, 0, 1), w: Math.min(1, w), h: Math.min(1, h) };
      split = null; refresh(); toast(dev, 'Draw a box around what you want to keep');
    };
    const useCut = () => {
      const s = st(), c = cutting, F = Engine.frame(pic, whole(s)), [x, y] = Engine.toPhoto(pic, whole(s), c.x + c.w / 2, c.y + c.h / 2);
      Object.assign(s, { aspect: 'free', free: c.w * F.w / (c.h * F.h), zoom: 1, cx: x, cy: y }); s.zoom = Math.max(1, Engine.frame(pic, s).w / (c.w * F.w)); cutting = null; commit('Crop drawn'); refresh();
    };
    const overlay = () => {
      $('.split', wrap)?.remove(); $('.hist.float', view)?.remove(); cutter();
      if (E.scope && !side && adjusting()) view.insertAdjacentHTML('beforeend', '<canvas class="hist float" aria-label="Histogram"></canvas>');
      E.fresh = true;
      if (split != null) { wrap.insertAdjacentHTML('beforeend', '<div class="split" role="slider" aria-label="Before and after" tabindex="0"></div>'); drag($('.split', wrap), { start: (e) => { e.stopPropagation(); return split; }, move: (dx, _, v) => { split = clamp(v + dx / wrap.clientWidth, 0, 1); paint(); } }); }
      stickers(); pens();
    };
    // Drawing is on while the Markup tab is open. In Everything it has a switch of its own.
    const drawing = () => !cutting && variant !== 'touch' && (side ? E.pens : E.tool === 'mark');
    const ink = {
      marks: () => st().marks, ratio: () => pic.w / pic.h, middle: () => Engine.toPhoto(pic, st(), 0.5, 0.45), unit: () => pic.w / Engine.frame(pic, st()).w * canvas.clientWidth / 1000,
      to: (x, y) => { const v = Engine.toView(pic, st(), x, y); return [v[0] * canvas.clientWidth, v[1] * canvas.clientHeight]; }, from: (x, y) => Engine.toPhoto(pic, st(), x / canvas.clientWidth, y / canvas.clientHeight),
      paint: () => paint(), commit: (n) => { commit(n); bar(); }, refresh: () => refresh(), panel: () => { const el = $('.inks', dev); if (el) Markup.panel(el, ink, dev); }, touch: () => pens(), hands: () => {},
    };
    const pens = () => { $('.inkpad', wrap)?.remove(); ink.hands = () => {}; if (drawing()) requestAnimationFrame(() => { if (alive && drawing()) ink.hands = Markup.attach(wrap, ink).hands; }); };
    const markPanel = (el) => {
      if (side && !E.pens) { el.innerHTML = `<div class="row"><button class="pill" data-pens>${I.mark} Draw on the photo</button></div>`; $('[data-pens]', el).onclick = () => { E.pens = true; split = null; refresh(); }; return; }
      el.innerHTML = `<div class="inks"></div>${side ? '<div class="row"><button class="pill" data-pens>Done drawing</button></div>' : ''}`; Markup.panel($('.inks', el), ink, dev);
      const d = $('[data-pens]', el); if (d) d.onclick = () => { E.pens = false; refresh(); };
    };

    const thumbs = (el, list, make, size = 152) => list.forEach((id) => { const c = $(`[data-id="${id}"] canvas`, el); if (c) Engine.draw(c, pic, { ...Engine.blank(), aspect: 'square', ...make(id) }, size, 0.6); });
    const chip = (on, attr, label) => `<button class="chip${on ? ' on' : ''}" aria-pressed="${!!on}" ${attr}>${label}</button>`;
    const isAuto = () => { const s = st(), a = Engine.auto(pic); return Object.entries(a).every(([k, v]) => s[k] === v); };
    const doAuto = () => { const s = st(), on = isAuto(), a = Engine.auto(pic); for (const k in a) s[k] = on ? 0 : a[k]; commit(on ? 'Auto off' : 'Auto'); refresh(); toast(dev, on ? 'Auto off' : 'Auto on'); };

    const LK = Object.keys(Engine.LOOKS);
    const looksPanel = (el) => {
      const s = st(), tabs = `<div class="chips tight mid">${chip(E.looks === 'ours', 'data-lk="ours"', 'Looks')}${chip(E.looks === 'yours', 'data-lk="yours"', 'Your presets')}</div>`;
      const wire = () => $$('[data-lk]', el).forEach((b) => b.onclick = () => { E.looks = b.dataset.lk; looksPanel(el); });
      if (E.looks === 'yours') { presetPanel(el, tabs); return wire(); }
      el.innerHTML = `${tabs}<div class="looks"><button class="look${isAuto() ? ' on' : ''}" data-auto><canvas></canvas>Auto</button>${LK.map((k) => `<button class="look${s.look === k ? ' on' : ''}" data-id="${k}"><canvas></canvas>${Engine.LOOKS[k][0]}</button>`).join('')}</div><div class="d"></div>`;
      Engine.draw($('[data-auto] canvas', el), pic, { ...Engine.blank(), aspect: 'square', ...Engine.auto(pic) }, 152);
      thumbs(el, LK, (look) => ({ look })); wire();
      $('[data-auto]', el).onclick = doAuto;
      $$('[data-id]', el).forEach((b) => b.onclick = () => { s.look = b.dataset.id; $$('[data-id]', el).forEach((o) => o.classList.toggle('on', o === b)); $('.d', el).hidden = s.look === 'none'; commit(); bar(); paint(); });
      syncs.push(dial($('.d', el), { get: () => s.lookAmt, set: (v) => { s.lookAmt = v; paint(); }, min: 0, done: () => { commit(); bar(); }, unit: '%' }));
      $('.d', el).hidden = s.look === 'none';
    };
    const same = (v) => JSON.stringify(Presets.pick(st())) === JSON.stringify(Presets.pick({ ...Engine.blank(), ...v }));
    const usePreset = (v, n) => { Object.assign(st(), Object.fromEntries(Engine.KEYS.map((k) => [k, 0])), { look: 'none', lookAmt: 100 }, v); commit(n ? `Preset “${n}”` : 'Preset off'); refresh(); };
    const presetPanel = (el, tabs) => {
      const all = Presets.all(), at = all.findIndex(({ v }) => same(v)), mine = at >= 0 ? all[at] : null, some = Object.keys(Presets.pick(st())).length;
      el.innerHTML = `${tabs}<div class="looks"><button class="look" data-p="save" ${some && !mine ? '' : 'disabled'}><span class="pic">${I.plus}</span>Save this</button><button class="look" data-p="load"><span class="pic">${I.up}</span>Load a file</button>${all.map(({ n }, i) => `<button class="look${i === at ? ' on' : ''}" data-id="${i}"><canvas></canvas><span class="nm"></span></button>`).join('')}</div>
        ${mine ? `<div class="row prow"><input class="name" aria-label="Name" maxlength="40"><button class="chip" data-p="file">${I.share} Save as file</button><button class="chip" data-p="gone" aria-label="Delete">${I.x}</button></div>` : `<p class="mut mid2">${some ? 'Save the sliders and look of this photo, and use them on any other.' : 'Change something first, or tap a preset.'}</p>`}<input type="file" hidden accept=".json,.xmp">`;
      $$('.nm', el).forEach((n, i) => { n.textContent = all[i].n; });
      all.forEach(({ v }, i) => Engine.draw($(`[data-id="${i}"] canvas`, el), pic, { ...Engine.blank(), aspect: 'square', ...v }, 152, 0.6));
      $$('[data-id]', el).forEach((b) => b.onclick = () => (+b.dataset.id === at ? usePreset({}) : usePreset(all[b.dataset.id].v, all[b.dataset.id].n)));
      $('[data-p=save]', el).onclick = () => { Presets.add(`My preset ${all.length + 1}`, Presets.pick(st())); presetPanel(el, tabs); again(el); const n = $('.name', el); n?.focus(); n?.select(); };
      const input = $('input[type=file]', el); $('[data-p=load]', el).onclick = () => input.click();
      input.onchange = async () => { try { const { n, v, missed } = await Presets.read(input.files[0]); Presets.add(n, v); usePreset(v, n); toast(dev, missed ? `Added, without ${missed} settings Gallery lacks` : `Added “${n}”`); } catch { toast(dev, 'That is not a preset Gallery can read'); } };
      if (mine) {
        const n = $('.name', el); n.value = mine.n; n.onchange = () => { Presets.rename(at, n.value.trim() || mine.n); presetPanel(el, tabs); again(el); };
        $('[data-p=file]', el).onclick = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(Presets.file(mine)); a.download = `${mine.n}.json`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); };
        $('[data-p=gone]', el).onclick = () => { Presets.remove(at); presetPanel(el, tabs); again(el); toast(dev, `“${mine.n}” deleted`); };
      }
    };
    const again = (el) => $$('[data-lk]', el).forEach((b) => b.onclick = () => { E.looks = b.dataset.lk; looksPanel(el); });
    const adjustPanel = (el) => {
      const s = st(), K = [...Engine.KEYS, ...(pic.depth ? DEPTH : [])]; if (!K.includes(E.knob)) E.knob = 'exposure';
      el.innerHTML = `<div class="chips tight mid">${chip(E.scope, 'data-o="scope"', `${I.hist} Histogram`)}${pic.depth ? chip(E.map, 'data-o="map"', `${I.depth} Depth map`) : ''}</div>${E.scope ? '<div class="sc"></div>' : ''}<div class="d"></div><div class="knobs"><button class="knob wand${isAuto() ? ' on' : ''}" data-auto><i>${I.wand}</i>Auto</button>${K.map((k) => `<button class="knob${E.knob === k ? ' on' : ''}" data-k="${k}"><i>${I[k]}</i>${LABEL[k]}</button>`).join('')}</div>`;
      if (E.scope) scopeChips($('.sc', el));
      const ring = () => $$('[data-k]', el).forEach((b) => $('i', b).style.setProperty('--a', Math.abs(s[b.dataset.k]) * 3.6 + 'deg'));
      const turn = () => { const d = document.createElement('div'); d.className = 'd'; $('.d', el).replaceWith(d); if (DEPTH.includes(E.knob)) wantFocus(); dial(d, { get: () => s[E.knob], set: (v) => { if (v !== s[E.knob]) showPhoto(); s[E.knob] = v; ring(); paint(); }, min: E.knob === 'dBlur' ? 0 : -100, say: E.knob === 'dBlur' ? stop : null, done: () => { commit(); bar(); } }); };
      turn(); ring();
      $$('[data-k]', el).forEach((b) => b.onclick = () => { E.knob = b.dataset.k; $$('[data-k]', el).forEach((o) => o.classList.toggle('on', o === b)); turn(); b.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' }); if (DEPTH.includes(E.knob)) toast(dev, 'Tap the photo to choose what stays sharp'); });
      $('[data-auto]', el).onclick = doAuto;
      $$('[data-o]', el).forEach((b) => b.onclick = () => { const k = b.dataset.o; E[k] = !E[k]; if (k === 'map' && E.map) { E.knob = DEPTH.includes(E.knob) ? E.knob : 'dBlur'; wantFocus(); } refresh(); if (k === 'map') mapHint(); const on = $('.knob.on[data-k]', under); if (on) on.parentNode.scrollLeft = on.offsetLeft - on.parentNode.clientWidth / 2 + 36; });
    };
    const portraitPanel = (el) => {
      const s = st(), L = Object.keys(Engine.LIGHTS); wantFocus(); const f = Engine.frame(pic, s), near = { ...Engine.blank(), aspect: 'square', cx: s.px, cy: s.py, zoom: clamp(Math.min(f.w, f.h) / (s.pd * pic.w * 6), 1, 3), dAt: s.dAt, px: s.px, py: s.py, pd: s.pd, dBlur: s.dBlur };
      el.innerHTML = `${side ? '' : `<div class="chips tight mid">${chip(E.turnOf === 'dBlur', 'data-w="dBlur"', `${I.dBlur} Blur`)}${chip(E.turnOf === 'lightAmt', 'data-w="lightAmt"', `${I.dLight} Light`)}${chip(E.map, 'data-o="map"', `${I.depth} Depth map`)}</div>`}<div class="d"></div><div class="looks lights">${L.map((k) => `<button class="look${s.light === k ? ' on' : ''}" data-id="${k}"><canvas></canvas>${Engine.LIGHTS[k]}</button>`).join('')}</div>`;
      L.forEach((light) => Engine.draw($(`[data-id="${light}"] canvas`, el), pic, { ...near, light, lightAmt: 100 }, 152));
      const turn = () => {
        const w = side ? 'lightAmt' : E.turnOf, d = document.createElement('div'); d.className = 'd'; $('.d', el).replaceWith(d); d.hidden = w === 'lightAmt' && s.light === 'natural' && !!side;
        dial(d, { get: () => (w === 'lightAmt' && s.light === 'natural' ? 0 : s[w]), set: (v) => { if (w === 'lightAmt' && s.light === 'natural') return; showPhoto(); s[w] = v; paint(); }, min: 0, say: w === 'dBlur' ? stop : (v) => (s.light === 'natural' ? 'Pick a light' : v + '%'), done: () => { commit(); } });
        $$('[data-w]', el).forEach((o) => o.classList.toggle('on', o.dataset.w === E.turnOf));
      };
      turn();
      $$('[data-w]', el).forEach((b) => b.onclick = () => { E.turnOf = b.dataset.w; turn(); });
      $$('[data-id]', el).forEach((b) => b.onclick = () => { showPhoto(); s.light = b.dataset.id; if (s.light !== 'natural') E.turnOf = 'lightAmt'; turn(); $$('[data-id]', el).forEach((o) => o.classList.toggle('on', o === b)); commit(); paint(); });
      const m = $('[data-o=map]', el); if (m) m.onclick = () => { E.map = !E.map; portraitPanel(el); paint(); mapHint(); };
    };
    const straighten = () => {
      const s = st(), { deg, sure } = Engine.level(pic);
      if (sure < 1.3) toast(dev, 'No clear horizon or wall to go by'); else if (Math.abs(deg - s.tilt) < 0.4) toast(dev, 'It is straight already');
      else { const by = Math.abs(deg - s.tilt); s.tilt = deg; commit(`Straightened by itself`); refresh(); toast(dev, `Straightened by ${by.toFixed(1)}°`); }
    };
    const cropPanel = (el) => {
      const s = st(), A = [['original', 'Original'], ['square', 'Square'], ['4:5', '4:5'], ['5:4', '5:4'], ['3:2', '3:2'], ['16:9', '16:9'], ['9:16', '9:16']];
      if (cutting) { el.innerHTML = `<p class="mut mid2">Draw a box on the photo. Drag inside it to move it, or pull a corner.</p><div class="row" style="justify-content:center;padding-bottom:10px"><button class="pill" data-c="no">Cancel</button><button class="pill pri" data-c="use">Use this crop</button></div>`; $('[data-c=no]', el).onclick = () => { cutting = null; refresh(); }; $('[data-c=use]', el).onclick = useCut; $('[data-c=use]', el).disabled = !cutting.w; return; }
      el.innerHTML = `<div class="d"></div><div class="acts"><button class="pill" data-c="level">${I.wand} Straighten</button><button class="pill" data-c="turn">${I.rot} Turn</button><button class="pill" data-c="flip">${I.flip} Mirror</button></div><div class="chips tight">${chip(s.aspect === 'free', 'data-c="draw"', `${I.draw} Draw a box`)}${A.map(([k, l]) => chip(s.aspect === k, `data-as="${k}"`, l)).join('')}</div><div class="chips tight">${Object.entries(GRIDS).map(([k, [l]]) => chip(E.grid === k, `data-g="${k}"`, l)).join('')}</div>`;
      dial($('.d', el), { get: () => s.tilt, set: (v) => { s.tilt = v; paint(); }, min: -45, max: 45, unit: '°', done: () => { commit(); bar(); } });
      $('[data-c=level]', el).onclick = straighten; $('[data-c=draw]', el).onclick = startCut;
      $('[data-c=turn]', el).onclick = () => { s.turn = (s.turn + 1) % 4; if (s.aspect === 'free') s.free = 1 / s.free; commit(); bar(); paint(); };
      $('[data-c=flip]', el).onclick = () => { s.flip *= -1; commit(); bar(); paint(); };
      $$('[data-as]', el).forEach((b) => b.onclick = () => { s.aspect = b.dataset.as; if (s.aspect === 'original') Object.assign(s, { zoom: 1, cx: 0.5, cy: 0.5 }); $$('[data-as],[data-c=draw]', el).forEach((o) => o.classList.toggle('on', o === b)); commit(); bar(); paint(); });
      $$('[data-g]', el).forEach((b) => b.onclick = () => { const k = b.dataset.g; if (k === E.grid && /spiral|triangle/.test(k)) E.gridTurn = (E.gridTurn + 1) % 4; else if (/spiral|triangle/.test(k)) toast(dev, 'Tap it again to turn it'); E.grid = k; $$('[data-g]', el).forEach((o) => o.classList.toggle('on', o === b)); paint(); });
    };
    const addSticker = (what, w = 0.2, at) => {
      const s = st(), f = FACE[cur().k], ar = canvas.width / canvas.height, n = s.stickers.length;
      s.stickers.push(at && f && s.aspect === 'original' && !s.turn && !s.tilt && s.zoom === 1 && s.flip > 0 ? { ...what, x: f.x + at[0] * f.d, y: f.y + at[1] * f.d * ar, w: at[2] * f.d, r: 0 } : { ...what, x: 0.5 + (n % 3 - 1) * 0.08, y: 0.45 + (n % 4) * 0.06, w, r: 0 });
      sel = s.stickers.length - 1; commit(); bar(); stickers();
    };
    const pickLens = (id) => {
      const s = st(), f = FACE[cur().k];
      if (s.lens === 'none' && id !== 'none') { if (f) Object.assign(s, { lx: f.x, ly: f.y, ld: f.d, l0: f.d }); else { const [x, y] = Engine.toPhoto(pic, s, 0.5, 0.45); Object.assign(s, { lx: x, ly: y, ld: 0.1, l0: 0.1 }); } }
      s.lens = id; if (id !== 'none') toast(dev, f ? 'It found the face. Drag to move it.' : 'No face found. Drag it where you want it.');
    };
    const emojiPanel = (el) => {
      const G = [...(E.used.length ? ['Recent'] : []), ...Emoji.groups]; if (!G.includes(E.mood)) E.mood = 'Smileys';
      el.innerHTML = `<div class="row find"><input type="search" placeholder="Search every emoji" aria-label="Search every emoji"><button class="chip sm" data-tone aria-label="Skin tone" title="Skin tone">${'✋' + Emoji.tones[E.tone]}</button></div><div class="chips tight">${G.map((g) => `<button class="chip sm" data-mood="${g}">${g}</button>`).join('')}</div><div class="grid"></div>`;
      const grid = $('.grid', el), q = $('input', el);
      const fill = () => {
        const found = q.value.trim(), list = found ? Emoji.find(found) : E.mood === 'Recent' ? E.used.map((e) => ({ e, n: '' })) : Emoji.group(E.mood);
        $$('[data-mood]', el).forEach((b) => { const on = !found && b.dataset.mood === E.mood; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
        grid.scrollTop = 0; grid.replaceChildren(...list.map((k) => { const b = document.createElement('button'), e = Emoji.toned(k, E.tone); b.textContent = e; b.title = k.n; b.setAttribute('aria-label', k.n || e); b.dataset.e = e; return b; }));
        if (!list.length) grid.innerHTML = '<p class="mut">No emoji with that name</p>';
      };
      q.oninput = fill; fill();
      grid.onclick = (v) => { const e = v.target.closest('[data-e]')?.dataset.e; if (!e) return; E.used = [e, ...E.used.filter((o) => o !== e)].slice(0, 40); addSticker({ emoji: e }, 0.14); };
      $$('[data-mood]', el).forEach((b) => b.onclick = () => { E.mood = b.dataset.mood; q.value = ''; fill(); });
      const t = $('[data-tone]', el); t.onclick = () => { E.tone = (E.tone + 1) % 6; t.textContent = '✋' + Emoji.tones[E.tone]; fill(); };
    };
    const funPanel = (el) => {
      const s = st(), F = Object.keys(FXL);
      el.innerHTML = `<div class="chips tight mid">${[['lenses', 'Lenses'], ['effects', 'Effects'], ['stickers', 'Stickers']].map(([k, l]) => chip(E.fun === k, `data-f="${k}"`, l)).join('')}</div><div class="in"></div>`;
      const box = $('.in', el);
      if (E.fun === 'lenses') {
        box.innerHTML = `<div class="looks lens">${Lens.LIST.map((k) => `<button class="look${s.lens === k ? ' on' : ''}" data-id="${k}"><canvas></canvas>${Lens.name(k)}</button>`).join('')}</div><div class="d"></div>`;
        const f = FACE[cur().k] || { x: 0.5, y: 0.45, d: 0.1 }, near = { ...Engine.blank(), aspect: 'square', cx: f.x, cy: f.y, zoom: clamp(pic.h / (f.d * pic.w * 6), 1, 4), lx: f.x, ly: f.y, ld: f.d };
        Lens.LIST.forEach((k) => { const c = $(`[data-id="${k}"] canvas`, box), a = { ...near, lens: k }; Engine.draw(c, pic, a, 152); const v = Engine.frame(pic, a), [x, y] = Engine.toView(pic, a, f.x, f.y); Lens.draw(c.getContext('2d'), 152, 152, k, x * 152, y * 152, f.d * pic.w / v.w * 152, 2.2); });
        dial($('.d', box), { get: () => 100 * s.ld / (s.l0 || 0.1), set: (v) => { s.ld = v / 100 * (s.l0 || 0.1); paint(); }, min: 30, max: 300, unit: '%', done: () => { commit(); bar(); } });
        $('.d', box).hidden = s.lens === 'none';
        $$('[data-id]', box).forEach((b) => b.onclick = () => { pickLens(b.dataset.id); $$('[data-id]', box).forEach((o) => o.classList.toggle('on', o === b)); $('.d', box).hidden = s.lens === 'none'; commit(); bar(); paint(); });
      } else if (E.fun === 'effects') {
        box.innerHTML = `<div class="looks">${F.map((k) => `<button class="look${s.fx === k ? ' on' : ''}" data-id="${k}"><canvas></canvas>${FXL[k]}</button>`).join('')}</div><div class="d"></div>`;
        thumbs(box, F, (fx) => ({ fx, fxAmt: 70 }));
        dial($('.d', box), { get: () => s.fxAmt, set: (v) => { s.fxAmt = v; paint(); }, min: 0, unit: '%', done: () => { commit(); bar(); } });
        $('.d', box).hidden = s.fx === 'none';
        $$('[data-id]', box).forEach((b) => b.onclick = () => { s.fx = b.dataset.id; if (aims.has(s.fx) && FACE[cur().k]) { s.fxX = FACE[cur().k].x; s.fxY = FACE[cur().k].y + 0.06; } $$('[data-id]', box).forEach((o) => o.classList.toggle('on', o === b)); $('.d', box).hidden = s.fx === 'none'; if (aims.has(s.fx)) toast(dev, 'Drag on the photo to move it'); commit(); bar(); paint(); });
      } else {
        const shelves = [...Object.keys(STICKERS), 'Emoji', 'This photo', 'Yours'], [day, place] = META[cur().k], tile = (attr, a, n) => `<button class="look" ${attr}><span class="pic">${a}</span>${n}</button>`;
        const inside = E.shelf === 'Emoji' ? [] : E.shelf === 'This photo' ? [tile('data-tag="0"', tagArt(day, 0), 'Date'), tile('data-tag="1"', tagArt(place, 1), 'Place')] : E.shelf === 'Yours' ? [tile('data-up', I.up, 'Upload'), ...E.own.map((_, i) => tile(`data-own="${i}" aria-label="Your sticker ${i + 1}"`, '<img alt="">', ''))] : Object.entries(STICKERS[E.shelf]).map(([k, v]) => tile(`data-s="${k}"`, stickerArt(k), v.n));
        box.innerHTML = `<div class="chips tight">${shelves.map((k) => `<button class="chip sm${E.shelf === k ? ' on' : ''}" data-shelf="${k}">${k}</button>`).join('')}</div>${E.shelf === 'Emoji' ? '<div class="emo"></div>' : `<div class="looks">${inside.join('')}</div>`}${E.shelf === 'Yours' ? '<p class="mut mid2">A PNG with a see-through background works best.</p><input type="file" accept="image/*" hidden>' : ''}`;
        $$('[data-own] img', box).forEach((im, i) => { im.src = E.own[i]; });
        const row = $('.chips', box), on = $('.chip.on', row); row.scrollLeft = on.offsetLeft - row.clientWidth / 2 + 40;
        $$('[data-shelf]', box).forEach((b) => b.onclick = () => { E.shelf = b.dataset.shelf; funPanel(el); });
        $$('[data-s]', box).forEach((b) => b.onclick = () => addSticker({ id: b.dataset.s }, ST[b.dataset.s].w, ST[b.dataset.s].at));
        if (E.shelf === 'Emoji') emojiPanel($('.emo', box));
        $$('[data-tag]', box).forEach((b) => b.onclick = () => { const i = +b.dataset.tag; addSticker({ tag: i ? place : day, i }, 0.34); });
        $$('[data-own]', box).forEach((b) => b.onclick = () => addSticker({ img: E.own[b.dataset.own] }, 0.28));
        if (E.shelf === 'Yours') {
          const input = $('input', box); $('[data-up]', box).onclick = () => input.click();
          input.onchange = async () => { const file = input.files[0]; if (!file) return; try { const bmp = await createImageBitmap(file), k = Math.min(1, 512 / Math.max(bmp.width, bmp.height)), c = document.createElement('canvas'); c.width = Math.max(1, bmp.width * k); c.height = Math.max(1, bmp.height * k); c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height); E.own.push(c.toDataURL('image/png')); funPanel(el); addSticker({ img: E.own.at(-1) }, 0.28); } catch { toast(dev, 'This browser cannot open that picture'); } };
        }
      }
      $$('[data-f]', el).forEach((b) => b.onclick = () => {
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
    const PANEL = { looks: looksPanel, adjust: adjustPanel, portrait: portraitPanel, crop: cropPanel, fun: funPanel, mark: markPanel, clip: clipPanel };

    const strip = () => `<div class="strip">${E.media.map((m, i) => `<button class="${i === E.at ? 'on' : ''}" data-m="${i}" aria-label="Photo ${i + 1}"><img src="${P(m.k)}" alt="">${m.clip ? `<em>0:${m.clip}</em>` : ''}</button>`).join('')}</div>`;
    const wireStrip = (el) => $$('[data-m]', el).forEach((b) => b.onclick = () => open(+b.dataset.m));
    const bar = () => { const h = hist(); $('[data-a=undo]', dev).disabled = h.i === 0; $('[data-a=redo]', dev).disabled = h.i >= h.past.length - 1; $('[data-a=split]', dev).classList.toggle('on', split != null); $('.knob.wand', dev)?.classList.toggle('on', isAuto()); $('.wandb', dev)?.classList.toggle('on', isAuto()); };

    // Every step in the order it was made, newest first, as Lightroom does. Later steps stay until you change something.
    const log = () => {
      $('.log', dev)?.remove(); $('[data-a=log]', dev).classList.toggle('on', E.log); if (!E.log) return;
      const h = hist(), all = h.past.map((p) => JSON.parse(p.s)), el = document.createElement('section'); el.className = 'log'; el.setAttribute('aria-label', 'History');
      el.innerHTML = `<div class="row"><h3>History</h3>${btn('log', 'x', 'Close history')}</div><ol reversed>${h.past.map((p, i) => { const [n, v] = i ? (p.n ? [p.n, ''] : told(all[i - 1], all[i])) : ['Opened', '']; return `<li><button data-i="${i}" class="${i === h.i ? 'on' : i > h.i ? 'off' : ''}" ${i === h.i ? 'aria-current="step"' : ''}><small>${i || ''}</small><span></span><b></b></button></li>`.replace('<span></span>', () => `<span>${n.replace(/</g, '&lt;')}</span>`).replace('<b></b>', () => `<b>${String(v).replace(/</g, '&lt;')}</b>`); }).reverse().join('')}</ol><button class="pill" data-a="copyof" ${h.i ? '' : 'disabled'}>${I.copy} Save this step as a copy</button>`;
      $('.pro', dev).prepend(el);
      $$('[data-i]', el).forEach((b) => b.onclick = () => { const at = $('ol', el).scrollTop; jump(+b.dataset.i); sel = -1; cutting = null; refresh(); const n = $('.log ol', dev); n.scrollTop = at; $('[aria-current]', n)?.focus({ preventScroll: true }); });
    };
    after = () => { if (alive && pic) { bar(); log(); } };

    const refresh = () => {
      const s = st(), clip = cur().clip; syncs = [];
      if ((E.tool === 'clip' && !clip) || (E.tool === 'portrait' && !pic.depth)) E.tool = 'looks';
      if (variant === 'simple') {
        const T = [...(clip ? [['clip', 'Trim']] : []), ['looks', 'Looks'], ['adjust', 'Adjust'], ...(pic.depth ? [['portrait', 'Portrait']] : []), ['crop', 'Crop'], ['mark', 'Markup'], ['fun', 'Fun']];
        under.innerHTML = `${strip()}<div class="panel"></div><div class="tools">${T.map(([k, l]) => `<button class="${E.tool === k ? 'on' : ''}" data-t="${k}">${I[k]}${l}</button>`).join('')}</div>`;
        $$('.tools svg', under).forEach((v) => { v.style.width = v.style.height = '23px'; });
        PANEL[E.tool]($('.panel', under));
        $$('[data-t]', under).forEach((b) => b.onclick = () => { E.tool = b.dataset.t; sel = -1; Markup.S.sel = -1; cutting = null; refresh(); });
      } else if (variant === 'touch') {
        under.innerHTML = `${strip()}<div class="panel"><p style="text-align:center;margin:4px 20px 26px" class="mut">Slide up or down to pick a setting, left or right to change it. Double-tap for Auto.</p></div>`;
        tag();
      } else {
        under.innerHTML = strip();
        const G = { Light: ['exposure', 'contrast', 'highlights', 'shadows', 'fade'], Color: ['warmth', 'tint', 'saturation', 'vibrance'], Detail: ['sharpness', 'grain', 'vignette'], ...(pic.depth ? { Depth: DEPTH } : {}) };
        const keep = side.scrollTop;
        side.innerHTML = `<canvas class="hist" aria-label="Histogram"></canvas><div class="sc" style="margin:0 -14px"></div><div class="row" style="padding:10px 0 0"><button class="pill wandb" data-a="auto">${I.wand} Auto</button></div>${clip ? '<h4>Trim</h4><div class="c" style="margin:0 -14px"></div>' : ''}<h4>Look</h4><div class="l" style="margin:0 -18px"></div>${Object.entries(G).map(([g, ks]) => `<h4>${g}<span>${g === 'Depth' ? `<button class="mut" data-a="map" aria-pressed="${E.map}">${E.map ? 'Hide the map' : 'Show the map'}</button> · ` : ''}<button class="mut" data-r="${g}">Reset</button></span></h4>${g === 'Depth' ? '<p class="mut" style="margin:0 0 6px;font-size:13px">Click the photo to choose what stays sharp.</p>' : ''}${ks.map((k) => `<label class="sl${s[k] ? ' ch' : ''}"><span>${LABEL[k]}</span><input type="range" min="${k === 'dBlur' ? 0 : -100}" max="100" value="${s[k]}" data-k="${k}" id="sl-${k}"><output>${s[k]}</output></label>`).join('')}`).join('')}${pic.depth ? '<h4>Portrait light</h4><div class="po" style="margin:0 -18px"></div>' : ''}<h4>Crop</h4><div class="cr" style="margin:0 -18px"></div><h4>Markup</h4><div class="mp" style="margin:0 -18px"></div><h4>Fun</h4><div class="f" style="margin:0 -18px"></div>
          <div class="row" style="padding:16px 0 0"><button class="pill" data-a="copy">${I.copy} Copy edits</button><button class="pill" data-a="paste" ${E.paste ? '' : 'disabled'}>Paste</button></div>
          ${device === 'web' ? '<div class="keys"><kbd>\\</kbd> hold to compare · <kbd>A</kbd> auto · <kbd>R</kbd> turn · <kbd>S</kbd> straighten · <kbd>G</kbd> next grid · <kbd>H</kbd> history<br><kbd>C</kbd> copy edits · <kbd>V</kbd> paste · <kbd>←</kbd> <kbd>→</kbd> next photo<br>Double-click a slider to reset it</div>' : ''}`;
        scopeChips($('.sc', side));
        if (pic.depth) portraitPanel($('.po', side)); looksPanel($('.l', side)); cropPanel($('.cr', side)); markPanel($('.mp', side)); funPanel($('.f', side)); if (clip) clipPanel($('.c', side)); side.scrollTop = keep;
        const cr = $('.cr', side); cr.onpointerenter = () => { cropping = true; paint(); }; cr.onpointerleave = () => { cropping = false; paint(); }; cr.onfocusin = cr.onpointerenter; cr.onfocusout = cr.onpointerleave;
        $$('[data-k]', side).forEach((r) => { const show = () => { r.nextElementSibling.textContent = r.value; r.parentNode.classList.toggle('ch', +r.value !== 0); }; r.oninput = () => { E.knob = r.dataset.k; if (DEPTH.includes(E.knob)) wantFocus(); showPhoto(); s[r.dataset.k] = +r.value; show(); paint(); }; r.onchange = () => { commit(); bar(); }; r.ondblclick = () => { r.value = s[r.dataset.k] = 0; show(); commit(); bar(); paint(); }; });
        $$('[data-r]', side).forEach((b) => b.onclick = (e) => { e.preventDefault(); G[b.dataset.r].forEach((k) => s[k] = 0); commit(`${b.dataset.r} reset`); refresh(); });
      }
      wireStrip(under); bar(); log(); overlay(); paint();
    };
    const tag = (wheel) => {
      const s = st(); $('.tag', view)?.remove(); $('.wheel', view)?.remove();
      view.insertAdjacentHTML('beforeend', `<div class="tag">${LABEL[E.knob]} ${s[E.knob] > 0 ? '+' : ''}${s[E.knob]}</div>`);
      if (wheel) { const i = Engine.KEYS.indexOf(E.knob), a = clamp(i - 2, 0, Engine.KEYS.length - 5); view.insertAdjacentHTML('beforeend', `<div class="wheel">${Engine.KEYS.slice(a, a + 5).map((k) => `<div class="${k === E.knob ? 'on' : ''}"><span>${LABEL[k]}</span><span>${s[k]}</span></div>`).join('')}</div>`); }
    };
    const open = async (i) => { E.at = i; sel = -1; Markup.S.sel = -1; cutting = null; const p = await Engine.load(P(cur().k), DEPTHS[cur().k]); await Lens.ready; if (!alive) return; pic = p; hist(); t = st().t0; if (cur().clip && variant === 'simple') E.tool = 'clip'; refresh(); };

    // On the photo: hold to compare, drag to crop or aim an effect; in "On the photo" the drag is the whole editor.
    let lastTap = 0, hold, pinch = new Map();
    drag(view, {
      start: (e) => {
        if (e.target.closest('.stk,.split,.cutter,.inkpad')) return false;
        if (sel >= 0) { sel = -1; stickers(); }
        const s = st(); clearTimeout(hold); down = e;
        const worn = s.lens !== 'none' && E.fun === 'lenses' && (E.tool === 'fun' || side), cropping = (E.tool === 'crop' || worn) && variant !== 'touch', aim = aims.has(s.fx) && (E.tool === 'fun' || side);
        if (!cropping && !(aim && !side)) hold = setTimeout(() => { holding = true; paint(); }, 260);
        return { cx: s.cx, cy: s.cy, fx: s.fxX, fy: s.fxY, v: s[E.knob], i: Engine.KEYS.indexOf(E.knob), mode: variant === 'touch' ? null : worn ? 'lens' : aim ? 'aim' : 'crop', lens: worn && Engine.toView(pic, s, s.lx, s.ly) };
      },
      move: (dx, dy, o) => {
        clearTimeout(hold); if (holding || pinch.size > 1) return;
        const s = st(), f = Engine.frame(pic, s), w = canvas.clientWidth;
        if (variant === 'touch') {
          o.mode ||= Math.abs(dx) + Math.abs(dy) < 8 ? null : Math.abs(dy) > Math.abs(dx) ? 'pick' : 'set';
          if (o.mode === 'pick') { E.knob = Engine.KEYS[clamp(o.i - Math.round(dy / 34), 0, Engine.KEYS.length - 1)]; tag(true); }
          if (o.mode === 'set') { const v = o.v + dx / 2; s[E.knob] = Math.round(clamp(Math.abs(v) < 4 ? 0 : v, -100, 100)); tag(); paint(); }
        } else if (o.mode === 'lens') { [s.lx, s.ly] = Engine.toPhoto(pic, s, clamp(o.lens[0] + dx / w, 0, 1), clamp(o.lens[1] + dy / canvas.clientHeight, 0, 1)); paint(); }
        else if (o.mode === 'aim') { s.fxX = clamp(o.fx + dx / w, 0, 1); s.fxY = clamp(o.fy + dy / canvas.clientHeight, 0, 1); paint(); }
        else if (E.tool === 'crop' || side) { const k = f.w / w, x = -dx * k * s.flip, y = -dy * k; s.cx = o.cx + (Math.cos(f.ang) * x - Math.sin(f.ang) * y) / pic.w; s.cy = o.cy + (Math.sin(f.ang) * x + Math.cos(f.ang) * y) / pic.h; const g = Engine.frame(pic, s); s.cx = g.cx; s.cy = g.cy; paint(); }
      },
      end: (far) => {
        clearTimeout(hold);
        if (!far && !holding && down && adjusting() && pic.depth && (E.map || E.tool === 'portrait' && !side || DEPTH.includes(E.knob))) {
          const r = canvas.getBoundingClientRect(), x = (down.clientX - r.left) / r.width, y = (down.clientY - r.top) / r.height;
          if (x > 0 && x < 1 && y > 0 && y < 1) { focusAt(...Engine.toPhoto(pic, st(), x, y)); if (E.map) { showPhoto(); const s = st(); if (!s.dBlur && !s.dLight) { s.dBlur = 60; commit('Blur behind'); refresh(); } } const m = document.createElement('div'); m.className = 'spot'; m.style.left = x * 100 + '%'; m.style.top = y * 100 + '%'; wrap.append(m); setTimeout(() => m.remove(), 900); paint(); }
        }
        if (holding) { holding = false; paint(); } if (variant === 'touch') tag(); commit(); bar(); },
    });
    view.addEventListener('click', (e) => { if (variant === 'touch' && !e.target.closest('.stk')) { if (e.timeStamp - lastTap < 320) doAuto(); lastTap = e.timeStamp; } });
    const zoom = (k) => { if (cutting) return; const s = st(); s.zoom = clamp(s.zoom * k, 1, 6); paint(); };
    view.addEventListener('wheel', (e) => { e.preventDefault(); zoom(Math.exp(-e.deltaY / 400)); clearTimeout(hold); hold = setTimeout(() => { commit(); bar(); }, 300); }, { passive: false });
    view.addEventListener('pointerdown', (e) => pinch.set(e.pointerId, e));
    view.addEventListener('pointermove', (e) => { if (!pinch.has(e.pointerId)) return; if (pinch.size === 2) { const o = [...pinch.values()], d0 = Math.hypot(o[0].clientX - o[1].clientX, o[0].clientY - o[1].clientY); pinch.set(e.pointerId, e); const n = [...pinch.values()]; zoom(Math.hypot(n[0].clientX - n[1].clientX, n[0].clientY - n[1].clientY) / (d0 || 1)); } else pinch.set(e.pointerId, e); });
    const lift = (e) => pinch.delete(e.pointerId); addEventListener('pointerup', lift); addEventListener('pointercancel', lift);

    const LOOKKEYS = [...Engine.KEYS, ...DEPTH, 'dAt', 'light', 'lightAmt', 'look', 'lookAmt', 'fx', 'fxAmt'];
    const act = {
      undo: () => { step(-1); Markup.S.sel = -1; refresh(); }, redo: () => { step(1); Markup.S.sel = -1; refresh(); },
      split: () => { split = split == null ? 0.5 : null; overlay(); bar(); paint(); },
      swap: () => go(variant === 'pro' ? 'simple' : 'pro'), auto: () => doAuto(), map: () => { E.map = !E.map; if (E.map) wantFocus(); refresh(); mapHint(); }, log: () => { E.log = !E.log; log(); paint(); },
      save: () => { const s = st(); toast(dev, s.fx !== 'none' || s.lens !== 'none' || s.stickers.length ? 'Saved as a new photo, stacked with the original' : 'Saved. The original file is kept, go back any time.'); },
      ways: () => {
        const b = $('[data-a=ways]', dev), was = $('.ways', dev); if (was) { was.remove(); return b.setAttribute('aria-expanded', 'false'); } b.setAttribute('aria-expanded', 'true');
        $('.bar', dev).insertAdjacentHTML('beforeend', `<div class="ways" role="menu"><button role="menuitem" data-a="save"><b>Save</b><small>This photo shows your edit everywhere. The original file is kept, so you can go back at any time.</small></button><button role="menuitem" data-a="copyall"><b>Save a copy</b><small>Makes a new photo with your edit, stacked with this one. This one stays exactly as it is.</small></button></div>`);
      },
      copyall: () => toast(dev, 'Saved as a new photo, stacked with the original'),
      copyof: () => toast(dev, `Step ${hist().i} saved as a new photo, stacked with the original`),
      play: () => { playing = !playing; $$('[data-a=play]', dev).forEach((b) => b.innerHTML = I[playing ? 'pause' : 'play']); paint(); },
      mute: () => { const s = st(); s.mute = !s.mute; $$('[data-a=mute]', dev).forEach((b) => b.innerHTML = I[s.mute ? 'mute' : 'sound']); },
      grab: () => toast(dev, 'Frame saved as a photo'),
      copy: () => { E.paste = Object.fromEntries(LOOKKEYS.map((k) => [k, st()[k]])); $('[data-a=paste]', dev).disabled = false; toast(dev, 'Edits copied. Open another photo and paste.'); },
      paste: () => { if (!E.paste) return; Object.assign(st(), E.paste); commit('Edits pasted'); refresh(); toast(dev, 'Edits pasted'); },
    };
    const click = (e) => { const b = e.target.closest('[data-a]'); if (b?.dataset.a !== 'ways') { $('.ways', dev)?.remove(); $('[data-a=ways]', dev)?.setAttribute('aria-expanded', 'false'); } if (b) act[b.dataset.a]?.(); };
    dev.addEventListener('click', click);
    const key = (e) => {
      if (/INPUT|SELECT|TEXTAREA/.test(e.target.tagName) && e.target.type !== 'range') return; if (e.target.isContentEditable) return;
      const mod = e.metaKey || e.ctrlKey;
      if (mod && e.key.toLowerCase() === 'z') { e.preventDefault(); return act[e.shiftKey ? 'redo' : 'undo'](); }
      if (mod || !side) return;
      if (e.key === '\\') { if (!holding) { holding = true; paint(); } } else if (e.key === 'a') doAuto(); else if (e.key === 'c') act.copy(); else if (e.key === 'v') act.paste();
      else if (e.key === 's') straighten(); else if (e.key === 'h') act.log(); else if (e.key === 'g') { const k = Object.keys(GRIDS); E.grid = k[(k.indexOf(E.grid) + 1) % k.length]; cropping = true; refresh(); }
      else if (e.key === 'r') { st().turn = (st().turn + 1) % 4; commit(); bar(); paint(); }
      else if (/^Arrow(Left|Right)$/.test(e.key) && e.target.type !== 'range' && !e.target.closest?.('.dial')) open((E.at + (e.key === 'ArrowRight' ? 1 : E.media.length - 1)) % E.media.length);
    };
    const keyup = (e) => { if (e.key === '\\') { holding = false; paint(); } };
    addEventListener('keydown', key); addEventListener('keyup', keyup);
    const watch = new ResizeObserver(() => pic && paint()); watch.observe(view);
    open(E.at);
    return () => { alive = false; after = null; cancelAnimationFrame(raf); watch.disconnect(); dev.removeEventListener('click', click); removeEventListener('keydown', key); removeEventListener('keyup', keyup); removeEventListener('pointerup', lift); removeEventListener('pointercancel', lift); };
  };

  IDEAS.push({
    id: 'editor', title: 'Editor', mount, best: { simple: 'phone', touch: 'phone', pro: 'web' },
    lead: 'One editor with an easy front and a deep back. Every version works on the same edit, so you can switch between them halfway through.',
    variants: [
      ['simple', 'One tap first', 'Pick a look, then nudge it with the dial. Portrait blurs or lights what is behind, Crop can straighten by itself (try the bench by the bay), Markup draws arrows, notes and highlights as on the iPhone, Fun has 21 lenses and every emoji, and the clock shows each step you made. On a wide screen, Everything opens all of it at once.'],
      ['touch', 'On the photo', 'No panels. The photo is the control: slide up or down to choose, sideways to change, double-tap for Auto.'],
      ['pro', 'Everything open', 'For photographers: four kinds of histogram, every slider, depth, presets, copy and paste between photos, before and after, keys. On the web it is one button away from the simple editor, on the same edit.'],
    ],
    notes: `<div><h2>What to judge</h2><ul><li>Can someone who never edits get a better photo in two taps?</li><li>Are the histogram and the depth map out of the way until you want them?</li><li>Does the blur look like a real lens, and which portrait lights would you use?</li><li>Do you find a step again in the history, and do you miss a name on any?</li><li>Which lenses make you smile, and which are missing?</li><li>Would you keep your own presets here, or in another app?</li></ul></div>
      <div><h2>What it takes</h2><ul><li>Today the server stores exposure, contrast, saturation and invert. The other sliders and the looks need new fields there and the same maths in four places: server, web, iOS and Android.</li><li>The depth map is there already for photos with a Spatial Scene. The blur and the six portrait lights are drawn from it here, live, and their edges follow the photo. iPhone portraits carry a depth map of their own, which would be sharper still.</li><li>History needs a new place to live: Gallery stores the result of an edit, not the steps. Keeping the steps next to it would let you go back a week later, on another device.</li><li>Emoji are drawn by your device, so they look different on an iPhone and on Android. A saved copy keeps the ones you saw.</li><li>Straightening here is real: it looks for lines in the photo, with no model. But Gallery stores only quarter turns today, so a small angle needs a new field, next to the sliders. A drawn box on a straight photo is the crop Gallery already stores.</li><li>Lenses need the eyes. Gallery stores a box around each face, and its face model finds the eyes but does not keep them. The dogs here were marked by hand, and pets need their own model.</li><li>Presets from Lightroom (.xmp) come close, but its color curves and masks have no match here.</li></ul></div>`,
  });
}

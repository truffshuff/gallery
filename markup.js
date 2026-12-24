// Drawing on a picture, after Markup on the iPhone. The editor and the collage maker share it.
// A mark is { t, c, w, o, p }: its kind, color, thickness (thousandths of the picture's width), opacity, and points in
// parts of the picture, so an arrow stays on what it points at when the picture is cropped later.
{
  const ico = (d) => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
  const TOOLS = {
    pen: ['Pen', 'M12 3l4 9-3 8h-2l-3-8zM8 12h8'], marker: ['Highlighter', 'M9 3h6v8l2 3v6H7v-6l2-3zM7 14h10'], pencil: ['Pencil', 'M12 3l3 5v12H9V8zM9 8h6'],
    eraser: ['Eraser', 'M8 4h8v9H8zM8 13h8v4a3 3 0 01-3 3h-2a3 3 0 01-3-3z'], move: ['Select', 'M5 3l14 9-6 1 3 7-3 1-3-7-5 4z'], ruler: ['Ruler', 'M3 15L15 3l6 6L9 21zM7 11l2 2M10 8l3 3M13 5l2 2'],
  };
  const ADD = {
    text: ['Text', 'M5 6V4h14v2M12 4v16M9 20h6'], arrow: ['Arrow', 'M4 20L20 4M10 4h10v10'], line: ['Line', 'M4 20L20 4'], rect: ['Box', 'M4 6h16v12H4z'], oval: ['Circle', 'M12 4a8 8 0 100 16 8 8 0 000-16'],
    bubble: ['Bubble', 'M4 5h16v11H11l-5 4v-4H4z'], star: ['Star', 'M12 3l2.700 6 6.300.600-4.800 4.200 1.500 6.200L12 16.700 6.300 20l1.500-6.200L3 9.600l6.300-.600z'], loupe: ['Magnifier', 'M11 4a7 7 0 100 14 7 7 0 000-14M16 16l5 5M8 11h6M11 8v6'], sign: ['Signature', 'M3 17c4-10 7-13 8-10s-5 10-3 10 4-6 6-6-1 5 1 5 3-2 6-3M3 21h18'],
  };
  const FONTS = { system: ['Plain', 'Avenir Next,system-ui,sans-serif', 700], round: ['Round', 'ui-rounded,Trebuchet MS,sans-serif', 800], serif: ['Serif', 'Georgia,serif', 700], hand: ['Hand', 'Bradley Hand,Segoe Print,Comic Sans MS,cursive', 700], mono: ['Typed', 'Courier New,monospace', 700] };
  const COLORS = ['#e5383b', '#f77f00', '#ffd23f', '#2fa84f', '#1d7afc', '#8a4fff', '#ffffff', '#111111'];
  const DRAWS = ['pen', 'marker', 'pencil'], START = { pen: [8, 100], marker: [34, 45], pencil: [5, 90] };
  const fontOf = (k, size) => { const [, f, w] = FONTS[k] || FONTS.system; return `${w} ${size}px ${f}`; };

  const path = (c, q) => { c.beginPath(); c.moveTo(...q[0]); if (q.length < 3) q.slice(1).forEach((p) => c.lineTo(...p)); else { for (let i = 1; i < q.length - 1; i++) c.quadraticCurveTo(q[i][0], q[i][1], (q[i][0] + q[i + 1][0]) / 2, (q[i][1] + q[i + 1][1]) / 2); c.lineTo(...q.at(-1)); } if (q.length === 1) c.lineTo(q[0][0] + 0.1, q[0][1]); };
  const dark = (h) => { const n = parseInt(h.slice(1), 16); return (n >> 16) * 0.3 + (n >> 8 & 255) * 0.59 + (n & 255) * 0.11 < 150; };
  const textSize = (c, m, unit) => { c.font = fontOf(m.f, m.w * unit); const L = m.text.split('\n'); return [Math.max(...L.map((l) => c.measureText(l).width)), L.length * m.w * unit * 1.2]; };

  // `to` puts a point of the picture on the canvas, `unit` is a thousandth of the picture's width there.
  const one = (c, m, to, unit) => {
    const q = m.p.map((p) => to(...p)), w = Math.max(0.6, m.w * unit); c.save(); c.globalAlpha = m.o / 100; c.strokeStyle = c.fillStyle = m.c; c.lineWidth = w; c.lineCap = c.lineJoin = 'round';
    const [[x0, y0], [x1, y1] = [0, 0]] = q, x = Math.min(x0, x1), y = Math.min(y0, y1), W = Math.abs(x1 - x0), H = Math.abs(y1 - y0), paint = () => { if (m.fill) c.fill(); c.stroke(); };
    if (m.t === 'pen') { path(c, q); c.stroke(); }
    else if (m.t === 'marker') { c.globalCompositeOperation = 'multiply'; c.lineCap = 'butt'; path(c, q); c.stroke(); }
    else if (m.t === 'pencil') { for (let k = 0; k < 4; k++) { c.globalAlpha = m.o / 100 * 0.42; c.lineWidth = w * (0.7 - k * 0.1); path(c, q.map(([a, b], i) => [a + Math.sin(i * 12.9 + k * 78) * w * 0.22, b + Math.cos(i * 7.7 + k * 37) * w * 0.22])); c.stroke(); } }
    else if (m.t === 'line' || m.t === 'arrow') { const a = Math.atan2(y1 - y0, x1 - x0), h = m.t === 'arrow' ? Math.max(w * 3.4, 9 * unit) : 0; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); if (h) for (const d of [-1, 1]) { c.moveTo(x1, y1); c.lineTo(x1 - h * Math.cos(a + d * 0.55), y1 - h * Math.sin(a + d * 0.55)); } c.stroke(); }
    else if (m.t === 'rect') { c.beginPath(); c.roundRect(x, y, W, H, Math.min(w, W / 4, H / 4)); paint(); }
    else if (m.t === 'oval') { c.beginPath(); c.ellipse(x + W / 2, y + H / 2, W / 2, H / 2, 0, 0, 7); paint(); }
    else if (m.t === 'star') { c.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 0.42 : 1, a = i * Math.PI / 5 - Math.PI / 2; c.lineTo(x + W / 2 + Math.cos(a) * r * W / 2, y + H / 2 + Math.sin(a) * r * H / 2); } c.closePath(); paint(); }
    else if (m.t === 'bubble') { const r = Math.min(W, H) * 0.24, b = y + H * 0.8; c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + W, y, x + W, b, r); c.arcTo(x + W, b, x, b, r); c.lineTo(x + W * 0.42, b); c.lineTo(x + W * 0.16, y + H); c.lineTo(x + W * 0.22, b); c.arcTo(x, b, x, y, r); c.arcTo(x, y, x + W, y, r); c.closePath(); paint(); }
    else if (m.t === 'loupe') { const r = Math.hypot(x1 - x0, y1 - y0), k = 2, s = document.createElement('canvas'); s.width = s.height = Math.max(2, Math.round(r * 2)); s.getContext('2d').drawImage(c.canvas, x0 - r / k, y0 - r / k, 2 * r / k, 2 * r / k, 0, 0, s.width, s.height); c.beginPath(); c.arc(x0, y0, r, 0, 7); c.save(); c.clip(); c.globalAlpha = 1; c.drawImage(s, x0 - r, y0 - r, 2 * r, 2 * r); c.restore(); c.stroke(); }
    else if (m.t === 'text') { const [tw, th] = textSize(c, m, unit), L = m.text.split('\n'); if (m.fill) { c.beginPath(); c.roundRect(x0 - tw / 2 - w * 0.35, y0 - th / 2 - w * 0.12, tw + w * 0.7, th + w * 0.24, w * 0.3); c.fill(); c.fillStyle = dark(m.c) ? '#fff' : '#111'; } c.textAlign = 'center'; c.textBaseline = 'middle'; L.forEach((l, i) => c.fillText(l, x0, y0 + (i - (L.length - 1) / 2) * w * 1.2)); }
    else if (m.t === 'sign') { m.s.forEach((l) => { path(c, l.map(([a, b]) => [x + a * W, y + b * H])); c.stroke(); }); }
    c.restore();
  };

  // A stroke that is held still at its end becomes the neat shape it looks like.
  const neat = (p, ar) => {
    const q = p.map(([x, y]) => [x, y / ar]), a = q[0], z = q.at(-1), D = (u, v) => Math.hypot(u[0] - v[0], u[1] - v[1]), xs = q.map((v) => v[0]), ys = q.map((v) => v[1]), b = [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)], diag = Math.hypot(b[2] - b[0], b[3] - b[1]);
    if (diag < 0.03) return null; const back = (v) => [v[0], v[1] * ar];
    const off = (i, j) => Math.max(0, ...q.slice(i, j).map((v) => Math.abs((q[j][0] - q[i][0]) * (q[i][1] - v[1]) - (q[i][0] - v[0]) * (q[j][1] - q[i][1])) / (D(q[i], q[j]) || 1)));
    if (D(a, z) < diag * 0.25) { let s = 0; q.forEach((v, i) => { const n = q[(i + 1) % q.length]; s += v[0] * n[1] - n[0] * v[1]; }); return { t: Math.abs(s / 2) / ((b[2] - b[0]) * (b[3] - b[1])) > 0.87 ? 'rect' : 'oval', p: [back([b[0], b[1]]), back([b[2], b[3]])] }; }
    let k = 0; q.forEach((v, i) => { if (D(a, v) > D(a, q[k])) k = i; });
    if (off(0, k) > D(a, q[k]) * 0.12) return null;
    return { t: k < q.length * 0.93 && D(q[k], z) > diag * 0.05 ? 'arrow' : 'line', p: [p[0], p[k]] };
  };

  const boxOf = (m, to, unit) => { const q = m.p.map((p) => to(...p)); if (m.t === 'text') { const [w, h] = textSize(document.createElement('canvas').getContext('2d'), m, unit), [x, y] = q[0]; return [x - w / 2, y - h / 2, x + w / 2, y + h / 2]; } if (m.t === 'loupe') { const r = Math.hypot(q[1][0] - q[0][0], q[1][1] - q[0][1]); return [q[0][0] - r, q[0][1] - r, q[0][0] + r, q[0][1] + r]; } const xs = q.map((v) => v[0]), ys = q.map((v) => v[1]); return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)]; };
  const near = (m, x, y, to, unit, slack) => {
    if (DRAWS.includes(m.t) || m.t === 'line' || m.t === 'arrow') { const q = m.p.map((p) => to(...p)), r = m.w * unit / 2 + slack; return q.some((a, i) => { const b = q[i + 1] || a, l = (b[0] - a[0]) ** 2 + (b[1] - a[1]) ** 2, k = l ? clamp(((x - a[0]) * (b[0] - a[0]) + (y - a[1]) * (b[1] - a[1])) / l, 0, 1) : 0; return Math.hypot(a[0] + k * (b[0] - a[0]) - x, a[1] + k * (b[1] - a[1]) - y) < r; }); }
    const [a, b, c, d] = boxOf(m, to, unit); return x > a - slack && x < c + slack && y > b - slack && y < d + slack;
  };

  const S = { tool: 'pen', c: COLORS[0], w: Object.fromEntries(DRAWS.map((k) => [k, START[k][0]])), o: Object.fromEntries(DRAWS.map((k) => [k, START[k][1]])), ruler: false, more: false, sel: -1, sign: null };
  const NAMES = { ...Object.fromEntries(Object.entries({ ...TOOLS, ...ADD }).map(([k, [n]]) => [k, n])) };

  // `on` connects it to a picture: marks(), to, from, unit() in CSS pixels, ratio(), paint(), commit(name), panel().
  const attach = (wrap, on) => {
    $('.inkpad', wrap)?.remove(); const el = document.createElement('div'); el.className = 'inkpad'; el.dataset.tool = S.tool; wrap.append(el); let still, before = '';
    const marks = () => on.marks(), at = (e) => { const r = el.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    const hands = () => {
      el.innerHTML = ''; const m = S.tool === 'move' && marks()[S.sel]; if (!m) return; const [a, b, c, d] = boxOf(m, on.to, on.unit()), f = document.createElement('div'); f.className = 'mbox'; Object.assign(f.style, { left: a - 8 + 'px', top: b - 8 + 'px', width: c - a + 16 + 'px', height: d - b + 16 + 'px' }); el.append(f);
      if (m.p.length === 2) m.p.forEach((p, i) => { if (m.t === 'loupe' && !i) return; const [x, y] = on.to(...p), h = document.createElement('i'); h.dataset.h = i; h.style.left = x + 'px'; h.style.top = y + 'px'; el.append(h); });
    };
    drag(el, {
      start: (e) => {
        e.stopPropagation(); e.preventDefault(); before = JSON.stringify(marks()); const [x, y] = at(e), hit = () => { for (let i = marks().length - 1; i >= 0; i--) if (near(marks()[i], x, y, on.to, on.unit(), 9)) return i; return -1; };
        if (S.tool === 'eraser') { const i = hit(); if (i >= 0) { marks().splice(i, 1); S.sel = -1; on.paint(); } return { rub: true, gone: i >= 0 }; }
        if (S.tool === 'move') { const h = e.target.dataset.h; if (h == null) { S.sel = hit(); hands(); on.panel(); } const m = marks()[S.sel]; return m ? { m, h, was: JSON.parse(JSON.stringify(m.p)), x, y } : { none: true }; }
        const m = { t: S.tool, c: S.c, w: S.w[S.tool], o: S.o[S.tool], p: [on.from(x, y)] }; marks().push(m); on.paint(); return { m, new: true, x, y, last: [x, y] };
      },
      move: (dx, dy, o, e) => {
        const [x, y] = at(e);
        if (o.rub) { for (let i = marks().length - 1; i >= 0; i--) if (near(marks()[i], x, y, on.to, on.unit(), 9)) { marks().splice(i, 1); o.gone = true; } on.paint(); }
        else if (o.new && !o.neat) {
          if (S.ruler) { const a = Math.round(Math.atan2(y - o.y, x - o.x) / (Math.PI / 12)) * Math.PI / 12, r = Math.hypot(x - o.x, y - o.y); o.m.p = [o.m.p[0], on.from(o.x + Math.cos(a) * r, o.y + Math.sin(a) * r)]; }
          else if (Math.hypot(x - o.last[0], y - o.last[1]) > 2) { o.m.p.push(on.from(x, y)); o.last = [x, y]; clearTimeout(still); still = setTimeout(() => { const n = neat(o.m.p, on.ratio()); if (n) { Object.assign(o.m, n); o.neat = true; if (o.m.t !== 'line' || S.tool !== 'marker') o.m.o = Math.max(o.m.o, 60); on.paint(); } }, 550); }
          on.paint();
        } else if (o.m && !o.new) { const s = (p) => { const [a, b] = on.to(...p); return on.from(a + dx, b + dy); }; o.m.p = o.was.map((p, i) => (o.h == null || +o.h === i ? s(p) : p)); o.moved = true; on.paint(); hands(); }
      },
      end: () => { clearTimeout(still); done(); },
    });
    // What the drag did is known from the marks themselves, so ending it only has to name the step.
    const done = () => { const now = JSON.stringify(marks()); if (now === before) return; const a = JSON.parse(before).length, b = marks().length; before = now; on.commit(b > a ? `${NAMES[marks().at(-1).t]}` : b < a ? 'Erased' : 'Drawing moved'); on.panel(); };
    hands(); return { hands, el };
  };

  const add = (t, on, dev) => {
    if (t === 'sign' && !S.sign) return pad(dev, () => add(t, on, dev));
    const r = on.ratio(), [cx, cy] = on.middle?.() || [0.5, 0.5], k = 0.14, o = { c: S.c, o: 100, w: 9 }, box = (a, b) => [[cx - a, cy - b * r], [cx + a, cy + b * r]];
    on.marks().push(t === 'text' ? { ...o, t, text: 'Your text', f: 'system', w: 70, p: [[cx, cy]] } : t === 'loupe' ? { ...o, t, c: '#ffffff', p: [[cx, cy], [cx + 0.16, cy]] } : t === 'sign' ? { ...o, t, w: 6, s: S.sign, p: box(0.18, 0.08) } : { ...o, t, p: t === 'arrow' || t === 'line' ? [[cx - k, cy + k * r], [cx + k, cy - k * r]] : box(t === 'bubble' ? 0.18 : k, k) });
    S.sel = on.marks().length - 1; S.tool = 'move'; S.more = false; on.commit(NAMES[t]); on.refresh();
  };
  const pad = (dev, then) => {
    const el = document.createElement('div'); el.className = 'mpad'; el.innerHTML = `<div class="row"><h3>New signature</h3><div class="sp"></div><button class="chip" data-z="no">Cancel</button><button class="pill pri" data-z="ok" disabled>Use it</button></div><canvas width="900" height="360" aria-label="Sign here"></canvas><p class="mut" style="margin:6px 0 0;font-size:13px">Kept on this device only.</p>`; dev.append(el);
    const c = $('canvas', el), g = c.getContext('2d'), L = []; g.lineWidth = 7; g.lineCap = g.lineJoin = 'round';
    const put = (e) => { const r = c.getBoundingClientRect(); return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height]; };
    drag(c, { start: (e) => { e.preventDefault(); L.push([put(e)]); }, move: (_, __, ___, e) => { L.at(-1).push(put(e)); g.clearRect(0, 0, 900, 360); L.forEach((l) => { path(g, l.map(([a, b]) => [a * 900, b * 360])); g.stroke(); }); $('[data-z=ok]', el).disabled = false; } });
    $('[data-z=no]', el).onclick = () => el.remove(); $('[data-z=ok]', el).onclick = () => { const q = L.flat(), x = Math.min(...q.map((v) => v[0])), y = Math.min(...q.map((v) => v[1])), w = Math.max(...q.map((v) => v[0])) - x || 1, h = Math.max(...q.map((v) => v[1])) - y || 1; S.sign = L.map((l) => l.map(([a, b]) => [(a - x) / w, (b - y) / h])); el.remove(); then(); };
  };

  // The tools under the picture. With something selected, the colors and sliders are its own.
  const panel = (el, on, dev) => {
    const m = S.tool === 'move' ? on.marks()[S.sel] : null, k = DRAWS.includes(S.tool) ? S.tool : null, c = m ? m.c : S.c, show = !!(m || k), again = () => { on.touch?.(); panel(el, on, dev); };
    const tool = (id, [n, d], attr, isOn) => `<button class="mt${isOn ? ' on' : ''}" ${attr}="${id}" aria-pressed="${!!isOn}" style="${DRAWS.includes(id) ? `--c:${S.c}` : ''}">${ico(d)}<span>${n}</span></button>`;
    const range = (id, l, min, max, v, u) => `<label class="mr"><span>${l}</span><input type="range" min="${min}" max="${max}" value="${v}" data-r="${id}"><output>${v}${u}</output></label>`;
    el.innerHTML = `<div class="mts">${Object.entries(TOOLS).map(([id, t]) => tool(id, t, 'data-mt', id === 'ruler' ? S.ruler : S.tool === id)).join('')}<button class="mt${S.more ? ' on' : ''}" data-more aria-expanded="${S.more}">${I.plus}<span>Add</span></button></div>${S.more ? `<div class="mts add">${Object.entries(ADD).map(([id, t]) => tool(id, t, 'data-ma')).join('')}</div>` : ''}
      ${m?.t === 'text' ? `<div class="row"><textarea rows="1" class="name" aria-label="Your text"></textarea></div><div class="chips tight">${Object.entries(FONTS).map(([id, [n, f]]) => `<button class="chip sm${m.f === id ? ' on' : ''}" data-mf="${id}" style="font-family:${f}">${n}</button>`).join('')}</div>` : ''}
      ${show ? `<div class="mcs">${COLORS.map((x) => `<button class="sw${c === x ? ' on' : ''}" data-mc="${x}" style="background:${x}" aria-label="Color ${x}"></button>`).join('')}<label class="sw any${COLORS.includes(c) ? '' : ' on'}" title="Any color"><input type="color" value="${c}" aria-label="Any color"></label>${m && ['rect', 'oval', 'star', 'bubble', 'text'].includes(m.t) ? `<button class="chip sm${m.fill ? ' on' : ''}" data-fill>Fill</button>` : ''}${m ? '<button class="chip sm" data-gone>Delete</button>' : ''}</div>${range('w', m?.t === 'text' ? 'Size' : 'Thickness', m?.t === 'text' ? 20 : 2, m?.t === 'text' ? 240 : 70, m ? m.w : S.w[k], '')}${range('o', 'Opacity', 10, 100, m ? m.o : S.o[k], '%')}` : `<p class="mut mid2">${S.tool === 'eraser' ? 'Rub over a drawing to remove it. The photo is not touched.' : 'Tap a drawing to move it or change it.'}</p>`}
      ${k ? `<p class="mut mid2">${S.ruler ? 'The ruler keeps every line straight.' : 'Draw an arrow, circle or box and hold still: it becomes a neat one.'}</p>` : ''}`;
    $$('[data-mt]', el).forEach((b) => b.onclick = () => { const id = b.dataset.mt; if (id === 'ruler') { S.ruler = !S.ruler; if (S.ruler && !DRAWS.includes(S.tool)) S.tool = 'pen'; } else { S.tool = id; S.sel = -1; } again(); });
    $('[data-more]', el).onclick = () => { S.more = !S.more; again(); }; $$('[data-ma]', el).forEach((b) => b.onclick = () => add(b.dataset.ma, on, dev));
    const color = (x) => { S.c = x; if (m) m.c = x; on.paint(); };
    $$('[data-mc]', el).forEach((b) => b.onclick = () => { color(b.dataset.mc); if (m) on.commit('Color'); again(); });
    const any = $('.any input', el); if (any) { any.oninput = () => color(any.value); any.onchange = () => { if (m) on.commit('Color'); again(); }; }
    $$('[data-r]', el).forEach((r) => { r.oninput = () => { const v = +r.value; if (m) m[r.dataset.r] = v; else S[r.dataset.r][k] = v; r.nextElementSibling.textContent = v + (r.dataset.r === 'o' ? '%' : ''); on.paint(); on.hands?.(); }; r.onchange = () => { if (m) on.commit(r.dataset.r === 'o' ? 'Opacity' : m.t === 'text' ? 'Text size' : 'Thickness'); }; });
    $$('[data-mf]', el).forEach((b) => b.onclick = () => { m.f = b.dataset.mf; on.paint(); on.commit('Font'); again(); });
    const f = $('[data-fill]', el); if (f) f.onclick = () => { m.fill = !m.fill; on.paint(); on.commit('Fill'); again(); };
    const g = $('[data-gone]', el); if (g) g.onclick = () => { on.marks().splice(S.sel, 1); S.sel = -1; on.paint(); on.commit('Erased'); again(); };
    const tx = $('textarea', el); if (tx) { tx.value = m.text; tx.oninput = () => { m.text = tx.value || ' '; on.paint(); on.hands?.(); }; tx.onchange = () => { m.text = tx.value.trim() || 'Text'; on.commit('Text'); }; }
  };
  window.Markup = { S, draw: (c, marks, to, unit) => marks.forEach((m) => one(c, m, to, unit)), attach, panel, FONTS, fontOf, NAMES };
}

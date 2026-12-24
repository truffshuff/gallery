const app = $('#app'), root = document.documentElement;
let V, dev = 'web', limit = 90, sideOpen = true, playing = 0;
const toast = (t) => { $('.toast')?.remove(); const e = document.createElement('div'); e.className = 'toast'; e.setAttribute('role', 'status'); e.textContent = t; app.append(e); setTimeout(() => e.remove(), 2600); };
const set = (el, html) => { if (el._h === html) return; el._h = html; el.innerHTML = html; el.hidden = !html; };
const photos = () => {
  const all = V.list ? V.list() : results(), out = []; let last = '';
  for (const p of all.slice(0, limit)) { if (p.ym !== last) { if (last) out.push('</div>'); last = p.ym; out.push(`<h3>${say('date', p.ym)}</h3><div class="tiles">`); } out.push(`<figure title="${esc(p.file)}, ${esc(p.city)}${p.people.length ? ', ' + p.people.join(', ') : ''}"><img src="img/${p.img}.webp" alt="${esc(p.tags.join(', ') || p.city)}" loading="lazy">${p.kind === 'Videos' ? `<i class="vid">${I.play}</i>` : ''}${p.fav ? `<i class="fv">${I.heart}</i>` : ''}</figure>`); }
  return all.length ? out.join('') + '</div>' : `<div class="nothing">${I.photo}<b>No photos match</b><span>Remove a filter to see more.</span>${V.list ? '' : '<button class="link" data-a="clearAll">Clear all</button>'}</div>`;
};
const paint = () => {
  const at = {}; $$('[data-scroll]', app).forEach((e) => { at[e.dataset.scroll] = [e.scrollTop, e.scrollLeft]; });
  const a = document.activeElement, key = a?.dataset?.f ? `[data-f="${a.dataset.f}"]` : a?.dataset?.k ? `[data-k="${CSS.escape(a.dataset.k)}"]` : a?.dataset?.a && app.contains(a) ? `[data-a="${a.dataset.a}"]${a.dataset.d ? `[data-d="${a.dataset.d}"]` : ''}${a.dataset.v ? `[data-v="${CSS.escape(a.dataset.v)}"]` : ''}${a.dataset.i ? `[data-i="${a.dataset.i}"]` : ''}` : '', caret = a?.selectionStart;
  app.dataset.v = V.id; app.classList.toggle('sideless', !sideOpen || !V.side);
  set($('#slot'), V.slot?.() || ''); set($('#side'), V.side && sideOpen ? V.side() : ''); set($('#above'), V.above?.() || '');
  set($('#line'), V.line ? line(V.side && !sideOpen ? `<button class="mini" data-a="openSide" aria-label="Open filters">${I.tune}</button>` : '') : V.side && !sideOpen ? `<div class="line"><button class="mini" data-a="openSide" aria-label="Open the list">${I.album}</button></div>` : '');
  set($('#below'), V.below?.() || ''); set($('#over'), V.over?.() || ''); set($('#grid'), photos());
  $$('[data-scroll]', app).forEach((e) => { const s = at[e.dataset.scroll]; if (s) { e.scrollTop = s[0]; e.scrollLeft = s[1]; } });
  if (key) { const e = $(key, app); if (e && e !== document.activeElement) { e.focus({ preventScroll: true }); if (caret != null && e.setSelectionRange) try { e.setSelectionRange(caret, caret); } catch { /* not a text box */ } } }
};
// What was on screen before a click, and how much of it moved or went away.
const inView = () => { const scope = V.modal?.() ? $('#over') : app, m = new Map(), box = app.getBoundingClientRect(); $$('[data-k]', scope).forEach((e) => { const r = e.getBoundingClientRect(); let c = e.parentElement, ok = r.height && r.bottom > box.top && r.top < box.bottom; while (ok && c && c !== app) { if (c.dataset.scroll) { const b = c.getBoundingClientRect(); ok = r.bottom > b.top + 2 && r.top < b.bottom - 2 && r.right > b.left + 2 && r.left < b.right - 2; } c = c.parentElement; } if (ok && !e.dataset.k.startsWith('x:')) m.set(e.dataset.k, [r.left, r.top]); }); return m; };
let tot = null;
const filter = (d, run) => {
  const was = inView(); run(); limit = 90; $('#grid').scrollTop = 0; paint();
  const now = new Map($$('[data-k]', app).map((e) => { const r = e.getBoundingClientRect(); return [e.dataset.k, [r.left, r.top]]; }));
  let moved = 0, own = 0; for (const [k, [x, y]] of was) { const n = now.get(k); if (!n || Math.abs(n[0] - x) > 3 || Math.abs(n[1] - y) > 3) { moved++; if (k.startsWith(d + ':')) own++; } }
  if (tot) { tot.n++; tot.m += moved; tot.own += own; } meter(moved, was.size, own);
};
const meter = (m, n, own) => { const el = $('#meter'); if (m == null) { el.textContent = V.demo ? 'After each filter, this line counts how many options moved.' : ''; return; } if (V.id === 'rules') { el.textContent = ''; return; } el.innerHTML = tot ? `${tot.n} ${tot.n === 1 ? 'filter' : 'filters'}: <b>${tot.m}</b> options moved or disappeared${tot.m && !tot.own ? ', none in the list being clicked' : tot.own ? `, ${tot.own} of them in the list being clicked` : ''}` : m ? `Last click: <b>${m} of ${n}</b> visible options moved or disappeared${own && own < m ? `, ${own} of them in the list you clicked` : own ? '' : ', none in the list you clicked'}` : 'Last click: <b>nothing moved</b>'; };
const act = (el, e) => {
  const { a, d, v } = el.dataset;
  if (a === 'opt') return filter(d, () => { toggle(d, v); if (d === 'date') UI.year = v.length > 4 ? v.slice(0, 4) : F.sel.date.has(v) ? v : ''; if (DIM[d].tree && d !== 'date') UI.focus[d] = F.sel[d].size ? v.split('/')[0] : ''; });
  if (a === 'none') return filter(d, () => { clearDim(d); if (d === 'date') UI.year = ''; UI.focus[d] = ''; });
  if (a === 'drop') return filter(d, () => { F.sel[d].delete(v); if (d === 'date' && !F.sel.date.size) UI.year = ''; if (!F.sel[d].size) UI.focus[d] = ''; });
  if (a === 'untext') return filter('text', () => { F.text[v] = ''; });
  if (a === 'clearAll') { clearAll(); UI.year = ''; UI.focus = {}; limit = 90; paint(); return meter(); }
  if (a === 'twist') { UI.open[d].has(v) ? UI.open[d].delete(v) : UI.open[d].add(v); return paint(); }
  if (a === 'off') { F.off = !F.off; return paint(); }
  if (a === 'closeSide' || a === 'openSide') { sideOpen = a === 'openSide'; return paint(); }
  const r = V.act?.(a, d, el, e); if (r?.run) return filter(r.filter, r.run); if (r !== false) paint();
};
let dragged = false;
app.addEventListener('click', (e) => { if (dragged) { dragged = false; return; } const el = e.target.closest('[data-a]'); if (el?.disabled) return; if (!e.target.closest('.pop,[aria-expanded]') && V.outside?.()) paint(); if (el && el.isConnected) act(el, e); else if (el) { const again = $$('[data-a]', app).find((x) => ['a', 'd', 'v', 'i'].every((k) => x.dataset[k] === el.dataset[k])); if (again) act(again, e); } });
app.addEventListener('change', (e) => { const k = e.target.dataset.c; if (k) { V.change?.(k, e.target.value, e.target); limit = 90; paint(); } });
app.addEventListener('input', (e) => { const { q, t, r } = e.target.dataset; if (q) UI.q[q] = e.target.value; else if (t) { F.text[t] = e.target.value; limit = 90; } else if (r) V.typed(e.target); else return; paint(); });
app.addEventListener('pointerdown', (e) => {
  const h = e.target.closest('[data-drag]'); dragged = false; if (!h || e.button || (e.target.closest('button,input') && h.dataset.drag !== 'brush' && !['col', 'grab'].includes(h.dataset.drag))) return;
  if (h.dataset.drag !== 'brush' && h.dataset.drag !== 'col') e.preventDefault();
  const move = V.drag?.(h.dataset.drag, h.dataset.d, e, paint); if (!move) return; const x = e.clientX, y = e.clientY; let far = false;
  const m = (v) => { if (!far && Math.hypot(v.clientX - x, v.clientY - y) < 6) return; far = true; root.classList.add('dragging'); if (move(v)) dragged = true; }, u = () => { removeEventListener('pointermove', m); removeEventListener('pointerup', u); removeEventListener('pointercancel', u); root.classList.remove('dragging'); $$('.held').forEach((n) => n.classList.remove('held')); if (far) { dragged = true; setTimeout(() => { dragged = false; }, 60); } };
  addEventListener('pointermove', m); addEventListener('pointerup', u); addEventListener('pointercancel', u);
});
$('#grid').addEventListener('scroll', (e) => { const g = e.target; if (g.scrollTop + g.clientHeight > g.scrollHeight - 500 && limit < (V.list ? V.list() : results()).length) { limit += 90; paint(); } });
addEventListener('keydown', (e) => { if (/INPUT|SELECT/.test(e.target.tagName) && e.key !== 'Escape') return; if (V.key?.(e)) { e.preventDefault(); paint(); } else if (e.key === 'Escape' && root.classList.contains('full')) full(false); });
const full = (on) => { root.classList.toggle('full', on); $('#full').textContent = on ? 'Exit' : 'Fill the screen'; paint(); };
$('#full').onclick = () => full(!root.classList.contains('full'));
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
$('#demo').onclick = async () => {
  const me = ++playing; clearAll(); UI.year = ''; UI.focus = {}; UI.q = {}; sideOpen = true; V.reset?.(); tot = { n: 0, m: 0, own: 0 }; paint(); $('#demo').disabled = true;
  for (const k of V.demo) {
    await wait(700); if (me !== playing) return; const el = $$(`[data-k="${k}"]`, V.modal?.() && !/^(chip|x):/.test(k) ? $('#over') : app).find((x) => x.offsetParent); if (!el) continue;
    const s = el.closest('[data-scroll]'), b = s?.getBoundingClientRect(), r = el.getBoundingClientRect(); if (b && (r.bottom > b.bottom || r.top < b.top + 60)) { s.scrollTop += r.top - b.top - b.height / 2; await wait(350); if (me !== playing) return; }
    const c = el.closest('.cols'); if (c && r.right > c.getBoundingClientRect().right) { c.scrollLeft += r.right - c.getBoundingClientRect().right + 8; await wait(350); if (me !== playing) return; }
    el.classList.add('tap'); await wait(520); if (me !== playing) return; el.classList.remove('tap'); act(el, {});
  }
  if (V.settle) { await wait(900); if (me !== playing) return; V.settle(); paint(); }
  tot = null; $('#demo').disabled = false;
};
const show = () => {
  const [want, on] = location.hash.slice(1).split('-'), base = VERSIONS.find((v) => v.id === want) || VERSIONS[1], as = (v) => dev === 'phone' ? { id: v.id, ...PHONES[v.id] } : v;
  dev = on || (innerWidth < 760 ? 'phone' : 'web'); V = as(base); root.dataset.dev = dev; app.classList.toggle('phone', dev === 'phone'); V.reset?.(); playing++; tot = null; limit = 90; sideOpen = innerWidth > 760 || ['today', 'steady'].includes(V.id); UI.q = {}; $('#demo').disabled = false;
  $('#nav').innerHTML = VERSIONS.map((v) => `<a href="#${v.id}-${dev}" class="${v === base ? 'on' : ''}" ${v === base ? 'aria-current="page"' : ''}>${as(v).name}</a>`).join(''); const at = $('#nav .on'); at.parentNode.scrollLeft = at.offsetLeft - 60;
  $('#dev').innerHTML = [['web', 'Web'], ['phone', 'Phone']].map(([k, l]) => `<a href="#${base.id}-${k}" class="${k === dev ? 'on' : ''}" ${k === dev ? 'aria-current="true"' : ''}>${l}</a>`).join('');
  $('#title').textContent = V.title; $('#lead').textContent = V.lead; $('#notes').innerHTML = V.notes; $('#demo').hidden = !V.demo; $('#demo').innerHTML = `${I.play}Play four filters`; paint(); meter();
};
const theme = (t) => { root.dataset.theme = t; $('#theme').textContent = t === 'dark' ? 'Light' : 'Dark'; };
$('#theme').onclick = () => theme(root.dataset.theme === 'dark' ? 'light' : 'dark');
theme(matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
$('.rail').innerHTML = [['photo', 'Photos', 1], ['compass', 'Explore'], ['map', 'Map'], ['users', 'Spaces'], ['album', 'Albums'], ['heart', 'Favorites']].map(([i, l, on]) => `<span class="${on ? 'on' : ''}">${I[i]}${l}</span>`).join('');
$('.fake').innerHTML = I.search + 'Search your photos'; $('.gico').innerHTML = I.upload;
addEventListener('hashchange', show); show();

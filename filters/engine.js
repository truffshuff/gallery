const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const clamp = (v, a, b) => Math.min(b, Math.max(a, v)), fmt = (n) => n.toLocaleString('en-US');
const I = Object.fromEntries(Object.entries({
  search: 'M11 4a7 7 0 100 14 7 7 0 000-14M16 16l5 5', tune: 'M4 7h9M17 7h3M4 17h3M11 17h9M15 4.500v5M9 14.500v5', x: 'M6 6l12 12M18 6L6 18', down: 'M6 9l6 6 6-6', right: 'M9 6l6 6-6 6', cog: 'M12 9a3 3 0 100 6 3 3 0 000-6M12 2.800v3M12 18.200v3M2.800 12h3M18.200 12h3M5.500 5.500l2.100 2.100M16.400 16.400l2.100 2.100M18.500 5.500l-2.100 2.100M7.600 16.400l-2.100 2.100',
  heart: 'M12 20C5 15 3 11.500 3 8.500A4.500 4.500 0 0112 7a4.500 4.500 0 019 1.500C21 11.500 19 15 12 20z', star: 'M12 3l2.700 5.900 6.300.7-4.700 4.300 1.300 6.300L12 17l-5.600 3.200 1.300-6.300L3 9.600l6.300-.7z', grip: 'M9 6v.01M15 6v.01M9 12v.01M15 12v.01M9 18v.01M15 18v.01', plus: 'M12 5v14M5 12h14', check: 'M5 12l5 5 9-10', more: 'M6 12v.01M12 12v.01M18 12v.01',
  pin: 'M9 3h6l-1 7 4 4H6l4-4zM12 14v7', lock: 'M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 017 0v3', eye: 'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12M12 9a3 3 0 100 6 3 3 0 000-6', eyeoff: 'M4 4l16 16M9 5.500C16 3.500 22 12 22 12s-1.200 2-3.300 3.900M6 8C3.400 9.800 2 12 2 12s4 7 10 7c1.300 0 2.500-.3 3.600-.8', photo: 'M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4', map: 'M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14', users: 'M9 5a3 3 0 100 6 3 3 0 000-6M3 19c0-3 3-5 6-5s6 2 6 5M16 6a3 3 0 010 5M18 14c2 .7 3 2.500 3 5', album: 'M5 7h14v13H5zM7 4h10', up: 'M6 15l6-6 6 6', upload: 'M12 16V5M7 10l5-5 5 5M5 19h14', compass: 'M12 3a9 9 0 100 18 9 9 0 000-18M15.500 8.500l-2 5-5 2 2-5z', play: 'M8 5l11 7-11 7z', cal: 'M5 6h14v14H5zM5 10h14M9 3v4M15 3v4', loc: 'M12 21c5-6 7-8.500 7-12a7 7 0 00-14 0c0 3.500 2 6 7 12M12 6.500a2.500 2.500 0 100 5 2.500 2.500 0 000-5', tag: 'M4 4h8l8 8-8 8-8-8zM8 8v.01', cam: 'M4 8h4l2-3h4l2 3h4v11H4zM12 10a3.200 3.200 0 100 6.400 3.200 3.200 0 000-6.400', person: 'M12 4a4 4 0 100 8 4 4 0 000-8M5 20c0-4 3-6 7-6s7 2 7 6', scan: 'M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4M8 9h8M8 12h8M8 15h5', lens: 'M12 3a9 9 0 100 18 9 9 0 000-18M12 8a4 4 0 100 8 4 4 0 000-8', shape: 'M3 7h18v10H3zM8 3h8M8 21h8', pen: 'M4 20l1-4L16 5l3 3L8 19zM14 7l3 3', size: 'M14 5h5v5M19 5l-6 6M10 19H5v-5M5 19l6-6', minus: 'M5 12h14',
}).map(([k, d]) => [k, `<svg class="i i-${k}" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`]));

// Every filter Gallery's web panel has today, plus lens and album names.
I.cog = '<svg class="i" viewBox="0 0 24 24" aria-hidden="true" style="fill:currentColor;stroke:none"><path d="M12,8A4,4 0 0,1 16,12A4,4 0 0,1 12,16A4,4 0 0,1 8,12A4,4 0 0,1 12,8M12,10A2,2 0 0,0 10,12A2,2 0 0,0 12,14A2,2 0 0,0 14,12A2,2 0 0,0 12,10M10,22C9.75,22 9.54,21.82 9.5,21.58L9.13,18.93C8.5,18.68 7.96,18.34 7.44,17.94L4.95,18.95C4.73,19.03 4.46,18.95 4.34,18.73L2.34,15.27C2.21,15.05 2.27,14.78 2.46,14.63L4.57,12.97L4.5,12L4.57,11L2.46,9.37C2.27,9.22 2.21,8.95 2.34,8.73L4.34,5.27C4.46,5.05 4.73,4.96 4.95,5.05L7.44,6.05C7.96,5.66 8.5,5.32 9.13,5.07L9.5,2.42C9.54,2.18 9.75,2 10,2H14C14.25,2 14.46,2.18 14.5,2.42L14.87,5.07C15.5,5.32 16.04,5.66 16.56,6.05L19.05,5.05C19.27,4.96 19.54,5.05 19.66,5.27L21.66,8.73C21.79,8.95 21.73,9.22 21.54,9.37L19.43,11L19.5,12L19.43,13L21.54,14.63C21.73,14.78 21.79,15.05 21.66,15.27L19.66,18.73C19.54,18.95 19.27,19.04 19.05,18.95L16.56,17.95C16.04,18.34 15.5,18.68 14.87,18.93L14.5,21.58C14.46,21.82 14.25,22 14,22H10M11.25,4L10.88,6.61C9.68,6.86 8.62,7.5 7.85,8.39L5.44,7.35L4.69,8.65L6.8,10.2C6.4,11.37 6.4,12.64 6.8,13.8L4.68,15.36L5.43,16.66L7.86,15.62C8.63,16.5 9.68,17.14 10.87,17.38L11.24,20H12.76L13.13,17.39C14.32,17.14 15.37,16.5 16.14,15.62L18.57,16.66L19.32,15.36L17.2,13.81C17.6,12.64 17.6,11.37 17.2,10.2L19.31,8.65L18.56,7.35L16.15,8.39C15.38,7.5 14.32,6.86 13.12,6.62L12.75,4H11.25Z"/></svg>';
const DIM = {
  src: { t: 'Photos shown', get: (p) => [p.src], flat: ['Personal', 'Spaces'], one: 1, all: 'Both' },
  date: { t: 'Timeline', get: (p) => [p.y, p.ym], tree: 1, say: (v) => v.length > 4 ? `${MONTHS[+v.slice(5) - 1]} ${v.slice(0, 4)}` : v, kid: (v) => MONTHS[+v.slice(5) - 1], sep: '-' },
  people: { t: 'People', get: (p) => p.people, and: 1, face: 1 },
  place: { t: 'Location', get: (p) => [p.country, `${p.country}/${p.city}`], tree: 1, say: (v) => v.split('/').pop(), kid: (v) => v.split('/')[1], sep: '/' },
  camera: { t: 'Camera', get: (p) => [p.make, `${p.make}/${p.model}`], tree: 1, say: (v) => v.replace('/', ' '), kid: (v) => v.split('/')[1], sep: '/' },
  lens: { t: 'Lens', get: (p) => [p.lens] },
  tags: { t: 'Tags', get: (p) => p.tags, chips: 1 },
  rating: { t: 'Rating', get: (p) => [String(p.rating)], flat: ['5', '4', '3', '2', '1'], one: 1, min: 1, say: (v) => `${v}★ or more` },
  kind: { t: 'Media type', get: (p) => [p.kind], flat: ['Photos', 'Videos'], one: 1, all: 'All' },
  fav: { t: 'Favorites', get: (p) => [p.fav ? 'Favorites' : 'Not favorites'], flat: ['Favorites', 'Not favorites'], one: 1, all: 'All' },
  album: { t: 'Albums', get: (p) => [p.album || 'In no album'] },
  shape: { t: 'Shape', get: (p) => [p.shape], flat: ['Landscape', 'Portrait', 'Square'], one: 1, all: 'Any' },
  text: { t: 'Text', get: () => [], text: 1 },
};
const say = (d, v) => DIM[d].say ? DIM[d].say(v) : v;
// The filter itself, shared by every version, so it stays while you compare them.
const F = { sel: {}, text: { file: '', desc: '', ocr: '' }, off: false };
for (const d in DIM) F.sel[d] = new Set();
const textHit = (p) => (!F.text.file || p.file.toLowerCase().includes(F.text.file.toLowerCase())) && (!F.text.desc || p.desc.toLowerCase().includes(F.text.desc.toLowerCase())) && (!F.text.ocr || p.ocr.toLowerCase().includes(F.text.ocr.toLowerCase()));
const hit = (p, d) => { const s = F.sel[d]; if (!s.size) return true; const D = DIM[d]; if (D.min) return p.rating >= +[...s][0]; const g = D.get(p); return D.and ? [...s].every((v) => g.includes(v)) : g.some((v) => s.has(v)); };
// The photos left by every filter except `skip`, or only by the filters named in `only`.
const pool = (skip, only) => { const ds = (only || Object.keys(DIM)).filter((d) => d !== skip && F.sel[d]?.size), t = !only || only.includes('text'); return LIB.filter((p) => (!t || textHit(p)) && ds.every((d) => hit(p, d))); };
const tally = (list, d) => { const m = new Map(); for (const p of list) for (const v of DIM[d].get(p)) m.set(v, (m.get(v) || 0) + 1); return m; };
const TOTAL = Object.fromEntries(Object.keys(DIM).map((d) => [d, tally(LIB, d)]));
// The full option list, in an order that never depends on the filter.
const VALUES = Object.fromEntries(Object.keys(DIM).map((d) => { const D = DIM[d], all = [...TOTAL[d].keys()].filter((v) => !D.tree || !v.includes(D.sep)); return [d, D.flat || (d === 'date' ? all.sort().reverse() : all.sort((a, b) => a.localeCompare(b)))]; }));
VALUES.album = ['In no album', ...VALUES.album.filter((v) => v !== 'In no album')];
const KIDS = {}; for (const d of ['date', 'place', 'camera']) { KIDS[d] = {}; for (const v of [...TOTAL[d].keys()].filter((v) => v.includes(DIM[d].sep)).sort()) (KIDS[d][v.split(DIM[d].sep)[0]] ||= []).push(v); }
const counts = (d) => tally(DIM[d].and ? pool() : pool(d), d);
const results = () => F.off ? LIB : pool();
const nSel = () => Object.values(F.sel).reduce((n, s) => n + s.size, 0) + Object.values(F.text).filter(Boolean).length;
const toggle = (d, v, only) => {
  const s = F.sel[d], D = DIM[d], had = s.has(v);
  if (only || D.one) { const alone = had && s.size === 1; s.clear(); if (!alone) s.add(v); return; }
  if (had) { s.delete(v); return; }
  if (D.tree) { if (v.includes(D.sep)) s.delete(v.split(D.sep)[0]); else for (const x of [...s]) if (x.startsWith(v + D.sep)) s.delete(x); }
  s.add(v);
};
const clearDim = (d) => { if (d === 'text') F.text = { file: '', desc: '', ocr: '' }; else F.sel[d].clear(); };
const clearAll = () => { Object.keys(DIM).forEach(clearDim); F.off = false; };
const active = (d) => d === 'text' ? Object.values(F.text).some(Boolean) : F.sel[d].size > 0;
const summary = (d) => d === 'text' ? Object.values(F.text).filter(Boolean).join(', ') : [...F.sel[d]].map((v) => say(d, v)).join(', ');

const hue = (n) => [...n].reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 360, 7);
const face = (n) => `<span class="face" style="--h:${hue(n)}" aria-hidden="true">${esc(n[0])}</span>`;

// Building blocks the versions share. Each option shows the photos left, over a faint bar for the whole library.
const row = (d, v, n, o = {}) => {
  const on = F.sel[d].has(v), tot = TOTAL[d].get(v) || 0, max = o.max || 1;
  return `<button class="row${on ? ' on' : ''}${n ? '' : ' nil'}${o.kid ? ' kid' : ''}" data-k="${d}:${esc(v)}" data-a="opt" data-d="${d}" data-v="${esc(v)}" aria-pressed="${on}">${o.plain ? '' : `<i class="box${DIM[d].one ? ' round' : ''}">${on ? I.check : ''}</i>`}${DIM[d].face ? face(v) : ''}<span class="lab">${esc(o.kid ? DIM[d].kid(v) : say(d, v))}</span><span class="n">${o.nocount ? '' : fmt(n)}</span>${o.bar ? `<span class="bar"><i style="width:${tot / max * 100}%"></i><b style="width:${n / max * 100}%"></b></span>` : ''}</button>`;
};
const seg = (d, c) => { const D = DIM[d], s = F.sel[d], all = c ? [...c.values()].reduce((a, b) => a + b, 0) : 0, num = (n) => c ? `<small>${fmt(n)}</small>` : ''; return `<div class="seg2${c ? ' num' : ''}" role="group" aria-label="${D.t}"><button data-k="${d}:*" data-a="none" data-d="${d}" aria-pressed="${!s.size}" class="${s.size ? '' : 'on'}">${D.all}${num(all)}</button>${D.flat.map((v) => `<button data-k="${d}:${v}" data-a="opt" data-d="${d}" data-v="${v}" aria-pressed="${s.has(v)}" class="${s.has(v) ? 'on' : ''}${!c || c.get(v) ? '' : ' nil'}">${v}${num(c?.get(v) || 0)}</button>`).join('')}</div>`; };
const stars = (c, counted) => { const on = +[...F.sel.rating][0] || 0; let sum = 0; const n = {}; for (let i = 5; i; i--) n[i] = sum += c?.get(String(i)) || 0; return `<div class="stars" role="group" aria-label="Rating">${[1, 2, 3, 4, 5].map((i) => `<button data-k="rating:${i}" data-a="opt" data-d="rating" data-v="${i}" aria-pressed="${on === i}" aria-label="${i} stars or more" class="${i <= on ? 'on' : ''}">${I.star}${counted ? `<small>${fmt(n[i])}</small>` : ''}</button>`).join('')}</div>`; };
const texts = () => `<div class="texts">${[['file', 'File name'], ['desc', 'Description'], ['ocr', 'Text in the photo']].map(([k, l]) => `<label>${l}<input data-t="${k}" data-f="t-${k}" value="${esc(F.text[k])}" placeholder="${{ file: 'IMG_', desc: 'waterfall', ocr: 'hotel' }[k]}"></label>`).join('')}</div>`;
const yearCell = (y, n, max, ghost) => { const on = F.sel.date.has(y), part = !on && [...F.sel.date].some((x) => x.startsWith(y)); return `<button class="yr${on ? ' on' : ''}${part ? ' part' : ''}${n ? '' : ' nil'}" data-k="date:${y}" data-a="opt" data-d="date" data-v="${y}" aria-pressed="${on}"><b>${y}</b><small>${fmt(n)}</small><span class="bar">${ghost ? `<i style="width:${(TOTAL.date.get(y) || 0) / max * 100}%"></i>` : ''}<b style="width:${n / max * 100}%"></b></span></button>`; };
const maxOf = (d) => Math.max(...VALUES[d].map((v) => TOTAL[d].get(v) || 0));

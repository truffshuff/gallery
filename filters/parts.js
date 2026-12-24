window.VERSIONS = [];
// Which countries, makes and years are unfolded, and what is typed in each search box.
const UI = { open: { date: new Set(), place: new Set(), camera: new Set() }, q: {}, year: '', focus: {} };
const find = (d, ph) => `<label class="find">${I.search}<input data-q="${d}" data-f="q-${d}" value="${esc(UI.q[d] || '')}" placeholder="${ph || `Search ${DIM[d].t.toLowerCase()}`}" aria-label="Search ${DIM[d].t}"></label>`;
const wanted = (d, vals) => { const q = (UI.q[d] || '').trim().toLowerCase(); return q ? vals.filter((v) => say(d, v).toLowerCase().includes(q) || KIDS[d]?.[v]?.some((k) => say(d, k).toLowerCase().includes(q))) : vals; };

// A list whose rows keep their place. `hide` drops empty options for people who prefer short lists.
const steadyList = (d, c, { hide, sort } = {}) => {
  const max = maxOf(d); let vals = wanted(d, VALUES[d]);
  if (sort === 'most') vals = [...vals].sort((a, b) => (TOTAL[d].get(b) || 0) - (TOTAL[d].get(a) || 0));
  const keep = (v) => !hide || c.get(v) || F.sel[d].has(v);
  return vals.filter(keep).map((v) => {
    if (!DIM[d].tree) return row(d, v, c.get(v) || 0, { bar: 1, max });
    const open = UI.open[d].has(v) || !!UI.q[d];
    return `<div class="branch">${row(d, v, c.get(v) || 0, { bar: 1, max })}<button class="twist${open ? ' open' : ''}" data-a="twist" data-d="${d}" data-v="${esc(v)}" aria-expanded="${open}" aria-label="${open ? 'Fold' : 'Unfold'} ${esc(v)}">${I.right}</button></div>${open ? KIDS[d][v].filter(keep).map((k) => row(d, k, c.get(k) || 0, { bar: 1, max, kid: 1 })).join('') : ''}`;
  }).join('') || '<p class="none">No match</p>';
};
const tagCloud = (c, { hide } = {}) => `<div class="cloud">${wanted('tags', VALUES.tags).filter((v) => !hide || c.get(v) || F.sel.tags.has(v)).map((v) => `<button data-k="tags:${v}" data-a="opt" data-d="tags" data-v="${v}" aria-pressed="${F.sel.tags.has(v)}" class="tag${F.sel.tags.has(v) ? ' on' : ''}${c.get(v) ? '' : ' nil'}">${v}<small>${c.get(v) || 0}</small></button>`).join('')}</div>`;
// Twelve months that are always on screen: of the chosen year, or of every year together.
const monthStrip = (c) => {
  const y = UI.year, n = MONTHS.map((_, i) => { const m = String(i + 1).padStart(2, '0'); return y ? c.get(`${y}-${m}`) || 0 : VALUES.date.reduce((s, yy) => s + (c.get(`${yy}-${m}`) || 0), 0); });
  return `<div class="monthsh">${y ? `Months of ${y}` : 'Months: pick a year first'}</div><div class="months">${MONTHS.map((l, i) => { const v = `${y}-${String(i + 1).padStart(2, '0')}`, on = y && F.sel.date.has(v); return `<button data-k="month:${i}" ${y ? `data-a="opt" data-d="date" data-v="${v}"` : 'disabled'} aria-pressed="${!!on}" class="${on ? 'on' : ''}${n[i] ? '' : ' nil'}">${l}<small>${y ? n[i] : ''}</small></button>`; }).join('')}</div>`;
};
const yearGrid = (c) => `<div class="years">${[...VALUES.date].reverse().map((y) => yearCell(y, c.get(y) || 0, maxOf('date'), 1)).join('')}</div>${monthStrip(c)}`;

// One filter that never changes its own height. The side panel and the board both use it.
const body = (d, o = {}) => {
  if (d === 'text') return texts();
  const c = counts(d);
  if (d === 'rating') return stars(c, 1);
  if (DIM[d].flat) return seg(d, c);
  if (d === 'date') return yearGrid(c);
  const box = o.find && ['people', 'place', 'tags', 'album', 'lens'].includes(d) ? `<div class="stick">${find(d)}</div>` : '';
  return box + (d === 'tags' ? tagCloud(c, o) : steadyList(d, c, o));
};
const section = (d, h, o = {}) => `<section class="sec${o.shut ? ' shut' : ''}" data-sec="${d}"><header>${o.grip ? `<span class="grip" data-drag="sec" data-d="${d}" title="Drag to move">${I.grip}</span>` : ''}<button class="sect" data-a="fold" data-d="${d}" aria-expanded="${!o.shut}"><b>${DIM[d].t}</b><span class="sum">${esc(summary(d))}</span></button>${active(d) ? `<button class="mini" data-a="none" data-d="${d}" aria-label="Clear ${DIM[d].t}">${I.x}</button>` : ''}<span class="chev">${I.down}</span></header>${o.shut ? '' : `<div class="secb" data-scroll="${d}" style="height:${h}px">${body(d, o)}</div>${o.size ? `<span class="hsize" data-drag="size" data-d="${d}" title="Drag to resize"></span>` : ''}`}</section>`;

const line = (extra = '') => { const n = results().length, chips = Object.keys(DIM).flatMap((d) => d === 'text' ? Object.entries(F.text).filter(([, v]) => v).map(([k, v]) => `<button class="chip" data-a="untext" data-v="${k}">“${esc(v)}”${I.x}</button>`) : [...F.sel[d]].map((v) => `<button class="chip" data-a="drop" data-d="${d}" data-v="${esc(v)}" aria-label="Remove ${esc(say(d, v))}">${DIM[d].face ? face(v) : ''}${esc(say(d, v))}${I.x}</button>`)); return `<div class="line">${extra}<b>${fmt(n)} photos</b><div class="chips">${chips.join('')}</div>${chips.length ? '<button class="link" data-a="clearAll">Clear all</button>' : ''}</div>`; };

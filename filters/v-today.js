{
  const more = new Set(), shut = new Set();
  // Rebuilt from web/src/lib/components/filter-panel: only options with photos are listed, and what you ticked goes first.
  const list = (d, c, top) => {
    const q = UI.q[d], has = wanted(d, VALUES[d]).filter((v) => c.get(v)), on = VALUES[d].filter((v) => F.sel[d].has(v)), first = d === 'camera' ? has : [...on, ...has.filter((v) => !on.includes(v))], all = q || more.has(d), vis = all ? has : first.slice(0, Math.max(top, on.length));
    return vis.map((v) => row(d, v, 0, { nocount: 1 }).replace(' nil', c.get(v) ? '' : ' nil') + (DIM[d].tree && (F.sel[d].has(v) || KIDS[d][v].some((k) => F.sel[d].has(k))) ? KIDS[d][v].filter((k) => c.get(k)).map((k) => row(d, k, 1, { kid: 1, nocount: 1 })).join('') : '')).join('') + (!all && has.length > vis.length ? `<button class="link" data-a="more" data-d="${d}">Show ${has.length - vis.length} more</button>` : '');
  };
  const time = () => {
    const c = counts('date'), y = [...F.sel.date][0]?.slice(0, 4);
    const top = '<div class="fromto"><label>From<input placeholder="YYYY-MM-DD" disabled></label><label>To<input placeholder="YYYY-MM-DD" disabled></label></div>';
    if (!y) { const ys = [...VALUES.date].reverse().filter((v) => c.get(v)), max = Math.max(1, ...ys.map((v) => c.get(v))); return `${top}<div class="years three">${ys.map((v) => yearCell(v, c.get(v), max)).join('')}</div>`; }
    return `${top}<div class="crumb"><button class="link" data-a="none" data-d="date">All</button> / <b>${y}</b></div><div class="years four">${MONTHS.map((l, i) => { const v = `${y}-${String(i + 1).padStart(2, '0')}`, n = c.get(v) || 0, on = F.sel.date.has(v); return `<button class="yr${on ? ' on' : ''}${n ? '' : ' nil'}" data-k="date:${v}" data-a="opt" data-d="date" data-v="${v}" ${n ? '' : 'disabled'}><b>${l}</b><small>${n}</small></button>`; }).join('')}</div>`;
  };
  const sec = (d, html, empty) => `<section class="sec now${shut.has(d) || empty ? ' shut' : ''}${empty ? ' empty' : ''}"><header><button class="sect" data-a="tfold" data-d="${d}" ${empty ? 'disabled' : ''}><b data-k="head:${d}">${DIM[d].t}${empty ? ' (0)' : ''}</b></button><span class="chev">${I.down}</span></header>${shut.has(d) || empty ? '' : `<div class="secb">${html}</div>`}</section>`;
  VERSIONS.push({
    id: 'today', name: 'Today', title: 'Today’s filter panel', lead: 'For comparison. Press Play, or filter a few times yourself, and watch the lists under your pointer.', line: 1,
    demo: ['date:2025', 'people:Finn', 'place:Iceland', 'tags:mountains'],
    side: () => {
      const lists = ['people', 'place', 'camera', 'tags'].map((d) => { const c = tally(pool(d), d), n = VALUES[d].filter((v) => c.get(v)).length; return [d, sec(d, (d === 'camera' ? '' : find(d)) + list(d, c, d === 'people' ? 5 : 10), !n && !active(d))]; }), L = Object.fromEntries(lists), plain = null;
      return `<div class="panel" data-scroll="side"><div class="phead"><b>Filters</b><span class="mini">${I.cog}</span><button class="mini push" data-a="closeSide" aria-label="Close filters">${I.x}</button></div>${sec('src', seg('src', plain))}${sec('date', time())}${L.people}${L.place}${L.camera}${L.tags}${sec('rating', stars())}${sec('kind', seg('kind', plain))}${sec('fav', seg('fav', plain))}${sec('text', texts())}</div>`;
    },
    act: (a, d) => { if (a === 'more') more.add(d); else if (a === 'tfold') shut.has(d) ? shut.delete(d) : shut.add(d); else return false; },
    notes: `<div><h2>Why it jumps</h2><ul><li>Options with no photos left are removed, so the rows below slide up.</li><li>A person you tick moves to the top of the list.</li><li>Picking a year replaces the years with months.</li><li>A section with nothing left folds shut and shows (0).</li></ul></div><div><h2>What it does well</h2><ul><li>Short lists: you only see what still leads somewhere.</li><li>Filters stay beside the photos.</li></ul></div>`,
  });
}

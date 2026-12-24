{
  // After Lightroom Classic's Library Filter: Text, Attribute and Metadata above the grid, and columns that read from left to right.
  const start = () => ({ show: new Set(['attr', 'meta']), cols: ['date', 'people', 'place', 'camera'], h: 232, menu: null, sort: {}, lock: false, preset: 'Default columns', mine: [] });
  let B = start();
  const PRE = { 'Default columns': ['date', 'people', 'place', 'camera'], 'Camera and lens': ['camera', 'lens', 'rating', 'date'], Family: ['people', 'date', 'album', 'place'], 'Everything (6 columns)': ['date', 'people', 'place', 'tags', 'camera', 'lens'] };
  const ATTR = ['rating', 'fav', 'kind', 'shape', 'src'];
  const CAN = ['date', 'people', 'place', 'camera', 'lens', 'tags', 'album', 'rating', 'kind', 'shape', 'src'];
  const column = (d, i) => {
    const before = ['text', ...ATTR.filter((x) => !B.cols.includes(x)), ...B.cols.slice(0, i)], base = pool(null, before), c = tally(DIM[d].and && F.sel[d].size ? base.filter((p) => hit(p, d)) : base, d);
    // In the column you use, everything the columns to its left allow stays listed.
    const open = tally(base, d); let vals = VALUES[d].filter((v) => open.get(v) || F.sel[d].has(v)); const n = vals.length;
    if (d === 'rating') vals = vals.filter((v) => v !== '0');
    if (B.sort[d]) vals = [...vals].sort((a, b) => (open.get(b) || 0) - (open.get(a) || 0));
    const one = { date: 'year', people: 'person', place: 'country', camera: 'make', lens: 'lens', tags: 'tag', album: 'album', rating: 'rating', kind: 'type', shape: 'shape', src: 'source' }[d], many = { people: 'people', place: 'countries', lens: 'lenses' }[d] || one + 's';
    return `<div class="col" data-col="${d}"><header data-drag="col" data-d="${d}"><button data-a="cmenu" data-d="${d}" aria-expanded="${B.menu === d}">${DIM[d].t}${I.down}</button><button class="mini" data-a="csort" data-d="${d}" title="${B.sort[d] ? 'Most photos first' : 'In order'}" aria-label="Change the order">${B.sort[d] ? '9–1' : d === 'date' ? 'New' : 'A–Z'}</button></header>
      <div class="colb" data-scroll="col-${d}"><button class="row${F.sel[d].size ? '' : ' on'}" data-k="${d}:*" data-a="none" data-d="${d}"><span class="lab">All (${n} ${n === 1 ? one : many})</span><span class="n">${fmt(base.length)}</span></button>
      ${vals.map((v) => { const r = row(d, v, c.get(v) || 0, { plain: 1 }).replace('data-a="opt"', 'data-a="copt"'); if (!DIM[d].tree) return r; const o = UI.open[d].has(v); return `<div class="branch">${r}<button class="twist${o ? ' open' : ''}" data-a="twist" data-d="${d}" data-v="${esc(v)}" aria-expanded="${o}" aria-label="Unfold ${esc(v)}">${I.right}</button></div>${o ? KIDS[d][v].filter((k) => open.get(k)).map((k) => row(d, k, c.get(k) || 0, { plain: 1, kid: 1 }).replace('data-a="opt"', 'data-a="copt"')).join('') : ''}`; }).join('')}</div></div>`;
  };
  window.BAR = { get B() { return B; }, ATTR, CAN, column, act: (...a) => VERSIONS.find((v) => v.id === 'bar').act(...a) };
  const menu = () => { const i = B.cols.indexOf(B.menu); return `<div class="pop cmenu" style="--i:${Math.min(i, 5)};--n:${B.cols.length}"><p>Show in this column</p>${CAN.map((d) => `<button class="row${d === B.menu ? ' on' : ''}" data-a="cset" data-d="${d}" ${B.cols.includes(d) && d !== B.menu ? 'disabled' : ''}><span class="lab">${DIM[d].t}</span></button>`).join('')}<hr><button class="row" data-a="cadd" ${B.cols.length > 5 ? 'disabled' : ''}><span class="lab">Add a column</span></button><button class="row" data-a="cdel" ${B.cols.length < 2 ? 'disabled' : ''}><span class="lab">Remove this column</span></button></div>`; };
  VERSIONS.push({
    id: 'bar', name: '2. Filter bar', title: 'Filter bar', lead: 'Filters above the photos, after the Library Filter in Lightroom Classic. Each column is narrowed only by the columns to its left, so the list you are clicking in never changes.', wideOnly: 1,
    demo: ['date:2025', 'people:Finn', 'place:Iceland', 'camera:Canon'],
    above: () => {
      const tab = (k, l) => `<button data-a="btab" data-v="${k}" aria-pressed="${B.show.has(k)}" class="${B.show.has(k) ? 'on' : ''}">${l}</button>`, n = nSel();
      return `<div class="lbar"><div class="ltop"><b class="lcount">${fmt(results().length)} photos</b><div class="ltabs">${tab('text', 'Text')}${tab('attr', 'Attributes')}${tab('meta', 'Columns')}<button data-a="bnone" class="${B.show.size ? '' : 'on'}">None</button></div><div class="lright">${n ? `<button class="switch${F.off ? '' : ' on'}" data-a="off" role="switch" aria-checked="${!F.off}" title="Turn the filter off for a moment"><i></i>${F.off ? 'Filter off' : 'Filter on'}</button><button class="link" data-a="clearAll">Clear</button>` : ''}<select data-c="preset" aria-label="Saved layouts">${[...Object.keys(PRE), ...B.mine.map((m) => m.name)].map((k) => `<option${k === B.preset ? ' selected' : ''}>${esc(k)}</option>`).join('')}<option value="+">Save this filter…</option></select><button class="mini${B.lock ? ' on' : ''}" data-a="lock" aria-pressed="${B.lock}" title="Keep this filter when you open an album or Space" aria-label="Keep this filter when you open an album or Space">${I.lock}</button></div></div>
      ${B.show.has('text') ? `<div class="lrow">${texts()}</div>` : ''}
      ${B.show.has('attr') ? `<div class="lrow attrs">${ATTR.filter((d) => !B.cols.includes(d)).map((d) => d === 'rating' ? `<span class="att"><small>Rating at least</small>${stars()}</span>` : `<span class="att">${seg(d)}</span>`).join('')}</div>` : ''}
      ${B.show.has('meta') ? `<div class="cols" data-scroll="cols" style="height:${B.h}px;--n:${B.cols.length}">${B.cols.map(column).join('')}</div>${B.menu ? menu() : ''}<span class="hsize" data-drag="barh" title="Drag to resize"></span>` : ''}</div>`;
    },
    act: (a, d, el, e) => {
      const i = B.cols.indexOf(B.menu);
      if (a === 'btab') { const v = el.dataset.v; B.show.has(v) ? B.show.delete(v) : B.show.add(v); } else if (a === 'bnone') B.show.clear();
      else if (a === 'copt') return { filter: d, run: () => toggle(d, el.dataset.v, !(e.metaKey || e.ctrlKey || e.shiftKey || matchMedia('(pointer:coarse)').matches || document.documentElement.dataset.dev === 'phone')) };
      else if (a === 'cmenu') B.menu = B.menu === d ? null : d; else if (a === 'csort') B.sort[d] = !B.sort[d]; else if (a === 'lock') { B.lock = !B.lock; toast(B.lock ? 'The filter stays when you open an album or Space' : 'The filter clears when you leave this page'); }
      else if (a === 'cset') { B.cols[i] = d; B.menu = null; } else if (a === 'cadd') { B.cols.splice(i + 1, 0, CAN.find((x) => !B.cols.includes(x))); B.menu = null; } else if (a === 'cdel') { clearDim(B.menu); B.cols.splice(i, 1); B.menu = null; } else return false;
    },
    change: (k, v) => {
      if (k !== 'preset') return;
      if (v === '+') { const name = nSel() ? Object.keys(DIM).filter(active).map(summary).join(' · ').slice(0, 40) : `My layout ${B.mine.length + 1}`; if (!B.mine.some((m) => m.name === name)) B.mine.push({ name, cols: [...B.cols], sel: Object.fromEntries(Object.entries(F.sel).map(([d, s]) => [d, [...s]])), text: { ...F.text } }); B.preset = name; toast(`Saved as “${name}”`); return; }
      B.preset = v; const m = B.mine.find((x) => x.name === v); B.cols = [...(m ? m.cols : PRE[v])]; B.show.add('meta');
      if (m) { for (const d in F.sel) F.sel[d] = new Set(m.sel[d]); F.text = { ...m.text }; }
    },
    drag: (kind, d, e, paint) => {
      if (kind === 'barh') { const h = B.h, y = e.clientY; return (m) => { B.h = clamp(h + m.clientY - y, 120, 460); $('.cols').style.height = B.h + 'px'; }; }
      const x0 = e.clientX; return (m) => { if (Math.abs(m.clientX - x0) < 12) return; const to = document.elementFromPoint(m.clientX, m.clientY)?.closest('[data-col]')?.dataset.col; if (!to || to === d) return; const r = $(`[data-col="${to}"]`).getBoundingClientRect(), a = B.cols.indexOf(d), b = B.cols.indexOf(to); if (b > a ? m.clientX < r.left + r.width / 2 : m.clientX > r.left + r.width / 2) return; B.cols.splice(a, 1); B.cols.splice(b, 0, d); B.menu = null; paint(); $(`[data-col="${d}"]`)?.classList.add('held'); };
    },
    key: (e) => { if (e.key === '\\') { B.show.size ? B.show.clear() : ['attr', 'meta'].forEach((x) => B.show.add(x)); return true; } },
    outside: () => { if (B.menu) { B.menu = null; return true; } },
    notes: `<div><h2>What stops the jumping</h2><ul><li>Columns read from left to right. A click changes only the columns to its right.</li><li>Drag a column heading to change what narrows what.</li></ul></div><div><h2>Try</h2><ul><li>Click a column’s name to show something else in it, or to add a column.</li><li>Hold Shift, Ctrl or ⌘ to pick several values.</li><li>Press \\ to hide or show the bar. Drag its lower edge to resize it.</li><li>Turn the filter off and on again with the switch, or save it from the menu.</li></ul></div><div><h2>What it takes</h2><ul><li>Only on the web for one value per column, but each column needs its own count request.</li><li>Several countries or cameras at once needs a server change: the timeline takes one of each today.</li></ul></div>`,
  });
}

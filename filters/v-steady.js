{
  const start = () => ({ order: ['date', 'people', 'place', 'tags', 'camera', 'rating', 'kind', 'fav', 'album', 'src', 'lens', 'shape', 'text'], h: { src: 48, date: 298, people: 212, place: 206, camera: 142, lens: 174, tags: 156, rating: 48, kind: 48, fav: 48, album: 174, shape: 48, text: 178 }, off: new Set(['src', 'lens', 'shape', 'text']), shut: new Set(), hide: false, menu: false });
  let S = start();
  window.STEADY = () => S;
  VERSIONS.push({
    id: 'steady', name: '1. Steady panel', title: 'Steady panel', lead: 'The same panel in the same spot, but nothing in it moves when you filter. Drag a section to move it, or drag its lower edge to make it taller.', line: 1,
    demo: ['date:2025', 'people:Finn', 'place:Iceland', 'tags:mountains'],
    side: () => `<div class="panel wide" data-scroll="side"><div class="phead"><b>Filters</b><button class="mini${S.menu ? ' on' : ''}" data-a="smenu" aria-expanded="${S.menu}" aria-label="Choose and order filters" title="Choose and order filters">${I.cog}</button><button class="mini${S.hide ? ' on' : ''}" data-a="shide" aria-pressed="${S.hide}" title="${S.hide ? 'Show empty options' : 'Hide empty options'}" aria-label="Hide empty options">${S.hide ? I.eyeoff : I.eye}</button><button class="mini push" data-a="closeSide" aria-label="Close filters">${I.x}</button>
      ${S.menu ? `<div class="pop smenu">${S.order.map((d, i) => `<div class="srow"><button class="row${S.off.has(d) ? '' : ' on'}" data-a="sshow" data-d="${d}" aria-pressed="${!S.off.has(d)}"><i class="box">${S.off.has(d) ? '' : I.check}</i><span class="lab">${DIM[d].t}</span></button><button class="mini" data-a="sup" data-d="${d}" ${i ? '' : 'disabled'} aria-label="Move ${DIM[d].t} up">${I.up}</button><button class="mini" data-a="sdown" data-d="${d}" ${i < S.order.length - 1 ? '' : 'disabled'} aria-label="Move ${DIM[d].t} down">${I.down}</button></div>`).join('')}<button class="link" data-a="sreset">Reset the layout</button></div>` : ''}</div>
      ${S.order.filter((d) => !S.off.has(d) || active(d)).map((d) => section(d, S.h[d], { grip: 1, size: 1, find: 1, shut: S.shut.has(d), hide: S.hide })).join('')}</div>`,
    act: (a, d) => {
      const i = S.order.indexOf(d), swap = (j) => { [S.order[i], S.order[j]] = [S.order[j], S.order[i]]; };
      if (a === 'smenu') S.menu = !S.menu; else if (a === 'shide') S.hide = !S.hide; else if (a === 'sshow') S.off.has(d) ? S.off.delete(d) : S.off.add(d); else if (a === 'sup') swap(i - 1); else if (a === 'sdown') swap(i + 1); else if (a === 'sreset') S = { ...start(), menu: true }; else if (a === 'fold') S.shut.has(d) ? S.shut.delete(d) : S.shut.add(d); else return false;
    },
    drag: (kind, d, e, paint) => {
      if (kind === 'size') { const h = S.h[d], y = e.clientY; return (m) => { S.h[d] = clamp(h + m.clientY - y, 44, 520); $(`[data-sec="${d}"] .secb`).style.height = S.h[d] + 'px'; }; }
      return (m) => { const to = document.elementFromPoint(m.clientX, m.clientY)?.closest('[data-sec]')?.dataset.sec; if (!to || to === d) return; const r = $(`[data-sec="${to}"]`).getBoundingClientRect(), after = S.order.indexOf(to) > S.order.indexOf(d); if (after ? m.clientY < r.top + r.height / 2 : m.clientY > r.top + r.height / 2) return; S.order.splice(S.order.indexOf(d), 1); S.order.splice(S.order.indexOf(to) + (after ? 1 : 0), 0, d); paint(); $(`[data-sec="${d}"]`)?.classList.add('held'); };
    },
    outside: () => { if (S.menu) { S.menu = false; return true; } },
    notes: `<div><h2>What stops the jumping</h2><ul><li>Every option stays in its place. With no photos left, it fades and shows 0.</li><li>The faint bar is your whole library, the bright one is what is left.</li><li>Each section keeps its height and scrolls inside. Months have a fixed spot under the years.</li><li>The eye button hides empty options for anyone who prefers short lists.</li></ul></div><div><h2>What to judge</h2><ul><li>Are faded options helpful, or clutter?</li><li>Would you move and resize sections, or leave them as they come?</li></ul></div><div><h2>What it takes</h2><ul><li>Smallest step of the five, and only on the web.</li><li>The server can already count photos per option. The phone apps use it for people, places, tags and cameras. Counts for favorites, lenses, albums and shape would be new.</li></ul></div>`,
  });
}

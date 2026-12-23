{
  const LOC = [['Vík, Iceland', ['p1035', 'p883', 'p929', 'p903', 'p1039'], 164], ['Grindavík, Iceland', ['p512'], 50], ['Bruges, Belgium', ['p164', 'p57', 'p212'], 38], ['Zermatt, Switzerland', ['p961', 'p29', 'p177'], 58], ['Lake Como, Italy', ['p128', 'p129'], 27], ['Oia, Greece', ['p49'], 41], ['Valencia, Spain', ['p517', 'p429'], 19], ['Lisbon, Portugal', ['p390', 'p488', 'p292'], 33], ['Berlin, Germany', ['p1062', 'p237', 'p225', 'p1025'], 212], ['Flåm, Norway', ['p1011', 'p401'], 22]];
  const TAG = { waterfall: ['p1035', 'p1039'], dog: ['p1062', 'p237', 'p1025'], food: ['p429', 'p488', 'p292', 'p517'], mountains: ['p961', 'p29', 'p177', 'p128', 'p1011'], sunset: ['p129', 'p390'], 'night sky': ['p903'] };
  const AUDIT = [
    ['Photos, album, Space, person, place, favourites, videos, archive, recently added or taken', 'Searches that page', 'Keep'],
    ['Albums, Spaces, People and Places lists', 'Filters the list', 'Keep'],
    ['Map', 'Jumps to all photos', 'Filter the pins and the list, as in this prototype'],
    ['A person inside a Space', 'iPhone jumps to all photos, Android searches the person', 'Make iPhone match Android'],
    ['Memories', 'Jumps to all photos', 'Filter by title, place, person or year'],
    ['The albums inside a Space', 'Jumps to all photos, though iPhone has a separate field on the page', 'Filter the list, as Albums does'],
    ['Folders', 'Jumps to all photos', 'Search this folder and those below it'],
    ['Shared links, partners', 'Jumps to all photos', 'Filter the list by name'],
    ['A partner’s photos, trash, albums on the device', 'Jumps to all photos', 'Search that page. Each needs its own query'],
    ['Collections, Cleanup', 'Jumps to all photos', 'Keep: there is nothing on them to filter'],
  ];
  const mount = (dev, variant, device) => {
    let q = '', open = false, z = .62, x = 0, y = 0;
    dev.innerHTML = `<div class="pro" style="flex-direction:${device === 'web' ? 'row' : 'column'}"><div class="map"><svg class="eu" viewBox="0 0 1000 1000"><path d="${EUROPE}"/></svg>${LOC.map(([n, p], i) => `<button class="mk" data-m="${i}" aria-label="${n}"><img src="${P(p[0])}" alt=""><em></em></button>`).join('')}</div><div class="sheet"><h3></h3><div class="pick"></div></div></div><div class="foot2"></div>`;
    const map = $('.map', dev), eu = $('.eu', map), sheet = $('.sheet', dev), foot = $('.foot2', dev);
    const put = () => { eu.style.transform = `translate(${x}px,${y}px) scale(${z})`; $$('.mk', map).forEach((m) => { const [a, b] = PLACES[LOC[m.dataset.m][0]]; m.style.transform = `translate(${x + a * z}px,${y + b * z}px)`; }); };
    const hits = () => LOC.map(([n, p, c]) => { const s = q.trim().toLowerCase(); if (!s) return [n, p, c]; if (n.toLowerCase().includes(s)) return [n, p, c]; const t = Object.keys(TAG).filter((k) => k.startsWith(s) || (s.length > 3 && s.includes(k))).flatMap((k) => TAG[k]); const h = p.filter((k) => t.includes(k)); return [n, h, h.length * 7]; });
    const fit = (list) => { const pts = list.map(([n]) => PLACES[n]); if (!pts.length) return; const b = map.getBoundingClientRect(), xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]), a0 = Math.min(...xs), a1 = Math.max(...xs), b0 = Math.min(...ys), b1 = Math.max(...ys); z = Math.min((b.width - 110) / Math.max(120, a1 - a0), (b.height - 150) / Math.max(120, b1 - b0), 2.6); x = b.width / 2 - (a0 + a1) / 2 * z; y = b.height / 2 - 8 - (b0 + b1) / 2 * z; put(); };
    const inView = () => { const b = map.getBoundingClientRect(); return hits().filter(([n, p]) => { const [a, c] = PLACES[n], u = x + a * z, v = y + c * z; return p.length && u > -10 && v > -10 && u < b.width + 10 && v < b.height + 10; }); };
    const list = () => { const v = inView(), n = v.reduce((s, r) => s + r[2], 0); $('h3', sheet).textContent = q ? `${n} photos match in this area` : `${n} photos in this area`; $('.pick', sheet).innerHTML = v.flatMap((r) => r[1]).map((k) => `<button aria-label="Photo"><img src="${P(k)}" alt=""></button>`).join('') || '<p class="mut" style="grid-column:1/-1;padding:0 16px">Nothing here. Move the map or change the search.</p>'; };
    const pins = () => hits().forEach(([, p, c], i) => { const m = $(`[data-m="${i}"]`, map); m.style.opacity = p.length ? 1 : 0; m.style.pointerEvents = p.length ? '' : 'none'; if (p.length) { $('img', m).src = P(p[0]); $('em', m).textContent = c; } });
    const sync = (move) => { pins(); if (move) { const h = hits().filter((r) => r[1].length); if (h.length) fit(h); } list(); };
    const tabs = () => { foot.innerHTML = `<div class="tabs">${[['photo', 'Library'], ['album', 'Albums'], ['map', 'Map'], ['looks', 'Collections']].map(([i, l]) => `<span class="${l === 'Map' ? 'on' : ''}">${I[i]}${l}</span>`).join('')}<button data-a="find">${I.search}Search</button></div>`; $$('.tabs svg', foot).forEach((s) => s.style.width = s.style.height = '23px'); $('[data-a=find]', foot).onclick = variant === 'now' ? jump : field; };
    const field = () => {
      open = true;
      foot.innerHTML = `<div class="sbar"><div class="sug"></div><div class="field">${I.search}<input id="map-q" placeholder="Search on the map" autocomplete="off" enterkeyhint="search">${btn('clear', 'x', 'Close search')}</div></div>`;
      $('.field>svg', foot).style.width = '20px';
      const inp = $('#map-q', foot), sug = $('.sug', foot); inp.value = q;
      const offer = () => {
        const s = inp.value.trim().toLowerCase(), pl = LOC.filter(([n]) => !s || n.toLowerCase().includes(s)).slice(0, s ? 3 : 2), tg = Object.keys(TAG).filter((k) => !s || k.includes(s)).slice(0, s ? 2 : 3);
        sug.innerHTML = [...pl.map(([n, p, c]) => `<button data-q="${n}"><img src="${P(p[0])}" alt=""><span>${n}<small>${c} photos</small></span></button>`), ...tg.map((k) => `<button data-q="${k}"><img src="${P(TAG[k][0])}" alt=""><span>${k[0].toUpperCase() + k.slice(1)}<small>Looks like this, anywhere on the map</small></span></button>`), s ? '<button data-all><span class="ic" style="width:36px;display:grid;place-items:center">' + I.photo + '</span><span>Search all photos instead<small>Leaves the map and keeps what you typed</small></span></button>' : ''].join('');
        $$('[data-q]', sug).forEach((b) => b.onclick = () => { q = inp.value = b.dataset.q; sug.innerHTML = ''; inp.blur(); sync(true); });
        const all = $('[data-all]', sug); if (all) all.onclick = () => jump(inp.value);
      };
      inp.oninput = () => { q = inp.value; offer(); sync(q.length > 2); }; inp.onfocus = offer; inp.onkeydown = (e) => { if (e.key === 'Enter') { sug.innerHTML = ''; inp.blur(); sync(true); } };
      $('[data-a=clear]', foot).onclick = () => { q = ''; open = false; tabs(); fit(LOC); sync(); };
      offer(); inp.focus({ preventScroll: true });
    };
    const jump = (text) => {
      const cover = document.createElement('div'); cover.style.cssText = 'position:absolute;inset:0;background:#000;z-index:20;display:flex;flex-direction:column';
      cover.innerHTML = `<div class="bar"><h3>Library</h3></div><div class="body"><div class="pick">${LIB.map((k) => `<button aria-label="Photo"><img src="${P(k)}" alt=""></button>`).join('')}</div></div><div class="sbar"><p style="margin:0 4px 10px;font-size:14px" class="mut">You were on the map. Search left it and opened the Library.</p><div class="field">${I.search}<input id="lib-q" placeholder="Search your photos">${btn('home', 'map', 'Back to the map')}</div></div>`;
      $('.field>svg', cover).style.width = '20px'; if (typeof text === 'string') $('input', cover).value = text;
      dev.append(cover); $('[data-a=home]', cover).onclick = () => cover.remove();
    };
    drag(map, { start: (e) => { map.classList.add('drag'); return { x, y }; }, move: (dx, dy, o) => { x = o.x + dx; y = o.y + dy; put(); }, tap: (e) => { const m = e.target.closest('.mk'); if (m) { map.classList.remove('drag'); fit([LOC[m.dataset.m]]); list(); } }, end: () => { map.classList.remove('drag'); list(); } });
    map.addEventListener('wheel', (e) => { e.preventDefault(); map.classList.add('drag'); const b = map.getBoundingClientRect(), k = clamp(z * Math.exp(-e.deltaY / 400), .35, 5) / z, u = e.clientX - b.left, v = e.clientY - b.top; x = u - (u - x) * k; y = v - (v - y) * k; z *= k; put(); list(); }, { passive: false });
    q = ''; tabs(); fit(LOC); sync();
    const ro = new ResizeObserver(() => { if (!open) { fit(LOC); list(); } }); ro.observe(map);
    return () => ro.disconnect();
  };
  IDEAS.push({
    id: 'search', title: 'Search here', mount,
    lead: 'Search should work on the page you are on. The map is the clearest miss, so it is the one to try. The table below covers the rest.',
    variants: [
      ['here', 'Search the map', 'Tap Search and try "Iceland", "dog" or "mountains". The pins, the view and the list follow, and you can still move to all photos.'],
      ['now', 'Today', 'Tap Search and you leave the map.'],
    ],
    notes: `<div class="wide"><h2>What Search does on each page of the phone apps</h2><div class="scroll"><table><thead><tr><th>Page</th><th>Today</th><th>Proposal</th></tr></thead><tbody>${AUDIT.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div></div>
      <div><h2>Where it comes from</h2><p>Both apps have one function, <code>PageSearch</code>, that names what each page searches. Any page it does not name falls back to the Library, so a new page gets this problem by default.</p></div>
      <div><h2>What it takes</h2><ul><li>Lists and the Space person page: small.</li><li>Map: medium. iPhone can match places by itself, because its pins carry city and country where known. Android’s pins would need them added. Searching by content needs the server's results matched to the pins.</li><li>A test that goes through every page would stop new ones falling back unnoticed.</li></ul></div>`,
  });
}

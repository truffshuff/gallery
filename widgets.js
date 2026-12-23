{
  // Widgets and Live Activities. Sizes are the ones of a 390 point wide iPhone.
  const pic = (k, x = '') => `<img src="${P(k)}" alt="" ${x}>`;
  const ring = (p, big, sub) => `<svg viewBox="0 0 100 100" class="ring" role="img" aria-label="${big} ${sub}"><circle cx="50" cy="50" r="42"/><circle cx="50" cy="50" r="42" pathLength="100" stroke-dasharray="${p} 100" transform="rotate(-90 50 50)"/><text x="50" y="${sub ? 50 : 58}" text-anchor="middle" font-size="25" font-weight="700">${big}</text>${sub ? `<text x="50" y="67" text-anchor="middle" font-size="13" font-weight="600">${sub}</text>` : ''}</svg>`;
  const SHUFFLE = ['p961', 'p1025', 'p49', 'p177', 'p128', 'p1039', 'p237'], MEM = [['p1035', 'Iceland in June', '2 years ago today'], ['p517', 'Back in the day', 'A week in July 2014'], ['p1062', 'Biscuit over the years', '2019 to 2026']];
  const W = {
    memory: ['m', () => `<button class="fillb" data-w="memory" aria-label="Next memory">${pic(MEM[0][0])}<span class="shade"></span><b>${MEM[0][1]}<small>${MEM[0][2]}</small></b></button>`],
    collage: ['l', () => `${LAYOUTS[5][2].map((r, i) => `<span style="position:absolute;overflow:hidden;left:calc(${r[0] * 100}% + 1px);top:calc(${r[1] * 100}% + 1px);width:calc(${r[2] * 100}% - 2px);height:calc(${r[3] * 100}% - 2px)">${pic(['p1035', 'p883', 'p512', 'p929', 'p903'][i])}</span>`).join('')}<span class="shade"></span><b>Iceland in June<small>214 photos, 2 years ago today</small></b>`],
    random: ['s', () => `${pic(SHUFFLE[0])}<button class="wb" data-w="shuffle" aria-label="Another photo" style="right:10px;bottom:10px">${I.shuffle}</button><button class="wb" data-w="heart" aria-label="Favourite" aria-pressed="false" style="right:10px;top:10px">${I.heart}</button>`],
    recap: ['s', () => `<div class="flat" style="background:#f6c945;color:#1c1a12"><b class="num">1,043</b><span>photos in 2026</span><div class="mini">${[31, 44, 62, 58, 87, 214, 143, 126, 71, 66, 48, 93].map((n) => `<i style="height:${n / 2.14}%;${n === 214 ? 'background:#e8543f' : ''}"></i>`).join('')}</div></div>`],
    space: ['m', () => `<div class="flat" style="background:#1d2a26"><div style="display:flex;justify-content:space-between;align-items:center"><b style="font-size:17px">Family</b><button class="wb still" data-w="like" aria-label="Like the new photos" aria-pressed="false">${I.heart}</button></div><span>Anna added 12 photos</span><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-top:auto">${['p1011', 'p390', 'p429', 'p164'].map((k) => pic(k, 'style="width:100%;aspect-ratio:1;object-fit:cover;border-radius:10px"')).join('')}</div></div>`],
    pet: ['s', () => `${pic('p1062', 'style="object-position:46% 30%"')}<span class="shade"></span><b>Biscuit<small>Today, 2024</small></b>`],
    backup: ['s', () => `<div class="flat" style="background:#22242b;align-items:center;justify-content:center;gap:6px">${ring(86, '86%', '')}<span>44 photos to go</span></div>`],
  };
  const wid = (k) => `<div class="wg ${W[k][0]}">${W[k][1]()}</div>`;
  const app = (icon, name, c) => `<div class="app"><i style="background:${c}">${I[icon]}</i>${name ? `<span>${name}</span>` : ''}</div>`;
  const dock = `<div class="wdock">${app('photo', '', '#4250af')}${app('map', '', '#2f7d6b')}${app('mute', '', '#c2417f')}${app('search', '', '#3a3b42')}</div>`;
  const time = '<div class="stat"><b>9:41</b></div>';

  // What each Live Activity says, by how far it is (0 to 1).
  const LIVE = {
    backup: { n: 'Backup', c: '#7fd6a8', pic: 'p1035', secs: 16, icon: 'photo', t: (k) => k < 1 ? 'Backing up' : 'Everything is backed up', s: (k) => k < 1 ? `${Math.round(k * 312)} of 312 photos` : '312 photos, just now', r: (k) => k < 1 ? `${312 - Math.round(k * 312)}` : I.check, why: 'You started a backup with 312 photos.' },
    film: { n: 'Film', c: '#f6c945', pic: 'p883', secs: 10, icon: 'clip', t: (k) => k < 1 ? 'Making your 2026 film' : 'Your 2026 film is ready', s: (k) => k < 1 ? `About ${Math.max(1, Math.ceil((1 - k) * 40))} seconds left` : 'Tap to watch', r: (k) => k < 1 ? `${Math.round(k * 100)}%` : I.play, why: 'You left the app while a film was being made.' },
    party: { n: 'Shared event', c: '#f49ac1', pic: 'p129', secs: 24, icon: 'heart', t: () => 'Anna & Ben’s wedding', s: (k) => `${48 + Math.round(k * 37)} photos, ${9 + Math.round(k * 4)} people`, r: (k) => `${48 + Math.round(k * 37)}`, why: 'Everyone is adding photos to the same Space today.' },
  };

  // The Lock Screen shapes the draft has: one line, round and wide.
  const wideAc = (t, a, b) => `<span class="ac awide"><b>${t}</b><span>${a}</span><span>${b}</span></span>`, round = (h) => `<span class="ac">${h}</span>`;
  const LKW = [
    ['12 waiting to back up', round(ring(99, '99', '%')) + round(ring(0, '23', 'new')) + wideAc('Family', '23 new photos', '2 hours ago')],
    ['Anna turns 38 today', round(ring(99, '99', '%')) + round(ring(0, '23', 'new')) + wideAc('Anna turns 38 today', 'Tom turns 35', 'tomorrow')],
    ['23 new in Family', round(ring(99, '99', '%')) + round(ring(0, '23', 'new')) + wideAc('On this day', '24 photos', '2 years ago')],
  ];

  const mount = (dev, variant, device) => {
    if (WidgetKit.has(variant)) return WidgetKit.mount(dev, variant);
    let lk = 0, alive = true, raf, act = 'backup', t0 = performance.now(), held = 0, open = true, mem = 0, shot = 0;
    const wide = device === 'web';
    const card = (cls) => `<div class="lact ${cls}"><div class="lrow"><img src="" alt="" data-l="pic"><div style="flex:1;min-width:0"><b data-l="t"></b><span data-l="s"></span></div><button class="pill" data-w="hold">Pause</button></div><div class="barp"><i data-l="bar"></i></div></div>`;
    const island = () => `<button class="isl" data-w="isl" aria-label="Live Activity"><span class="tiny"><i data-l="icon"></i><em data-l="r"></em></span></button>`;
    const pick = () => `<div class="lpick" role="group" aria-label="Live Activity">${Object.entries(LIVE).map(([k, v]) => `<button class="pill${k === act ? ' pri' : ''}" data-l="go" data-k="${k}">${v.n}</button>`).join('')}</div>`;
    const wall = (k, d = .25) => `${pic(k, 'class="fill" style="object-fit:cover;width:100%;height:100%"')}<div class="fill" style="background:rgba(0,0,0,${d})"></div>`;
    const inPhone = (h) => wide ? `<div class="fill" style="background:#15161a"></div><div class="wmid">${h}</div>` : h;

    if (variant === 'home') dev.innerHTML = `${wall('p929', .2)}<div class="home ${wide ? 'pad' : ''}">${time}${(wide ? ['collage', 'memory', 'random', 'recap', 'space', 'pet', 'backup'] : ['memory', 'random', 'recap', 'space', 'pet', 'backup', 'collage']).map(wid).join('')}</div>${dock}`;
    if (variant === 'lock') dev.innerHTML = inPhone(`<div class="lock">${wall('p903', .15)}<div class="lk"><div class="inl" data-lk="inl">${LKW[0][0]}</div><div class="clk">9:41</div><button class="acc" data-w="lkw" aria-label="Show other widgets">${LKW[0][1]}</button></div>${card('low')}</div>`);
    if (variant === 'live') dev.innerHTML = inPhone(`<div class="lock">${wall('p177', .35)}${time}${island()}<div class="exp">${card('')}</div><p class="why" data-l="why"></p><div class="wcap">The same one on the Lock Screen</div>${card('low up')}${pick()}</div>`);
    if (variant === 'mac') dev.innerHTML = `${wall('p1043', .1)}<div class="mbar"><b>Gallery</b><span class="hideS">File</span><span class="hideS">Edit</span><span class="hideS">View</span><span style="flex:1"></span><button class="mla" data-w="isl" aria-label="Live Activity"><i data-l="icon"></i><em data-l="r"></em></button><span>Wed 09:41</span></div><div class="desk">${['memory', 'random', 'recap', 'collage', 'space', 'pet', 'backup'].map(wid).join('')}</div><div class="drop">${card('')}</div>`;

    const paint = () => {
      if (!alive) return;
      const a = LIVE[act], k = Math.min(1, ((held || performance.now()) - t0) / 1000 / a.secs);
      const set = (n, v, html) => $$(`[data-l=${n}]`, dev).forEach((e) => { if (e.dataset.v !== String(v)) { e.dataset.v = v; if (html) e.innerHTML = v; else e.textContent = v; } });
      set('t', a.t(k)); set('s', a.s(k)); set('r', a.r(k), true); set('icon', I[a.icon], true); set('why', a.why);
      $$('[data-l=pic]', dev).forEach((e) => { if (e.dataset.v !== a.pic) { e.dataset.v = a.pic; e.src = P(a.pic); } });
      $$('[data-l=bar]', dev).forEach((e) => { e.style.width = k * 100 + '%'; e.style.background = a.c; e.parentNode.style.display = act === 'party' ? 'none' : ''; });
      $$('.isl,.mla', dev).forEach((e) => e.style.color = a.c);
      $$('[data-w=hold]', dev).forEach((e) => { const v = act === 'party' ? 'Add' : act === 'film' ? (k < 1 ? 'Cancel' : 'Watch') : k < 1 ? (held ? 'Continue' : 'Pause') : 'Done'; if (e.textContent !== v) e.textContent = v; });
      raf = requestAnimationFrame(paint);
    };
    const restart = () => { t0 = performance.now(); held = 0; };
    const fold = (on) => { open = on; $$('.exp,.drop', dev).forEach((e) => e.classList.toggle('on', on)); $$('.isl', dev).forEach((e) => e.classList.toggle('gone', on)); };
    const click = (e) => {
      const go = e.target.closest('[data-l=go]'); if (go) { act = go.dataset.k; restart(); $$('[data-l=go]', dev).forEach((b) => b.classList.toggle('pri', b === go)); return; }
      const b = e.target.closest('[data-w]'); if (!b) { if (variant === 'live' && open && !e.target.closest('.lact')) fold(false); return; }
      const w = b.dataset.w;
      if (w === 'isl') fold(!open);
      if (w === 'lkw') { lk = (lk + 1) % LKW.length; b.innerHTML = LKW[lk][1]; $('[data-lk=inl]', dev).textContent = LKW[lk][0]; }
      if (w === 'shuffle') { shot = (shot + 1) % SHUFFLE.length; $('img', b.parentNode).src = P(SHUFFLE[shot]); const h = $('[data-w=heart]', b.parentNode); h.setAttribute('aria-pressed', false); }
      if (w === 'heart' || w === 'like') { const on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', on); }
      if (w === 'memory') { mem = (mem + 1) % MEM.length; const [k, t, s] = MEM[mem]; $('img', b).src = P(k); $('b', b).innerHTML = `${t}<small>${s}</small>`; }
      if (w === 'hold') { if (act === 'party') toast(dev, 'Opens the camera roll to pick photos'); else if (act === 'film') restart(); else if (b.textContent === 'Done') restart(); else if (held) { t0 += performance.now() - held; held = 0; } else held = performance.now(); }
    };
    dev.addEventListener('click', click); fold(variant === 'live'); paint();
    return () => { alive = false; cancelAnimationFrame(raf); dev.removeEventListener('click', click); };
  };

  IDEAS.push({
    id: 'widgets', title: 'Widgets', mount, best: { b1: 'phone', b2: 'phone', todo: 'phone', ideas: 'phone', home: 'phone', lock: 'phone', live: 'phone', mac: 'web' },
    lead: 'Photos without opening the app. Deeds67 is already building nine widgets for iPhone and Android: here they all are, with what is still missing, and ideas for more.',
    variants: [
      ['b1', 'Batch 0 and 1', 'Scroll through them. The arrows, years and Back up now work. Tap a widget to see what it opens.'],
      ['b2', 'Batch 2', 'Five more, at each size. Tap a widget to see what it opens.'],
      ['todo', 'Not finished', 'The widgets nobody has built yet, then what is left to do on the others.'],
      ['ideas', 'New ideas', 'Guess the year, swap then and now, keep or drop a creation.'],
      ['home', 'Home Screen', 'Some of our ideas on one screen. Shuffle the photo, tap a heart, or tap the big memory for the next one. Web shows how they fit on an iPad.'],
      ['lock', 'Lock Screen', 'Tap the widgets under the clock to go through the ones in the draft. A running backup is below.'],
      ['live', 'Live Activities', 'Pick one below. Tap the background to fold it into the Dynamic Island, and the island to open it.'],
      ['mac', 'Mac', 'The same widgets on the desktop. The running backup sits in the menu bar: click it.'],
    ],
    notes: `${WidgetKit.table()}<div><h2>What to judge</h2><ul><li>Which two would you put on your own Home Screen?</li><li>Which of the new ideas is worth building after the draft is done?</li><li>Is a heart on a widget handy, or too easy to tap by accident?</li><li>Is a wedding or a party worth a Live Activity, or is a notification enough?</li></ul></div>
      <div><h2>What it takes</h2><ul><li>The nine widgets of batches 1 and 2 are built in the draft, and drawn here with our sample photos. None of them are in a released app yet.</li><li>Your year needs the recap. Made for you needs creations. The others in New ideas use what the apps already have, except Server, which needs an admin’s account.</li><li>Backup and film run on the phone, so the phone can update a Live Activity for them. A shared event changes on the server, which needs Apple’s push service. A self-hosted server cannot reach that without a relay run by the project.</li><li>A Mac near your iPhone can show the iPhone’s widgets, and from macOS 26 its Live Activities, without a Mac app. Widgets for people without an iPhone need a Mac app first.</li><li>Android has no Live Activities, but Android 16 has progress notifications that do the same job.</li></ul></div>`,
  });
}

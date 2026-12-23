{
  const img = (k, x = '') => `<img src="${P(k)}" alt="" ${x}>`;
  window.EXTRA = {};

  /* A recap in big type: short scenes cut to the beat. */
  EXTRA.bold = (dev) => {
    const Y = '2026', ACC = '#ffd84a', INK = '#15130d';
    const SEC = [['open', 'Cover'], ['wall', 'The whole year'], ['crew', 'Your people'], ['count', 'By the numbers'], ['pile', 'The pile']];
    const PEOPLE = { Biscuit: { n: 96, k: ['p1062', 'p1025', 'p237'], c: '#ffd84a' }, Anna: { n: 141, k: ['p1011', 'p129', 'p660'], c: '#ff8fb8' }, Ben: { n: 73, k: ['p669', 'p177', 'p883'], c: '#7fd0ff' } };
    const off = new Set(['Ben']); let i = -1, list = [], raf, t0 = 0, held = 0, alive = true, started = false, look = 0;
    const run = (t, n = 8) => Array(n).fill(`<span>${t}</span>`).join('');
    const say = (t) => `<div class="say">${t.split(' ').map((w, j) => `<b style="--dl:${j * .16}s">${w}</b>`).join(' ')}</div>`;
    const scenes = () => [
      { s: 'open', b: 8, h: `${img('p883', 'class="fill cov slow"')}<div class="fill" style="background:#0005"></div><div class="rib r1" style="background:${ACC};color:${INK}"><p>${run(`${Y} in photos &#9733;`)}</p></div><div class="rib r2"><p>${run(`${Y} in photos &#9733;`)}</p></div><div class="yy"><i>20</i><i>26</i></div>` },
      { s: 'wall', b: 8, h: `<div class="wall">${Array.from({ length: 35 }, (_, j) => img(LIB[(j * 5) % LIB.length])).join('')}</div><div class="fill wash"></div><div class="mid" style="--dl:1.6s"><b>1,043</b><span>photos. One year.</span></div>` },
      { s: 'crew', b: 6, bg: '#ff6d4d', h: say('Some faces kept coming back') },
      ...Object.entries(PEOPLE).filter(([n]) => !off.has(n)).map(([n, p]) => ({ s: 'crew', b: 8, bg: INK, h: `<div class="tick" style="top:74px;color:${p.c}"><p>${run(n)}</p></div><div class="slits">${p.k.map((k, j) => `<div style="--dl:${j * .14}s">${img(k)}</div>`).join('')}</div><div class="tick rev" style="bottom:0;color:${p.c}"><p>${run(`${p.n} photos`)}</p></div>` })),
      { s: 'count', b: 5, bg: '#8f7bff', h: say(`What you could not walk past`) },
      ...[['p1035', 12, 'waterfalls'], ['p390', 9, 'sunsets'], ['p488', 31, 'good meals'], ['p237', 58, 'dogs, not all yours']].map(([k, n, w], j) => ({ s: 'count', b: 4, bg: ['#0f3b4d', '#6b2038', '#275c36', '#5a4210'][j], h: `<div class="cnt">${img(k)}<b>${n}</b><span>${w}</span></div>` })),
      { s: 'pile', b: 9, bg: ACC, h: `<div class="pile">${['p1011', 'p164', 'p401', 'p1062', 'p961', 'p429', 'p903', 'p129', 'p1080', 'p1069'].map((k, j) => `<div style="left:${[2, 50, 20, 56, -4, 40, 8, 60, 26, 48][j]}%;top:${[6, 3, 24, 28, 42, 48, 66, 62, 78, 82][j] - 4}%;rotate:${[-8, 6, 4, -5, 7, -6, -4, 8, 5, -7][j]}deg;--dl:${j * .18}s">${img(k)}</div>`).join('')}</div><div class="yy dark" style="--dl:1.9s"><i>That was</i><i>${Y}</i></div>` },
    ].filter((x) => !off.has(x.s));
    const beat = () => 60 / (Music.at?.bpm || 112);
    dev.innerHTML = '<div class="story bold"></div>'; const el = $('.story', dev);

    const intro = () => { el.innerHTML = `${img('p883', 'class="fill cov"')}<div class="fill" style="background:linear-gradient(#0003,#000b)"></div><div class="yy"><i>20</i><i>26</i></div><div class="go"><button class="pill pri" data-a="loud">${I.sound} Play with music</button><button class="pill" data-a="quiet">Play without</button></div>`; };
    const start = (at = 0) => {
      list = scenes(); const secs = [...new Set(list.map((x) => x.s))];
      el.innerHTML = `<div class="at fill"></div><div class="prog">${secs.map((s) => `<i data-s="${s}"></i>`).join('')}</div><div class="shead"><span></span>${musicPill()}${btn('edit', 'edit', 'Edit')}${btn('hold', 'pause', 'Pause')}</div>`; musicName(el);
      started = true; go(at); cancelAnimationFrame(raf); tick();
    };
    const go = (n) => { i = clamp(n, 0, list.length); if (i === list.length) return end(); const s = list[i]; t0 = performance.now(); held = 0; $('.at', el).innerHTML = `<div class="pg" style="background:${s.bg || '#000'};--beat:${beat()}s">${s.h}</div>`; };
    const tick = () => {
      if (!alive || !started) return; raf = requestAnimationFrame(tick); if (held) return;
      const s = list[i], k = clamp((performance.now() - t0) / 1000 / (s.b * beat()), 0, 1), mine = list.filter((x) => x.s === s.s), done = mine.indexOf(s), order = [...new Set(list.map((x) => x.s))];
      order.forEach((x, j) => $(`.prog [data-s=${x}]`, el)?.style.setProperty('--w', (j < order.indexOf(s.s) ? 100 : j > order.indexOf(s.s) ? 0 : (done + k) / mine.length * 100) + '%'));
      if (k >= 1) go(i + 1);
    };
    const hold = (on) => { if (!started || on === !!held) return; if (on) held = performance.now(); else { t0 += performance.now() - held; held = 0; } Music.pause(on && !$('.sheetw', dev)); $$('.pg,.pg *', el).forEach((e) => e.style.animationPlayState = on ? 'paused' : ''); const b = $('[data-a=hold]', el); if (b) b.innerHTML = I[on ? 'play' : 'pause']; };

    // The end: a poster to keep, in the look you like.
    const posters = [
      ['Frame', `<div class="po" style="background:${ACC};color:${INK}"><b class="t1">20</b>${img('p129')}<b class="t2">26</b><small>Anna's year in photos</small></div>`],
      ['Ticket', `<div class="po tk"><div>${img('p401')}</div><b>${Y}</b><p><span>Photos<br><strong>1,043</strong></span><span>Countries<br><strong>4</strong></span><span>Dogs<br><strong>58</strong></span></p></div>`],
      ['Strip', `<div class="po st">${['p1035', 'p1062', 'p164'].map((k) => img(k)).join('')}<b>${Y}</b></div>`],
    ];
    const end = () => {
      started = false; cancelAnimationFrame(raf);
      el.innerHTML = `<div class="fill" style="background:linear-gradient(#3b2a52,#7a2f4d)"></div><div class="fin"><h3>Share your year</h3><div class="pos">${posters.map(([n, h], j) => `<button data-p="${j}" aria-label="${n}" aria-pressed="${j === look}">${h}</button>`).join('')}</div><button class="pill" data-a="again" style="background:none">${I.undo} Play again</button><button class="pill pri" data-a="share">Share poster</button><button class="pill" data-a="film">Save as a video</button><button class="pill" data-a="edit">Edit your recap</button></div>`;
      const p = $('.pos', el), b = $$('button', p)[look]; p.scrollLeft = b.offsetLeft - (p.clientWidth - b.clientWidth) / 2;
    };
    const edit = () => {
      const was = started ? i : null; hold(true); const w = document.createElement('div'); w.className = 'sheetw';
      w.innerHTML = `<div class="msheet" role="dialog" aria-label="Edit your recap"><div class="bar"><h3>Edit your recap</h3><div class="sp"></div><button class="pill pri" data-x>Done</button></div><div class="tl">${SEC.map(([k, n]) => `<label>${n}<button class="tog" role="switch" aria-label="${n}" aria-checked="${!off.has(k)}" data-o="${k}"></button></label>`).join('')}<h4>Leave someone out</h4>${Object.entries(PEOPLE).map(([n, p]) => `<label><span class="face">${img(p.k[0])}</span>${n}<button class="tog" role="switch" aria-label="${n}" aria-checked="${!off.has(n)}" data-o="${n}"></button></label>`).join('')}</div></div>`;
      const close = () => { w.remove(); start(was == null ? 0 : 0); };
      w.onclick = (e) => { e.stopPropagation(); const b = e.target.closest('[data-o]'); if (b) { const k = b.dataset.o; off.has(k) ? off.delete(k) : off.add(k); if (SEC.every(([s]) => off.has(s))) { off.delete(k); toast(dev, 'A recap needs one part'); } b.setAttribute('aria-checked', !off.has(k)); } if (e.target.closest('[data-x]') || e.target === w) close(); };
      dev.append(w);
    };
    const click = (e) => {
      const p = e.target.closest('[data-p]'); if (p) { look = +p.dataset.p; $$('[data-p]', el).forEach((b) => b.setAttribute('aria-pressed', b === p)); return p.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' }); }
      const a = e.target.closest('[data-a]')?.dataset.a;
      if (a === 'loud') { Music.play('neon'); start(); } else if (a === 'quiet') start(); else if (a === 'again') start(); else if (a === 'hold') hold(!held); else if (a === 'edit') edit();
      else if (a === 'music') { hold(true); Music.pause(false); musicSheet(dev, { hint: 'neon', onClose: () => { musicName(el); hold(false); go(i); } }); }
      else if (a === 'share') toast(dev, 'Opens the share sheet with the poster'); else if (a === 'film') toast(dev, 'The server makes the video with this music');
      else if (started) { const b = el.getBoundingClientRect(); if (held) hold(false); go(e.clientX - b.left < b.width * .32 ? i - 1 : i + 1); }
    };
    el.onclick = click; intro();
    return () => { alive = false; cancelAnimationFrame(raf); };
  };

  /* The row on the Photos page: every memory its own shape, the recap wide, and something to play with. */
  const SHAPES = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
    <clipPath id="sh0" clipPathUnits="objectBoundingBox"><path d="M0 .12C.17 0 .33 0 .5 .1S.83 .2 1 .06V1H0Z"/></clipPath>
    <clipPath id="sh1" clipPathUnits="objectBoundingBox"><path d="M0 .1A.125 .09 0 01.25 .1A.125 .09 0 01.5 .1A.125 .09 0 01.75 .1A.125 .09 0 011 .1V1H0Z"/></clipPath>
    <clipPath id="sh2" clipPathUnits="objectBoundingBox"><path d="M.06 1V.4A.44 .34 0 01.94 .4V1Z"/></clipPath>
    <clipPath id="sh3" clipPathUnits="objectBoundingBox"><path d="M0 .16L.2 .04L.4 .16L.6 .04L.8 .16L1 .04V1H0Z"/></clipPath></defs></svg>`;
  const CARDS = [
    { n: 'Biscuit', s: 'Over the years', k: ['p1062', 'p1025', 'p237', 'p659'], c: '#ffb4d2', m: 'stars' }, { n: 'Back in the day', s: 'June 2015', k: ['p129', 'p401', 'p128'], c: '#ffd84a', m: 'sunday' },
    { recap: 1 }, { film: 1, n: 'Throwback video', s: 'Fjord, 3 years ago', k: ['p1011', 'p883', 'p929', 'p1039'], m: 'daylight' }, { n: 'By the water', s: 'Summer 2024', k: ['p164', 'p517', 'p883'], c: '#5fd3c8', m: 'daylight' },
    { puzzle: 1 }, { n: 'Somewhere at random', s: 'New York, 2019', k: ['p274', 'p238', 'p57'], c: '#ff7d5e', m: 'neon' }, { n: 'First snow', s: '4 winters', k: ['p29', 'p961', 'p669'], c: '#a9d4ff', m: 'stars' },
  ];
  EXTRA.row = (dev) => {
    let stop = [], alive = true; const clean = () => { stop.forEach((f) => f()); stop = []; };
    const home = () => {
      clean(); Music.stop();
      dev.innerHTML = `${SHAPES}<div class="bar"><h3 style="font-size:22px">Photos</h3></div><div class="body"><div class="lane">${CARDS.map((c, i) => c.recap ? `<button class="lc wide" data-i="${i}"><span class="fr"><b>2026</b>${img('p883')}<b>Recap</b></span></button>` : c.puzzle ? `<button class="lc pz" data-i="${i}"><b>Photo puzzle</b><span class="mini">${[2, 0, 3, 1].map((j) => `<i style="background-image:url(${P('p1062')});background-position:${j % 2 * 100}% ${Math.floor(j / 2) * 100}%"></i>`).join('')}</span><small>Play</small></button>` : `<button class="lc" data-i="${i}" style="background:${c.c || '#000'}">${c.film ? '<span class="fill mv"></span>' : img(c.k[0], `style="clip-path:url(#sh${i % 4})"`)}<span class="fill sh"></span><span class="cp${c.film ? ' c' : ''}"><b>${c.n}</b><small>${c.s}</small></span></button>`).join('')}</div><div class="sec">Today</div><div class="grid4">${LIB.slice(0, 24).map((k) => img(k, 'loading="lazy"')).join('')}</div></div>`;
      const f = Film($('.mv', dev), { photos: CARDS[3].k, secs: 1.6 }); stop.push(() => f.stop());
      $$('.lc', dev).forEach((b) => b.onclick = () => { const c = CARDS[b.dataset.i]; if (c.recap) { clean(); const end = EXTRA.bold(dev); stop.push(end); back(); } else if (c.puzzle) puzzle(); else play(c); });
    };
    const back = () => { const b = document.createElement('button'); b.className = 'ib over'; b.innerHTML = I.x; b.setAttribute('aria-label', 'Close'); b.onclick = (e) => { e.stopPropagation(); home(); }; dev.append(b); };
    const play = (c) => {
      clean(); dev.innerHTML = `<div class="story"><div class="at fill"></div><div class="shead"><span></span>${musicPill()}</div></div>`; back(); let f;
      const go = () => { f?.stop(); f = Film($('.at', dev), { photos: c.k, title: c.n, sub: c.s, secs: Music.fit(3) }); musicName(dev); }; go(); stop.push(() => f.stop());
      $('.story', dev).onclick = (e) => { if (e.target.closest('[data-a=music]')) musicSheet(dev, { hint: c.m, onClose: go }); };
    };
    // Any photo, cut up. Tap two pieces, or drag one onto another, to swap them.
    const puzzle = () => {
      clean(); let n = 3, pic = 'p1062', order, moves, hot, t0; const pics = ['p1062', 'p401', 'p164', 'p1035', 'p1011'];
      dev.innerHTML = `<div class="bar">${btn('back', 'back', 'Back')}<h3>Photo puzzle</h3><div class="sp"></div>${btn('next', 'shuffle', 'Another photo')}</div><div class="body puz"><div class="board"></div><p class="mut" aria-live="polite"></p><div class="row" style="justify-content:center">${[[3, 'Easy'], [4, 'Medium'], [5, 'Hard']].map(([k, l]) => `<button class="chip" data-n="${k}">${l}</button>`).join('')}</div></div>`;
      const box = $('.board', dev), note = $('.puz p', dev);
      const swap = (a, b) => { [order[a], order[b]] = [order[b], order[a]]; moves++; hot = -1; draw(); };
      const draw = () => {
        const won = order.every((x, i) => x === i); box.className = 'board' + (won ? ' won' : ''); box.style.setProperty('--n', n);
        box.innerHTML = order.map((x, i) => `<button data-c="${i}" class="${hot === i ? 'on' : ''}${x === i ? ' ok' : ''}" aria-label="Piece ${x + 1}, place ${i + 1}" style="background-image:url(${P(pic)});background-size:${n * 100}% ${n * 100}%;background-position:${x % n / (n - 1) * 100}% ${Math.floor(x / n) / (n - 1) * 100}%"></button>`).join('');
        note.textContent = won ? `Done in ${moves} swaps, ${Math.max(1, Math.round((performance.now() - t0) / 1000))} s. June 2025, at home.` : moves ? `${moves} swap${moves > 1 ? 's' : ''}, ${order.filter((x, i) => x !== i).length} pieces to go` : 'Tap two pieces to swap them';
        if (won) return;
        $$('[data-c]', box).forEach((b) => { const i = +b.dataset.c; b.onclick = (e) => { if (e.detail === 0) pick(i); }; drag(b, { tap: () => pick(i), move: (x, y) => { b.style.translate = `${x}px ${y}px`; b.style.zIndex = 3; b.style.pointerEvents = 'none'; }, end: () => { if (!b.style.translate) return; const r = b.getBoundingClientRect(), to = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2)?.closest('[data-c]'); if (to && to !== b) swap(i, +to.dataset.c); else draw(); } }); });
      };
      const pick = (i) => { if (hot < 0) { hot = i; draw(); } else if (hot === i) { hot = -1; draw(); } else swap(hot, i); };
      const fresh = () => { order = Array.from({ length: n * n }, (_, i) => i); do order.sort(() => Math.random() - .5); while (order.some((x, i) => x === i)); moves = 0; hot = -1; t0 = performance.now(); $$('[data-n]', dev).forEach((b) => b.classList.toggle('on', +b.dataset.n === n)); draw(); };
      $$('[data-n]', dev).forEach((b) => b.onclick = () => { n = +b.dataset.n; fresh(); }); $('[data-a=back]', dev).onclick = home; $('[data-a=next]', dev).onclick = () => { pic = pics[(pics.indexOf(pic) + 1) % pics.length]; fresh(); }; fresh();
    };
    home(); return () => { alive = false; clean(); };
  };

  /* Moments: the days worth a name, found by Gallery and kept by you. */
  EXTRA.moments = (dev) => {
    const feed = [
      { d: 'Aug 8 to 11, 2026', n: 'Flåm with Anna', c: 64, k: ['p1011', 'p883', 'p929', 'p1039', 'p1043'], w: 'Shared with Anna', big: 1 }, { ask: [['Jul 30', ['p390', 'p129', 'p128']], ['Jul 19', ['p488', 'p429', 'p292']]] },
      { d: 'Jun 9 to 14, 2026', n: 'Iceland in June', c: 214, k: ['p1035', 'p512', 'p883', 'p903', 'p929'] }, { d: 'May 23, 2026', n: '', c: 18, k: ['p401', 'p106', 'p128', 'p517', 'p1080'] },
      { ask: [['May 2', ['p1062', 'p1025', 'p659']]] }, { d: 'Apr 4 and 5, 2026', n: 'New York', c: 87, k: ['p238', 'p274', 'p57', 'p212', 'p164'], w: 'Shared with Ben' },
    ];
    let stop = [];
    const draw = () => {
      stop.forEach((f) => f()); stop = [];
      dev.innerHTML = `<div class="bar"><h3 style="font-size:22px">Moments</h3></div><div class="body mom">${feed.map((m, i) => m.ask ? (m.ask.length ? `<section class="ask"><p>Add to your moments?</p><div>${m.ask.map(([d, k], j) => `<div><small>${d}</small><span class="cl">${k.map((x) => img(x)).join('')}</span><span class="yn"><button class="ib pri" data-y="${i},${j}" aria-label="Add ${d}">${I.plus}</button><button class="ib" data-x="${i},${j}" aria-label="Not ${d}">${I.x}</button></span></div>`).join('')}</div></section>` : '') : `<section class="mo${m.big ? ' lead' : ''}">${m.big ? img(m.k[1], 'class="hero"') : ''}<div class="hd"><small>${m.d}, ${m.c} photos</small><input value="" placeholder="Add a title" aria-label="Title" data-t="${i}">${m.w ? `<small class="w">${m.w}</small>` : ''}</div><button class="m5" data-f="${i}" aria-label="Play">${m.k.slice(0, 4).map((x) => img(x)).join('')}<em>+${m.c - 4}</em></button></section>`).join('')}</div>`;
      $$('[data-t]', dev).forEach((t) => { const m = feed[t.dataset.t]; t.value = m.n; t.onchange = () => { m.n = t.value; toast(dev, 'Title saved'); }; });
      $$('[data-y],[data-x]', dev).forEach((b) => b.onclick = () => { const [i, j] = (b.dataset.y || b.dataset.x).split(',').map(Number), [one] = feed[i].ask.splice(j, 1); if (b.dataset.y) { feed.splice(i, 0, { d: `${one[0]}, 2026`, n: '', c: 23, k: [...one[1], ...one[1]] }); toast(dev, 'Added. Give it a title.'); } const y = $('.body', dev).scrollTop; draw(); $('.body', dev).scrollTop = y; });
      $$('[data-f]', dev).forEach((b) => b.onclick = () => { const m = feed[b.dataset.f]; dev.innerHTML = `<div class="story"><div class="at fill"></div><div class="shead"><span></span>${musicPill()}</div></div><button class="ib over" aria-label="Close">${I.x}</button>`; let f; const go = () => { f?.stop(); f = Film($('.at', dev), { photos: m.k, title: m.n || m.d, sub: m.n ? m.d : '', secs: Music.fit(3) }); musicName(dev); }; go(); stop.push(() => f.stop()); $('.over', dev).onclick = () => { Music.stop(); draw(); }; $('.story', dev).onclick = (e) => { if (e.target.closest('[data-a=music]')) musicSheet(dev, { hint: 'daylight', onClose: go }); }; });
    };
    draw(); return () => stop.forEach((f) => f());
  };
}

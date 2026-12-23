{
  // Collage layouts by number of photos: [x, y, width, height] in parts of the page.
  const h = 1 / 2, t = 1 / 3;
  const LAY = window.LAYOUTS = {
    2: [[[0, 0, h, 1], [h, 0, h, 1]], [[0, 0, 1, h], [0, h, 1, h]], [[0, 0, 1, .66], [0, .66, 1, .34]]],
    3: [[[0, 0, 1, .6], [0, .6, h, .4], [h, .6, h, .4]], [[0, 0, .62, 1], [.62, 0, .38, h], [.62, h, .38, h]], [[0, 0, 1, t], [0, t, 1, t], [0, 2 * t, 1, t]]],
    4: [[[0, 0, h, h], [h, 0, h, h], [0, h, h, h], [h, h, h, h]], [[0, 0, 1, .56], [0, .56, t, .44], [t, .56, t, .44], [2 * t, .56, t, .44]], [[0, 0, .6, .6], [.6, 0, .4, .4], [.6, .4, .4, .6], [0, .6, .6, .4]]],
    5: [[[0, 0, h, .4], [h, 0, h, .4], [0, .4, t, .6], [t, .4, t, .6], [2 * t, .4, t, .6]], [[0, 0, .66, .5], [.66, 0, .34, .33], [.66, .33, .34, .33], [0, .5, .66, .5], [.66, .66, .34, .34]], [[0, 0, 1, .4], [0, .4, h, .3], [h, .4, h, .3], [0, .7, h, .3], [h, .7, h, .3]]],
    6: [[[0, 0, h, t], [h, 0, h, t], [0, t, h, t], [h, t, h, t], [0, 2 * t, h, t], [h, 2 * t, h, t]], [[0, 0, .66, .66], [.66, 0, .34, .33], [.66, .33, .34, .33], [0, .66, t, .34], [t, .66, t, .34], [2 * t, .66, t, .34]], [[0, 0, t, h], [t, 0, t, .62], [2 * t, 0, t, h], [0, h, t, h], [t, .62, t, .38], [2 * t, h, t, h]]],
  };
  const LIB = window.LIB = ['p1035', 'p1062', 'p961', 'p883', 'p512', 'p164', 'p237', 'p903', 'p129', 'p929', 'p1025', 'p49', 'p177', 'p429', 'p1039', 'p390', 'p401', 'p659', 'p128', 'p488', 'p274', 'p106', 'p1011', 'p169', 'p660', 'p57', 'p225', 'p29'];
  const SETS = window.SETS = [
    { n: 'Iceland in June', s: '214 photos, 6 days', p: ['p1035', 'p883', 'p512', 'p929', 'p903', 'p1039'] },
    { n: 'Biscuit', s: '96 photos of your dog', p: ['p1062', 'p1025', 'p237', 'p659', 'p169'] },
    { n: 'Mountains', s: '58 photos, 3 trips', p: ['p961', 'p177', 'p29', 'p128', 'p1043'] },
    { n: 'City weekends', s: '143 photos, 5 places', p: ['p164', 'p49', 'p57', 'p212', 'p274', 'p238'] },
    { n: 'Good food', s: '71 photos this year', p: ['p488', 'p429', 'p292', 'p225', 'p1080'] },
  ];
  window.setCard = (s, i) => `<button class="set" data-set="${i}"><span class="m">${s.p.slice(0, 3).map((k) => `<img src="${P(k)}" alt="">`).join('')}</span><b>${s.n}</b><small>${s.s}</small></button>`;

  // A film out of stills: a slow move over each photo, a title at the start, cuts at the chosen pace.
  window.Film = (el, { photos, title = '', sub = '', secs = 3.2, onEnd, loop = true, onShot }) => {
    const mv = [[-3, 2, 3, -2], [3, 1, -3, -1], [0, 4, 0, -4], [-3, -2, 3, 2]];
    el.classList.add('film');
    el.innerHTML = photos.map((k, i) => { const m = mv[i % 4]; return `<div class="shot" style="--d:${secs + 1}s;--x0:${m[0]}%;--y0:${m[1]}%;--x1:${m[2]}%;--y1:${m[3]}%"><img src="${P(k)}" alt=""></div>`; }).join('') + `<div class="t"></div>`;
    const shots = $$('.shot', el), T = $('.t', el); T.textContent = title; if (sub) { const s = document.createElement('small'); s.textContent = sub; T.append(s); }
    let i = -1, timer, on = true;
    const go = (n) => {
      if (n >= shots.length) { if (!loop) return onEnd?.(); n = 0; }
      shots.forEach((s, j) => s.className = 'shot' + (j === n ? ' on' : j === i ? ' was' : ''));
      const im = $('img', shots[n]); im.style.animation = 'none'; im.offsetWidth; im.style.animation = '';
      i = n; T.style.transition = 'opacity .5s'; T.style.opacity = n === 0 ? 1 : 0; onShot?.(n);
      clearTimeout(timer); if (on) timer = setTimeout(() => go(i + 1), secs * 1000);
    };
    go(0);
    return { stop() { on = false; clearTimeout(timer); }, set(v) { on = v; clearTimeout(timer); $$('img', el).forEach((im) => im.style.animationPlayState = v ? '' : 'paused'); if (v) timer = setTimeout(() => go(i + 1), secs * 600); }, go, get playing() { return on; } };
  };

  // A burst: one sample photo, reframed a little in every frame.
  window.BURST = (im, k, stop) => { let i = 0; const f = ['1.35) translate(0,0', '1.38) translate(1.5%,-1%', '1.42) translate(3%,-2.5%) rotate(1deg', '1.4) translate(1%,-4%) rotate(2deg', '1.36) translate(-1.5%,-2%) rotate(-1deg', '1.35) translate(-1%,0']; im.src = P(k); const t = setInterval(() => im.style.transform = `scale(${f[i++ % f.length]})`, 170); stop.push(() => clearInterval(t)); };

  const KINDS = [
    { id: 'collage', n: 'Collage', s: '2 to 6 photos on one page', min: 2, max: 6 },
    { id: 'film', n: 'Highlight film', s: 'Photos and clips, cut together', min: 3, max: 12 },
    { id: 'flip', n: 'Flipbook', s: 'A burst that moves', min: 2, max: 8 },
    { id: 'then', n: 'Then and now', s: 'Two photos, one slider', min: 2, max: 2 },
  ];
  // No real pair of the same place in the samples: one photo, aged.
  const OLD = window.OLD = 'filter:sepia(.7) contrast(.85) brightness(1.1) saturate(.8)';
  const art = { collage: LAY[4][2].map((r, i) => `<img src="${P(['p1035', 'p1062', 'p164', 'p401'][i])}" alt="" style="position:absolute;object-fit:cover;left:${r[0] * 100}%;top:${r[1] * 100}%;width:${r[2] * 100}%;height:${r[3] * 100}%;border:2px solid #18191c">`).join(''), film: '<div class="a-film"></div>', flip: '<img class="fill a-flip" alt="">', then: `<img class="fill" src="${P('p128')}" alt=""><img class="fill" src="${P('p128')}" alt="" style="clip-path:inset(0 0 0 50%);${OLD}"><i style="position:absolute;left:50%;top:0;bottom:0;width:3px;margin-left:-1px;background:#fff"></i>` };

  const mount = (dev, variant, device) => {
    let kind = null, picked = [], stop = [], opt = { lay: 0, shape: '4:5', gap: 8, round: 10, bg: '#ffffff', title: '', secs: 3.2, fps: 5 }, alive = true, hot = -1;
    const clean = () => { stop.forEach((f) => f()); stop = []; };
    const head = (title, back, right = '') => `<div class="bar">${back ? btn('back', 'back', 'Back') : ''}<h3>${title}</h3><div class="sp"></div>${right}</div>`;
    const flick = (im, list, fps) => { let i = 0; im.src = P(list[0]); const t = setInterval(() => im.src = P(list[++i % list.length]), 1000 / fps); stop.push(() => clearInterval(t)); };

    const home = () => {
      clean(); Music.stop(); picked = []; kind = null;
      if (variant === 'templates') return shelves();
      const kinds = `<div class="cards">${KINDS.map((k) => `<button class="card" data-k="${k.id}"><span class="art">${art[k.id]}</span><span class="cap"><b>${k.n}</b><small>${k.s}</small></span></button>`).join('')}</div>`;
      const sets = `<div class="sets">${SETS.map(setCard).join('')}</div>`;
      dev.innerHTML = head('Create') + `<div class="body">${variant === 'photos' ? `<div class="sec" style="margin-top:4px">Start with a moment</div>${sets}<div class="sec">Or start with what to make</div>${kinds}` : `${kinds}<div class="sec" style="margin-top:0">Ready to go</div>${sets}<div style="height:24px"></div>`}</div>`;
      const f = Film($('.a-film', dev), { photos: ['p883', 'p1035', 'p903'], secs: 2 }); stop.push(() => f.stop());
      BURST($('.a-flip', dev), 'p1062', stop);
      $$('[data-k]', dev).forEach((b) => b.onclick = () => { kind = KINDS.find((k) => k.id === b.dataset.k); choose(); });
      $$('[data-set]', dev).forEach((b) => b.onclick = () => { const s = SETS[b.dataset.set]; if (variant === 'photos') { kindFor(s); } else { kind = KINDS[1]; picked = [...s.p]; opt.title = s.n; result(); } });
    };
    // Starting from a look: templates filled with your photos, and films about someone.
    const ABOUT = [['Biscuit', ['p1062', 'p1025', 'p237', 'p659', 'p169'], 'stars'], ['Anna', ['p1011', 'p129', 'p660', 'p1043'], 'daylight'], ['Ben', ['p669', 'p177', 'p883', 'p961'], 'finish'], ['Sunsets', ['p390', 'p129', 'p128', 'p401'], 'sunday'], ['Good food', ['p488', 'p429', 'p292', 'p1080'], 'daylight']];
    const shelves = () => {
      dev.innerHTML = head('Create') + `<div class="body"><div class="sec" style="margin-top:4px">Collages</div><div class="tshelf">${TPL.map((t, i) => `<button data-tp="${i}"><span>${tplPage(t, SETS[i % 4].p)}</span>${t.n}</button>`).join('')}</div><div class="sec">Make a film about</div><div class="who">${ABOUT.map(([n, p], i) => `<button data-ab="${i}" class="${i > 2 ? 'txt' : ''}">${i > 2 ? '' : `<img src="${P(p[0])}" alt="">`}${n}</button>`).join('')}</div><div class="sec">Also</div><div class="cards">${KINDS.slice(2).map((k) => `<button class="card" data-k="${k.id}"><span class="art">${art[k.id]}</span><span class="cap"><b>${k.n}</b><small>${k.s}</small></span></button>`).join('')}</div></div>`;
      BURST($('.a-flip', dev), 'p1062', stop);
      $$('[data-k]', dev).forEach((b) => b.onclick = () => { kind = KINDS.find((k) => k.id === b.dataset.k); choose(); });
      $$('[data-tp]', dev).forEach((b) => b.onclick = () => { const i = +b.dataset.tp; page(i, SETS[i % 4].p); });
      $$('[data-ab]', dev).forEach((b) => b.onclick = () => { const [n, p, m] = ABOUT[b.dataset.ab]; kind = KINDS[1]; picked = [...p]; opt.title = n; opt.hint = m; Music.play(m); result(); });
    };
    // One template: tap a photo to change it, and the row below to change the look.
    const page = (n, ks) => {
      clean(); let hot = -1; ks = Array.from({ length: 6 }, (_, i) => ks[i % ks.length]);
      dev.innerHTML = head(TPL[n].n, true, `${btn('shuffle', 'shuffle', 'Shuffle')}<button class="pill pri" data-a="save">Save</button>`) + `<div class="view" style="touch-action:auto"></div><div class="panel" style="padding-bottom:18px"><div class="tshelf low"></div></div>`;
      const view = $('.view', dev), low = $('.low', dev);
      const draw = () => {
        const b = view.getBoundingClientRect(), w = Math.min(b.width - 32, (b.height - 20) * .8); $('h3', dev).textContent = TPL[n].n;
        view.innerHTML = `<div class="paper" style="width:${w}px;height:${w / .8}px;border-radius:12px;overflow:hidden">${tplPage(TPL[n], ks)}</div>`;
        $$('.tile', view).forEach((e) => { const i = +e.dataset.i; e.classList.toggle('on', i === hot); e.style.cursor = 'pointer'; e.onclick = () => { hot = hot === i ? -1 : i; draw(); }; });
        low.innerHTML = hot < 0 ? TPL.map((t, i) => `<button data-tp="${i}" aria-label="${t.n}" aria-pressed="${i === n}" style="width:74px"><span style="border-radius:10px;margin:0;${i === n ? 'outline:3px solid var(--dpri)' : ''}">${tplPage(t, ks)}</span></button>`).join('') : LIB.map((k) => `<button data-p="${k}" aria-label="Use this photo" style="width:74px"><span style="border-radius:10px;margin:0"><img class="fill" style="position:static" src="${P(k)}" alt=""></span></button>`).join('');
        $$('[data-tp]', low).forEach((x) => x.onclick = () => { const y = low.scrollLeft; n = +x.dataset.tp; draw(); low.scrollLeft = y; }); $$('[data-p]', low).forEach((x) => x.onclick = () => { ks[hot] = x.dataset.p; hot = -1; draw(); });
      };
      $('[data-a=back]', dev).onclick = home; $('[data-a=save]', dev).onclick = () => toast(dev, 'Saved to your library'); $('[data-a=shuffle]', dev).onclick = () => { ks.sort(() => Math.random() - .5); draw(); }; draw();
    };
    // Starting from a moment: every kind, already made from it.
    const kindFor = (s) => {
      clean(); opt.title = s.n;
      dev.innerHTML = head(s.n, true) + `<div class="body"><p class="mut" style="margin:0 14px 12px">Already made from these photos. Tap one to change it.</p><div class="cards">${KINDS.map((k) => `<button class="card" data-k="${k.id}"><span class="art"></span><span class="cap"><b>${k.n}</b></span></button>`).join('')}</div></div>`;
      const A = $$('.art', dev);
      const g = LAY[Math.min(6, s.p.length)][1]; A[0].innerHTML = g.map((r, i) => `<img src="${P(s.p[i])}" alt="" style="position:absolute;object-fit:cover;left:${r[0] * 100}%;top:${r[1] * 100}%;width:${r[2] * 100}%;height:${r[3] * 100}%;border:2px solid #fff">`).join('');
      const f = Film(A[1], { photos: s.p, secs: 1.8 }); stop.push(() => f.stop());
      A[2].innerHTML = '<img class="fill" alt="">'; flick($('img', A[2]), s.p, 4);
      A[3].innerHTML = `<img class="fill" src="${P(s.p[0])}" alt=""><img class="fill" src="${P(s.p[1])}" alt="" style="clip-path:inset(0 0 0 50%)">`;
      $('[data-a=back]', dev).onclick = home;
      $$('[data-k]', dev).forEach((b) => b.onclick = () => { kind = KINDS.find((k) => k.id === b.dataset.k); picked = s.p.slice(0, kind.max); result(); });
    };

    const choose = () => {
      clean();
      dev.innerHTML = head(kind.n, true) + `<div class="body"><div class="sets">${SETS.map(setCard).join('')}</div><div class="sec">All photos</div><div class="pick">${LIB.map((k) => `<button data-p="${k}" aria-label="Photo"><img src="${P(k)}" alt="" loading="lazy"><em></em></button>`).join('')}</div></div><div class="dock"><button class="pill pri" data-a="next"></button></div>`;
      const sync = () => { $$('[data-p]', dev).forEach((b) => { const i = picked.indexOf(b.dataset.p); b.classList.toggle('on', i >= 0); $('em', b).textContent = i >= 0 ? i + 1 : ''; }); const n = $('[data-a=next]', dev); n.disabled = picked.length < kind.min; n.textContent = picked.length < kind.min ? `Pick ${kind.min === kind.max ? kind.min : kind.min + ' to ' + kind.max} photos` : `Make it with ${picked.length}`; };
      $$('[data-p]', dev).forEach((b) => b.onclick = () => { const k = b.dataset.p, i = picked.indexOf(k); if (i >= 0) picked.splice(i, 1); else if (picked.length < kind.max) picked.push(k); else toast(dev, `${kind.max} is the most for this`); sync(); });
      $$('[data-set]', dev).forEach((b) => b.onclick = () => { const s = SETS[b.dataset.set]; picked = s.p.slice(0, kind.max); opt.title = s.n; sync(); });
      $('[data-a=back]', dev).onclick = home; $('[data-a=next]', dev).onclick = () => result(); sync();
    };

    const result = () => {
      clean(); hot = -1;
      dev.innerHTML = head(kind.n, true, `${btn('shuffle', 'shuffle', 'Shuffle')}<button class="pill pri" data-a="save">Save</button>`) + '<div class="view" style="touch-action:auto"></div><div class="panel" style="padding-bottom:22px"></div>';
      const view = $('.view', dev), panel = $('.panel', dev);
      const fit = (r) => { const b = view.getBoundingClientRect(), w = Math.min(b.width - 32, (b.height - 24) * r); return [w, w / r]; };
      const R = { '4:5': .8, '1:1': 1, '9:16': 9 / 16, '16:9': 16 / 9 };
      const shapes = () => `<div class="row"><label>Shape</label>${Object.keys(R).map((k) => `<button class="chip${opt.shape === k ? ' on' : ''}" data-sh="${k}">${k}</button>`).join('')}</div>`;
      const wireShapes = (f) => $$('[data-sh]', panel).forEach((b) => b.onclick = () => { opt.shape = b.dataset.sh; $$('[data-sh]', panel).forEach((o) => o.classList.toggle('on', o === b)); f(); });
      const slide = (id, l, min, max, v) => `<div class="row"><label for="${id}">${l}</label><input type="range" id="${id}" min="${min}" max="${max}" step="any" value="${v}"></div>`;

      if (kind.id === 'collage') {
        const draw = () => {
          const L = LAY[picked.length], g = L[opt.lay % L.length], [w, hh] = fit(R[opt.shape]), pad = opt.gap, band = opt.title ? hh * .13 : 0;
          view.innerHTML = `<div class="paper" style="width:${w}px;height:${hh}px;background:${opt.bg}">${g.map((r, i) => `<div class="tile${hot === i ? ' on' : ''}" data-i="${i}" style="left:${pad + r[0] * (w - pad)}px;top:${pad + r[1] * (hh - pad - band)}px;width:${r[2] * (w - pad) - pad}px;height:${r[3] * (hh - pad - band) - pad}px;border-radius:${opt.round}px"><img src="${P(picked[i])}" alt=""></div>`).join('')}${opt.title ? `<div class="ttl" style="bottom:${band * .22}px;font-size:${band * .52}px;color:${opt.bg === '#ffffff' || opt.bg === '#f3e3c8' ? '#1b1c20' : '#fff'}"></div>` : ''}</div>`;
          if (opt.title) $('.ttl', view).textContent = opt.title;
          $$('.tile', view).forEach((e) => e.onclick = () => { const i = +e.dataset.i; if (hot < 0) hot = i; else { [picked[hot], picked[i]] = [picked[i], picked[hot]]; hot = -1; } draw(); });
        };
        panel.innerHTML = `<div class="row" id="lays">${LAY[picked.length].map((L, i) => `<button class="lay${i === opt.lay ? ' on' : ''}" data-l="${i}" aria-label="Layout ${i + 1}">${L.map((r) => `<i style="left:${6 + r[0] * 40}px;top:${6 + r[1] * 40}px;width:${r[2] * 40 - 2}px;height:${r[3] * 40 - 2}px"></i>`).join('')}</button>`).join('')}<span class="mut" style="font-size:14px">Tap two photos to swap them</span></div>${shapes()}${slide('gap', 'Spacing', 0, 28, opt.gap)}${slide('rnd', 'Corners', 0, 60, opt.round)}<div class="row"><label>Paper</label>${['#ffffff', '#f3e3c8', '#17181b', '#27506b', '#b8443c'].map((c) => `<button class="sw${opt.bg === c ? ' on' : ''}" style="background:${c}" data-c="${c}" aria-label="Paper colour"></button>`).join('')}<button class="chip${opt.title ? ' on' : ''}" data-a="title">Title</button></div>`;
        const lays = () => $$('[data-l]', panel).forEach((o) => o.classList.toggle('on', +o.dataset.l === opt.lay % LAY[picked.length].length));
        $$('[data-l]', panel).forEach((b) => b.onclick = () => { opt.lay = +b.dataset.l; lays(); draw(); });
        $('#gap', panel).oninput = (e) => { opt.gap = +e.target.value; draw(); }; $('#rnd', panel).oninput = (e) => { opt.round = +e.target.value; draw(); };
        $$('[data-c]', panel).forEach((b) => b.onclick = () => { opt.bg = b.dataset.c; $$('[data-c]', panel).forEach((o) => o.classList.toggle('on', o === b)); draw(); });
        $('[data-a=title]', panel).onclick = (e) => { opt.title = opt.title ? '' : 'Good days'; e.currentTarget.classList.toggle('on', !!opt.title); draw(); };
        $('[data-a=shuffle]', dev).onclick = () => { picked.sort(() => Math.random() - .5); opt.lay++; opt.lay %= LAY[picked.length].length; lays(); draw(); };
        wireShapes(draw); draw();
      } else if (kind.id === 'film') {
        let f; if (!['9:16', '16:9'].includes(opt.shape)) opt.shape = device === 'web' ? '16:9' : '9:16';
        const draw = () => { f?.stop(); const [w, hh] = fit(R[opt.shape]); view.innerHTML = `<div class="paper" style="width:${w}px;height:${hh}px;border-radius:14px"><div></div></div>`; f = Film($('.paper>div', view), { photos: picked, title: opt.title || 'Good days', sub: 'June 2026', secs: Music.fit(opt.secs), onShot: (n) => $$('[data-n]', panel).forEach((o) => o.classList.toggle('on', +o.dataset.n === n)) }); $('#fl', panel).textContent = `${Math.round(Music.fit(opt.secs) * picked.length)} seconds`; musicName(panel); };
        panel.innerHTML = `<div class="strip">${picked.map((k, i) => `<button data-n="${i}" aria-label="Go to shot ${i + 1}"><img src="${P(k)}" alt=""></button>`).join('')}</div><div class="row"><label>Pace</label>${[['Calm', 4.6], ['Steady', 3.2], ['Lively', 1.6], ['Quick', .8]].map(([l, v]) => `<button class="chip${opt.secs === v ? ' on' : ''}" data-v="${v}">${l}</button>`).join('')}</div>${shapes()}<div class="row"><label>Music</label>${musicPill()}</div><div class="row"><label>Length</label><span id="fl"></span></div>`;
        $$('[data-v]', panel).forEach((b) => b.onclick = () => { opt.secs = +b.dataset.v; $$('[data-v]', panel).forEach((o) => o.classList.toggle('on', o === b)); draw(); });
        panel.onclick = (e) => { if (e.target.closest('[data-a=music]')) musicSheet(dev, { hint: opt.hint || 'daylight', onClose: draw }); };
        $$('[data-n]', panel).forEach((b) => b.onclick = () => f.go(+b.dataset.n));
        $('[data-a=shuffle]', dev).onclick = () => { picked.sort(() => Math.random() - .5); clean(); result(); };
        wireShapes(draw); draw(); stop.push(() => f.stop());
      } else if (kind.id === 'flip') {
        const [w, hh] = fit(1); view.innerHTML = `<div class="paper" style="width:${w}px;height:${hh}px;border-radius:14px"><img class="fill" alt=""></div>`;
        let i = 0, tm; const im = $('img', view), go = () => { im.src = P(picked[i++ % picked.length]); tm = setTimeout(go, 1000 / opt.fps); }; go(); stop.push(() => clearTimeout(tm));
        panel.innerHTML = `${slide('fps', 'Speed', 1, 14, opt.fps)}<div class="row"><label>Order</label><button class="chip on" data-o="loop">Loop</button><button class="chip" data-o="back">There and back</button></div>`;
        const base = [...picked];
        $('#fps', panel).oninput = (e) => opt.fps = +e.target.value;
        $$('[data-o]', panel).forEach((b) => b.onclick = () => { picked = b.dataset.o === 'loop' ? [...base] : [...base, ...base.slice(1, -1).reverse()]; $$('[data-o]', panel).forEach((o) => o.classList.toggle('on', o === b)); });
        $('[data-a=shuffle]', dev).onclick = () => picked.sort(() => Math.random() - .5);
      } else {
        const [w, hh] = fit(device === 'web' ? 1.5 : .8); let v = .5;
        const draw = () => { view.innerHTML = `<div class="paper" style="width:${w}px;height:${hh}px;border-radius:14px"><img class="fill" src="${P(picked[0])}" alt=""><img class="fill b" src="${P(picked[1])}" alt=""><div class="split"></div></div>`; const p = $('.paper', view), put = () => { $('.b', p).style.clipPath = `inset(0 0 0 ${v * 100}%)`; $('.split', p).style.left = v * 100 + '%'; }; put(); drag(p, { start: () => v, move: (dx, _, o) => { v = clamp(o + dx / w, 0, 1); put(); } }); };
        panel.innerHTML = '<p class="mut" style="margin:6px 20px 10px;text-align:center">Drag across the photo. Gallery can suggest the pair: same place, years apart.</p>';
        $('[data-a=shuffle]', dev).onclick = () => { picked.reverse(); draw(); }; draw();
      }
      $('[data-a=back]', dev).onclick = () => { if (kind.id === 'flip') picked = [...new Set(picked)]; if (variant === 'templates') return home(); Music.stop(); choose(); };
      $('[data-a=save]', dev).onclick = () => toast(dev, 'Saved to your library');
    };
    home();
    return () => { alive = false; clean(); };
  };

  IDEAS.push({
    id: 'create', title: 'Create', mount,
    lead: 'A guided way to make something in three steps: choose, pick, adjust. Kept apart from the editor, because it makes something new.',
    variants: [
      ['kind', 'Start with a format', 'Choose what to make first, then the photos. The way Google Photos does it.'],
      ['templates', 'Start with a look', 'Finished collages with your photos already in them, and films about someone. Tap a photo in a collage to change it.'],
      ['photos', 'Start with a moment', 'Choose a trip, pet or theme and see every format already made from it.'],
    ],
    notes: `<div><h2>What to judge</h2><ul><li>Which start feels lighter: format or moment?</li><li>Are the suggested sets good enough that you never pick photos by hand?</li><li>Which of the four formats would you really use?</li></ul></div>
      <div><h2>My suggestion</h2><p>Start with a moment. Gallery already knows trips, people, pets and themes from its memory rules, so the first tap can show finished results.</p></div>
      <div><h2>What it takes</h2><ul><li>Turning a photo into a watercolour or a cartoon, as Google does, needs an image model. That is too heavy for most home servers, so it is left out here.</li><li>Collage and flipbook: small. One new server job makes the file and adds it as a normal photo or video.</li><li>Film: larger. The server already runs ffmpeg for video, and the music can be loops made for Gallery, so there is no licence to clear.</li><li>Create needs a home. The bar has five places at most, so a button in Library or in the selection bar fits better than a new tab.</li></ul></div>`,
  });
}

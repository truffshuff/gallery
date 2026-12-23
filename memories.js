{
  const SECS = 5;
  const SET = { trip: { n: 'Iceland in June', s: '6 days, 214 photos', p: ['p1035', 'p883', 'p512', 'p929', 'p903', 'p1039'], c: ['the loud one', 'so still', 'warm, somehow', 'fog again', '2 a.m.', 'worth the walk'] }, dog: { n: 'Biscuit through the years', s: '2019 to 2026', p: ['p1062', 'p1025', 'p237', 'p659', 'p169'], c: ['not a morning dog', 'forest burrito', 'first week home', 'cousin Rolf', 'found something'] } };
  const img = (k, x = '') => `<img src="${P(k)}" alt="" ${x}>`;
  const tile = (k, r, i, extra = '') => `<div class="t zoom" style="left:calc(${r[0] * 100}% + 2px);top:calc(${r[1] * 100}% + 2px);width:calc(${r[2] * 100}% - 4px);height:calc(${r[3] * 100}% - 4px);--dl:${i * .16}s;--fx:${i % 2 ? 40 : -40}px;--fy:${i % 3 ? 30 : -30}px;--x0:0%;--y0:1%;--x1:${i % 2 ? 2 : -2}%;--y1:-1%;${extra}">${img(k)}</div>`;
  const title = (m) => `<div style="position:absolute;inset:0;background:linear-gradient(#0000 45%,#000b)"></div><div class="big" style="bottom:110px;font-size:46px">${m.n}<div style="font-size:17px;font-weight:600;letter-spacing:0;margin-top:12px">${m.s}</div></div>`;
  // Similar shots become one page: the best stays large, the others flick past under it.
  const burst = (k) => { const v = ['50% 50%;transform:scale(1.5)', '35% 40%;transform:scale(1.8) rotate(-3deg)', '60% 45%;transform:scale(1.65) rotate(2deg)', '45% 30%;transform:scale(2)']; return `<div class="t zoom" style="left:0;top:0;width:100%;height:68%;--x0:0%;--y0:0%;--x1:1%;--y1:-1%">${img(k)}</div>${v.map((s, i) => `<div class="t" style="left:calc(${i * 25}% + 2px);top:calc(68% + 4px);width:calc(25% - 4px);height:19%;--dl:${.3 + i * .14}s">${img(k, `style="object-position:${s}"`)}</div>`).join('')}<div style="position:absolute;left:24px;bottom:44px;font-weight:700;font-size:18px">9 similar shots, one page</div>`; };

  const pages = {
    list: (m) => m.p.map((k) => ({ h: `<img class="fill" src="${P(k)}" alt="" style="object-fit:contain"><img class="fill" src="${P(k)}" alt="" style="filter:blur(30px) brightness(.5);z-index:-1">` })),
    living: (m) => { const p = m.p, L = LAYOUTS; return [{ h: `<div class="t zoom" style="inset:0;--x0:-2%;--y0:0%;--x1:2%;--y1:0%">${img(p[0])}</div>${title(m)}` }, { h: L[3][0].map((r, i) => tile(p[(i + 1) % p.length], r, i)).join('') }, { h: burst(p[0]) }, { h: L[2][1].map((r, i) => tile(p[(i + 3) % p.length], r, i)).join('') }, { h: L[5][2].map((r, i) => tile(p[i % p.length], r, i)).join('') }]; },
    scrap: (m) => { const p = m.p, bg = 'background:radial-gradient(#0000 0,#b39a7422 100%),#e9dcc3'; const pol = (i, l, t, w, r, ar = 1) => `<div class="pol" style="left:${l}%;top:${t}%;width:${w}%;--r:${r}deg;--dl:${.15 + i % 3 * .3}s;--ar:${ar}">${img(p[i % p.length])}<p>${m.c[i % p.length]}</p></div>`; const tp = (l, t, r) => `<i class="tape" style="left:${l}%;top:${t}%;rotate:${r}deg"></i>`;
      return [{ dk: 1, h: `<div class="fill" style="${bg}"></div>${pol(0, 10, 17, 80, -2, .95)}${tp(38, 15.5, -4)}<div style="position:absolute;left:28px;right:28px;bottom:80px;color:#2a2420;font:400 40px/1.05 'Bradley Hand','Segoe Print','Comic Sans MS',cursive;text-align:center">${m.n}</div>` }, { dk: 1, h: `<div class="fill" style="${bg}"></div>${pol(1, 6, 14, 60, -5)}${pol(2, 38, 37, 56, 4)}${pol(3, 8, 62, 56, -3, 1.2)}` }, { dk: 1, h: `<div class="fill" style="${bg}"></div>${pol(4, 7, 15, 84, 2, 1.25)}${tp(6, 14, -40)}${tp(74, 14, 38)}${pol(5 % p.length, 16, 54, 64, -4, 1.1)}` }]; },
    recap: () => {
      const mon = [31, 44, 62, 58, 87, 214, 143, 126, 71, 66, 48, 93], mx = 214, L = 'JFMAMJJASOND';
      const bg = (c, k) => `<div class="fill" style="background:${c}"></div>${k || ''}`;
      return [
        { h: `${bg('#e8543f')}${[['p1035', -8, 8, 58, -7], ['p1062', 50, 14, 58, 6], ['p401', 4, 32, 52, 4], ['p164', 48, 42, 60, -5]].map(([k, l, t, w, r], i) => `<div class="t" style="left:${l}%;top:${t}%;width:${w}%;aspect-ratio:1.1;border-radius:18px;rotate:${r}deg;--dl:${i * .12}s">${img(k)}</div>`).join('')}<div class="big" style="bottom:70px;font-size:76px;color:#fff">Your<br>2026</div>` },
        { h: `${bg('#f6c945')}<div class="big" style="top:110px;color:#1c1a12;font-size:84px" data-n="1043">0</div><div class="big" style="top:204px;color:#1c1a12;font-size:24px;letter-spacing:-.01em;line-height:1.2">photos and clips.<br>June was the busiest.</div><div class="months" style="color:#1c1a12">${mon.map((v, i) => `<div style="--h:${v / mx * 210}px;--dl:${.3 + i * .05}s"><i ${v === mx ? 'style="background:#e8543f"' : ''}></i>${L[i]}</div>`).join('')}</div>` },
        { h: `<div class="t zoom" style="inset:0;--x0:2%;--y0:0%;--x1:-2%;--y1:0%">${img('p883')}</div><div class="fill" style="background:linear-gradient(#0008,#0000 40%,#000b)"></div><div class="big" style="top:110px;font-size:24px;letter-spacing:-.01em">You went furthest here</div><div class="big" style="bottom:120px;font-size:62px">Vík,<br>Iceland<div style="font-size:18px;font-weight:600;letter-spacing:0;line-height:1.3;margin-top:14px">6 days, 214 photos, 2,390 km from home</div></div>` },
        { h: `${bg('#274b8f')}<div class="big" style="top:110px;font-size:24px;letter-spacing:-.01em">In front of the lens most</div><div class="t" style="left:12%;top:24%;width:76%;aspect-ratio:1;border-radius:50%">${img('p1062', 'style="object-position:46% 30%;transform:scale(1.5) translate(2%,8%)"')}</div><div class="big" style="bottom:110px;font-size:70px;text-align:center">Biscuit<div style="font-size:18px;font-weight:600;letter-spacing:0;margin-top:12px">96 photos on 71 different days</div></div>` },
        { h: `${bg('#111214')}<div class="big" style="top:104px;font-size:44px">The colours of your year</div><div class="cols" style="position:absolute;left:0;right:0;bottom:0;top:220px;display:flex"></div>`, cols: 1 },
        { h: `${bg('#e8543f')}<div class="paper" style="position:absolute;left:8%;right:8%;top:14%;height:64%;background:#fff;border-radius:16px;rotate:-1.5deg">${LAYOUTS[6][1].map((r, i) => `<div class="tile" style="left:calc(${r[0] * 100}% + 6px);top:calc(${r[1] * 78}% + 6px);width:calc(${r[2] * 100}% - 9px);height:calc(${r[3] * 78}% - 9px);border-radius:8px">${img(['p1035', 'p1062', 'p164', 'p961', 'p401', 'p429'][i])}</div>`).join('')}<div style="position:absolute;left:16px;right:16px;bottom:14px;color:#1c1a12;display:flex;justify-content:space-between;align-items:end"><b style="font-size:40px;line-height:1;letter-spacing:-.03em">2026</b><span style="text-align:right;font-size:13px;font-weight:600">1,043 photos<br>10 places, 1 very good dog</span></div></div><div style="position:absolute;left:0;right:0;bottom:44px;text-align:center"><button class="pill" data-a="poster" style="background:#fff;color:#111;min-height:48px">Save poster</button></div>`, stay: 1 },
      ];
    },
  };

  const mount = (dev, variant, device) => {
    let m = 'trip', i = 0, list, t0 = 0, held = 0, raf, film, alive = true;
    dev.innerHTML = '<div class="story"></div>';
    const el = $('.story', dev);
    const start = () => {
      film?.stop(); film = null; cancelAnimationFrame(raf); i = 0;
      const mem = SET[m]; el.classList.toggle('wide', variant === 'film');
      list = variant === 'film' ? mem.p.map(() => ({})) : pages[variant](mem);
      const sw = variant === 'recap' ? '' : `<button class="pill" data-a="other" style="min-height:36px;padding:0 14px;font-size:14px;background:#0007;text-shadow:none;color:#fff">${m === 'trip' ? 'Biscuit' : 'Iceland'}</button>`;
      el.innerHTML = `<div class="prog">${list.map(() => '<i></i>').join('')}</div><div class="shead"><span>${variant === 'recap' || variant === 'living' || variant === 'scrap' || variant === 'film' ? '' : `<b>${mem.n}</b><small>${mem.s}</small>`}</span>${sw}${btn('hold', 'pause', 'Pause')}</div><div class="at" style="position:absolute;inset:0"></div>`;
      if (variant === 'film') film = Film($('.at', el), { photos: mem.p, title: mem.n, sub: mem.s, secs: 3, onShot: (n) => { i = n; t0 = performance.now(); bars(); } });
      show(); tick();
    };
    const secs = () => variant === 'film' ? 3 : SECS;
    const bars = () => $$('.prog i', el).forEach((b, j) => b.style.setProperty('--w', j < i ? '100%' : '0%'));
    const show = () => {
      t0 = performance.now(); bars(); if (film) return;
      const p = list[i], at = $('.at', el); at.innerHTML = `<div class="pg">${p.h}</div>`;
      $('.shead', el).classList.toggle('dk', !!p.dk); $$('.prog i', el).forEach((b) => b.style.background = p.dk ? '#2a242033' : '');
      const n = $('[data-n]', at); if (n) { const to = +n.dataset.n, s = performance.now(), run = (x) => { if (!alive || !n.isConnected) return; const k = Math.min(1, (x - s) / 1100); n.textContent = Math.round(to * (1 - (1 - k) ** 3)).toLocaleString('en'); if (k < 1) requestAnimationFrame(run); }; requestAnimationFrame(run); }
      if (p.cols) Promise.all(['p883', 'p106', 'p517', 'p401', 'p1035', 'p164', 'p1069', 'p1080', 'p247', 'p961'].filter((k) => PHOTOS[k]).map((k) => Engine.load(P(k)))).then((ps) => { const c = $('.cols', at); if (c) c.innerHTML = ps.map((x, j) => `<div class="t" style="position:relative;flex:1;height:${58 + (j * 29) % 42}%;align-self:flex-end;--dl:${j * .07}s;--fy:120px;background:${Engine.average(x)}"></div>`).join(''); });
    };
    const go = (d) => { const n = i + d; if (n < 0) return show(); if (film) return film.go(n % list.length); if (n >= list.length) { i = 0; return show(); } i = n; show(); };
    const tick = () => { if (!alive) return; const k = (performance.now() - t0) / 1000 / secs(), b = $$('.prog i', el)[i]; if (!held && b) { b.style.setProperty('--w', Math.min(100, k * 100) + '%'); if (k >= 1 && !film && !list[i].stay) go(1); } raf = requestAnimationFrame(tick); };
    const hold = (on) => { if (on === !!held) return; if (on) held = performance.now(); else { t0 += performance.now() - held; held = 0; } film?.set(!on); $$('.pg,.pg *', el).forEach((e) => e.style.animationPlayState = on ? 'paused' : ''); const b = $('[data-a=hold]', el); if (b) b.innerHTML = I[on ? 'play' : 'pause']; };
    let down, long = false, timer;
    const pd = (e) => { if (e.target.closest('button')) return; down = e.clientX; long = false; timer = setTimeout(() => { long = true; hold(true); }, 220); };
    const pu = (e) => { if (down == null) return; clearTimeout(timer); const b = el.getBoundingClientRect(); if (long) hold(false); else { hold(false); go(e.clientX - b.left < b.width * .32 ? -1 : 1); } down = null; };
    el.addEventListener('pointerdown', pd); addEventListener('pointerup', pu);
    const click = (e) => { const a = e.target.closest('[data-a]')?.dataset.a; if (a === 'hold') hold(!held); if (a === 'other') { hold(false); m = m === 'trip' ? 'dog' : 'trip'; start(); } if (a === 'poster') toast(dev, 'Poster saved to your library'); };
    el.addEventListener('click', click);
    const key = (e) => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); }; addEventListener('keydown', key);
    start();
    return () => { alive = false; cancelAnimationFrame(raf); film?.stop(); removeEventListener('pointerup', pu); removeEventListener('keydown', key); };
  };

  IDEAS.push({
    id: 'memories', title: 'Memories', mount,
    lead: 'The same memories, played five ways. Tap the right side for the next page, the left side to go back, and hold to pause.',
    variants: [
      ['list', 'Today', 'Roughly how it plays now: one photo after another.'],
      ['living', 'Living collage', 'Similar photos share a page, layouts change with the photos, everything moves a little.'],
      ['film', 'Film', 'The memory plays as a short film with a title and slow camera moves.'],
      ['scrap', 'Scrapbook', 'Prints on paper with handwritten notes. The notes are photo descriptions, where there are any.'],
      ['recap', 'Year recap', 'A December memory: numbers, the furthest place, who you photographed most, your colours, and a poster to save.'],
    ],
    notes: `<div><h2>What to judge</h2><ul><li>Which one would you watch to the end?</li><li>Should Gallery choose the style, or should you?</li><li>Is Scrapbook charming, or too much?</li></ul></div>
      <div><h2>My suggestion</h2><p>Make Living collage the default player and Year recap a new memory type each December. Offer Film as a button on any memory. Keep Scrapbook as a style for collages in Create.</p></div>
      <div><h2>What it takes</h2><ul><li>Living collage and Film can be drawn in the player from today's memories, so nothing new is stored and older apps keep working.</li><li>Grouping similar shots can use the image embeddings the server already has for duplicates.</li><li>Year recap fits the memory rules, plus one query for the numbers. The colours can come from each photo's thumbhash.</li></ul></div>`,
  });
}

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
    recap: (_, y) => RECAP(y),
  };

  /* Recaps: one for every year with photos, and one for all of them. Every number here is made up. */
  const L12 = 'JFMAMJJASOND', bg = (c, k) => `<div class="fill" style="background:${c}"></div>${k || ''}`;
  const head = (t, dark, size = 24) => `<div class="big" style="top:104px;font-size:${size}px;${size < 30 ? 'letter-spacing:-.01em;line-height:1.2;' : ''}${dark ? 'color:#1c1a12' : ''}">${t}</div>`;
  const small = (t) => `<div style="font-size:18px;font-weight:600;letter-spacing:0;line-height:1.3;margin-top:12px">${t}</div>`;
  const YEARS = {
    2026: { c: '#e8543f', n: 1043, d: 171, prev: 931, cover: ['p1035', 'p1062', 'p401', 'p164'], mon: [31, 44, 62, 58, 87, 214, 143, 126, 71, 66, 48, 93], big: 'June', far: ['p883', 'Vík,<br>Iceland', '6 days, 214 photos, 2,390 km from home'], day: ['14 June', 118, 'Skógafoss'], run: 41, hour: 19, hourName: 'You are a golden hour person', who: 'Biscuit', whoN: '96 photos on 71 different days', first: ['p961', '1 January, 00:04'], last: ['p429', '22 December, 16:41'] },
    2025: { c: '#2f7d6b', n: 931, d: 148, prev: 1120, cover: ['p164', 'p1069', 'p1025', 'p429'], mon: [22, 31, 40, 71, 164, 88, 97, 181, 90, 62, 39, 46], big: 'August', far: ['p164', 'Bergen,<br>Norway', '8 days, 181 photos, 1,120 km from home'], day: ['9 August', 74, 'Bergen'], run: 23, hour: 9, hourName: 'You are a morning person', who: 'Anna', whoN: '141 photos on 58 different days', first: ['p1080', '1 January, 11:20'], last: ['p1069', '31 December, 23:58'] },
    2024: { c: '#7a4bc2', n: 1120, d: 160, cover: ['p1069', 'p401', 'p247', 'p1035'], prev: 840, mon: [40, 38, 90, 102, 77, 110, 201, 160, 88, 95, 52, 67], big: 'July', far: ['p401', 'Porto,<br>Portugal', '9 days, 201 photos, 1,760 km from home'], day: ['3 July', 92, 'Porto'], run: 30, hour: 21, hourName: 'You are a night owl', who: 'Ben', whoN: '120 photos on 49 different days', first: ['p247', '2 January, 13:02'], last: ['p106', '30 December, 17:30'] },
    2021: { c: '#c2417f', n: 604, d: 97, cover: ['p106', 'p517', 'p237', 'p1080'], prev: 720, mon: [12, 15, 44, 61, 72, 80, 90, 77, 51, 40, 28, 34], big: 'July', far: ['p517', 'Lake Bled,<br>Slovenia', '4 days, 90 photos, 640 km from home'], day: ['18 July', 51, 'Bled'], run: 12, hour: 15, hourName: 'You like the afternoon', who: 'Biscuit', whoN: '203 photos on 90 different days', first: ['p237', '4 January, 10:11'], last: ['p517', '28 December, 14:20'] },
    2019: { c: '#274b8f', n: 388, d: 64, prev: 980, cover: ['p237', 'p659', 'p169', 'p1025'], mon: [8, 9, 21, 30, 41, 38, 52, 60, 47, 33, 21, 28], big: 'August', far: ['p961', 'Vienna,<br>Austria', '3 days, 60 photos, 520 km from home'], day: ['11 August', 44, 'Vienna'], run: 9, hour: 12, hourName: 'You shoot at noon', who: 'Biscuit', whoN: 'The year Biscuit came home', first: ['p659', '6 January, 09:45'], last: ['p169', '29 December, 12:12'] },
  };
  // The years without a hand-made example borrow one, scaled to their own number of photos.
  const PER_YEAR = [40, 90, 120, 210, 380, 460, 720, 640, 810, 980, 388, 720, 604, 700, 840, 1120, 931, 1043];
  PER_YEAR.forEach((n, i) => {
    const y = 2009 + i; if (YEARS[y]) return;
    const from = YEARS[[2026, 2025, 2024, 2021, 2019][i % 5]], f = n / from.n, c = ['#2b6c8f', '#b5563a', '#5b7a2f', '#8a4a86', '#a37a1c', '#3f5fa8'][i % 6];
    const covers = ['p961', 'p512', 'p247', 'p517', 'p1080', 'p169', 'p659', 'p883', 'p429', 'p106', 'p237', 'p1025', 'p401'];
    YEARS[y] = { ...from, c, n, prev: PER_YEAR[i - 1], few: n < 150, d: Math.max(9, Math.round(from.d * f)), run: Math.max(2, Math.round(from.run * f)), mon: from.mon.map((m) => Math.round(m * f)), cover: [covers[i % 13], ...from.cover.slice(1)], day: [from.day[0], Math.max(6, Math.round(from.day[1] * f)), from.day[2]], far: [from.far[0], from.far[1], from.far[2].replace(/, \d+ photos/, '')], whoN: 'In front of the camera more than anyone' };
  });
  Object.assign(YEARS[2009], { first: ['p961', '9 May, 14:12'], mon: [0, 0, 0, 0, 5, 9, 7, 6, 4, 3, 2, 4] });
  const fan = (ks) => ks.map((k, i) => { const [l, t, w, r] = [[-8, 8, 58, -7], [50, 14, 58, 6], [4, 32, 52, 4], [48, 42, 60, -5]][i]; return `<div class="t" style="left:${l}%;top:${t}%;width:${w}%;aspect-ratio:1.1;border-radius:18px;rotate:${r}deg;--dl:${i * .12}s">${img(k)}</div>`; }).join('');
  const bars12 = (v, names, hot, col = '#1c1a12') => { const mx = Math.max(...v); return `<div class="months" style="color:${col}">${v.map((x, i) => `<div style="--h:${x / mx * 210}px;--dl:${.3 + i * .05}s"><i ${x === mx ? `style="background:${hot}"` : ''}></i>${names[i] || '&nbsp;'}</div>`).join('')}</div>`; };
  const rank = (rows) => `<div style="position:absolute;left:24px;right:24px;top:200px;display:grid;gap:16px">${rows.map(([k, name, n, pos], i) => `<div class="t" style="position:relative;display:grid;grid-template-columns:64px 1fr auto;gap:16px;align-items:center;overflow:visible;--dl:${i * .12}s;--fy:40px"><span style="width:64px;height:64px;border-radius:50%;overflow:hidden;display:block">${img(k, `style="width:100%;height:100%;object-fit:cover;object-position:${pos || '50% 50%'}"`)}</span><b style="font-size:26px;letter-spacing:-.02em">${name}</b><span style="font-size:18px;font-weight:600">${n}</span></div>`).join('')}</div>`;
  const dots = (y) => { let r = y.n * 7919; const next = () => (r = (r * 16807) % 2147483647) / 2147483647, mx = Math.max(...y.mon); return `<div style="position:absolute;left:24px;right:24px;top:250px;display:grid;grid-template-columns:repeat(19,1fr);gap:5px">${Array.from({ length: 365 }, (_, i) => { const m = y.mon[Math.min(11, Math.floor(i / 30.42))] / mx, on = next() < .16 + m * .62; return `<i style="aspect-ratio:1;border-radius:50%;background:#1c1a12;opacity:${on ? (.35 + next() * .65).toFixed(2) : .1}"></i>`; }).join('')}</div>`; };
  const clock = (h) => { const cx = 150, out = Array.from({ length: 24 }, (_, i) => { const d = Math.min(Math.abs(i - h), 24 - Math.abs(i - h)), night = i < 6, len = night ? 5 : 14 + 62 * Math.exp(-(d * d) / 9) + ((i * 7) % 5) * 3, a = (i / 24) * Math.PI * 2 - Math.PI / 2; return `<line x1="${cx + 56 * Math.cos(a)}" y1="${cx + 56 * Math.sin(a)}" x2="${cx + (56 + len) * Math.cos(a)}" y2="${cx + (56 + len) * Math.sin(a)}" stroke="${i === h ? '#f6c945' : '#fff'}" stroke-width="11" stroke-linecap="round" opacity="${i === h ? 1 : .75}"/>`; }).join(''); return `<svg viewBox="0 0 300 300" style="position:absolute;left:8%;width:84%;top:230px" role="img" aria-label="Photos by hour, most at ${h}:00">${out}<text x="150" y="162" text-anchor="middle" fill="#fff" font-size="32" font-weight="700">${h}:00</text></svg>`; };
  const pair = (a, b, dark) => [a, b].map(([k, t], i) => `<div class="t" style="left:24px;right:24px;width:auto;top:${i ? 57 : 25}%;height:30%;border-radius:18px;--dl:${i * .5}s">${img(k)}<b style="position:absolute;left:16px;bottom:12px;color:#fff;font-size:18px;text-shadow:0 1px 8px #000a">${t}</b></div>`).join('');
  const poster = (c, ks, big, line) => ({ stay: 1, h: `${bg(c)}<div class="paper" style="position:absolute;left:8%;right:8%;top:14%;height:64%;background:#fff;border-radius:16px;rotate:-1.5deg">${LAYOUTS[6][1].map((r, i) => `<div class="tile" style="left:calc(${r[0] * 100}% + 6px);top:calc(${r[1] * 78}% + 6px);width:calc(${r[2] * 100}% - 9px);height:calc(${r[3] * 78}% - 9px);border-radius:8px">${img(ks[i])}</div>`).join('')}<div style="position:absolute;left:16px;right:16px;bottom:14px;color:#1c1a12;display:flex;justify-content:space-between;align-items:end"><b style="font-size:40px;line-height:1;letter-spacing:-.03em">${big}</b><span style="text-align:right;font-size:13px;font-weight:600">${line}</span></div></div><div style="position:absolute;left:0;right:0;bottom:44px;display:flex;gap:10px;justify-content:center"><button class="pill" data-a="poster" style="background:#fff;color:#111;min-height:48px">Save poster</button><button class="pill" data-a="shelf" style="background:#0005;color:#fff;min-height:48px">More recaps</button></div>` });
  const place = (k, line, name, sub) => ({ h: `<div class="t zoom" style="inset:0;--x0:2%;--y0:0%;--x1:-2%;--y1:0%">${img(k)}</div><div class="fill" style="background:linear-gradient(#0008,#0000 40%,#000b)"></div>${head(line)}<div class="big" style="bottom:120px;font-size:60px">${name}${small(sub)}</div>` });
  const colours = (t) => ({ cols: 1, h: `${bg('#111214')}${head(t, 0, 44)}<div class="cols" style="position:absolute;left:0;right:0;bottom:0;top:220px;display:flex"></div>` });

  const RECAP = (id) => {
    if (id === 'all') return [
      { h: `${bg('#111214')}${fan(['p1062', 'p1035', 'p164', 'p401'])}<div class="big" style="bottom:70px;font-size:70px">All of it${small('Since 9 May 2009')}</div>` },
      { h: `${bg('#f6c945')}<div class="big" style="top:110px;color:#1c1a12;font-size:76px" data-n="10796">0</div>${`<div class="big" style="top:196px;color:#1c1a12;font-size:24px;letter-spacing:-.01em;line-height:1.2">photos and clips in 18 years.<br>2024 was the biggest.</div>`}${bars12(PER_YEAR, ['09', '', '', '12', '', '', '15', '', '', '18', '', '', '21', '', '', '24', '', '26'], '#e8543f')}` },
      place('p961', 'Where it started', '9 May<br>2009', 'The first photo you have, 6,437 days ago'),
      { h: `${bg('#274b8f')}${head('With you the whole way')}${rank([['p1062', 'Biscuit', '2,140 photos', '46% 30%'], ['p883', 'Anna', '1,962 photos', '50% 78%'], ['p1035', 'Ben', '1,204 photos', '50% 90%'], ['p237', 'Luna', '870 photos', '50% 40%'], ['p169', 'Rolf', '415 photos']])}` },
      { h: `${bg('#111214')}${head('Your dogs over the years')}${[['p237', '2019'], ['p659', '2021'], ['p1025', '2024'], ['p1062', '2026']].map(([k, y], i) => `<div class="t" style="left:${i % 2 ? 51 : 5}%;top:${i < 2 ? 24 : 55}%;width:44%;height:29%;border-radius:18px;--dl:${i * .45}s">${img(k)}<b style="position:absolute;left:14px;bottom:10px;font-size:20px;text-shadow:0 1px 8px #000a">${y}</b></div>`).join('')}` },
      place('p883', 'The furthest you have been', 'Vík,<br>Iceland', '23 countries and 148 cities so far'),
      { h: `${bg('#2f7d6b')}${head('Places you keep going back to')}${rank([['p164', 'Bergen', '6 years'], ['p401', 'Porto', '5 years'], ['p517', 'Lake Bled', '4 years'], ['p1069', 'Vienna', '3 years']])}` },
      { h: `${bg('#e8543f')}${head('Records', 0, 44)}<div style="position:absolute;left:24px;right:24px;top:210px;display:grid;gap:30px">${[['118', 'photos in one day, 14 June 2026'], ['41', 'days in a row with a photo'], ['19', 'days without one, your longest break'], ['14 h', 'of video, if you watched it all']].map(([n, t], i) => `<div class="t" style="position:relative;overflow:visible;--dl:${i * .14}s;--fy:40px"><b style="font-size:54px;line-height:1;letter-spacing:-.03em;display:block">${n}</b><span style="font-size:18px;font-weight:600">${t}</span></div>`).join('')}</div>` },
      colours('The colours of 18 years'),
      poster('#111214', ['p1035', 'p1062', 'p164', 'p961', 'p401', 'p429'], 'All of it', '10,796 photos<br>148 cities, 23 countries'),
    ];
    const y = YEARS[id], short = y.few ? [0, 1, 4, 8, 11] : null, up = y.prev ? Math.round((y.n / y.prev - 1) * 100) : 0;
    const all = [
      { h: `${bg(y.c)}${fan(y.cover)}<div class="big" style="bottom:70px;font-size:76px;color:#fff">Your<br>${id}</div>` },
      { h: `${bg('#f6c945')}<div class="big" style="top:110px;color:#1c1a12;font-size:84px" data-n="${y.n}">0</div><div class="big" style="top:204px;color:#1c1a12;font-size:24px;letter-spacing:-.01em;line-height:1.2">photos and clips.<br>${y.big} was the busiest.${y.prev ? `<br>${up >= 0 ? up + '% more' : -up + '% fewer'} than the year before.` : ''}</div>${bars12(y.mon, L12, y.c)}` },
      { h: `${bg('#f3efe6')}${head(`You took photos on ${y.d} days,<br>${y.run} of them in a row`, 1, 26)}${dots(y)}<div style="position:absolute;left:24px;bottom:70px;color:#1c1a12;font-weight:600;font-size:16px">One dot is a day, 1 January to 31 December</div>` },
      place(y.cover[0], 'The day you could not stop', y.day[0], `${y.day[1]} photos in ${y.day[2]}`),
      place(y.far[0], 'You went furthest here', y.far[1], y.far[2]),
      { h: `${bg('#2f7d6b')}${head('New on your map')}${rank([['p883', 'Vík', 'June'], ['p512', 'Reykjavík', 'June'], ['p164', 'Lofoten', 'August'], ['p401', 'Colmar', 'October']])}<div style="position:absolute;left:24px;bottom:70px;font-weight:600;font-size:18px">4 places you had never photographed before</div>` },
      { h: `${bg('#274b8f')}${head('In front of the lens most')}<div class="t" style="left:12%;top:24%;width:76%;aspect-ratio:1;border-radius:50%">${img('p1062', 'style="object-position:46% 30%;transform:scale(1.5) translate(2%,8%)"')}</div><div class="big" style="bottom:110px;font-size:70px;text-align:center">${y.who}${small(y.whoN)}</div>` },
      { h: `${bg('#3b2a63')}${head(y.hourName)}${clock(y.hour)}` },
      { h: `${bg('#111214')}${head('First and last')}${pair(y.first, y.last)}` },
      { h: `${bg('#111214')}${head('Twelve months, twelve photos')}<div style="position:absolute;left:14px;right:14px;top:20%;height:66%;display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(4,1fr);gap:6px">${['p1080', 'p247', 'p1069', 'p106', 'p517', 'p1035', 'p401', 'p164', 'p1025', 'p961', 'p659', 'p429'].map((k, i) => `<div class="t" style="position:relative;border-radius:10px;--dl:${i * .1}s">${img(k)}<b style="position:absolute;left:8px;bottom:5px;font-size:13px;text-shadow:0 1px 6px #000c">${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][i]}</b></div>`).join('')}</div>` },
      colours('The colours of your year'),
      poster(y.c, ['p1035', 'p1062', 'p164', 'p961', 'p401', 'p429'], id, `${y.n.toLocaleString('en')} photos<br>10 places, 1 very good dog`),
    ];
    // A year with few photos gets a short recap instead of empty pages.
    return short ? short.map((n) => all[n]) : all;
  };
  // Every year with enough photos has a recap from the first day: they are counted when opened, not made in advance.
  const shelf = () => `<div class="fill" style="background:var(--page,#0b0c0e);overflow:auto;padding:64px 16px 40px;color:#fff"><h3 style="font-size:32px;letter-spacing:-.03em;margin:0 0 18px;font-weight:700">Recaps</h3><button data-y="all" style="display:block;position:relative;width:100%;height:190px;border-radius:20px;overflow:hidden;color:#fff;text-align:left;margin-bottom:10px">${['p1062', 'p1035', 'p164', 'p401'].map((k, i) => img(k, `style="position:absolute;left:${i * 25}%;top:0;width:25%;height:100%;object-fit:cover"`)).join('')}<span class="fill" style="background:linear-gradient(#0000 30%,#000c)"></span><b style="position:absolute;left:18px;bottom:16px;font-size:30px;letter-spacing:-.03em;line-height:1.1">All time<small style="display:block;font-size:15px;font-weight:600;letter-spacing:0;margin-top:4px">10,796 photos since 2009</small></b></button><div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">${Object.entries(YEARS).sort((a, b) => b[0] - a[0]).map(([n, y]) => `<button data-y="${n}" style="position:relative;height:200px;border-radius:20px;overflow:hidden;color:#fff;text-align:left;background:${y.c}">${img(y.cover[0], 'style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover"')}<span class="fill" style="background:linear-gradient(#0000 40%,${y.c})"></span><b style="position:absolute;left:16px;bottom:14px;font-size:34px;letter-spacing:-.04em;line-height:1">${n}<small style="display:block;font-size:14px;font-weight:600;letter-spacing:0;margin-top:6px">${y.n.toLocaleString('en')} photos</small></b></button>`).join('')}</div></div>`;

  const mount = (dev, variant, device) => {
    let m = 'trip', year = null, i = 0, list, t0 = 0, held = 0, raf, film, alive = true;
    dev.innerHTML = '<div class="story"></div>';
    const el = $('.story', dev);
    const start = () => {
      film?.stop(); film = null; cancelAnimationFrame(raf); i = 0;
      if (variant === 'recap' && !year) { list = null; el.innerHTML = shelf(); return; }
      const mem = SET[m]; el.classList.toggle('wide', variant === 'film');
      list = variant === 'film' ? mem.p.map(() => ({})) : pages[variant](mem, year);
      const sw = variant === 'recap' ? `<button class="pill" data-a="shelf" style="min-height:36px;padding:0 14px;font-size:14px;background:#0007;text-shadow:none;color:#fff">All recaps</button>` : `<button class="pill" data-a="other" style="min-height:36px;padding:0 14px;font-size:14px;background:#0007;text-shadow:none;color:#fff">${m === 'trip' ? 'Biscuit' : 'Iceland'}</button>`;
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
    const go = (d) => { if (!list) return; const n = i + d; if (n < 0) return show(); if (film) return film.go(n % list.length); if (n >= list.length) { i = 0; return show(); } i = n; show(); };
    const tick = () => { if (!alive || !list) return; const k = (performance.now() - t0) / 1000 / secs(), b = $$('.prog i', el)[i]; if (!held && b) { b.style.setProperty('--w', Math.min(100, k * 100) + '%'); if (k >= 1 && !film && !list[i].stay) go(1); } raf = requestAnimationFrame(tick); };
    const hold = (on) => { if (on === !!held) return; if (on) held = performance.now(); else { t0 += performance.now() - held; held = 0; } film?.set(!on); $$('.pg,.pg *', el).forEach((e) => e.style.animationPlayState = on ? 'paused' : ''); const b = $('[data-a=hold]', el); if (b) b.innerHTML = I[on ? 'play' : 'pause']; };
    let down, long = false, timer;
    const pd = (e) => { if (!list || e.target.closest('button')) return; down = e.clientX; long = false; timer = setTimeout(() => { long = true; hold(true); }, 220); };
    const pu = (e) => { if (down == null) return; clearTimeout(timer); const b = el.getBoundingClientRect(); if (long) hold(false); else { hold(false); go(e.clientX - b.left < b.width * .32 ? -1 : 1); } down = null; };
    el.addEventListener('pointerdown', pd); addEventListener('pointerup', pu);
    const click = (e) => { const y = e.target.closest('[data-y]')?.dataset.y; if (y) { year = y; start(); return; } const a = e.target.closest('[data-a]')?.dataset.a; if (a === 'hold') hold(!held); if (a === 'other') { hold(false); m = m === 'trip' ? 'dog' : 'trip'; start(); } if (a === 'shelf') { hold(false); year = null; start(); } if (a === 'poster') toast(dev, 'Poster saved to your library'); };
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
      ['recap', 'Year recap', 'Every past year is ready from the first day, and one recap for all time. Pick one to play it.'],
    ],
    notes: `<div><h2>What to judge</h2><ul><li>Which one would you watch to the end?</li><li>Should Gallery choose the style, or should you?</li><li>Is Scrapbook charming, or too much?</li><li>Which recap pages would you skip? Twelve may be too many.</li></ul></div>
      <div><h2>My suggestion</h2><p>Make Living collage the default player and Year recap a new memory type each December, with a Recaps shelf on the Memories page for every past year and all time. Offer Film as a button on any memory. Keep Scrapbook as a style for collages in Create.</p></div>
      <div><h2>What it takes</h2><ul><li>Living collage and Film can be drawn in the player from today's memories, so nothing new is stored and older apps keep working.</li><li>Grouping similar shots can use the image embeddings the server already has for duplicates.</li><li>A recap is counted when it is opened, so past years need no preparation and stay right when photos are added or deleted. A memory in December points to it. The colours can come from each photo's thumbhash.</li></ul></div>`,
  });
}

{
  // Trigger, what it makes, and how. The numbers are what a dry run over the library would report.
  const TRIG = { burst: ['a burst of similar photos', 31], trip: ['a trip that just ended', 6], pet: ['a new photo of a pet', 96], sunset: ['a sunset', 42], portrait: ['a favourite with one clear subject', 27], pair: ['the same place, years apart', 9] };
  const MAKE = { flip: 'a flipbook', collage: 'a collage', film: 'a highlight film', look: 'a styled photo', comic: 'a comic print', then: 'a then and now' };
  const LOOK = { none: 'no filter', golden: 'Golden', film: 'Film', noir: 'Noir', lively: 'Lively', candy: 'Candy' };
  const OFTEN = { day: 'at most once a day', week: 'at most once a week', month: 'at most once a month' };
  const rules = [
    { id: 1, n: 'Flipbooks', on: true, t: 'burst', m: 'flip', l: 'none', o: 'week' },
    { id: 2, n: 'Trip collages', on: true, t: 'trip', m: 'collage', l: 'none', o: 'month' },
    { id: 3, n: 'Golden hour', on: true, t: 'sunset', m: 'look', l: 'golden', o: 'week' },
    { id: 4, n: 'Dramatic portraits', on: true, t: 'portrait', m: 'look', l: 'noir', o: 'week' },
    { id: 5, n: 'Pet comics', on: true, t: 'pet', m: 'comic', l: 'lively', o: 'month' },
    { id: 6, n: 'Then and now', on: false, t: 'pair', m: 'then', l: 'none', o: 'month' },
  ];
  const PIX = { burst: ['p1062', 'p1025', 'p237', 'p659'], trip: ['p1035', 'p883', 'p512', 'p929', 'p903'], pet: ['p1062', 'p237'], sunset: ['p390', 'p129'], portrait: ['p659', 'p433'], pair: ['p128', 'p128'] };
  const WHY = { burst: 'You took 14 photos in 6 seconds', trip: 'You came home from Iceland on Sunday', pet: 'A new favourite of Biscuit', sunset: 'Taken 9 minutes before sunset', portrait: 'One clear subject, soft background', pair: 'Same lake, 2019 and 2026' };

  const mount = (dev, variant, device) => {
    let tab = variant === 'rules' ? 'rules' : 'feed', gone = new Set(), stop = [], alive = true;
    const clean = () => { stop.forEach((f) => f()); stop = []; };
    const art = async (box, r) => {
      const p = PIX[r.t];
      if (r.m === 'flip') { box.innerHTML = '<img class="fill" alt="">'; BURST($('img', box), p[0], stop); }
      else if (r.m === 'collage') { const g = LAYOUTS[Math.min(5, Math.max(2, p.length))][0]; box.innerHTML = g.map((q, i) => `<img src="${P(p[i])}" alt="" style="position:absolute;object-fit:cover;left:${q[0] * 100}%;top:${q[1] * 100}%;width:${q[2] * 100}%;height:${q[3] * 100}%;border:3px solid #fff">`).join(''); }
      else if (r.m === 'film') { box.innerHTML = '<div></div>'; const f = Film($('div', box), { photos: p, secs: 2 }); stop.push(() => f.stop()); }
      else if (r.m === 'then') { box.innerHTML = `<img class="fill" src="${P(p[0])}" alt=""><img class="fill" src="${P(p[1] || p[0])}" alt="" style="clip-path:inset(0 0 0 50%);${OLD}">`; }
      else { box.innerHTML = '<canvas></canvas>'; const pic = await Engine.load(P(p[0])); if (!alive || !box.isConnected) return; Engine.draw($('canvas', box), pic, { ...Engine.blank(), aspect: 'square', look: r.l, fx: r.m === 'comic' ? 'comic' : 'none', fxAmt: 55, zoom: 1.15, cx: .47 }, 720); }
      if (['flip', 'collage', 'film', 'then'].includes(r.m) && r.l !== 'none') box.style.filter = { golden: 'sepia(.35) saturate(1.3)', film: 'contrast(.9) saturate(.8) sepia(.15)', noir: 'grayscale(1) contrast(1.35)', lively: 'saturate(1.5)', candy: 'saturate(1.4) hue-rotate(-12deg) brightness(1.06)' }[r.l]; else box.style.filter = '';
    };
    const head = () => `<div class="bar"><h3>Creations</h3><div class="sp"></div><div class="seg" style="background:#1f2024">${[['feed', 'For you'], ['rules', 'Rules']].map(([k, l]) => `<button class="${tab === k ? 'on' : ''}" style="${tab === k ? 'background:#3a3b42;color:#fff' : 'color:#9a9da6'}" data-t="${k}">${l}</button>`).join('')}</div></div>`;
    const wire = () => $$('[data-t]', dev).forEach((b) => b.onclick = () => { tab = b.dataset.t; (tab === 'feed' ? feed : list)(); });

    const feed = () => {
      clean(); const show = rules.filter((r) => r.on && !gone.has(r.id));
      dev.innerHTML = head() + `<div class="body">${show.length ? `<div class="feed">${show.map((r) => `<article class="made" data-id="${r.id}"><div class="art"></div><div class="in"><b></b><p>${WHY[r.t]}</p><div class="act"><button class="pill pri" data-a="keep">Save</button><button class="pill" data-a="no">Not for me</button></div></div></article>`).join('')}</div>` : '<div style="padding:120px 32px;text-align:center"><b style="font-size:20px">All seen</b><p class="mut">New ones appear when your photos match a rule.</p><button class="pill" data-a="again">Show them again</button></div>'}</div>`;
      wire();
      $$('.made', dev).forEach((e) => { const r = rules.find((x) => x.id == e.dataset.id); $('b', e).textContent = { flip: 'Flipbook', collage: 'Collage', film: 'Film', then: 'Then and now', comic: 'Comic print', look: `In ${LOOK[r.l]}` }[r.m].replace('In no filter', 'Photo'); art($('.art', e), r);
        $('[data-a=keep]', e).onclick = () => { gone.add(r.id); toast(dev, 'Saved to your library'); setTimeout(() => alive && tab === 'feed' && feed(), 300); };
        $('[data-a=no]', e).onclick = () => { const box = $('.in', e); box.innerHTML = '<b>Hidden</b><p>Want fewer like this?</p><div class="act"><button class="pill" data-x="off">Turn this rule off</button><button class="pill" data-x="ok">Just this one</button></div>'; $('[data-x=off]', box).onclick = () => { r.on = false; feed(); toast(dev, `${r.n} is off. Turn it on in Rules.`); }; $('[data-x=ok]', box).onclick = () => { gone.add(r.id); feed(); }; }; });
      const a = $('[data-a=again]', dev); if (a) a.onclick = () => { gone.clear(); if (!rules.some((r) => r.on)) { tab = 'rules'; list(); } else feed(); };
    };
    const list = () => {
      clean();
      dev.innerHTML = head() + `<div class="body"><p class="mut" style="margin:0 ${device === 'web' ? 24 : 14}px 14px">When your photos match, Gallery makes one overnight and shows it in For you.</p>${rules.map((r) => `<div class="rule"><button style="flex:1;text-align:left" data-e="${r.id}"><b></b><small>${TRIG[r.t][0]}, makes ${MAKE[r.m]}</small></button><button class="tog" role="switch" aria-checked="${r.on}" data-g="${r.id}"></button></div>`).join('')}<div style="padding:8px ${device === 'web' ? 24 : 14}px 40px"><button class="pill" data-a="new">${I.plus} New rule</button></div></div>`;
      wire();
      $$('[data-e]', dev).forEach((b) => { const r = rules.find((x) => x.id == b.dataset.e); $('b', b).textContent = r.n; $('small', b).textContent = $('small', b).textContent.replace(/^./, (c) => c.toUpperCase()); b.onclick = () => edit(r); });
      $$('[data-g]', dev).forEach((b) => { const r = rules.find((x) => x.id == b.dataset.g); b.setAttribute('aria-label', r.n); b.onclick = () => { r.on = !r.on; b.setAttribute('aria-checked', r.on); }; });
      $('[data-a=new]', dev).onclick = () => edit({ id: Date.now(), n: 'My rule', on: true, t: 'pet', m: 'collage', l: 'candy', o: 'week', fresh: true });
    };
    const edit = (src) => {
      clean(); const r = { ...src };
      const sel = (k, o) => `<select id="r-${k}" aria-label="${k}">${Object.entries(o).map(([v, l]) => `<option value="${v}"${r[k] === v ? ' selected' : ''}>${Array.isArray(l) ? l[0] : l}</option>`).join('')}</select>`;
      dev.innerHTML = `<div class="bar">${btn('back', 'back', 'Back')}<h3></h3><div class="sp"></div><button class="pill pri" data-a="save">Save</button></div><div class="body"><div class="build"><div><div class="sent">When there is <span>${sel('t', TRIG)},</span> make ${sel('m', MAKE)} with <span>${sel('l', LOOK)},</span> <span>${sel('o', OFTEN)}.</span></div><p class="mut" id="hits"></p></div><div><div class="art" style="position:relative;aspect-ratio:1;border-radius:20px;overflow:hidden;background:#18191c"></div><p class="mut" style="margin:8px 0 0;font-size:14px">Preview from your photos</p></div></div></div>`;
      $('h3', dev).textContent = r.n;
      const run = () => { clean(); $('#hits', dev).textContent = `Would have matched ${TRIG[r.t][1]} times in the last year.`; const a = $('.art', dev); a.className = 'art'; art(a, r); };
      $$('select', dev).forEach((s) => s.onchange = () => { r[s.id.slice(2)] = s.value; run(); });
      $('[data-a=back]', dev).onclick = list;
      $('[data-a=save]', dev).onclick = () => { const i = rules.findIndex((x) => x.id === r.id); delete r.fresh; if (i < 0) rules.push(r); else rules[i] = r; list(); toast(dev, 'Rule saved'); };
      run();
    };
    (tab === 'feed' ? feed : list)();
    return () => { alive = false; clean(); };
  };
  IDEAS.push({
    id: 'creations', title: 'Creations', mount,
    lead: 'Gallery makes things from your photos overnight and suggests them. You keep the ones you like.',
    variants: [
      ['feed', 'Suggestions', 'Each card says why it exists. "Not for me" offers to turn off the rule behind it.'],
      ['rules', 'Rules', 'Every suggestion comes from a rule. Tap one to change it: the preview follows as you choose.'],
    ],
    notes: `<div><h2>What to judge</h2><ul><li>Is one screen of suggestions a week a treat, or noise?</li><li>Do people want to write rules, or only switch them on and off?</li><li>Own page, or mixed in with memories?</li></ul></div>
      <div><h2>My suggestion</h2><p>Show creations in the memories row and ship a fixed set of rules with switches. Add the rule editor later, and only if people ask for it.</p></div>
      <div><h2>What it takes</h2><ul><li>The nightly memory rules already score, remove repeats and respect the admin and user switches. Creations can work the same way.</li><li>A suggestion should be stored as a recipe with a small preview. The full file is made only on Save, so ignored ones cost almost no space.</li><li>It needs the renderers from Editor and Create, so it comes after them.</li></ul></div>`,
  });
}

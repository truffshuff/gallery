{
  // What the sample photos show, as a content search and the library's own facts would know it.
  const DB = Object.entries({
    p1062: 'biscuit dog home cosy winter 2026', p1025: 'biscuit dog forest blanket autumn 2025', p237: 'dog puppy summer 2019', p659: 'dog husky night winter 2024', p169: 'dog dogs grass garden spring 2025',
    p1011: 'anna lake water boat canoe norway summer 2026', p129: 'anna ben friends desert sunset bench summer 2024', p660: 'anna night sparkler new-year winter 2025', p669: 'ben snow fog winter 2024', p177: 'ben hike mountains switzerland summer 2021', p883: 'ben lake water iceland summer 2026',
    p390: 'friends sunset lake water jump summer 2024', p1035: 'waterfall water iceland summer 2026', p1039: 'waterfall water forest iceland summer 2026', p512: 'water swim iceland summer 2026', p903: 'night stars iceland summer 2026', p929: 'fog cliff mountains norway summer 2026',
    p961: 'mountains snow switzerland autumn 2021', p29: 'mountains snow switzerland winter 2024', p1043: 'mountains forest hike summer 2021', p128: 'lake water evening sunset summer 2025', p247: 'desert summer 2024', p401: 'balloon sky portugal summer 2024', p517: 'oranges garden slovenia spring 2021', p106: 'flowers spring 2026',
    p164: 'city water boat france autumn 2026', p212: 'city bike copenhagen spring 2025', p57: 'city street new-york spring 2026', p274: 'city night new-york spring 2026', p238: 'city new-york spring 2026', p49: 'city sea greece summer 2023',
    p1080: 'food strawberries summer 2025', p429: 'food raspberries breakfast summer 2026', p488: 'food dinner autumn 2025', p292: 'food cooking winter 2025', p225: 'food tea breakfast winter 2026', p1069: 'sea jellyfish aquarium spring 2024',
  }).filter(([k]) => PHOTOS[k]).map(([k, v]) => ({ k, t: v.split(' ') }));
  const WORDS = [ // [kind, what it says, words, tags]
    ['Who', 'Biscuit', 'biscuit', 'biscuit'], ['Who', 'Anna', 'anna', 'anna'], ['Who', 'Ben', 'ben', 'ben'], ['Who', 'Friends', 'friends', 'friends'],
    ['What', 'Dogs', 'dog dogs puppy puppies pup', 'dog'], ['What', 'Snow', 'snow snowy ski', 'snow'], ['What', 'Sunsets', 'sunset sunsets golden', 'sunset'], ['What', 'Food', 'food eat ate eaten eating meals dinner breakfast cooking', 'food'], ['What', 'Mountains', 'mountain mountains hike hiking hikes', 'mountains hike'], ['What', 'Cities', 'city cities town street streets', 'city'], ['What', 'Water', 'water lake lakes sea swim swimming waterfall waterfalls river', 'water sea'], ['What', 'Flowers', 'flower flowers garden', 'flowers garden'], ['What', 'Night', 'night nights stars', 'night'],
    ['Where', 'Iceland', 'iceland', 'iceland'], ['Where', 'Norway', 'norway', 'norway'], ['Where', 'New York', 'york nyc', 'new-york'], ['Where', 'Switzerland', 'switzerland alps', 'switzerland'], ['Where', 'Greece', 'greece santorini', 'greece'],
    ['When', 'Summer', 'summer', 'summer'], ['When', 'Winter', 'winter christmas', 'winter'], ['When', 'Spring', 'spring easter', 'spring'], ['When', 'Autumn', 'autumn fall', 'autumn'], ...[2019, 2021, 2023, 2024, 2025, 2026].map((y) => ['When', `${y}`, `${y}`, `${y}`]),
  ].map(([kind, n, w, t]) => ({ kind, n, w: w.split(' '), t: t.split(' ') }));
  const MOODS = { Happy: ['happy fun funny joyful bright silly', 'daylight', 2.2], Calm: ['calm slow cosy cozy quiet relaxing calmer slower peaceful', 'sunday', 4.4], Epic: ['epic dramatic adventure big', 'finish', 1.9], Sweet: ['cute sweet little tender lovely', 'stars', 3.4], Party: ['party night-out dance cool neon', 'neon', 1.6] };
  const SMALL = new Set('everything every being year a an and the of from to in on at with for my our me us make create film films movie movies video videos collage poster picture pictures photo photos some all best nicest favourite favorite please something about that is are was were his her their this last year years it only just more less any where when what like together during through new i we want'.split(' '));
  const parse = (text) => {
    const r = { yes: [], no: [], ask: [], mood: null, kind: /collage|poster/i.test(text) ? 'collage' : 'film', len: /\b(short|shorter|quick)\b/i.test(text) ? 4 : /\b(long|longer)\b/i.test(text) ? 12 : 8, silent: /\b(no|without) (music|sound)\b/i.test(text) }, ws = text.toLowerCase().replace(/this year/g, '2026').replace(/last year/g, '2025').match(/[\p{L}\d-]+/gu) || [];
    let not = false;
    for (const w of ws) {
      if (['without', 'no', 'not', 'except'].includes(w)) { not = true; continue; }
      if (['and', 'or'].includes(w)) continue;
      const x = WORDS.find((q) => q.w.includes(w)), m = Object.entries(MOODS).find(([, v]) => v[0].split(' ').includes(w));
      if (x) { const l = not ? r.no : r.yes; if (!l.includes(x)) l.push(x); } else if (m) r.mood = m[0]; else if (!SMALL.has(w) && !/^(short|shorter|quick|long|longer|music|sound|s)$/.test(w) && w.length > 2 && !r.ask.includes(w)) { r.ask.push(w); }
      if (!['the', 'any', 'a', 'my'].includes(w)) not = false;
    }
    return r;
  };
  // One of each kind is enough ("Anna or Ben"), and every kind has to fit ("Anna in Iceland").
  const find = (r) => { const by = Object.groupBy ? Object.groupBy(r.yes, (x) => x.kind) : r.yes.reduce((o, x) => ((o[x.kind] ||= []).push(x), o), {}); return DB.filter((p) => Object.values(by).every((l) => l.some((x) => x.t.some((t) => p.t.includes(t)))) && !r.no.some((x) => x.t.some((t) => p.t.includes(t)))).map((p) => p.k); };
  const name = (r) => { const g = (k) => r.yes.filter((x) => x.kind === k).map((x) => x.n), who = g('Who').join(' and '), what = g('What').join(' and '), where = g('Where').join(' and '), when = g('When').join(' '); return [who || what || (where ? '' : 'Good days'), who && what ? `and ${what.toLowerCase()}` : '', where ? (who || what ? `in ${where}` : where) : ''].filter(Boolean).join(' ') + (when ? `, ${when.toLowerCase()}` : ''); };
  const TRY = ['Biscuit being cute', 'Anna and Ben in summer, calm', 'Everything we ate last year, quick and fun', 'An epic film of mountains, no snow', 'A collage of New York'];

  const mount = (dev, variant, device) => {
    let text = '', stop = [], alive = true, song, timers = []; const clean = () => { stop.forEach((f) => f()); stop = []; timers.forEach(clearTimeout); timers = []; };
    const chips = (el, r, onChange) => {
      el.innerHTML = [...r.yes.map((x, i) => `<span><small>${x.kind}</small>${x.n}<button data-r="yes,${i}" aria-label="Remove ${x.n}">${I.x}</button></span>`), ...r.no.map((x, i) => `<span class="no"><small>Without</small>${x.n}<button data-r="no,${i}" aria-label="Remove ${x.n}">${I.x}</button></span>`), ...r.ask.map((x, i) => `<span class="q"><small>Looks like</small><i style="font-style:normal"></i><button data-r="ask,${i}" aria-label="Remove">${I.x}</button></span>`), r.mood ? `<span><small>Mood</small>${r.mood}<button data-r="mood" aria-label="Remove ${r.mood}">${I.x}</button></span>` : ''].join('');
      $$('.q i', el).forEach((e, i) => e.textContent = r.ask[i]);
      $$('[data-r]', el).forEach((b) => b.onclick = () => { const [k, i] = b.dataset.r.split(','); if (k === 'mood') r.mood = null; else r[k].splice(+i, 1); onChange(); });
    };
    const ask = () => {
      clean(); Music.stop();
      dev.innerHTML = `<div class="bar"><h3 style="font-size:22px">Describe it</h3></div><div class="body"><div class="desc"><div class="dbox"><textarea aria-label="What should Gallery make?" placeholder="A film of Biscuit through the years"></textarea><div class="act"><button class="ib" data-a="mic" aria-label="Speak">${I.mic}</button><span class="sp"></span><button class="pill pri" data-a="make">${I.wand} Create</button></div></div><div class="und" aria-live="polite"></div><div class="sec" style="margin:4px 0 0">Try one</div><div class="who" style="padding:0">${TRY.map((t) => `<button class="txt" data-t="${t}" style="font-weight:500">${t}</button>`).join('')}</div></div></div>`;
      const t = $('textarea', dev), und = $('.und', dev), go = $('[data-a=make]', dev); let r;
      const sync = () => { text = t.value; r = parse(text); go.disabled = !text.trim(); const n = find(r).length; chips(und, r, () => { draw(); }); if (text.trim()) und.insertAdjacentHTML('beforeend', `<small>${n * 14 || 'No'} photos</small>`); };
      const draw = () => { chips(und, r, draw); und.insertAdjacentHTML('beforeend', `<small>${find(r).length * 14 || 'No'} photos</small>`); };
      t.value = text; t.oninput = sync; sync(); if (device === 'web') t.focus({ preventScroll: true });
      t.onkeydown = (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); if (!go.disabled) make(r); } };
      $$('[data-t]', dev).forEach((b) => b.onclick = () => { t.value = ''; const s = b.dataset.t; let i = 0; const step = () => { if (!t.isConnected) return; t.value = s.slice(0, i += 2); sync(); if (i < s.length) timers.push(setTimeout(step, 26)); }; timers.forEach(clearTimeout); step(); });
      $('[data-a=mic]', dev).onclick = () => { toast(dev, 'Listening is only acted out here'); $('[data-t]', dev).click(); };
      go.onclick = () => make(r);
      if (variant === 'siri') siri();
    };
    const siri = () => {
      const w = document.createElement('div'); w.className = 'siri'; w.innerHTML = '<p>You say</p><b></b>'; dev.append(w); const s = '"Make a film of Anna and Ben in Iceland and Norway with Gallery"'; let i = 0;
      const step = () => { if (!w.isConnected) return; $('b', w).textContent = s.slice(0, i++); if (i <= s.length) timers.push(setTimeout(step, 34)); else timers.push(setTimeout(() => { $('p', w).textContent = 'Gallery'; $('b', w).textContent = 'Here is your film.'; timers.push(setTimeout(() => { variant = 'ask'; text = 'Anna and Ben in Iceland and Norway'; make(parse(text)); }, 1100)); }, 700)); }; step();
    };
    const make = (r) => {
      clean(); let ks = find(r); const lost = r.ask.splice(0); let note = lost.length ? `Nothing here looks like "${lost.join(' ')}", so that was left out.` : '';
      if (!ks.length && r.yes.length) { const last = r.yes.pop(); ks = find(r); note = `No photos fit all of that. Shown without "${last.n}".`; }
      if (!ks.length) { r.no = []; ks = find(r); }
      const mood = MOODS[r.mood || (r.yes.some((x) => ['Biscuit', 'Dogs'].includes(x.n)) ? 'Sweet' : 'Happy')]; song = r.silent ? null : mood[1];
      const pick = ks.slice(0, r.kind === 'collage' ? 6 : r.len);
      dev.innerHTML = `<div class="bar">${btn('back', 'back', 'Back')}<h3>Making it</h3></div><div class="body"><div class="desc"><div class="steps">${[`Found ${ks.length * 14} photos`, `Kept the best ${pick.length}, no two alike`, song ? `Chose the music: ${TRACKS.find((t) => t.id === song).n}` : 'Left out the music', r.kind === 'collage' ? 'Laid out the page' : 'Cut it to the beat'].map((s, i) => `<p style="--dl:${i * .35}s">${I.check}${s}</p>`).join('')}</div></div></div>`;
      $('[data-a=back]', dev).onclick = ask; if (song) Music.play(song);
      timers.push(setTimeout(() => alive && show(r, pick, note, mood[2]), 1700));
    };
    const show = (r, ks, note, pace) => {
      clean(); const col = r.kind === 'collage', title = name(r);
      dev.innerHTML = `<div class="bar">${btn('back', 'back', 'Back')}<h3></h3><div class="sp"></div>${col ? '' : musicPill()}<button class="pill pri" data-a="save">Save</button></div><div class="body"><div class="desc two"><div class="res${col ? ' sq' : ''}"><div class="fill"></div></div><div style="display:grid;gap:14px"><p class="mut" id="nt" style="margin:0"></p><div class="und"></div><div class="dbox"><textarea style="min-height:30px" rows="1" aria-label="Change it" placeholder="Change something"></textarea><div class="act"><span class="sp"></span><button class="ib" data-a="ref" aria-label="Change it">${I.check}</button></div></div><div class="who" style="padding:0">${['Shorter', 'Calmer', 'Only 2026', 'No music', col ? 'Make it a film' : 'Make it a collage'].map((s) => `<button class="txt" data-s="${s}" style="font-weight:500;min-height:42px">${s}</button>`).join('')}</div></div></div></div>`;
      $('h3', dev).textContent = title; $('#nt', dev).textContent = note || `Made from what you wrote. Remove a word below to change it.`; chips($('.und', dev), r, () => { make(r); });
      const box = $('.res .fill', dev); let f;
      const play = () => { f?.stop(); if (col) box.innerHTML = tplPage(TPL.find((t) => t.c === Math.min(6, ks.length)) || TPL[4], ks); else f = Film(box, { photos: ks, title, sub: '', secs: Music.fit(pace) }); musicName(dev); }; play(); stop.push(() => f?.stop());
      const change = (s) => { s = s.trim(); if (!s) return; const n = parse(s), only = /^only/i.test(s); if (/film|movie|video/i.test(s)) r.kind = 'film'; else if (n.kind === 'collage') r.kind = 'collage'; if (n.len !== 8) r.len = n.len; if (n.mood) r.mood = n.mood; if (n.silent) r.silent = true; n.no.forEach((x) => { r.yes = r.yes.filter((y) => y !== x); if (!r.no.includes(x)) r.no.push(x); }); n.yes.forEach((x) => { if (only) r.yes = r.yes.filter((y) => y.kind !== x.kind); if (!r.yes.includes(x)) r.yes.push(x); }); r.ask = n.ask; make(r); };
      $$('[data-s]', dev).forEach((b) => b.onclick = () => change(b.dataset.s)); const t = $('textarea', dev); $('[data-a=ref]', dev).onclick = () => change(t.value); t.onkeydown = (e) => { if (e.key === 'Enter') { e.preventDefault(); change(t.value); } };
      $('[data-a=back]', dev).onclick = ask; $('[data-a=save]', dev).onclick = () => toast(dev, 'Saved to your library');
      dev.onclick = (e) => { if (e.target.closest('[data-a=music]')) musicSheet(dev, { hint: song, onClose: play }); };
    };
    ask(); return () => { alive = false; clean(); };
  };
  IDEAS.push({
    id: 'describe', title: 'Describe it', mount, best: { ask: 'web', siri: 'phone' },
    lead: 'Write what you want in a few words and Gallery makes it. The words it understood stay on screen, so you can take one away or add another.',
    variants: [['ask', 'Type it', 'Try your own words too: Biscuit, Anna, Ben, dogs, food, snow, water, cities, Iceland, New York, seasons and years are in the samples.'], ['siri', 'Ask Siri', 'The same request by voice, from anywhere on the iPhone. The voice is acted out.']],
    notes: `<div><h2>What to judge</h2><ul><li>Do you trust it more when it shows the words it understood?</li><li>Is changing the result with another sentence easier than sliders?</li><li>Own page, or the first thing in Create?</li></ul></div>
      <div><h2>My suggestion</h2><p>Let the server do it, the same way for web, iPhone and Android: it matches people, places and dates by name, and gives the rest to the content search Gallery already has. That needs no language model, so it works on every server. Add the phone's own model and Siri later, for freer sentences.</p></div>
      <div><h2>What it takes</h2><ul><li><b>Everywhere:</b> one new endpoint that turns a sentence into a recipe: photos, title, pace and music. The words have to be known in each language.</li><li><b>iPhone:</b> Apple's on-device model can fill in the same recipe, on phones with Apple Intelligence. Siri needs an App Intent.</li><li><b>Android:</b> Gemini Nano can too, on a short list of recent phones.</li><li><b>Web:</b> Chrome on a computer has a built-in model, Safari and Firefox do not. An admin could connect a model of their own, such as Ollama, instead. Nothing should go to a cloud service unless the admin sets that up.</li></ul></div>`,
  });
}

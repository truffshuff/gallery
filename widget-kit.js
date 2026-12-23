{
  // Every widget of the draft (pull request 1441) at its sizes, what is left of it, and ideas for more.
  Object.assign(I, Object.fromEntries(Object.entries({
    gift: 'M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7C9 7 7 6 7 4.5S10 2 12 7c2-5 5-4 5-2.5S15 7 12 7', bell: 'M6 16V10a6 6 0 0112 0v6l2 2H4zM10 21h4', broom: 'M20 4l-8 8M8 11l5 5-3 5H3l2-7z', cloud: 'M7 18a4 4 0 010-8 5.5 5.5 0 0110.5-1A4.5 4.5 0 0117 18M12 20v-7M9 16l3-3 3 3',
    people: 'M9 11a3 3 0 100-6 3 3 0 000 6M3 19c0-7 12-7 12 0M16 5.5a3 3 0 010 5.5M17 14c3 .5 4 2.5 4 5', prev: 'M18 6l-8 6 8 6zM6 6v12', next: 'M6 6l8 6-8 6zM18 6v12', files: 'M8 8h12v12H8zM16 8V4H4v12h4', bolt: 'M13 2L5 13h6l-1 9 9-12h-6z',
  }).map(([k, d]) => [k, `<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`])));

  const pic = (k, x = '') => `<img src="${P(k)}" alt="" ${x}>`;
  // A face is a crop of a sample photo: photo, position, zoom.
  const FACE = { Anna: ['p1011', '45% 45%'], Tom: ['p669', '50% 30%'], Ben: ['p883', '50% 78%'], Biscuit: ['p1062', '46% 28%'], Luna: ['p237', '55% 30%'] };
  const face = (n, px = 36) => FACE[n] ? `<span class="fc" style="width:${px}px;height:${px}px">${pic(FACE[n][0], `style="object-position:${FACE[n][1]};transform:scale(1.7);transform-origin:${FACE[n][1]}"`)}</span>` : `<span class="fc" style="width:${px}px;height:${px}px">${n[0]}</span>`;
  const cap = (t, s) => `<span class="shade"></span><b>${t}<small>${s}</small></b>`;
  const tag = (t, dot) => `<span class="wtag">${dot ? `<i style="background:${dot}"></i>` : ''}${t}</span>`;
  const head = (icon, t, r = '') => `<div class="wh">${icon ? I[icon] : ''}<b>${t}</b><span>${r}</span></div>`;
  const row = (img, t, s, r = '') => `<div class="wr">${img}<div><b>${t}</b>${s ? `<span>${s}</span>` : ''}</div>${r}</div>`;
  const sq = (k, px = 36) => pic(k, `style="width:${px}px;height:${px}px;border-radius:9px;object-fit:cover;flex:none"`);
  const chip = (t, c) => `<em class="wc" style="${c ? `background:${c};color:#fff` : ''}">${t}</em>`;
  const ring = (p, c, px = 78) => `<svg viewBox="0 0 100 100" class="pr" style="width:${px}px;height:${px}px" role="img" aria-label="${p}%"><circle cx="50" cy="50" r="42"/><circle cx="50" cy="50" r="42" pathLength="100" stroke-dasharray="${p} 100" transform="rotate(-90 50 50)" style="stroke:${c}"/><text x="50" y="59" text-anchor="middle" font-size="26" font-weight="700">${p}%</text></svg>`;
  const pap = (h, x = '') => `<div class="pap" style="${x}">${h}</div>`;
  const tile = (icon, t, says) => `<button data-t="${says}">${I[icon]}<span>${t}</span></button>`;
  const BLUE = '#4250af', RED = '#b3261e', FAM = '#2b6fd6', CLIMB = '#157f45', WED = '#8a35d6';

  // The photo frame's sets, by where its photos come from.
  const SETS = {
    Favorites: [['p961', 'Zermatt', 'August 2025'], ['p49', 'Santorini', 'May 2024'], ['p903', 'Kiruna', 'November 2023']],
    'Climbing crew': [['p177', 'Dolomites', 'September 2025, from Tom'], ['p29', 'Khumbu', 'April 2024, from Tom'], ['p1043', 'Yosemite', 'June 2023, from Anna']],
    Biscuit: [['p1062', 'Biscuit', 'Today, 2024'], ['p1025', 'Biscuit', 'October 2023']],
  };
  const DOT = { 'Climbing crew': CLIMB };
  const frame = (src, i, big) => { const s = SETS[src], [k, t, d] = s[(i + s.length) % s.length]; return `${pic(k, src === 'Biscuit' ? 'style="object-position:46% 28%"' : '')}${tag(src, DOT[src])}${big ? `<span class="shade"></span><b style="right:170px">${t}<small>${d}</small></b><div class="wfr"><button data-f="-1" aria-label="Previous photo">${I.prev}</button><button data-f="0" aria-label="Shuffle">${I.shuffle}</button><button data-f="1" aria-label="Next photo">${I.next}</button></div>` : cap(t, d)}`; };
  const YEARS = [['p1035', '2 years ago', '2024', 24], ['p164', '3 years ago', '2023', 61], ['p401', '5 years ago', '2021', 12], ['p512', '8 years ago', '2018', 33]];
  const BDAYS = [['Anna', 'Anna turns 38', 'Family', 'Today'], ['Tom', 'Tom turns 35', '', 'Tomorrow'], ['Ben', 'Ben turns 41', 'Monday 28 December'], ['Biscuit', 'Biscuit turns 8', 'Saturday 2 January'], ['Grandma', 'Grandma turns 80', 'Sunday 10 January'], ['Luna', 'Luna turns 5', 'Friday 15 January']];
  const bday = ([f, t, s, d]) => row(face(f), t, s, d ? chip(d, d === 'Today' ? BLUE : '') : '');

  // A made-up coast with a few places on it.
  const MAP = `<svg viewBox="0 0 338 158" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="338" height="158" fill="#8fc1d9"/><path d="M0 0h210c10 18-8 30 6 46s40 6 52 26-6 30 8 46 40 14 62 40H0z" fill="#dfe8d2"/><path d="M0 96c40-14 70 10 110-6s60-60 100-54M90 0c10 40-20 70 0 158" fill="none" stroke="#fff" stroke-width="5"/>${[[150, 52, 9], [186, 70, 13], [120, 88, 7], [204, 34, 6], [60, 40, 8]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#4250af" stroke="#fff" stroke-width="3"/>`).join('')}</svg>`;

  // Each widget: [name, status, what is left or why, [[size, html, what a tap says]]]
  const OK = 'ok', PART = 'part', NO = 'no', IDEA = 'idea';
  const SAY = { ok: 'Built in the draft', part: 'Built, one thing left', no: 'Not built yet', idea: 'New idea' };
  const B1 = [
    ['Photo frame', OK, 'Photos from all, favorites, an album, a Space or a person. Step through them on the large one.', [
      ['s', frame('Favorites', 0), 'Opens this photo'], ['s', frame('Biscuit', 0), 'Opens this photo'], ['m', frame('Climbing crew', 0), 'Opens this photo in Climbing crew'], ['l', frame('Favorites', 1, true), 'Opens this photo']]],
    ['On this day', OK, 'Tap a year on the large one. On a day with no memories it shows a random photo.', [
      ['s', `${pic('p1035')}${cap('2 years ago', '23 December')}`, 'Plays the memory'],
      ['m', `<div class="half">${pic('p1035')}${tag('On this day')}</div><div class="pap wside">${YEARS.slice(0, 3).map(([k, t, y, n]) => row(sq(k, 34), t, `${n} photos`)).join('')}</div>`, 'Plays the memory'],
      ['l', `<div class="hero"><span data-y="pic">${pic(YEARS[0][0])}</span><span class="shade"></span><b data-y="cap">2 years ago<small>24 photos</small></b></div><div class="yrs">${YEARS.map(([k, , y], i) => `<button data-year="${i}">${pic(k)}<span>${y}</span></button>`).join('')}</div>`, 'Plays the memory']]],
    ['Space pulse', OK, 'What is new in one Space, or in all of them.', [
      ['s', pap(`${head('', `<i class="dt" style="background:${FAM}"></i>Family`)}<div class="wbig">23</div><div class="wf"><span>new photos</span>${face('Anna', 34)}</div>`), 'Opens Family'],
      ['s', pap(`${head('', `<i class="dt" style="background:#a8551a"></i>Garden`)}<div style="margin-top:auto">${I.check}</div><div class="wf"><span>Up to date</span></div>`), 'Opens Garden'],
      ['m', pap(`<div style="flex:1">${head('', `<i class="dt" style="background:${FAM}"></i>Family`)}<div class="wbig">23</div><span>new from Anna<br>2 hours ago</span></div><div class="four">${['p1011', 'p390', 'p429'].map((k) => pic(k)).join('')}<span class="more">${pic('p164')}<em>+19</em></span></div>`, 'flex-direction:row;gap:12px;padding:12px 12px 12px 16px'), 'Opens Family'],
      ['l', pap(`${head('', 'Spaces', '3 with new photos')}${row(sq('p390', 40), 'Family', 'Anna, 2 hours ago', chip('23', FAM))}${row(sq('p177', 40), 'Climbing crew', 'Tom, yesterday', chip('8', CLIMB))}${row(sq('p129', 40), 'Wedding 2026', 'Sunday', chip('41', WED))}${row(sq('p164', 40), 'Bruges trip', 'New to you, 612 photos')}${row(sq('p517', 40), 'Garden', 'Up to date')}`), 'Opens Spaces']]],
    ['Backup', PART, 'Left: on iPhone, Back up now only opens the backup page, and starting a backup still needs a check on a real iPhone.', [
      ['s', pap(`${ring(99, BLUE)}<div style="margin-top:auto"><strong>12 waiting</strong><span>4 minutes ago</span></div>`), 'Opens Backup'],
      ['s', pap(`${ring(82, RED)}<div style="margin-top:auto"><strong>Paused</strong><span style="color:${RED}">Waiting for Wi-Fi</span></div>`), 'Opens Backup'],
      ['m', pap(`<span data-b="ring">${ring(99, BLUE, 96)}</span><div style="flex:1"><strong data-b="t">12 photos waiting</strong><span data-b="s">2,341 of 2,353 backed up</span><button class="wgo" data-b="go">${I.cloud}Back up now</button></div>`, 'flex-direction:row;align-items:center;gap:16px'), 'Opens Backup']]],
  ];
  const B2 = [
    ['Album or Space', PART, 'Left: on iPhone, tapping one photo opens the album instead of that photo. It needs a check on a real iPhone.', [
      ['s', `<div class="g2">${['p164', 'p49', 'p212', 'p57'].map((k) => pic(k)).join('')}</div>${cap('City breaks', '214 photos')}`, 'Opens City breaks'],
      ['m', `<div class="g5">${['p164', 'p49', 'p212', 'p57', 'p274'].map((k) => pic(k)).join('')}</div>${tag('City breaks, 214')}`, 'Opens City breaks'],
      ['l', `<div class="pap" style="padding:13px 16px;bottom:auto;height:62px;gap:0">${head('', `<i class="dt" style="background:${WED}"></i>Wedding 2026`)}<span>612 photos, Sunday</span></div><div class="g9">${['p129', 'p390', 'p660', 'p1011', 'p883', 'p401', 'p128', 'p429', 'p225'].map((k) => pic(k)).join('')}</div>`, 'Opens Wedding 2026']]],
    ['Person', OK, 'A person or a pet. In the week before a birthday it shows that instead. To confirm: it uses only photos that are on your timeline.', [
      ['s', `${pic('p1011', 'style="filter:blur(14px);transform:scale(1.3)"')}<div class="wmidl">${face('Anna', 76)}<strong>Anna</strong><span>58 photos</span></div>`, 'Opens Anna'],
      ['s', pap(`${head('gift', 'Birthday')}${face('Ben', 46)}<div style="margin-top:auto"><strong>Ben turns 41</strong><span>on Monday</span></div>`), 'Opens Ben'],
      ['m', pap(`${face('Biscuit', 78)}<div style="flex:1"><strong>Biscuit</strong><span>2,140 photos</span><span style="color:${BLUE}">12 new this week</span></div><div class="two">${pic('p1062', 'style="object-position:46% 28%"')}${pic('p1025')}</div>`, 'flex-direction:row;align-items:center;gap:12px;padding:12px'), 'Opens Biscuit']]],
    ['Birthdays', OK, 'Everyone, favorites or one Space, pets too.', [
      ['s', pap(`${head('gift', 'Today')}${face('Anna', 46)}<div style="margin-top:auto"><strong>Anna turns 38</strong><span>and Tom tomorrow</span></div>`), 'Opens Anna'],
      ['s', pap(`${head('gift', 'Birthdays')}<div style="margin-top:auto"><span>None today or tomorrow</span><strong>Next: Ben</strong><span>28 December</span></div>`), 'Opens Ben'],
      ['m', pap(`${head('gift', 'Birthdays', 'Wed 23 Dec')}${BDAYS.slice(0, 2).map(bday).join('')}`), 'Opens Anna'],
      ['l', pap(`${head('gift', 'Birthdays', 'Next 30 days')}${BDAYS.map(bday).join('')}`, 'gap:7px'), 'Opens Anna']]],
    ['Quick actions', PART, 'Left: the matching buttons in Control Center and the Android shortcuts have not been tried on a phone.', [
      ['s', `<div class="pap q4">${tile('search', 'Search', 'Opens Search')}${tile('people', 'Spaces', 'Opens Spaces')}${tile('cloud', 'Back up', 'Starts a backup')}${tile('looks', 'Memories', 'Opens Memories')}</div>`],
      ['m', pap(`<button class="sf" data-t="Opens Search, ready to type">${I.search}Search your photos</button><div class="q4 one">${tile('search', 'Search', 'Opens Search')}${tile('people', 'Spaces', 'Opens Spaces')}${tile('cloud', 'Back up', 'Starts a backup')}${tile('looks', 'Memories', 'Opens Memories')}</div>`, 'padding:12px;gap:10px')]]],
    ['Cleanup', OK, 'How much room you could free on the server. It opens the review and never deletes by itself.', [
      ['s', pap(`<div style="color:${BLUE}">${I.broom}</div><div style="margin-top:auto"><strong style="font-size:27px">1.8 GiB</strong><span>you could free</span></div><span class="wgo">Review</span>`), 'Opens Cleanup'],
      ['m', pap(`${head('broom', 'Cleanup', '1.8 GiB to free')}<div class="wcl"><button data-t="Opens Space hogs">${pic('p274')}<b>Space hogs</b><span>6 files</span></button><button data-t="Opens Duplicates"><i>${I.files}</i><b>Duplicates</b><span>12 groups</span></button><button data-t="Opens Bursts"><i>${I.photo}</i><b>Bursts</b><span>up to 14</span></button></div>`), 'Opens Cleanup']]],
  ];
  const TODO = [
    ['Inbox', NO, 'Batch 3. New photos, comments and backup news in one place. It waits for the notifications work, <a href="https://github.com/open-noodle/gallery/pull/1415">#1415</a>, which is still a draft.', [
      ['s', pap(`${head('bell', 'Inbox')}<div class="wbig">4</div><div class="wf"><span>new for you</span></div>`), 'Opens the inbox'],
      ['m', pap(`${head('bell', 'Inbox', '4 new')}${row(sq('p390', 34), 'Anna added 23 photos', 'Family, 2 hours ago')}${row(sq('p177', 34), 'Tom liked your photo', 'Climbing crew, yesterday')}`), 'Opens the inbox']]],
    ['Places', NO, 'Batch 4, marked “later”. The draft has no picture of it, so this is only a guess. Drawing a map without a connection is the hard part.', [
      ['s', `<div class="mp">${MAP}</div>${cap('Bruges', 'Last trip, 181 photos')}`, 'Opens the map'],
      ['m', `<div class="mp">${MAP}</div>${cap('11 places in 2026', '3 of them new')}`, 'Opens the map']]],
    ['Extra large, for iPad', NO, 'Batch 4. Every widget still needs a look at this size. A sketch of On this day:', [
      ['wx', `<div class="xl">${pic('p1035')}${YEARS.slice(1).map(([k, t, y, n]) => `<span>${pic(k)}<b>${t}<small>${n} photos</small></b></span>`).join('')}</div>${tag('On this day')}`, 'Plays the memory']]],
  ];
  const LEFT = [
    ['Put the groundwork in a release of its own first', 'Batch 0. Otherwise somebody who goes back to an older app can lose their widget settings.'],
    ['Backup on a real iPhone', 'Starting a backup crashes the iPhone simulator. The backup page’s own button does the same thing, so it probably is not the widget.'],
    ['One photo in an album widget, on iPhone', 'The tap opens the album. On Android it opens the photo.'],
    ['Locked phone and nightstand', 'What a widget hides on a locked iPhone and in StandBy has not been checked on a real one.'],
    ['Buttons outside the app', 'Control Center, the Action button and Android’s app shortcuts have not been tried on a phone.'],
    ['One automated test on iPhone', 'For how the backup’s state becomes the widget’s ring.'],
    ['A question for Deeds67', 'A person’s widget only uses photos from the timeline. Is that right?'],
  ];
  const DAYS = Array.from({ length: 182 }, (_, i) => (i * 7919 + i * i * 31) % 11);
  const NEW = [
    ['Your year', IDEA, 'Counts up through the year, and opens the recap in December.', [
      ['s', `<div class="flat" style="background:#f6c945;color:#1c1a12"><b class="num">1,043</b><span>photos in 2026</span><div class="mini">${[31, 44, 62, 58, 87, 214, 143, 126, 71, 66, 48, 93].map((n) => `<i style="height:${n / 2.14}%;${n === 214 ? 'background:#d23f2a' : ''}"></i>`).join('')}</div></div>`, 'Opens your 2026 recap'],
      ['m', `<div class="flat" style="background:#173b34"><div class="wh" style="color:#fff"><b>Days with a photo</b><span style="color:#c9e6dc">171 this year</span></div><div class="dots">${DAYS.map((n) => `<i style="opacity:${n > 7 ? 1 : n > 4 ? .6 : n > 2 ? .32 : .12}"></i>`).join('')}</div></div>`, 'Opens your 2026 recap']]],
    ['Guess the year', IDEA, 'A small game, new every day. Pick a year.', [
      ['m', `${pic('p401')}<span class="shade"></span><b class="gq" data-g="q">When was this?</b><div class="gs">${[2016, 2019, 2021, 2023].map((y) => `<button data-guess="${y}">${y}</button>`).join('')}</div>`]]],
    ['Then and now', IDEA, 'The same person, pet or place, years apart. Tap to swap them.', [
      ['m', `<button class="tn" data-swap aria-label="Swap the two photos"><span>${pic('p237')}<em>2019</em></span><span>${pic('p659')}<em>2026</em></span></button>`]]],
    ['Next trip', IDEA, 'Counts down to an album with a future date, then shows its photos as they come in.', [
      ['s', `${pic('p49')}<span class="shade"></span><div class="wbig" style="position:absolute;left:16px;top:10px;color:#fff;text-shadow:0 1px 8px #0008">18</div><b>days to go<small>Santorini</small></b>`, 'Opens Santorini']]],
    ['Living collage', IDEA, 'A whole memory at once, like the one on the Memories page.', [
      ['l', `${LAYOUTS[5][2].map((r, i) => `<span style="position:absolute;overflow:hidden;left:calc(${r[0] * 100}% + 1px);top:calc(${r[1] * 100}% + 1px);width:calc(${r[2] * 100}% - 2px);height:calc(${r[3] * 100}% - 2px)">${pic(['p1035', 'p883', 'p512', 'p929', 'p903'][i])}</span>`).join('')}${cap('Iceland in June', '214 photos, 2 years ago today')}`, 'Plays the memory']]],
    ['Made for you', IDEA, 'A new creation to keep or throw away, without opening the app.', [
      ['m', `<div class="half">${pic('p1025')}</div><div class="pap wside"><strong data-m="t">Biscuit in 12 photos</strong><span data-m="s">A new collage</span><div style="display:flex;gap:8px;margin-top:auto"><button class="wgo" data-made="Saved to your photos">Keep</button><button class="wgo soft" data-made="Gone">No thanks</button></div></div>`]]],
    ['Server', IDEA, 'For whoever runs the server: is it up, and is there room left?', [
      ['s', pap(`${head('bolt', 'Server')}<div style="margin-top:auto"><strong>Running well</strong><span>1.2 of 4 TB used</span><div class="wbar"><i style="width:30%"></i></div></div>`), 'Opens the server page']]],
  ];
  const BASE = [['cloud', 'Works without a connection', 'The app leaves a small file for the widgets. They hold no password.'], ['mute', 'Hidden photos stay hidden', 'Locked, hidden or deleted photos leave the widgets the next time the app runs.'], ['back', 'Safe to go back', 'An older app keeps settings it does not know.'], ['share', 'Taps land in the right place', 'A photo opens inside its album or Space.']];

  // What it shows, the sizes, and where else it appears.
  const DESC = {"Photo frame": ["One photo that changes through the day, with where and when it was taken. Choose all photos, favorites, an album, a Space or a person.", "Small, medium, large", ""], "On this day": ["What you photographed on this date in earlier years.", "Small, medium, large", "iPhone Lock Screen, Control Center"], "Space pulse": ["How many new photos a Space has, who added the last ones and when. The large one lists all your Spaces.", "Small, medium, large", "iPhone Lock Screen"], "Backup": ["How much of your phone is backed up, what is waiting, and why it stopped.", "Small, medium", "iPhone Lock Screen and Control Center, Android Quick Settings"], "Album or Space": ["The newest photos of one album or Space as a mosaic.", "Small, medium, large", ""], "Person": ["Someone you choose, person or pet: their face, how many photos, and what is new this week. Before a birthday it says so.", "Small, medium", ""], "Birthdays": ["Whose birthday it is today and tomorrow, or who is next. The large one covers 30 days.", "Small, medium, large", "iPhone Lock Screen"], "Quick actions": ["Buttons for Search, Spaces, Back up and Memories, and a search field on the medium one.", "Small, medium", "iPhone Control Center, app shortcuts on both"], "Cleanup": ["How much room you could free, and where it hides: large files, duplicates and bursts.", "Small, medium", ""], "Inbox": ["Your unread notifications: new photos, comments and backup news.", "To be decided", "iPhone Lock Screen"], "Places": ["A map of this year’s places, or of your last trip.", "To be decided", ""], "Extra large, for iPad": ["Any of the widgets above at the largest iPad size. This one is On this day.", "Extra large", ""], "Your year": ["How many photos you took this year and in which months, or a dot for every day with a photo.", "Small, medium", ""], "Guess the year": ["A small daily game: one of your photos and four years to pick from.", "Medium", ""], "Then and now": ["The same person, pet or place side by side, years apart.", "Medium", ""], "Next trip": ["Days until a trip, then the photos as they come in.", "Small", ""], "Living collage": ["A whole memory as one collage.", "Large", ""], "Made for you": ["The newest creation, with buttons to keep it or throw it away.", "Medium", ""], "Server": ["Whether your server is up, and how full it is. For the person who runs it.", "Small", ""]};
  const look = (list) => { const [z, h] = list.find((x) => x[0] === 'm') || list[0]; return `<div class="wk tlook ${z}" inert><div class="wg ${z}">${h}</div></div>`; };
  const rowT = (v) => ([name, st, , list]) => { const [d, sizes, also] = DESC[name]; return `<tr><td>${look(list)}</td><td><button class="tnm" data-view="${v}">${name}</button><br>${d}</td><td>${sizes}${also ? `<br><span class="mut">Also: ${also}</span>` : ''}</td><td class="wk"><em class="wst ${st}">${SAY[st]}</em></td></tr>`; };
  const part2 = (t, list, v) => `<tr class="tgrp"><td colspan="4">${t}</td></tr>${list.map(rowT(v)).join('')}`;

  const group = ([name, st, why, list]) => `<section class="ws"><div class="wsh"><h3>${name}</h3><em class="wst ${st}">${SAY[st]}</em></div><p>${why}</p><div class="wgr">${list.map(([z, h, t]) => `<div class="wg ${z}" ${t ? `data-t="${t}"` : ''}>${h}</div>`).join('')}</div></section>`;
  const part = (h, s) => `<div class="wpt"><h2>${h}</h2><p>${s}</p></div>`;
  const VIEW = {
    b1: () => part('Batch 0: the groundwork', 'Built in the draft. Nothing to see on its own, but every widget needs it.') + `<div class="wbase">${BASE.map(([i, t, s]) => `<div>${I[i]}<b>${t}</b><span>${s}</span></div>`).join('')}</div>` + part('Batch 1: four widgets', 'Built for iPhone and Android.') + B1.map(group).join(''),
    b2: () => part('Batch 2: five more widgets', 'Built for iPhone and Android, one at a time.') + B2.map(group).join(''),
    todo: () => part('Not built yet', 'Batches 3 and 4.') + TODO.map(group).join('') + part('Left to do on batches 0, 1 and 2', 'From the draft’s own list, 21 December.') + `<ol class="wleft">${LEFT.map(([t, s]) => `<li><b>${t}</b><span>${s}</span></li>`).join('')}</ol>`,
    ideas: () => part('Ideas for more', 'None of these are in the draft. What each one needs is below the phone.') + NEW.map(group).join(''),
  };

  window.WidgetKit = {
    has: (v) => v in VIEW,
    table: () => `<div class="wide"><h2>All the widgets</h2><div class="scroll"><table class="tcards twt"><thead><tr><th>Looks like</th><th>What it shows</th><th>Sizes</th><th>Status</th></tr></thead><tbody>${part2('Batch 1', B1, 'b1')}${part2('Batch 2', B2, 'b2')}${part2('Batches 3 and 4', TODO, 'todo')}${part2('New ideas', NEW, 'ideas')}</tbody></table></div></div>`,
    counts: { built: B1.length + B2.length, part: [...B1, ...B2].filter((x) => x[1] === PART).length },
    mount(dev, v) {
      dev.innerHTML = `<div class="wcat wk">${VIEW[v]()}</div>`;
      
      const at = { src: 'Favorites', i: 1 }; let timer;
      const click = (e) => {
        const b = e.target.closest('button,a'), w = e.target.closest('.wg'), d = b?.dataset || {};
        if (b?.tagName === 'A') return;
        if (d.f !== undefined) { at.i = +d.f ? at.i + +d.f : at.i + 1 + Math.floor(Math.random() * 2); w.innerHTML = frame(at.src, ((at.i % 3) + 3) % 3, true); $(`[data-f="${d.f}"]`, w).focus({ preventScroll: true }); return; }
        if (d.year !== undefined) { const [k, t, , n] = YEARS[d.year]; $('[data-y=pic]', w).innerHTML = pic(k); $('[data-y=cap]', w).innerHTML = `${t}<small>${n} photos</small>`; return; }
        if (d.b === 'go') { if (timer) return; let n = 2341; timer = setInterval(() => { n = Math.min(2353, n + 1); const done = n === 2353; $('[data-b=t]', w).textContent = done ? 'All backed up' : 'Backing up'; $('[data-b=s]', w).textContent = `${n.toLocaleString('en')} of 2,353 backed up`; if (done) { clearInterval(timer); $('[data-b=ring]', w).innerHTML = ring(100, BLUE, 96); b.remove(); } }, 260); return; }
        if (d.guess) { const ok = d.guess === '2021'; $('[data-g=q]', w).textContent = ok ? 'Yes, June 2021' : `Not ${d.guess}, try again`; b.classList.add(ok ? 'yes' : 'nope'); if (ok) $$('[data-guess]', w).forEach((x) => { x.disabled = true; }); return; }
        if ('swap' in d) { b.append(b.firstElementChild); return; }
        if (d.made) { $('[data-m=t]', w).textContent = d.made; $('[data-m=s]', w).textContent = 'Next one tomorrow'; b.parentNode.remove(); return; }
        const says = d.t || w?.dataset.t; if (says) toast(dev, says);
      };
      dev.addEventListener('click', click);
      return () => { clearInterval(timer); dev.removeEventListener('click', click); };
    },
  };

}

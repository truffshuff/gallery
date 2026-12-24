{
  // Which loop a memory gets. Plain rules over what the server knows about a memory, plus how light and how colourful its photos are.
  // The first number of a photo is its light, the second its colour, both 0 to 100, measured from the sample photos.
  const LOOK = { p1011: [46, 36], p1025: [38, 21], p1035: [56, 17], p1039: [29, 43], p1062: [59, 13], p128: [34, 43], p129: [59, 38], p169: [39, 49], p212: [37, 17], p237: [32, 25], p238: [53, 4], p274: [35, 15], p29: [42, 23], p390: [53, 17], p401: [71, 17], p512: [78, 14], p517: [58, 44], p57: [30, 35], p659: [19, 20], p660: [28, 23], p669: [68, 18], p883: [46, 25], p903: [21, 43], p929: [53, 13], p961: [44, 20], p106: [58, 26], p225: [47, 22], p429: [59, 38], p164: [52, 27], p1043: [33, 42], p1080: [39, 65], p1069: [31, 93] };
  const mean = (p, i) => p.reduce((a, k) => a + (LOOK[k] || [50, 25])[i], 0) / p.length;
  // The day of a holiday decides alone; a week in December does not make a memory a Christmas one.
  const on = (f, ...days) => f.days <= 3 && days.includes(f.on);
  const RULES = [
    ['sleigh', 9, (f) => on(f, '12-24', '12-25', '12-26'), () => 'taken at Christmas'], ['midnight', 9, (f) => on(f, '12-31', '01-01'), () => 'taken at New Year'], ['moon', 9, (f) => on(f, '10-31'), () => 'taken on Halloween'],
    ['letter', 9, (f) => on(f, '02-14'), () => 'taken on Valentine’s Day'], ['parade', 9, (f) => f.usa && on(f, '07-04'), () => 'taken in the United States on the Fourth of July'],
    // A season needs both the time of year, by the half of the world it was taken in, and photos that show it.
    ['spring', 5, (f) => f.season === 'spring' && f.sees === 'blossom', () => 'blossom, in spring'], ['summer', 5, (f) => f.season === 'summer' && f.sees === 'water', () => 'by the water, in summer'], ['fall', 5, (f) => f.season === 'fall' && f.sees === 'leaves', () => 'colored leaves, in fall'], ['frost', 5, (f) => f.season === 'winter' && f.sees === 'snow', () => 'snow, in winter'],
    ['finish', 3, (f) => f.n / f.days >= 100, (f) => `${f.n} photos in one day`], ['finish', 2, (f) => f.people >= 8, () => 'a lot of people'], ['finish', 1, (f) => f.vids >= 10, (f) => `${f.vids} videos`],
    ['neon', 3, (f) => f.night, () => 'taken at night'], ['neon', 1, (f) => f.city, () => 'in a city'], ['neon', 1, (f) => f.light < 35, () => 'dark photos'],
    ['stars', 3, (f) => f.pet, (f) => `it is about ${f.pet}`], 
    ['sunday', 3, (f) => f.years >= 8, (f) => `from ${f.years} years ago`], ['sunday', 1, (f) => f.n < 40, () => 'a quiet day'], ['sunday', 1, (f) => f.colour < 20, () => 'soft colours'],
    ['daylight', 3, (f) => f.trip, () => 'a trip'], ['daylight', 1, (f) => !f.night, () => 'taken by day'], ['daylight', 1, (f) => f.light >= 55, () => 'bright photos'],
  ];
  const MEM = {
    trip: { n: 'Iceland in June', s: '6 days, 214 photos', p: ['p1035', 'p883', 'p512', 'p929', 'p903', 'p1039'], c: ['the loud one', 'so still', 'warm, somehow', 'fog again', '2 a.m.', 'worth the walk'], f: { trip: 1, days: 6, n: 214, vids: 6, years: 2, people: 2 } },
    dog: { n: 'Biscuit through the years', s: '2019 to 2026', p: ['p1062', 'p1025', 'p237', 'p659', 'p169'], c: ['not a morning dog', 'forest burrito', 'first week home', 'cousin Rolf', 'found something'], f: { pet: 'Biscuit', days: 60, n: 96, vids: 4, years: 7, people: 1 } },
    wedding: { n: 'Anna and Ben’s wedding', s: 'Saturday 12 September, 412 photos', p: ['p129', 'p390', 'p660', 'p1011', 'p401'], c: ['the two of them', 'finally', 'the last dance', 'day after', 'their surprise'], f: { days: 1, n: 412, vids: 21, years: 0, people: 38 } },
    night: { n: 'New York at night', s: '3 years ago, 88 photos', p: ['p274', 'p57', 'p238', 'p212', 'p903'], c: ['so many lights', 'quiet for once', 'from the top', 'home by bike', 'last night'], f: { trip: 0, night: 1, city: 1, days: 2, n: 88, vids: 5, years: 3, people: 2 } },
    old: { n: 'Back in the day', s: 'A week in July 2014', p: ['p517', 'p128', 'p401', 'p106', 'p390'], c: ['the orange tree', 'our lake', 'up we go', 'mum’s garden', 'no fear'], f: { days: 7, n: 131, vids: 2, years: 12, people: 4 } },
    xmas: { n: 'Christmas at home', s: '25 December 2024, 64 photos', p: ['p1025', 'p1062', 'p390', 'p669', 'p401'], c: ['still in bed', 'who opened that?', 'cousins', 'walk before lunch', 'one more'], f: { on: '12-25', days: 1, n: 64, vids: 3, years: 2, people: 6 } },
    nye: { n: 'New Year’s Eve', s: '31 December 2025, 47 photos', p: ['p274', 'p238', 'p57', 'p903', 'p212'], c: ['nearly', 'ten, nine, eight', 'happy new year', 'so cold', 'home at four'], f: { on: '12-31', night: 1, city: 1, days: 1, n: 47, vids: 4, years: 1, people: 5 } },
    spook: { n: 'Halloween', s: '31 October 2023, 38 photos', p: ['p659', 'p29', 'p169', 'p237', 'p57'], c: ['who goes there', 'boo', 'only a dog', 'too much sugar', 'bedtime'], f: { on: '10-31', night: 1, days: 1, n: 38, vids: 2, years: 3, people: 4 } },
    love: { n: 'Valentine’s Day', s: '14 February 2024, 22 photos', p: ['p129', 'p429', 'p225', 'p212', 'p390'], c: ['same bench', 'for you', 'tea for two', 'the long way home', 'still dancing'], f: { on: '02-14', days: 1, n: 22, vids: 1, years: 2, people: 2 } },
    july: { n: 'The Fourth of July', s: 'New York, 4 July 2025, 73 photos', p: ['p660', 'p1080', 'p390', 'p274', 'p57'], c: ['light it', 'first course', 'before dark', 'all lit up', 'walking home'], f: { on: '07-04', usa: 1, night: 1, days: 1, n: 73, vids: 6, years: 1, people: 7 } },
    bloom: { n: 'Everything in bloom', s: 'A weekend in April, 41 photos', p: ['p106', 'p164', 'p225', 'p517', 'p169'], c: ['finally', 'along the canal', 'outside again', 'so many', 'good boys'], f: { season: 'spring', sees: 'blossom', days: 2, n: 41, vids: 2, years: 1, people: 2 } },
    lake: { n: 'A week at the lake', s: 'August 2023, 168 photos', p: ['p1011', 'p390', 'p128', 'p1080', 'p401'], c: ['our canoe', 'last one in', 'every evening', 'lunch', 'up we go'], f: { trip: 1, season: 'summer', sees: 'water', days: 7, n: 168, vids: 9, years: 3, people: 5 } },
    woods: { n: 'Walk in the woods', s: 'October 2022, 33 photos', p: ['p1043', 'p669', 'p883', 'p1025', 'p128'], c: ['gold everywhere', 'that hat', 'not a sound', 'he is fine', 'home before dark'], f: { season: 'fall', sees: 'leaves', days: 1, n: 33, vids: 1, years: 4, people: 2 } },
    snow: { n: 'First snow', s: 'Last January, 19 photos', p: ['p669', 'p29', 'p961', 'p512', 'p929'], c: ['that hat', 'cold', 'colder', 'warm again', 'and gone'], f: { season: 'winter', sees: 'snow', days: 1, n: 19, vids: 1, years: 1, people: 2 } },
  };
  window.DJ = {
    MEM, order: Object.keys(MEM),
    pick(key) {
      const m = MEM[key], f = { ...m.f, light: mean(m.p, 0), colour: mean(m.p, 1) }, sum = {}, why = {};
      RULES.forEach(([t, pts, is, say]) => { if (is(f)) { sum[t] = (sum[t] || 0) + pts; (why[t] ||= []).push(say(f)); } });
      const id = Object.keys(sum).sort((a, b) => sum[b] - sum[a])[0] || 'daylight', w = why[id] || [];
      return { id, name: TRACKS.find((t) => t.id === id).n, why: w.join(', ') || 'nothing stood out' };
    },
    table: () => `<div class="wide"><h2>What the memory engine picks</h2><p class="mut">These are real answers from the rules on this page. Play one to hear if you agree.</p><div class="scroll"><table class="tcards"><thead><tr><th>Memory</th><th>Music</th><th>Because</th><th></th></tr></thead><tbody>${Object.entries(MEM).map(([k, m]) => { const d = window.DJ.pick(k); return `<tr><td><span class="twho">${`<img src="${P(m.p[0])}" alt="">`}<span><b>${m.n}</b><br>${m.s}</span></span></td><td><b>${d.name}</b></td><td>${d.why[0].toUpperCase() + d.why.slice(1)}</td><td><button class="pill" data-mem="${k}">${I.play} Play</button></td></tr>`; }).join('')}</tbody></table></div></div>`,
  };
  // From a table below the phone to the thing itself.
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-mem],[data-view]'); if (!b) return;
    if (b.dataset.mem) window.DJ.first = b.dataset.mem;
    $(`#variants [data-v=${b.dataset.view || 'living'}]`)?.click(); $('.intro').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
  });
}

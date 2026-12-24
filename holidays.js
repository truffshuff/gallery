{
  // Loops for holidays and seasons, for the same small synth. Six tunes are old enough to belong to everyone: Jingle Bells (1857), Silent Night (1818),
  // Auld Lang Syne (1799), Yankee Doodle (18th century), America the Beautiful (Samuel Ward, 1882) and Vivaldi's Spring (1725). The other loops and all
  // the arrangements were written for this page. A quarter note is four steps; `steps` is a bar.
  const { tone, noise, kick, clap } = window.SYNTH;
  const bell = (c, o, t, n, v = .13, d = .9) => { tone(c, o, t, n, { type: 'sine', v, d }); tone(c, o, t, n + 12, { type: 'sine', v: v * .3, d: d * .45 }); tone(c, o, t, n + 19, { type: 'sine', v: v * .1, d: d * .2 }); };
  const sleigh = (c, o, t, v = .05) => { noise(c, o, t, { v, d: .09, f: 8200 }); noise(c, o, t + .035, { v: v * .5, d: .06, f: 9000 }); [111.2, 114.7, 117.1].forEach((n) => tone(c, o, t, n, { type: 'sine', v: v * .22, a: .002, d: .11 })); };
  const C = [60, 64, 67], F = [57, 60, 65], G = [59, 62, 67], D7 = [60, 62, 66];
  const JINGLE = [{ 0: 76, 4: 76, 8: 76 }, { 0: 76, 4: 76, 8: 76 }, { 0: 76, 4: 79, 8: 72, 14: 74 }, { 0: 76 }, { 0: 77, 4: 77, 8: 77, 14: 77 }, { 0: 77, 4: 76, 8: 76, 12: 76, 14: 76 }, { 0: 76, 4: 74, 8: 74, 12: 76 }, { 0: 74, 8: 79 },
    { 0: 76, 4: 76, 8: 76 }, { 0: 76, 4: 76, 8: 76 }, { 0: 76, 4: 79, 8: 72, 14: 74 }, { 0: 76 }, { 0: 77, 4: 77, 8: 77, 14: 77 }, { 0: 77, 4: 76, 8: 76, 12: 76, 14: 76 }, { 0: 79, 4: 79, 8: 77, 12: 74 }, { 0: 72 }];
  const SILENT = [{ 0: 67, 6: 69, 8: 67 }, { 0: 64 }, { 0: 67, 6: 69, 8: 67 }, { 0: 64 }, { 0: 74, 8: 74 }, { 0: 71 }, { 0: 72, 8: 72 }, { 0: 67 }, { 0: 69, 8: 69 }, { 0: 72, 6: 71, 8: 69 }, { 0: 67, 6: 69, 8: 67 }, { 0: 64 },
    { 0: 69, 8: 69 }, { 0: 72, 6: 71, 8: 69 }, { 0: 67, 6: 69, 8: 67 }, { 0: 64 }, { 0: 74, 8: 74 }, { 0: 77, 6: 74, 8: 71 }, { 0: 72 }, { 0: 76 }, { 0: 72, 4: 67, 8: 64 }, { 0: 67, 6: 65, 8: 62 }, { 0: 60 }, {}];
  const SYNE = [{ 0: 65, 6: 65, 8: 65, 12: 69 }, { 0: 67, 6: 65, 8: 67, 12: 69 }, { 0: 65, 6: 65, 8: 69, 12: 72 }, { 0: 74, 12: 74 }, { 0: 72, 6: 69, 8: 69, 12: 65 }, { 0: 67, 6: 65, 8: 67, 12: 69 }, { 0: 65, 6: 62, 8: 62, 12: 60 }, { 0: 65, 12: 60 }];
  const f = [53, 57, 60, 65], c7 = [52, 55, 58, 60], bb = [53, 58, 62, 65];
  const LETTER = [{ 0: 81, 6: 79, 8: 77 }, { 0: 74 }, { 0: 79, 6: 77, 8: 74 }, { 0: 72 }, { 0: 81, 6: 82, 8: 84 }, { 0: 81 }, { 0: 79, 4: 77, 8: 76 }, { 0: 77 }], LOWER = { 84: 81, 82: 79, 81: 77, 79: 76, 77: 74, 76: 72, 74: 70, 72: 69 };
  const YANKEE = [{ 0: 72, 2: 72, 4: 74, 6: 76, 8: 72, 10: 76, 12: 74, 14: 67 }, { 0: 72, 2: 72, 4: 74, 6: 76, 8: 72, 12: 71 }, { 0: 72, 2: 72, 4: 74, 6: 76, 8: 77, 10: 76, 12: 74, 14: 72 }, { 0: 71, 2: 67, 4: 69, 6: 71, 8: 72, 12: 72 },
    { 0: 69, 3: 71, 4: 69, 6: 67, 8: 69, 10: 71, 12: 72 }, { 0: 67, 3: 69, 4: 67, 6: 65, 8: 64, 12: 67 }, { 0: 69, 3: 71, 4: 69, 6: 67, 8: 69, 10: 71, 12: 72, 14: 69 }, { 0: 67, 2: 72, 4: 71, 6: 74, 8: 72, 12: 72 }];
  const AMBER = [{ 0: 67, 6: 64, 8: 64, 12: 67 }, { 0: 67, 6: 62, 8: 62, 12: 64 }, { 0: 65, 4: 67, 8: 69, 12: 71 }, { 0: 67, 12: 67 }, { 0: 67, 6: 64, 8: 64, 12: 67 }, { 0: 67, 6: 62, 8: 62, 12: 74 }, { 0: 73, 4: 74, 8: 76, 12: 69 }, { 0: 74, 12: 67 },
    { 0: 76, 6: 76, 8: 74, 12: 72 }, { 0: 72, 6: 71, 8: 71, 12: 72 }, { 0: 74, 4: 71, 8: 69, 12: 67 }, { 0: 72, 12: 72 }, { 0: 72, 6: 69, 8: 69, 12: 72 }, { 0: 72, 6: 67, 8: 67, 12: 67 }, { 0: 69, 4: 72, 8: 67, 12: 74 }, { 0: 72, 12: 67 }];
  const E = [64, 68, 71], A = [64, 69, 73], B = [63, 66, 71], sun = { 0: 80, 2: 80, 4: 80, 6: 78, 7: 76, 8: 83, 14: 83, 15: 81 }, end = { 0: 80, 2: 81, 3: 83, 4: 81, 6: 80, 8: 78, 14: 76 }, sing = { 0: 83, 2: 81, 3: 80, 4: 81, 6: 83, 8: 85, 10: 83, 14: 76 };
  const VIVALDI = [sun, sun, end, sun, sun, end, sing, sing], THIRD = { 85: 81, 83: 80, 81: 78, 80: 76, 78: 75, 76: 71 };
  TRACKS.push(
    { id: 'sleigh', n: 'Sleigh Bells', s: 'Jingle Bells, on a music box', bpm: 184, c: '#c0392b', bars: 16, set: 'Holidays', chords: [C, C, C, C, F, C, D7, G, C, C, C, C, F, C, G, C],
      score(c, o, t, k, bar, ch) {
        const root = { [C]: 48, [F]: 41, [G]: 43, [D7]: 50 }[ch]; if (k === 0 || k === 8) tone(c, o, t, root - (k && root > 47 ? 5 : 0), { v: .26, d: .3, cut: 700 });
        if (k === 4 || k === 12) ch.forEach((n) => tone(c, o, t, n, { v: .055, d: .16, cut: 2600 }));
        if (k % 4 === 0) sleigh(c, o, t, k % 8 ? .06 : .035); const m = JINGLE[bar][k]; if (m) bell(c, o, t, m + 12, .13, .7);
      } },
    { id: 'candle', n: 'Candlelight', s: 'Silent Night, slow and soft', bpm: 112, c: '#d9a441', bars: 24, steps: 12, set: 'Holidays', chords: [C, C, C, C, G, G, C, C, F, F, C, C, F, F, C, C, G, G, C, C, C, G, C, C],
      score(c, o, t, k, bar, ch) {
        const root = { [C]: 48, [F]: 41, [G]: 43 }[ch]; if (k === 0) tone(c, o, t, root, { type: 'sine', v: .2, a: .05, d: 1.5 });
        if (k % 2 === 0) tone(c, o, t, [ch[0], ch[1], ch[2], ch[1] + 12, ch[2], ch[1]][k / 2], { type: 'sine', v: .06, a: .01, d: .8 });
        const m = SILENT[bar][k]; if (m) bell(c, o, t, m + 12, .11, 1.7);
      } },
    { id: 'midnight', n: 'Midnight', s: 'Auld Lang Syne, for New Year', bpm: 96, c: '#6c5ce7', bars: 8, set: 'Holidays', chords: [f, c7, f, bb, f, c7, bb, f],
      score(c, o, t, k, bar, ch) {
        if (k === 0) ch.forEach((n) => [-6, 6].forEach((det) => tone(c, o, t, n, { type: 'sawtooth', v: .022, a: .12, d: 2.1, cut: 1700, det })));
        if (k === 0 || k === 8) tone(c, o, t, { [f]: 41, [c7]: 36, [bb]: 46 }[ch], { type: 'sine', v: .28, d: .8 }); if (k % 8 === 0) kick(c, o, t, .32); if (k % 8 === 4) clap(c, o, t, .08); if (k % 4 === 2) noise(c, o, t, { v: .035 });
        const m = SYNE[bar][k]; if (m) { tone(c, o, t, m + 12, { v: .15, a: .015, d: .75, cut: 3600 }); tone(c, o, t, m, { type: 'sine', v: .07, a: .02, d: .7 }); } if (bar === 3 && k > 3 && k < 12 && k % 2 === 0) bell(c, o, t, [77, 82, 86, 89][k / 2 - 2], .05, .8);
      } },
    { id: 'moon', n: 'Full Moon', s: 'Tiptoes, for Halloween', bpm: 118, c: '#e67e22', bars: 8, set: 'Holidays', chords: [[50, 62, 65, 69], [46, 58, 62, 65], [43, 58, 62, 67], [45, 61, 64, 67]],
      score(c, o, t, k, bar, ch) {
        if (k % 4 === 0) tone(c, o, t, ch[0] - (k % 8 ? 5 : 0), { v: .38, d: .18, cut: 800 }); if (k % 4 === 2) ch.slice(1).forEach((n) => tone(c, o, t, n, { type: 'square', v: .045, d: .08, cut: 2400 }));
        if (k === 4 || k === 12) noise(c, o, t, { v: .2, d: .04, type: 'bandpass', f: 1250 }); if (bar % 2 && k === 14) noise(c, o, t, { v: .1, d: .04, type: 'bandpass', f: 900 });
        const m = [{ 0: 74, 3: 73, 6: 74, 8: 77 }, { 0: 74, 3: 73, 6: 74, 8: 70 }, { 0: 79, 3: 78, 6: 79, 8: 82 }, { 0: 81, 4: 76, 8: 73 }][bar % 4][k]; if (m) { tone(c, o, t, m, { type: 'sine', v: .17, a: .04, d: k === 8 ? .9 : .3 }); tone(c, o, t, m, { type: 'sine', v: .07, a: .06, d: k === 8 ? .9 : .3, det: 14 }); }
      } },
    { id: 'letter', n: 'Love Letter', s: 'A slow waltz, for Valentine’s Day', bpm: 96, c: '#e0567a', bars: 16, steps: 12, set: 'Holidays', chords: [[53, 57, 60, 64], [50, 57, 60, 65], [55, 58, 62, 65], [48, 58, 60, 64], [53, 57, 60, 64], [50, 57, 60, 65], [48, 58, 60, 64], [53, 57, 60, 65]],
      score(c, o, t, k, bar, ch) {
        if (k === 0) tone(c, o, t, ch[0] - 12, { type: 'sine', v: .3, a: .02, d: 1.2 }); if (k === 4 || k === 8) ch.slice(1).forEach((n, i) => tone(c, o, t + i * .02, n, { v: .06, d: .5, cut: 2200 }));
        const m = LETTER[bar % 8][k]; if (m) { bell(c, o, t, m, .15, 1.3); if (bar > 7) { tone(c, o, t, LOWER[m], { type: 'sine', v: .07, a: .05, d: .9 }); if (k === 0) tone(c, o, t + .16, m + 12, { type: 'sine', v: .035, d: .9 }); } }
      } },
    { id: 'parade', n: 'Main Street', s: 'Yankee Doodle, fife and drum', bpm: 112, c: '#3d62b8', bars: 8, set: 'Holidays', chords: [[C, G], [C, G], [C, F], [G, C], [F, F], [C, C], [F, F], [G, C]],
      score(c, o, t, k, bar, both) {
        const ch = both[k < 8 ? 0 : 1], root = { [C]: 48, [F]: 41, [G]: 43 }[ch]; if (k % 8 === 0) { tone(c, o, t, root, { v: .3, d: .25, cut: 700 }); kick(c, o, t, .4); } if (k % 8 === 4) ch.forEach((n) => tone(c, o, t, n, { v: .05, d: .14, cut: 2400 }));
        const drum = (v, at = 0) => noise(c, o, t + at, { v, d: .06, type: 'bandpass', f: 2300 }); if (k % 4 === 0) drum(k % 8 ? .24 : .13); else if (k % 4 === 2) drum(.09); if (k === 14 || (bar % 4 === 3 && k > 11)) { drum(.08); drum(.1, 7.5 / 112); }
        const m = YANKEE[bar][k]; if (m) { tone(c, o, t, m + 12, { type: 'sine', v: .16, a: .012, d: .24 }); tone(c, o, t, m + 24, { type: 'sine', v: .035, a: .012, d: .15 }); if (bar > 3) tone(c, o, t, m, { v: .07, a: .01, d: .22, cut: 3000 }); }
      } },
    { id: 'waves', n: 'Amber Waves', s: 'America the Beautiful, soft and wide', bpm: 100, c: '#b8453e', bars: 16, set: 'Holidays', chords: [C, G, G, C, C, G, D7, G, C, G, G, C, F, C, F, C],
      score(c, o, t, k, bar, ch) {
        const root = { [C]: 48, [F]: 41, [G]: 43, [D7]: 38 }[ch]; if (k === 0) { tone(c, o, t, root, { type: 'sine', v: .22, a: .03, d: 1.9 }); ch.forEach((n) => [-5, 5].forEach((det) => tone(c, o, t, n, { type: 'sawtooth', v: .016, a: .25, d: 2.1, cut: 1300, det }))); }
        if (k % 4 === 2) tone(c, o, t, ch[(k >> 2) % 3], { type: 'sine', v: .06, d: .7 });
        const m = AMBER[bar][k]; if (m) { tone(c, o, t, m, { v: .16, a: .03, d: .95, cut: 2600 }); tone(c, o, t, m - 12, { type: 'sine', v: .08, a: .05, d: .8 }); }
      } },
    { id: 'spring', n: 'First Bloom', s: 'Spring, from Vivaldi’s Four Seasons', bpm: 100, c: '#d98cb3', bars: 8, set: 'Seasons', chords: [[E, E], [E, E], [E, B], [E, E], [E, E], [E, B], [E, A], [E, A]],
      score(c, o, t, k, bar, both) {
        // Vivaldi plays each phrase loud, then once more as an echo.
        const soft = [1, 3, 4, 5, 7].includes(bar) ? .7 : 1.15, ch = both[k < 8 ? 0 : 1], root = { [E]: 52, [A]: 45, [B]: 47 }[ch]; if (k % 4 === 0) tone(c, o, t, root, { v: .24 * soft, d: .3, cut: 900 });
        if (k % 4 === 2) ch.forEach((n) => tone(c, o, t, n, { v: .055 * soft, d: .2, cut: 2600 }));
        const m = VIVALDI[bar][k]; if (m) { const d = { 8: .8, 10: .55 }[k] || .26; tone(c, o, t, m, { v: .2 * soft, a: .012, d, cut: 4200 }); tone(c, o, t, THIRD[m], { type: 'sine', v: .1 * soft, a: .015, d }); }
        if (bar % 2 && k > 9 && k < 14) tone(c, o, t + .03, [100, 103, 100, 105][k - 10], { type: 'sine', v: .022, a: .004, d: .07 });
      } },
    { id: 'summer', n: 'Long Days', s: 'Summer, with sand between your toes', bpm: 102, c: '#f0a030', bars: 8, set: 'Seasons', chords: [[55, 59, 62, 67], [54, 57, 62, 66], [52, 59, 64, 67], [48, 60, 64, 67]],
      score(c, o, t, k, bar, ch) {
        if (k === 0 || k === 6 || k === 8) tone(c, o, t, ch[0] - 12, { v: .34, d: .28, cut: 750 }); if ([4, 6, 10, 12, 14].includes(k)) ch.slice(1).forEach((n, i) => tone(c, o, t + i * .012, n + 12, { v: k % 8 === 4 ? .07 : .045, d: .13, cut: 3600 }));
        if (k % 2 === 0) noise(c, o, t, { v: k % 4 ? .045 : .02, d: .05 }); if (k === 0 || k === 8) kick(c, o, t, .35); if (k === 4 || k === 12) noise(c, o, t, { v: .09, d: .04, type: 'bandpass', f: 2600 });
        const m = [{ 0: 79, 3: 81, 6: 83, 10: 86 }, { 0: 81, 6: 78, 8: 74 }, { 0: 76, 3: 79, 6: 83, 10: 81 }, { 0: 79, 8: 76 }][bar % 4][k]; if (m) { tone(c, o, t, m, { type: 'sine', v: .17, a: .003, d: .55 }); tone(c, o, t, m + 12, { type: 'sine', v: .07, a: .002, d: .2 }); if (bar > 3) tone(c, o, t + .02, m - 12, { v: .05, d: .4, cut: 2400 }); }
      } },
    { id: 'fall', n: 'Falling Leaves', s: 'Fall, by the window', bpm: 84, c: '#c8692e', bars: 8, set: 'Seasons', chords: [[50, 57, 62, 65], [46, 58, 62, 65], [53, 57, 60, 65], [48, 55, 64, 67]],
      score(c, o, t, k, bar, ch) {
        if (k % 2 === 0) tone(c, o, t, ch[[0, 1, 2, 3, 2, 1, 3, 2][k / 2]], { v: k ? .13 : .2, a: .004, d: .75, cut: 1900 }); if (k === 0) tone(c, o, t, ch[0] - 12, { type: 'sine', v: .2, a: .03, d: 1.9 });
        const m = [{ 0: 81, 6: 79, 8: 77 }, { 0: 77, 6: 76, 8: 74 }, { 0: 72, 8: 69 }, { 0: 67, 8: 72 }][bar % 4][k]; if (m) { tone(c, o, t, m, { type: 'sine', v: .15, a: .06, d: 1 }); tone(c, o, t, m, { type: 'sine', v: .05, a: .09, d: .9, det: 9 }); }
        if (bar % 4 === 3 && k > 7) { const n = [91, , 88, 84, , 81, 79, ][k - 8]; if (n) bell(c, o, t, n, .035, .7); } if (k % 8 === 4) noise(c, o, t, { v: .03, a: .02, d: .16, type: 'bandpass', f: 4200 });
      } },
    { id: 'frost', n: 'First Frost', s: 'Winter, without a holiday', bpm: 94, c: '#5aa9c9', bars: 8, set: 'Seasons', chords: [[57, 64, 71, 72], [53, 60, 67, 69], [60, 64, 67, 74], [55, 62, 67, 71]],
      score(c, o, t, k, bar, ch) {
        if (k === 0) { tone(c, o, t, ch[0] - 12, { type: 'sine', v: .2, a: .1, d: 2.2 }); ch.forEach((n) => tone(c, o, t, n, { v: .025, a: .3, d: 2, cut: 1500 })); }
        const p = [0, , 2, 3, , 1, , 2, 3, , 2, , 1, , 3, ][k]; if (p !== undefined) bell(c, o, t, ch[p] + 12, .07, .8); if (k % 8 === 4) sleigh(c, o, t, .03);
        const m = [{ 0: 88, 6: 86, 8: 84 }, { 2: 81, 8: 84 }, { 0: 86, 6: 88, 12: 91 }, { 0: 86 }][bar % 4][k]; if (m && bar > 1) bell(c, o, t, m, .09, 1.5);
      } },
  );
}

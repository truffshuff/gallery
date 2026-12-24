{
  // Holiday loops for the same small synth. The tunes of three are old enough to belong to everyone: Jingle Bells (1857), Silent Night (1818) and
  // Auld Lang Syne (1799). The arrangements, First Frost and Full Moon were written for this page. A quarter note is four steps; `steps` is a bar.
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
  TRACKS.push(
    { id: 'sleigh', n: 'Sleigh Bells', s: 'Jingle Bells, on a music box', bpm: 184, c: '#c0392b', bars: 16, set: 'holiday', chords: [C, C, C, C, F, C, D7, G, C, C, C, C, F, C, G, C],
      score(c, o, t, k, bar, ch) {
        const root = { [C]: 48, [F]: 41, [G]: 43, [D7]: 50 }[ch]; if (k === 0 || k === 8) tone(c, o, t, root - (k && root > 47 ? 5 : 0), { v: .26, d: .3, cut: 700 });
        if (k === 4 || k === 12) ch.forEach((n) => tone(c, o, t, n, { v: .055, d: .16, cut: 2600 }));
        if (k % 4 === 0) sleigh(c, o, t, k % 8 ? .06 : .035); const m = JINGLE[bar][k]; if (m) bell(c, o, t, m + 12, .13, .7);
      } },
    { id: 'candle', n: 'Candlelight', s: 'Silent Night, slow and soft', bpm: 112, c: '#d9a441', bars: 24, steps: 12, set: 'holiday', chords: [C, C, C, C, G, G, C, C, F, F, C, C, F, F, C, C, G, G, C, C, C, G, C, C],
      score(c, o, t, k, bar, ch) {
        const root = { [C]: 48, [F]: 41, [G]: 43 }[ch]; if (k === 0) tone(c, o, t, root, { type: 'sine', v: .2, a: .05, d: 1.5 });
        if (k % 2 === 0) tone(c, o, t, [ch[0], ch[1], ch[2], ch[1] + 12, ch[2], ch[1]][k / 2], { type: 'sine', v: .06, a: .01, d: .8 });
        const m = SILENT[bar][k]; if (m) bell(c, o, t, m + 12, .11, 1.7);
      } },
    { id: 'midnight', n: 'Midnight', s: 'Auld Lang Syne, for New Year', bpm: 96, c: '#6c5ce7', bars: 8, set: 'holiday', chords: [f, c7, f, bb, f, c7, bb, f],
      score(c, o, t, k, bar, ch) {
        if (k === 0) ch.forEach((n) => [-6, 6].forEach((det) => tone(c, o, t, n, { type: 'sawtooth', v: .022, a: .12, d: 2.1, cut: 1700, det })));
        if (k === 0 || k === 8) tone(c, o, t, { [f]: 41, [c7]: 36, [bb]: 46 }[ch], { type: 'sine', v: .28, d: .8 }); if (k % 8 === 0) kick(c, o, t, .32); if (k % 8 === 4) clap(c, o, t, .08); if (k % 4 === 2) noise(c, o, t, { v: .035 });
        const m = SYNE[bar][k]; if (m) { tone(c, o, t, m + 12, { v: .15, a: .015, d: .75, cut: 3600 }); tone(c, o, t, m, { type: 'sine', v: .07, a: .02, d: .7 }); } if (bar === 3 && k > 3 && k < 12 && k % 2 === 0) bell(c, o, t, [77, 82, 86, 89][k / 2 - 2], .05, .8);
      } },
    { id: 'frost', n: 'First Frost', s: 'Winter, without a holiday', bpm: 94, c: '#5aa9c9', bars: 8, set: 'holiday', chords: [[57, 64, 71, 72], [53, 60, 67, 69], [60, 64, 67, 74], [55, 62, 67, 71]],
      score(c, o, t, k, bar, ch) {
        if (k === 0) { tone(c, o, t, ch[0] - 12, { type: 'sine', v: .2, a: .1, d: 2.2 }); ch.forEach((n) => tone(c, o, t, n, { v: .025, a: .3, d: 2, cut: 1500 })); }
        const p = [0, , 2, 3, , 1, , 2, 3, , 2, , 1, , 3, ][k]; if (p !== undefined) bell(c, o, t, ch[p] + 12, .07, .8); if (k % 8 === 4) sleigh(c, o, t, .03);
        const m = [{ 0: 88, 6: 86, 8: 84 }, { 2: 81, 8: 84 }, { 0: 86, 6: 88, 12: 91 }, { 0: 86 }][bar % 4][k]; if (m && bar > 1) bell(c, o, t, m, .09, 1.5);
      } },
    { id: 'moon', n: 'Full Moon', s: 'Tiptoes, for Halloween', bpm: 118, c: '#e67e22', bars: 8, set: 'holiday', chords: [[50, 62, 65, 69], [46, 58, 62, 65], [43, 58, 62, 67], [45, 61, 64, 67]],
      score(c, o, t, k, bar, ch) {
        if (k % 4 === 0) tone(c, o, t, ch[0] - (k % 8 ? 5 : 0), { v: .38, d: .18, cut: 800 }); if (k % 4 === 2) ch.slice(1).forEach((n) => tone(c, o, t, n, { type: 'square', v: .045, d: .08, cut: 2400 }));
        if (k === 4 || k === 12) noise(c, o, t, { v: .2, d: .04, type: 'bandpass', f: 1250 }); if (bar % 2 && k === 14) noise(c, o, t, { v: .1, d: .04, type: 'bandpass', f: 900 });
        const m = [{ 0: 74, 3: 73, 6: 74, 8: 77 }, { 0: 74, 3: 73, 6: 74, 8: 70 }, { 0: 79, 3: 78, 6: 79, 8: 82 }, { 0: 81, 4: 76, 8: 73 }][bar % 4][k]; if (m) { tone(c, o, t, m, { type: 'sine', v: .17, a: .04, d: k === 8 ? .9 : .3 }); tone(c, o, t, m, { type: 'sine', v: .07, a: .06, d: k === 8 ? .9 : .3, det: 14 }); }
      } },
  );
}

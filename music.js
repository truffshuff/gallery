{
  // The five everyday loops, played by a small synth: written for this page, so there is no licence to clear. Holidays and seasons are in holidays.js. `score` says what sounds on each
  // sixteenth, for any audio context, so the same loops can be written to files.
  const hz = (n) => 440 * 2 ** ((n - 69) / 12);
  const env = (c, t, a, peak, d) => { const g = c.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + d); return g; };
  const tone = (c, out, t, n, { type = 'triangle', v = .2, a = .005, d = .4, cut = 0, det = 0 }) => {
    const o = c.createOscillator(), g = env(c, t, a, v, d); o.type = type; o.frequency.value = hz(n); o.detune.value = det; let end = g;
    if (cut) { const f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.setValueAtTime(cut, t); f.frequency.exponentialRampToValueAtTime(Math.max(200, cut * .35), t + a + d); g.connect(f); end = f; }
    o.connect(g); end.connect(out); o.start(t); o.stop(t + a + d + .05);
  };
  const noises = new WeakMap();
  const noise = (c, out, t, { v = .2, d = .08, type = 'highpass', f = 7000 }) => {
    if (!noises.has(c)) { const b = c.createBuffer(1, c.sampleRate, c.sampleRate), x = b.getChannelData(0); let r = 22222; for (let i = 0; i < x.length; i++) { r = (r * 16807) % 2147483647; x[i] = r / 1073741823 - 1; } noises.set(c, b); }
    const s = c.createBufferSource(), q = c.createBiquadFilter(), g = env(c, t, .001, v, d); s.buffer = noises.get(c); q.type = type; q.frequency.value = f; s.connect(q); q.connect(g); g.connect(out); s.start(t, 0, d + .1);
  };
  const kick = (c, out, t, v = .7) => { const o = c.createOscillator(), g = env(c, t, .002, v, .22); o.frequency.setValueAtTime(130, t); o.frequency.exponentialRampToValueAtTime(42, t + .12); o.connect(g); g.connect(out); o.start(t); o.stop(t + .3); };
  const clap = (c, out, t, v = .3) => [0, .012, .024].forEach((x) => noise(c, out, t + x, { v, d: .1, type: 'bandpass', f: 1500 }));
  window.SYNTH = { tone, noise, kick, clap };
  const TRACKS = window.TRACKS = [
    { id: 'daylight', n: 'Daylight', s: 'Bright and easy', bpm: 104, c: '#e9a23b', bars: 8, chords: [[60, 64, 67, 71], [55, 59, 62, 67], [57, 60, 64, 67], [53, 57, 60, 64]],
      score(c, o, t, k, bar, ch) {
        const up = [0, 2, 1, 3, 2, 1, 3, 2]; if (k % 2 === 0) tone(c, o, t, ch[up[k / 2]] + 12, { v: .13, d: .5, cut: 5200 });
        if (k === 0 || k === 10) tone(c, o, t, ch[0] - 24, { type: 'sine', v: .34, d: .5 });
        if (bar > 1) { if (k % 8 === 0) kick(c, o, t, .45); if (k % 8 === 4) clap(c, o, t, .12); if (k % 4 === 2) noise(c, o, t, { v: .05 }); }
        if (bar > 3) { const m = { 0: 76, 3: 79, 6: 83, 8: 79, 12: 74 }[k]; if (m && bar % 2 === 0) tone(c, o, t, m, { type: 'sine', v: .12, d: .7 }); }
      } },
    { id: 'neon', n: 'Neon', s: 'Night drive', bpm: 112, c: '#b14ad8', bars: 8, chords: [[57, 60, 64, 69], [53, 57, 60, 65], [60, 64, 67, 72], [55, 59, 62, 67]],
      score(c, o, t, k, bar, ch) {
        if (k % 2 === 0) tone(c, o, t, ch[0] - 24, { type: 'sawtooth', v: .16, d: .16, cut: 900 });
        if (k === 0) ch.forEach((n) => [-8, 8].forEach((det) => tone(c, o, t, n, { type: 'sawtooth', v: .028, a: .08, d: 1.9, cut: 2200, det })));
        if (k % 4 === 0) kick(c, o, t, .6); if (k % 8 === 4) { clap(c, o, t, .2); } if (k % 4 === 2) noise(c, o, t, { v: .07 });
        if (bar > 1) tone(c, o, t, ch[k % 4] + 12 + (k % 8 > 3 ? 12 : 0), { type: 'square', v: .03, d: .14, cut: 3800 });
      } },
    { id: 'sunday', n: 'Slow Sunday', s: 'Soft and warm', bpm: 76, c: '#5f8f6d', bars: 8, chords: [[53, 57, 60, 64], [52, 55, 59, 62], [50, 53, 57, 60], [48, 52, 55, 59]],
      score(c, o, t, k, bar, ch) {
        if (k === 0 || k === 10) ch.forEach((n, i) => tone(c, o, t + i * .018, n + 12, { type: 'sine', v: k ? .06 : .1, a: .01, d: 1.6 }));
        if (k === 0 || k === 7) tone(c, o, t, ch[0] - 12, { v: .24, d: .7, cut: 600 });
        if (k === 0 || k === 6) kick(c, o, t, .4); if (k % 8 === 4) noise(c, o, t, { v: .12, d: .12, type: 'bandpass', f: 1900 }); if (k % 2 === 0) noise(c, o, t + (k % 4 ? .03 : 0), { v: .025, d: .04 });
        const m = [{ 4: 76, 7: 79, 12: 81 }, { 2: 79, 8: 74 }, { 4: 72, 10: 76 }, { 6: 71 }][bar % 4][k]; if (m) tone(c, o, t, m, { type: 'triangle', v: .08, d: .9, cut: 2600 });
      } },
    { id: 'stars', n: 'Paper Stars', s: 'A little music box', bpm: 88, c: '#4a7fc4', bars: 8, chords: [[60, 67, 72, 76], [57, 64, 69, 72], [53, 60, 65, 69], [55, 62, 67, 71]],
      score(c, o, t, k, bar, ch) {
        const p = [0, 0, 2, 0, 3, 0, 1, 0, 2, 0, 3, 0, 1, 0, 2, 0]; if (k % 2 === 0) { const n = ch[p[k]] + 12; tone(c, o, t, n, { type: 'sine', v: .14, d: 1.1 }); tone(c, o, t, n + 12, { type: 'sine', v: .035, d: .35 }); }
        if (k === 0) tone(c, o, t, ch[0] - 12, { type: 'sine', v: .16, a: .15, d: 2.3 });
        const m = [{ 0: 88, 6: 91 }, { 4: 88, 12: 84 }, { 0: 84, 6: 88 }, { 4: 86, 12: 83 }][bar % 4][k]; if (m && bar > 3) tone(c, o, t, m, { type: 'sine', v: .08, d: 1.4 });
      } },
    { id: 'finish', n: 'Big Finish', s: 'Stomps and claps', bpm: 126, c: '#d8503b', bars: 8, chords: [[50, 57, 62, 66], [57, 61, 64, 69], [59, 62, 66, 71], [55, 59, 62, 67]],
      score(c, o, t, k, bar, ch) {
        if (k === 0 || k === 2 || k === 8 || k === 10) kick(c, o, t, .75); if (k % 8 === 4) clap(c, o, t, .42);
        if (k % 4 === 0 || k === 6 || k === 14) ch.forEach((n) => tone(c, o, t, n, { type: 'sawtooth', v: .045, d: k % 4 ? .12 : .26, cut: 3000 }));
        if (k % 2 === 0) tone(c, o, t, ch[0] - 12, { type: 'square', v: .07, d: .14, cut: 700 });
        if (bar > 3) { const m = { 0: 74, 3: 78, 6: 81, 8: 83, 11: 81, 14: 78 }[k]; if (m) tone(c, o, t, m + (bar % 2 ? -2 : 0), { type: 'square', v: .045, d: .22, cut: 4200 }); }
      } },
  ];
  // Everything between the notes and the speaker: a short echo, and a limiter so nothing clips.
  window.musicOut = (c, to) => { const i = c.createGain(), d = c.createDelay(1), f = c.createGain(), w = c.createGain(), l = c.createDynamicsCompressor(); i.gain.value = .8; d.delayTime.value = .27; f.gain.value = .28; w.gain.value = .22; l.threshold.value = -10; l.ratio.value = 8; i.connect(l); i.connect(d); d.connect(f); f.connect(d); d.connect(w); w.connect(l); l.connect(to); return i; };
  window.musicStep = (c, out, tr, step, t) => { const n = tr.steps || 16, bar = Math.floor(step / n) % tr.bars; tr.score(c, out, t, step % n, bar, tr.chords[bar % tr.chords.length]); };

  let ctx, out, master, timer, own;
  const M = window.Music = {
    track: null, file: null,
    get at() { if (M.track === 'else') return { n: 'From your music app', c: '#4c9a6a' }; return M.track === 'own' ? { n: M.file?.name || 'Your own', bpm: 100, c: '#7b8794' } : TRACKS.find((x) => x.id === M.track); },
    // A length near this one that ends on a beat, so pictures change with the music.
    fit(secs) { const t = M.at; if (!t?.bpm) return secs; const beat = 60 / t.bpm; return Math.max(2, Math.round(secs / beat / 2) * 2) * beat; },
    play(id) {
      M.held = false; M.stop(); M.track = id; if (!id || id === 'else') return;
      if (id === 'own') { own = new Audio(URL.createObjectURL(M.file)); own.loop = true; own.volume = .7; own.play().catch(() => {}); return; }
      ctx ||= new (window.AudioContext || window.webkitAudioContext)(); ctx.resume().then(() => M.track && document.querySelectorAll('.story').forEach((s) => musicName(s)));
      master = ctx.createGain(); master.connect(ctx.destination); master.gain.value = .75; out = musicOut(ctx, master);
      const tr = M.at, len = 60 / tr.bpm / 4; let step = 0, next = ctx.currentTime + .06; const here = out;
      const run = () => { if (ctx.state !== 'running') return; if (next < ctx.currentTime - .5) next = ctx.currentTime + .05; while (next < ctx.currentTime + .25) { musicStep(ctx, here, tr, step++, next); next += len; } }; run(); timer = setInterval(run, 60);
    },
    pause(on) { M.held = on; if (!M.track) return; if (own) on ? own.pause() : own.play().catch(() => {}); else if (ctx) on ? ctx.suspend() : ctx.resume(); },
    stop() { clearInterval(timer); if (own) { own.pause(); URL.revokeObjectURL(own.src); own = null; } if (master) { const m = master; m.gain.setTargetAtTime(0, ctx.currentTime, .08); setTimeout(() => m.disconnect(), 600); master = null; } M.track = null; },
  };
  document.addEventListener('visibilitychange', () => M.pause(document.hidden));
  // A browser stays silent until the first tap on the page.
  document.addEventListener('pointerup', () => { if (M.waits && !M.held) ctx.resume(); });
  Object.defineProperty(M, 'waits', { get: () => !!M.track && !own && M.track !== 'else' && ctx?.state === 'suspended' && !M.held });

  const wave = (c) => `<span class="wave" style="color:${c}">${[0, 1, 2, 3].map((i) => `<i style="--dl:${-i * .23}s"></i>`).join('')}</span>`;
  // The choice, over whatever is playing. `hint`: the one Gallery would take.
  // `saved`: the music becomes part of a file, so nothing from a music app is offered.
  window.musicSheet = (dev, { hint, why, saved, onPick, onClose }) => {
    $('.sheetw', dev)?.remove(); const w = document.createElement('div'); w.className = 'sheetw';
    // Holidays and seasons stay folded, except the one that holds what is playing.
    const SETS = { Holidays: ['#8f3b4c', 'Christmas, New Year, Valentine’s Day and more'], Seasons: ['#4f7d5a', 'Spring, summer, fall and winter'] }, unfolded = new Set([M.at?.set]);
    const row = (id, c, icon, n, s) => `<button data-t="${id}" aria-pressed="${M.track === id}">${M.track === id ? wave(c) : `<span class="disc" style="background:${c}">${icon}</span>`}<span><b>${n}</b><small>${s}</small></span></button>`;
    const loop = (t) => row(t.id, t.c, I.play, t.n, `${t.s}${t.id !== hint ? '' : why ? `. Picked for this memory: ${why}` : '. Fits these photos'}`);
    const fold = (name) => { const [c, s] = SETS[name], on = unfolded.has(name), here = M.at?.set === name; return `<button class="mfold" data-g="${name}" aria-expanded="${on}"><span class="disc" style="background:${c}">${I.fold}</span><span><b>${name}</b><small>${here && !on ? `Playing ${M.at.n}` : s}</small></span></button>${on ? `<div class="mset" role="group" aria-label="${name}">${TRACKS.filter((t) => t.set === name).map(loop).join('')}</div>` : ''}`; };
    const loops = () => TRACKS.filter((t) => !t.set).map(loop).join('') + Object.keys(SETS).map(fold).join('');
    const draw = () => {
      const top = $('.msheet', w)?.scrollTop, open = !!$('.msheet', w);
      w.innerHTML = `<div class="msheet" role="dialog" aria-label="Music"><div class="bar"><h3>Music</h3><div class="sp"></div><button class="pill pri" data-m="done">Done</button></div><div class="mlist">${loops()}<button data-t="own" aria-pressed="${M.track === 'own'}">${M.track === 'own' ? wave('#7b8794') : `<span class="disc" style="background:#59626d">${I.plus}</span>`}<span><b class="own"></b><small>A song from this device</small></span></button>${saved ? '' : row('else', '#4c9a6a', I.note, 'What’s already playing', 'Spotify, Apple Music or any other app')}<button data-t="" aria-pressed="${!M.track}"><span class="disc" style="background:#33353b">${I.mute}</span><span><b>No music</b><small>Videos keep their own sound</small></span></button></div>${saved ? '<p class="mut mnote">The music becomes part of the film, so songs from streaming apps are not offered here.</p>' : ''}<input type="file" accept="audio/*" hidden></div>`;
      if (open) { $('.msheet', w).style.animation = 'none'; $('.msheet', w).scrollTop = top; }
      $('.own', w).textContent = M.file?.name || 'Your own';
      $$('[data-g]', w).forEach((b) => b.onclick = () => { const g = b.dataset.g; unfolded.has(g) ? unfolded.delete(g) : unfolded.add(g); draw(); $(`[data-g=${g}]`, w).focus({ preventScroll: true }); });
      $$('[data-t]', w).forEach((b) => b.onclick = () => { const id = b.dataset.t; if (id === 'own' && (!M.file || M.track === 'own')) return $('input', w).click(); M.play(id || null); onPick?.(id || null); draw(); });
      $('input', w).onchange = (e) => { if (!e.target.files[0]) return; M.file = e.target.files[0]; M.play('own'); onPick?.('own'); draw(); };
      $('[data-m=done]', w).onclick = close;
    };
    const close = () => { w.remove(); onClose?.(); };
    w.onpointerdown = (e) => e.stopPropagation(); w.onclick = (e) => { e.stopPropagation(); if (e.target === w) close(); };
    draw(); dev.append(w);
  };
  window.musicPill = () => `<button class="pill mpill" data-a="music" aria-label="Music">${M.track ? wave('currentColor') : I.note}<span>${M.track ? '' : 'Music'}</span></button>`;
  window.musicName = (el) => { const b = $('.mpill', el); if (!b) return; b.outerHTML = musicPill(); if (M.at) $('.mpill span:last-child', el).textContent = M.waits ? 'Tap for sound' : M.at.n; };
}

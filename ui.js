window.IDEAS = [];
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const P = (k) => PHOTOS[k] || k;
const I = Object.fromEntries(Object.entries({
  x: 'M6 6l12 12M18 6L6 18', fold: 'M6 9l6 6 6-6', back: 'M15 5l-7 7 7 7', undo: 'M9 7L4 12l5 5M4 12h10a6 6 0 010 12', redo: 'M15 7l5 5-5 5M20 12H10a6 6 0 000 12',
  split: 'M12 3v18M4 6h5v12H4zM15 6h5v12h-5z', looks: 'M12 3l2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2z', adjust: 'M4 8h9M17 8h3M4 16h3M11 16h9M15 5.5v5M9 13.5v5', crop: 'M7 2v15h15M2 7h15v15', fun: 'M12 3a9 9 0 100 18 9 9 0 000-18M8.5 10v.5M15.5 10v.5M8 14c2 3 6 3 8 0', clip: 'M4 6h16v12H4zM8 6v12M16 6v12M4 10h4M4 14h4M16 10h4M16 14h4',
  exposure: 'M12 8a4 4 0 100 8 4 4 0 000-8M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.4 1.4M17.6 17.6L19 19M5 19l1.4-1.4M17.6 6.4L19 5', contrast: 'M12 3a9 9 0 100 18zM12 3a9 9 0 010 18', highlights: 'M4 18L10 6h4l6 12M8 10h8', shadows: 'M4 6l6 12h4l6-12M8 14h8', warmth: 'M10 14V5a2 2 0 114 0v9a4 4 0 11-4 0M12 9v8', tint: 'M12 3c4 5 6 8 6 11a6 6 0 11-12 0c0-3 2-6 6-11', saturation: 'M12 3c4 5 6 8 6 11a6 6 0 11-12 0c0-3 2-6 6-11M8 15h8', vibrance: 'M4 12h3l3-7 4 14 3-7h3', sharpness: 'M12 4l9 16H3z', fade: 'M3 17h18M3 12h13M3 7h8', vignette: 'M3 5h18v14H3zM12 8a5 4 0 100 8 5 4 0 000-8', grain: 'M6 6v.1M12 6v.1M18 6v.1M6 12v.1M12 12v.1M18 12v.1M6 18v.1M12 18v.1M18 18v.1',
  dBlur: 'M12 4a8 8 0 100 16 8 8 0 000-16M12 9a3 3 0 100 6 3 3 0 000-6M3 4v.1M21 4v.1M3 20v.1M21 20v.1', dLight: 'M12 3v3M5 6l2 2M19 6l-2 2M4 20a8 8 0 0116 0z', depth: 'M12 3l9 5-9 5-9-5zM3 12l9 5 9-5M3 16l9 5 9-5', hist: 'M3 20V13M7 20V8M11 20V4M15 20v-9M19 20v-5', up: 'M12 16V4M7 9l5-5 5 5M4 16v4h16v-4', draw: 'M4 8V4h4M12 4h4M20 4v4M20 12v4M20 20h-4M12 20H8M4 20v-4M4 12v0',
  mark: 'M4 20l1-5L16 4l4 4L9 19zM13 7l4 4', down: 'M6 9l6 6 6-6',
  log: 'M12 4a8 8 0 11-7.500 5.200M4 4v5h5M12 8v4.500l3 2', portrait: 'M12 5a4 4 0 100 8 4 4 0 000-8M5 21c0-4 3-6 7-6s7 2 7 6M3 7V3h4M17 3h4v4',
  rot: 'M5 12a7 7 0 107-7H8M11 2L8 5l3 3', flip: 'M12 3v18M9 7L3 17h6zM15 7l6 10h-6z', play: 'M8 5l11 7-11 7z', pause: 'M8 5v14M16 5v14', mute: 'M4 9h4l5-4v14l-5-4H4zM17 9l4 6M21 9l-4 6', sound: 'M4 9h4l5-4v14l-5-4H4zM17 9a4 4 0 010 6', plus: 'M12 5v14M5 12h14', check: 'M5 12l5 5 9-10', shuffle: 'M4 7h4l8 10h4M4 17h4l2-3M14 9l2-2h4M18 5l2 2-2 2M18 15l2 2-2 2', search: 'M11 4a7 7 0 100 14 7 7 0 000-14M16 16l5 5', map: 'M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14', photo: 'M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4', album: 'M4 9h16v11H4zM6 6h12M8 3h8', heart: 'M12 20C4 14 3 10 4 7c2-4 7-3 8 0 1-3 6-4 8 0 1 3 0 7-8 13', size: 'M8 4H4v4M16 20h4v-4M4 4l16 16', more: 'M5 12v.1M12 12v.1M19 12v.1', copy: 'M9 9h11v11H9zM5 15H4V4h11v1', note: 'M9 18V5l11-2v13M9 18a3 3 0 11-3-3h3zM20 16a3 3 0 11-3-3h3z', mic: 'M12 3a3 3 0 00-3 3v5a3 3 0 006 0V6a3 3 0 00-3-3M6 11a6 6 0 0012 0M12 17v4', wand: 'M4 20L15 9M17 3v4M15 5h4M20 11v4M18 13h4M8 4v3M6.500 5.500h3', edit: 'M4 20h4L19 9l-4-4L4 16z', share: 'M12 15V4M8 7l4-4 4 4M5 12v8h14v-8',
}).map(([k, d]) => [k, `<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`]));
const btn = (id, icon, label, on) => `<button class="ib${on ? ' on' : ''}" data-a="${id}" aria-label="${label}" title="${label}">${I[icon]}</button>`;
const toast = (dev, text) => { $('.toast', dev)?.remove(); const t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); t.textContent = text; dev.append(t); setTimeout(() => t.remove(), 2400); };
// Pointer drag in one call: move gets the distance from the start.
const drag = (el, { start, move, end, tap }) => {
  el.addEventListener('pointerdown', (e) => {
    if (e.button) return;
    const s = start?.(e); if (s === false) return;
    const x = e.clientX, y = e.clientY; let far = false;
    const m = (v) => { if (v.pointerId !== e.pointerId) return; if (Math.hypot(v.clientX - x, v.clientY - y) > 5) far = true; if (far || !tap) move?.(v.clientX - x, v.clientY - y, s, v); };
    const u = (v) => { if (v.pointerId !== e.pointerId) return; removeEventListener('pointermove', m); removeEventListener('pointerup', u); removeEventListener('pointercancel', u); if (!far && tap) tap(e); end?.(far); };
    addEventListener('pointermove', m); addEventListener('pointerup', u); addEventListener('pointercancel', u);
  });
};
const dial = (el, { get, set, min = -100, max = 100, done, unit = '', say }) => {
  el.classList.add('dial'); el.innerHTML = '<output></output><div class="ticks"></div><div class="mid"></div>';
  el.tabIndex = 0; el.setAttribute('role', 'slider'); el.setAttribute('aria-valuemin', min); el.setAttribute('aria-valuemax', max);
  const show = () => { const v = Math.round(get()); const t = say ? say(v) : (v > 0 && min < 0 ? '+' : '') + v + unit; $('output', el).textContent = t; el.setAttribute('aria-valuetext', t); $('.ticks', el).style.transform = `translateX(${-600 - v * 6}px)`; el.setAttribute('aria-valuenow', v); };
  const to = (v) => { set(Math.round(clamp(v, min, max))); show(); };
  drag(el, { start: () => get(), move: (dx, _, v) => to(Math.abs(v - dx / 4) < 3 && min < 0 ? 0 : v - dx / 4), end: () => done?.() });
  el.addEventListener('dblclick', () => { to(0); done?.(); });
  el.addEventListener('keydown', (e) => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d) { e.preventDefault(); to(get() + d); done?.(); } });
  show(); return show;
};

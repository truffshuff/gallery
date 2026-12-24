// Stickers, and lenses that sit on a face. Everything is drawn for this page.
{
  const svg = (w, h, s) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w * 4}" height="${h * 4}" viewBox="0 0 ${w} ${h}">${s}</svg>`;
  const tint = (a) => [100, 90, `<path d="M50 88C6 56-4 30 12 12 26-2 44 4 50 20 56 4 74-2 88 12c16 18 6 44-38 76z" fill="${a}"/><path d="M20 20q8-10 18-6" stroke="#fff9" stroke-width="6" stroke-linecap="round" fill="none"/>`];
  const ART = {
    ovals: [120, 52, '<path d="M50 20q10-7 20 0v10q-10-6-20 0z" fill="#ecebe6"/><ellipse cx="29" cy="26" rx="28" ry="24" fill="#f4f3ee" stroke="#c9c7bd" stroke-width="1.5"/><ellipse cx="91" cy="26" rx="28" ry="24" fill="#f4f3ee" stroke="#c9c7bd" stroke-width="1.5"/><ellipse cx="29" cy="26" rx="20" ry="16" fill="#101113"/><ellipse cx="91" cy="26" rx="20" ry="16" fill="#101113"/><path d="M16 20q8-8 18-5M78 20q8-8 18-5" stroke="#fff5" stroke-width="3" stroke-linecap="round" fill="none"/>'],
    daisy: [60, 60, '<g fill="#ffc62e"><ellipse cx="30" cy="14" rx="9" ry="13"/><ellipse cx="30" cy="14" rx="9" ry="13" transform="rotate(72 30 30)"/><ellipse cx="30" cy="14" rx="9" ry="13" transform="rotate(144 30 30)"/><ellipse cx="30" cy="14" rx="9" ry="13" transform="rotate(216 30 30)"/><ellipse cx="30" cy="14" rx="9" ry="13" transform="rotate(288 30 30)"/></g><circle cx="30" cy="30" r="6" fill="#c8571b"/>'],
    smiley: [60, 60, '<circle cx="30" cy="30" r="25" fill="none" stroke="#17140f" stroke-width="4"/><ellipse cx="22" cy="23" rx="3" ry="5" fill="#17140f"/><ellipse cx="38" cy="23" rx="3" ry="5" fill="#17140f"/><path d="M16 35q14 15 28 0" fill="none" stroke="#17140f" stroke-width="4" stroke-linecap="round"/>'],
    smileylight: [60, 60, '<circle cx="30" cy="30" r="25" fill="none" stroke="#fffdf5" stroke-width="4"/><ellipse cx="22" cy="23" rx="3" ry="5" fill="#fffdf5"/><ellipse cx="38" cy="23" rx="3" ry="5" fill="#fffdf5"/><path d="M16 35q14 15 28 0" fill="none" stroke="#fffdf5" stroke-width="4" stroke-linecap="round"/>'],
    doodle: [100, 100, '<path d="M50 94C28 74 6 52 8 28 10 8 34 2 44 22q4 8 4 18 4-24 20-32c16-7 28 6 24 22-5 24-24 42-42 64q4 1 6 3" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>'],
    sparkheart: [110, 100, '<path d="M50 88C6 56-4 30 12 12 26-2 44 4 50 20 56 4 74-2 88 12c16 18 6 44-38 76z" fill="#ff4fb4"/><path d="M50 88C6 56-4 30 12 12c-4 24 14 48 38 76z" fill="#e02a96"/><g fill="#ffd84d"><path d="M90 0l5 13 13 5-13 5-5 13-5-13-13-5 13-5z"/><path d="M16 56l4 10 10 4-10 4-4 10-4-10-10-4 10-4z"/></g>'],
    hred: tint('#f0343f'), hpurple: tint('#a24bff'), hyellow: tint('#ffd02e'), hgreen: tint('#35d14a'), hpink: tint('#ff56b8'),
    shades: [100, 36, '<path d="M4 6h92l-3 8H7z" fill="#ff4d6d"/><path d="M6 8h38l-3 18q-3 8-14 8T10 26z" fill="#16171b" stroke="#ff4d6d" stroke-width="3"/><path d="M56 8h38l-4 18q-3 8-14 8T59 26z" fill="#16171b" stroke="#ff4d6d" stroke-width="3"/><path d="M12 12h12l-8 14z" fill="#fff4"/><path d="M62 12h12l-8 14z" fill="#fff4"/>'],
    googly: [100, 48, '<circle cx="24" cy="24" r="23" fill="#fff" stroke="#222" stroke-width="2"/><circle cx="76" cy="24" r="23" fill="#fff" stroke="#222" stroke-width="2"/><circle cx="29" cy="31" r="11" fill="#111"/><circle cx="68" cy="29" r="11" fill="#111"/><circle cx="32" cy="27" r="3" fill="#fff"/><circle cx="71" cy="25" r="3" fill="#fff"/>'],
    party: [100, 124, '<path d="M50 12L92 112Q50 126 8 112z" fill="#e8476a"/><path d="M50 12L92 112Q76 118 62 119z" fill="#c22f52"/><path d="M36 46l24-10 5 13-36 14zM22 78l52-20 6 14-64 24z" fill="#ffd84d"/><circle cx="50" cy="12" r="11" fill="#fff"/>'],
    crown: [100, 66, '<path d="M6 60L2 14l26 20L50 4l22 30 26-20-4 46z" fill="#f6c02d"/><path d="M6 60l-1-10h90l-1 10z" fill="#c98f10"/><circle cx="50" cy="44" r="6" fill="#e2344f"/><circle cx="24" cy="46" r="4" fill="#3f7de0"/><circle cx="76" cy="46" r="4" fill="#3f7de0"/>'],
    tash: [100, 34, '<path d="M50 9C42-2 24 0 18 12 13 21 6 21 1 16c2 14 16 19 28 16 10-2 17-8 21-14 4 6 11 12 21 14 12 3 26-2 28-16-5 5-12 5-17-4C76 0 58-2 50 9z" fill="#2a1b14"/>'],
    heart: [100, 90, '<path d="M50 88C6 56-4 30 12 12 26-2 44 4 50 20 56 4 74-2 88 12c16 18 6 44-38 76z" fill="#ef3f5b"/><path d="M20 20q8-10 18-6" stroke="#fff9" stroke-width="6" stroke-linecap="round" fill="none"/>'],
    monocle: [70, 90, '<circle cx="34" cy="32" r="27" fill="#fff2" stroke="#d9a62b" stroke-width="6"/><path d="M58 46q12 20 2 42" stroke="#d9a62b" stroke-width="3" fill="none"/>'],
    bow: [100, 60, '<path d="M48 30L6 6q-6 24 0 48zM52 30L94 6q6 24 0 48z" fill="#d6336c"/><path d="M48 30L14 22q-3 8 0 16zM52 30l34-8q3 8 0 16z" fill="#a61e4d"/><rect x="40" y="18" width="20" height="24" rx="8" fill="#f06595"/>'],
    cowboy: [140, 74, '<path d="M2 48q20 14 68 14t68-14q-6 24-68 24T2 48z" fill="#7a4a24"/><path d="M34 56Q36 6 54 8q16 8 32 0 18-2 20 48-36 12-72 0z" fill="#96602f"/><path d="M34 50q36 12 72 0l1 8q-37 12-74 0z" fill="#3b2413"/>'],
    santa: [130, 104, '<path d="M18 82Q26 6 84 12q30 6 34 44-14-12-22-8 12 18 12 36z" fill="#d6293e"/><path d="M96 48q-14-14-32-14 22 8 44 50V84q0-18-12-36z" fill="#a81d30"/><circle cx="118" cy="60" r="12" fill="#fff"/><rect x="8" y="76" width="108" height="24" rx="12" fill="#fff"/>'],
    antlers: [160, 90, '<g fill="none" stroke="#8a5a33" stroke-width="9" stroke-linecap="round"><path d="M58 88Q50 50 22 44M40 52Q32 30 38 10M26 45Q12 40 8 22M102 88q8-38 36-44M120 52q8-22 2-42M134 45q14-5 18-23"/></g>'],
    catears: [150, 80, '<path d="M8 78Q6 26 20 4q26 14 44 44zM142 78q2-52-12-74-26 14-44 44z" fill="#2b2b33"/><path d="M20 66q-2-26 6-44 14 10 24 28zM130 66q2-26-6-44-14 10-24 28z" fill="#f29ab0"/>'],
    whiskers: [150, 56, '<path d="M66 14q9-8 18 0-2 10-9 12-7-2-9-12z" fill="#f29ab0"/><path d="M75 26v7q-7 9-15 4M75 33q7 9 15 4" stroke="#2b2b33" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M42 22L4 14M42 30L2 32M44 38L8 50M108 22l38-8M108 30l40 2M106 38l36 12" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>'],
    bunnyears: [130, 130, '<path d="M50 128Q8 60 26 10q8-14 18 0 22 46 22 112zM80 128q42-68 24-118-8-14-18 0-22 46-22 112z" fill="#f4f0ee"/><path d="M50 108Q24 60 32 24q4-8 8 0 14 38 16 84zM80 108q26-48 18-84-4-8-8 0-14 38-16 84z" fill="#f7b9c8"/>'],
    bunnynose: [80, 62, '<ellipse cx="26" cy="26" rx="20" ry="14" fill="#fff"/><ellipse cx="54" cy="26" rx="20" ry="14" fill="#fff"/><path d="M32 12q8-6 16 0-2 9-8 11-6-2-8-11z" fill="#f29ab0"/><rect x="31" y="36" width="9" height="20" rx="3" fill="#fff" stroke="#ccc"/><rect x="40" y="36" width="9" height="20" rx="3" fill="#fff" stroke="#ccc"/>'],
    flowers: [170, 70, `<path d="M10 56q75-52 150 0" stroke="#3f7d4b" stroke-width="7" fill="none"/>${[[18, 50, '#ff8fa3', 13], [44, 34, '#ffd166', 14], [72, 24, '#ff5d8f', 17], [102, 24, '#fff3f3', 16], [130, 35, '#c77dff', 14], [153, 50, '#ff8fa3', 12]].map(([x, y, c, r]) => `<g transform="translate(${x} ${y})">${[0, 72, 144, 216, 288].map((a) => `<ellipse rx="${r * 0.52}" ry="${r * 0.72}" cy="${-r * 0.62}" fill="${c}" transform="rotate(${a})"/>`).join('')}<circle r="${r * 0.36}" fill="#e09f1f"/></g>`).join('')}`],
    hearteyes: [120, 52, '<path d="M28 50C4 32-2 18 8 8c8-7 17-3 20 5 3-8 12-12 20-5 10 10 4 24-20 42zM92 50C68 32 62 18 72 8c8-7 17-3 20 5 3-8 12-12 20-5 10 10 4 24-20 42z" fill="#ef3f5b"/><path d="M12 14q4-6 10-4M76 14q4-6 10-4" stroke="#fffb" stroke-width="4" stroke-linecap="round" fill="none"/>'],
    rednose: [40, 40, '<circle cx="20" cy="20" r="18" fill="#e3263a"/><circle cx="14" cy="13" r="5" fill="#fff9"/>'],
    helmet: [200, 200, '<circle cx="100" cy="96" r="88" fill="#9cc9ff22" stroke="#eef1f6" stroke-width="13"/><path d="M34 74q14-40 52-48" stroke="#fffc" stroke-width="9" stroke-linecap="round" fill="none"/><path d="M34 166h132l12 32H22z" fill="#dfe3ea"/><rect x="74" y="172" width="52" height="14" rx="6" fill="#e8572f"/><rect x="2" y="84" width="16" height="36" rx="7" fill="#e8572f"/><rect x="182" y="84" width="16" height="36" rx="7" fill="#e8572f"/>'],
    nightcap: [150, 116, '<path d="M14 96Q24 18 84 14q50 4 58 70-26-36-52-36 26 24 28 50z" fill="#4c6ef5"/><path d="M44 50l12 46M72 26l22 68" stroke="#dbe4ff" stroke-width="8"/><circle cx="141" cy="92" r="11" fill="#fff"/><rect x="6" y="88" width="120" height="22" rx="11" fill="#fff"/>'],
    rainbow: [80, 200, '<path d="M8 0h64q4 60-2 110t4 90H6q8-46 2-90T8 0z" fill="#ff4d4d"/><path d="M18 0h54q4 60-2 110t4 90H17q7-46 1-90T18 0z" fill="#ff9f1c"/><path d="M29 0h43q4 60-2 110t4 90H28q7-46 1-90T29 0z" fill="#ffe14d"/><path d="M40 0h32q4 60-2 110t4 90H39q7-46 1-90T40 0z" fill="#38c172"/><path d="M51 0h21q4 60-2 110t4 90H50q7-46 1-90T51 0z" fill="#3490dc"/><path d="M62 0h10q4 60-2 110t4 90H61q7-46 1-90T62 0z" fill="#9561e2"/>'],
    butterfly: [60, 50, '<path d="M30 26C10-6-4 6 4 24c4 10 16 8 26 2zM30 26c20-32 34-20 26-2-4 10-16 8-26 2zM30 26C14 26 8 40 16 46c8 4 13-8 14-20zM30 26c16 0 22 14 14 20-8 4-13-8-14-20z" fill="#4dabf7"/><path d="M30 14v24" stroke="#1c2b3a" stroke-width="4" stroke-linecap="round"/>'],
    leaf: [80, 90, '<path d="M40 4l8 18 14-8-4 20 18 0-12 14 10 12-22 2 0 12-12-6-12 6 0-12L6 60l10-12L4 34h18l-4-20 14 8z" fill="#d9622b"/><path d="M40 20v66" stroke="#9c3f16" stroke-width="4" stroke-linecap="round"/>'],
    flake: [80, 80, `<g stroke="#e8f4ff" stroke-width="5" stroke-linecap="round">${[0, 60, 120].map((a) => `<g transform="rotate(${a} 40 40)"><path d="M40 6v68M30 14l10 9 10-9M30 66l10-9 10 9"/></g>`).join('')}</g>`],
    blossom: [80, 80, `<g transform="translate(40 40)">${[0, 72, 144, 216, 288].map((a) => `<path d="M0 0C-18-14-14-36 0-30 14-36 18-14 0 0z" fill="#ffb3c7" transform="rotate(${a})"/>`).join('')}<circle r="7" fill="#e8890c"/></g>`],
    pumpkin: [100, 88, '<path d="M50 18V6q0-4 8-4" stroke="#4b7a35" stroke-width="7" fill="none" stroke-linecap="round"/><ellipse cx="26" cy="52" rx="24" ry="32" fill="#e67700"/><ellipse cx="74" cy="52" rx="24" ry="32" fill="#e67700"/><ellipse cx="50" cy="52" rx="24" ry="34" fill="#f08c00"/><path d="M26 44l10-8 6 12zM74 44l-10-8-6 12zM22 58q28 24 56 0l-8 14-8-6-6 8-6-8-6 8-6-8-8 6z" fill="#2b1600"/>'],
    sun: [90, 90, `<g transform="translate(45 45)">${[0, 45, 90, 135, 180, 225, 270, 315].map((a) => `<path d="M-6-28L0-43 6-28z" fill="#ffb703" transform="rotate(${a})"/>`).join('')}<circle r="24" fill="#ffd166"/><path d="M-9-4v.1M9-4v.1" stroke="#7a4d00" stroke-width="6" stroke-linecap="round"/><path d="M-9 7q9 9 18 0" stroke="#7a4d00" stroke-width="4" fill="none" stroke-linecap="round"/></g>`],
    plane: [110, 70, '<path d="M4 44l98-34q8 2 2 10L70 38l-24 28h-10l10-22-26 8-12 10H2z" fill="#f1f3f5" stroke="#5c7cfa" stroke-width="4" stroke-linejoin="round"/>'],
    pin: [60, 80, '<path d="M30 78C6 46 2 38 4 26a26 26 0 0152 0c2 12-2 20-26 52z" fill="#fa5252"/><circle cx="30" cy="28" r="10" fill="#fff"/>'],
    star: [90, 86, '<path d="M45 4l12 27 29 3-22 20 7 29-26-15-26 15 7-29L4 34l29-3z" fill="#ffd43b" stroke="#f08c00" stroke-width="4" stroke-linejoin="round"/>'],
    paw: [80, 74, '<ellipse cx="40" cy="50" rx="21" ry="18" fill="#5c4033"/><ellipse cx="13" cy="32" rx="9" ry="12" fill="#5c4033"/><ellipse cx="31" cy="15" rx="9" ry="13" fill="#5c4033"/><ellipse cx="51" cy="15" rx="9" ry="13" fill="#5c4033"/><ellipse cx="68" cy="32" rx="9" ry="12" fill="#5c4033"/>'],
  };
  const word = (text, bg, fg, w = text.length * 11 + 34) => [w, 46, `<rect x="2" y="2" width="${w - 4}" height="42" rx="21" fill="${bg}" stroke="#fff" stroke-width="4"/><text x="${w / 2}" y="30" text-anchor="middle" font-family="Avenir Next,Trebuchet MS,sans-serif" font-weight="800" font-size="19" fill="${fg}">${text}</text>`];
  const say = (text) => [130, 80, `<path d="M12 4h106q8 0 8 8v40q0 8-8 8H50L26 78l4-18H12q-8 0-8-8V12q0-8 8-8z" fill="#fff" stroke="#111" stroke-width="3"/><text x="65" y="39" text-anchor="middle" font-family="Avenir Next,Trebuchet MS,sans-serif" font-weight="800" font-size="18" fill="#111">${text}</text>`];
  Object.assign(ART, { say: say('five more'), boop: say('boop!'), best: word('best day', '#2b8a3e', '#fff'), good: word('good boy', '#e8590c', '#fff'), weekend: word('weekend', '#5f3dc4', '#fff'), wow: word('WOW', '#ffd43b', '#111') });
  const markup = (k) => svg(...ART[k]);

  // n: its name, at: [x, y, width] from between the eyes, in eye distances.
  const S = (n, at, w = 0.2) => ({ n, at, w });
  window.STICKERS = {
    Face: { shades: S('Shades', [0, 0.05, 2.5]), googly: S('Googly', [0, 0, 2.1]), hearteyes: S('Heart eyes', [0, 0, 2.2]), ovals: S('Oval shades', [0, 0.05, 2.7]), monocle: S('Monocle', [0.55, 0.2, 1.1]), tash: S('Moustache', [0.1, 1, 1.9]), rednose: S('Red nose', [0, 0.7, 0.7]), whiskers: S('Whiskers', [0, 0.75, 3]) },
    Hats: { party: S('Party hat', [-0.35, -2.15, 1.7]), crown: S('Crown', [-0.2, -1.6, 2]), cowboy: S('Cowboy', [-0.1, -1.7, 3.4]), santa: S('Santa', [0.1, -1.7, 2.8]), flowers: S('Flowers', [-0.1, -1.4, 3.2]), bow: S('Bow', [0.8, -1.5, 1.3]) },
    Words: { say: S('five more', [2.8, -2, 2.8], 0.32), boop: S('boop!', [2.8, -2, 2.8], 0.32), best: S('best day', null, 0.34), good: S('good boy', null, 0.34), weekend: S('weekend', null, 0.34), wow: S('WOW', null, 0.24) },
    Seasons: { flake: S('Snow'), blossom: S('Blossom'), sun: S('Sun'), leaf: S('Leaf'), pumpkin: S('Pumpkin') },
    More: { heart: S('Heart'), doodle: S('Drawn heart'), sparkheart: S('Sparkling heart'), daisy: S('Yellow flower', null, 0.12), smiley: S('Smiley', null, 0.12), star: S('Star'), paw: S('Paw'), plane: S('Plane'), pin: S('Pin'), butterfly: S('Butterfly') },
  };
  window.stickerArt = (k) => (ART[k] ? markup(k) : '');

  // Spots over a face, clear of the eyes and mouth: x, y, size.
  const SPOTS = [[0, -1.4, 1], [-0.62, -1.12, 0.95], [0.52, -1.05, 1], [-0.1, -0.68, 1.1], [0.98, -0.62, 0.9], [-1.02, -0.72, 0.8], [-0.04, 0.36, 1.05], [-0.72, 0.5, 1], [0.66, 0.62, 1.1], [1.06, 0.2, 0.9], [-1.1, 0.05, 0.85], [-0.98, 0.95, 0.8], [0.98, 0.95, 0.85], [-0.6, 1.38, 0.9], [0.52, 1.45, 0.9], [0, 1.85, 1.05]];
  const blush = (c, x, y, d) => {
    c.save(); c.globalCompositeOperation = 'soft-light';
    for (const k of [-0.78, 0.78]) { const g = c.createRadialGradient(x + k * d, y + 0.62 * d, 0, x + k * d, y + 0.62 * d, d * 0.62); g.addColorStop(0, '#ff4a6298'); g.addColorStop(1, '#ff5a6e00'); c.fillStyle = g; c.fillRect(x + (k - 0.7) * d, y - 0.1 * d, d * 1.4, d * 1.4); }
    c.restore(); c.fillStyle = '#7a3b2470'; for (let i = 0; i < 26; i++) { c.beginPath(); c.arc(x + (rnd(i, 7) - 0.5) * d * 2, y + d * (0.4 + rnd(i, 8) * 0.42), Math.max(0.5, d * 0.018), 0, 7); c.fill(); }
  };
  // Sun through a blind: soft because it is drawn tiny and stretched.
  const blinds = (() => { const c = document.createElement('canvas'), w = c.width = 90, h = c.height = 120, x = c.getContext('2d'); x.fillStyle = '#ff9d62'; x.rotate(-0.015); for (let y = -4; y < h + 6; y += 9.4) { x.fillRect(5, y, 10.5, 5.6); x.save(); x.transform(1, -0.035, 0, 1, 0, 1.6); x.fillRect(33, y, 26, 5.4); x.fillRect(60.5, y, 40, 5.4); x.restore(); } return c; })();
  const scratches = (c, w, h) => { c.lineCap = 'round'; for (let i = 0; i < 26; i++) { const x = rnd(i, 11) * w, y = rnd(i, 12) * h, l = w * (0.004 + rnd(i, 13) ** 3 * 0.035), a = rnd(i, 14) * 6.3; c.strokeStyle = `rgba(255,250,240,${0.45 + rnd(i, 15) * 0.5})`; c.lineWidth = w * (0.0012 + rnd(i, 16) * 0.0018); c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + Math.cos(a + 0.6) * l * 0.6, y + Math.sin(a + 0.6) * l * 0.6, x + Math.cos(a) * l, y + Math.sin(a) * l); c.stroke(); } };

  // Lenses: tone is a mood for the whole photo, on top of the sliders; over is drawn on it. Parts sit at [art, x, y, width, turn], fall and fly are what moves, warp bends the photo itself.
  const LENS = {
    cat: ['Cat', { parts: [['catears', 0, -1.55, 3.3], ['whiskers', 0, 0.75, 3]] }],
    bunny: ['Bunny', { parts: [['bunnyears', 0, -2.3, 2.6], ['bunnynose', 0, 0.95, 1.5]] }],
    flowers: ['Flower crown', { parts: [['flowers', 0, -1.35, 3.6]], fall: ['blossom', 9] }],
    hearts: ['Heart eyes', { parts: [['hearteyes', 0, 0, 2.3]], rise: ['heart', 8] }],
    bigeyes: ['Big eyes', { warp: 1 }],
    tiny: ['Tiny face', { warp: 2 }],
    mouth: ['Big mouth', { warp: 3 }],
    santa: ['Santa', { parts: [['santa', 0.15, -1.75, 3.1]], fall: ['flake', 12] }],
    reindeer: ['Reindeer', { parts: [['antlers', 0, -1.9, 3.8], ['rednose', 0, 0.75, 0.75]], fall: ['flake', 10] }],
    space: ['Astronaut', { parts: [['helmet', 0, 0.3, 5]], twinkle: ['star', 9] }],
    sleepy: ['Sleepy', { parts: [['nightcap', 0.25, -1.75, 3]], zs: true }],
    rainbow: ['Rainbow', { warp: 3, parts: [['rainbow', 0.05, 2.9, 1.1]] }],
    butterflies: ['Butterflies', { orbit: ['butterfly', 6] }],
    softheart: ['Soft heart', { tone: { saturation: -34, fade: 34, contrast: -8, exposure: -12, warmth: 5, grain: 34, sharpness: -30 }, over: (c, w, h, x, y, d, put) => { const s = Math.min(w, h) * 0.15; put('doodle', x, Math.max(h * 0.3, Math.min(h * 0.86, y + d * 3)), s); } }],
    freckles: ['Flower freckles', { tone: { warmth: 12, fade: 26, saturation: -6, exposure: 5, tint: 8 }, spots: 'daisy', blush: true }],
    blinds: ['Golden blinds', { tone: { exposure: -18, saturation: -12, contrast: 6, fade: 8 }, blush: true, over: (c, w, h) => { c.imageSmoothingQuality = 'high'; const k = Math.max(w / 90, h / 120); for (const [how, a] of [['overlay', 0.85], ['screen', 0.3]]) { c.globalCompositeOperation = how; c.globalAlpha = a; c.drawImage(blinds, 0, 0, w, 120 * k * (w / (90 * k))); if (120 * w / 90 < h) c.drawImage(blinds, 0, 120 * w / 90, w, 120 * w / 90); } } }],
    smileys: ['Smiley film', { tone: { warmth: 14, fade: 38, saturation: -20, contrast: -6, grain: 38, sharpness: -30 }, spots: 'smiley', blush: true, over: (c, w, h) => scratches(c, w, h) }],
    halo: ['Heart halo', { tone: { warmth: 10, tint: 6, fade: 22, saturation: -8, grain: 34 }, blush: true, parts: [['sparkheart', -0.8, -2.05, 0.72, -0.25], ['sparkheart', 0, -2.3, 0.42], ['sparkheart', 0.75, -2.05, 0.7, 0.2], ['sparkheart', -1.35, -1.35, 0.85, -0.35], ['sparkheart', -0.1, -1.45, 0.92, 0.08], ['sparkheart', 1.05, -1.25, 0.9, 0.3], ['sparkheart', 1.75, -1.5, 0.5, 0.35]] }],
    retro: ['Retro shades', { tone: { exposure: 14, warmth: 12, vibrance: 24, fade: 14, contrast: -6 }, parts: [['ovals', 0, 0.1, 2.75, 0.06], ['hpurple', -1.25, -1.1, 0.75, -0.1], ['hpurple', -0.7, -1.65, 0.5, 0.15], ['hred', 0.02, -1.4, 0.72], ['hyellow', 0.45, -2, 0.46, 0.2], ['hpink', -0.6, -1.05, 0.3], ['hred', -0.38, -1.25, 0.26, -0.3], ['hpink', 0.42, -1.05, 0.34, 0.2], ['hgreen', 1.05, -1.2, 0.42, 0.25], ['hpink', 1.45, -1.1, 0.24, 0.4], ['hyellow', 0.82, -0.62, 0.48, 0.3], ['hgreen', 1.25, -0.68, 0.36, 0.1]] }],
    clock: ['Time stamp', { tone: { exposure: -14, warmth: 14, saturation: -22, contrast: -4, fade: 16 }, over: (c, w, h, x, y, d, put, time) => { const s = Math.min(w, h) * 0.1; c.font = `600 ${s}px "Avenir Next Condensed","Roboto Condensed","Arial Narrow",sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.shadowColor = '#0006'; c.shadowBlur = s * 0.2; c.fillStyle = '#fff'; c.fillText(Lens.stamp || '22:49', x, Math.max(h * 0.3, Math.min(h * 0.86, y + d * 3))); } }],
    wide: ['Wide grin', { warp: 4, tone: { exposure: 16, fade: 12, saturation: -10 } }],
  };
  const pics = {}, jobs = Object.keys(ART).map((k) => new Promise((ok) => { const im = pics[k] = new Image(); im.onload = im.onerror = ok; im.src = 'data:image/svg+xml,' + encodeURIComponent(markup(k)); }));
  const rnd = (i, k) => { const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5; return v - Math.floor(v); };
  window.Lens = {
    LIST: ['none', 'freckles', 'blinds', 'softheart', 'smileys', 'halo', 'retro', 'clock', 'wide', ...Object.keys(LENS)].filter((k, i, l) => l.indexOf(k) === i), name: (k) => LENS[k]?.[0] || 'None', tone: (k) => LENS[k]?.[1].tone || {}, warp: (k) => LENS[k]?.[1].warp || 0,
    moves: (k) => { const l = LENS[k]?.[1] || {}; return !!(l.fall || l.rise || l.twinkle || l.zs || l.orbit); },
    ready: Promise.all(jobs),
    // x, y: between the eyes, d: how far apart they are, in pixels of the canvas.
    draw: (c, w, h, id, x, y, d, time) => {
      const l = LENS[id]?.[1]; if (!l) return;
      const put = (k, px, py, wide, turn = 0, alpha = 1, sx = 1) => { const [aw, ah] = ART[k], hi = wide * ah / aw; c.save(); c.globalAlpha = alpha; c.translate(px, py); c.rotate(turn); c.scale(sx, 1); c.drawImage(pics[k], -wide / 2, -hi / 2, wide, hi); c.restore(); };
      const many = (n, f) => { for (let i = 0; i < n; i++) f(i, (time * (0.10 + rnd(i, 3) * 0.08) + rnd(i, 1)) % 1); };
      const u = Math.max(d * 0.5, w * 0.03);
      if (l.orbit) many(l.orbit[1], (i) => { const a = time * 0.7 + i * 6.283 / l.orbit[1], back = Math.sin(a) < 0; if (back) put(l.orbit[0], x + Math.cos(a) * d * 2.5, y - d * 0.9 + Math.sin(a) * d * 0.7 + Math.sin(time * 2 + i) * d * 0.2, d * 0.7, Math.cos(a) * 0.3, 0.85, 0.55 + 0.45 * Math.abs(Math.sin(time * 7 + i))); });
      if (l.blush) { c.save(); blush(c, x, y, d); c.restore(); }
      // Spots shrink towards the side of the face, as if they were painted on it.
      let spot = l.spots;
      if (spot === 'smiley') { const r = Math.max(2, Math.round(d)), q = c.getImageData(Math.max(0, Math.min(w - r, Math.round(x - r / 2))), Math.max(0, Math.min(h - r, Math.round(y))), r, r).data; let n = 0; for (let i = 1; i < q.length; i += 4) n += q[i]; if (n / (q.length / 4) < 74) spot = 'smileylight'; }
      if (spot) SPOTS.forEach(([a, b, k], i) => { const wide = Math.sqrt(Math.max(0.12, 1 - (a / 1.25) ** 2)); c.save(); c.translate(x + a * d, y + b * d); c.scale(wide, 1); put(spot, 0, 0, d * 0.36 * k, (rnd(i, 9) - 0.5) * 0.9); c.restore(); });
      if (l.over) { c.save(); l.over(c, w, h, x, y, d, put, time); c.restore(); }
      (l.parts || []).forEach(([k, px, py, wide, turn = 0]) => put(k, x + px * d, y + py * d, wide * d, turn));
      if (l.fall) many(l.fall[1], (i, t) => put(l.fall[0], (rnd(i, 2) + Math.sin(time + i) * 0.03) * w, (t * 1.2 - 0.1) * h, u * (0.7 + rnd(i, 4) * 0.7), time * (rnd(i, 5) - 0.5), 0.95));
      if (l.rise) many(l.rise[1], (i, t) => put(l.rise[0], x + (rnd(i, 2) - 0.5) * d * 4.5 + Math.sin(time * 1.5 + i) * d * 0.2, y - d * 0.3 - t * d * 3.6, u * (0.6 + rnd(i, 4) * 0.7), Math.sin(time + i) * 0.3, Math.min(1, (1 - t) * 2)));
      if (l.twinkle) many(l.twinkle[1], (i) => put(l.twinkle[0], rnd(i, 2) * w, rnd(i, 6) * h * 0.75, u * (0.4 + rnd(i, 4) * 0.5), i, 0.35 + 0.65 * Math.abs(Math.sin(time * 1.6 + i * 2))));
      if (l.zs) many(4, (i, t) => { c.save(); c.globalAlpha = Math.min(1, (1 - t) * 2, t * 6); c.fillStyle = '#fff'; c.strokeStyle = '#1c2b5a'; c.lineWidth = d * 0.09; c.font = `900 ${d * (0.5 + t * 0.8)}px "Avenir Next","Trebuchet MS",sans-serif`; c.translate(x + d * (1.3 + t * 1.4), y - d * (0.9 + t * 2)); c.rotate(-0.2); c.strokeText('z', 0, 0); c.fillText('z', 0, 0); c.restore(); });
      if (l.orbit) many(l.orbit[1], (i) => { const a = time * 0.7 + i * 6.283 / l.orbit[1]; if (Math.sin(a) >= 0) put(l.orbit[0], x + Math.cos(a) * d * 2.5, y - d * 0.9 + Math.sin(a) * d * 0.7 + Math.sin(time * 2 + i) * d * 0.2, d * 0.85, Math.cos(a) * 0.3, 1, 0.55 + 0.45 * Math.abs(Math.sin(time * 7 + i))); });
    },
  };

  // Guides over the crop. turn mirrors the lopsided ones.
  const lines = (c, w, h, list) => list.forEach(([a, b, x, y]) => { c.moveTo(a * w, b * h); c.lineTo(x * w, y * h); });
  const both = (at) => at.flatMap((v) => [[v, 0, v, 1], [0, v, 1, v]]);
  window.GRIDS = {
    thirds: ['Thirds', (c, w, h) => lines(c, w, h, both([1 / 3, 2 / 3]))],
    golden: ['Golden ratio', (c, w, h) => lines(c, w, h, both([0.382, 0.618]))],
    squares: ['Squares', (c, w, h) => { const s = Math.max(w, h) / 12; for (let x = (w / 2) % s; x < w; x += s) lines(c, 1, 1, [[x, 0, x, h]]); for (let y = (h / 2) % s; y < h; y += s) lines(c, 1, 1, [[0, y, w, y]]); }],
    center: ['Center', (c, w, h) => lines(c, w, h, both([0.5]))],
    diagonal: ['Diagonals', (c, w, h) => lines(c, w, h, [[0, 0, 1, 1], [1, 0, 0, 1], [0.5, 0, 0, 0.5], [0.5, 0, 1, 0.5], [0, 0.5, 0.5, 1], [1, 0.5, 0.5, 1]])],
    triangle: ['Triangles', (c, w, h) => { const k = w * w / (w * w + h * h); lines(c, w, h, [[0, 1, 1, 0], [0, 0, 1 - k, k], [1, 1, k, 1 - k]]); }],
    spiral: ['Spiral', (c, w, h) => { let x = 0, y = 0, a = w, b = h; const f = 0.618, g = 0.382, P = Math.PI; for (let i = 0; i < 8; i++) { const d = i % 4; if (d === 0) { c.ellipse(x + a * f, y + b, a * f, b, 0, P, P * 1.5); x += a * f; a *= g; } else if (d === 1) { c.ellipse(x, y + b * f, a, b * f, 0, P * 1.5, P * 2); y += b * f; b *= g; } else if (d === 2) { c.ellipse(x + a * g, y, a * f, b, 0, 0, P / 2); a *= g; } else { c.ellipse(x + a, y + b * g, a, b * f, 0, P / 2, P); b *= g; } } }],
    none: ['No grid', () => {}],
  };
  window.drawGrid = (canvas, kind, turn = 0) => {
    const c = canvas.getContext('2d'), w = canvas.width, h = canvas.height, k = w / (canvas.clientWidth || w);
    c.save(); if (turn & 1) { c.translate(w, 0); c.scale(-1, 1); } if (turn & 2) { c.translate(0, h); c.scale(1, -1); }
    for (const [style, wide] of [['#0006', 2.6], ['#fffb', 1.1]]) { c.beginPath(); GRIDS[kind][1](c, w, h); c.strokeStyle = style; c.lineWidth = wide * k; c.stroke(); }
    c.restore(); c.strokeStyle = '#fff'; c.lineWidth = 3 * k; c.strokeRect(0, 0, w, h);
  };

  // Histograms, from a small copy of the finished picture.
  const HUE = ['#ff5a5a', '#46d36a', '#5b8cff'];
  window.SCOPES = { rgb: 'Colors', luma: 'Brightness', parade: 'Side by side', wave: 'Waveform' };
  window.drawScope = (canvas, small, kind, on) => {
    const sw = small.width, sh = small.height, d = small.getContext('2d').getImageData(0, 0, sw, sh).data, W = canvas.width = 560, H = canvas.height = 200, g = canvas.getContext('2d'), B = 96;
    g.strokeStyle = '#ffffff1f'; g.lineWidth = 2; g.beginPath(); for (let i = 1; i < 4; i++) { if (kind === 'wave') { g.moveTo(0, H * i / 4); g.lineTo(W, H * i / 4); } else if (kind !== 'parade') { g.moveTo(W * i / 4, 0); g.lineTo(W * i / 4, H); } } g.stroke();
    const count = (get) => { const n = new Float32Array(B); for (let i = 0; i < d.length; i += 4) n[Math.min(B - 1, get(i) * B >> 8)]++; return n; };
    const area = (n, x, w, color) => { const m = [...n].sort((p, q) => q - p)[3] || 1; g.fillStyle = color; g.beginPath(); g.moveTo(x, H); n.forEach((v, i) => g.lineTo(x + i * w / (B - 1), H - Math.min(1, v / m) * (H - 14))); g.lineTo(x + w, H); g.fill(); };
    g.globalCompositeOperation = 'lighter';
    if (kind === 'luma') area(count((i) => on.reduce((s, y, k) => s + (y ? d[i + k] * [0.2126, 0.7152, 0.0722][k] : 0), 0)), 0, W, '#d5d8df');
    else if (kind === 'wave') { on.forEach((y, k) => { if (!y) return; g.fillStyle = ['#ff3c3c30', '#2fd05a30', '#4a7dff38'][k]; for (let i = 0; i < d.length; i += 4) { const p = i >> 2; g.fillRect(p % sw * W / sw, H - 4 - d[i + k] / 255 * (H - 8), W / sw + 0.5, 3); } }); }
    else { const shown = [0, 1, 2].filter((k) => on[k]); shown.forEach((k, j) => { const n = count((i) => d[i + k]); if (kind === 'parade') area(n, j * W / shown.length + 6, W / shown.length - 12, HUE[k]); else area(n, 0, W, ['#c43c3c', '#3a9a4c', '#3b62cf'][k]); }); }
    g.globalCompositeOperation = 'source-over';
  };

  // Presets: the sliders and the look, under a name. Kept in this browser. Files: Gallery's own, and Lightroom's .xmp.
  const KEEP = [...Engine.KEYS, 'look', 'lookAmt'], KEY = 'gallery-mock-presets';
  const pick = (s) => Object.fromEntries(KEEP.filter((k) => (k === 'look' ? s.look !== 'none' : k === 'lookAmt' ? s.look !== 'none' : s[k])).map((k) => [k, s[k]]));
  let list; try { list = JSON.parse(localStorage.getItem(KEY)); } catch { /* private window */ }
  list ||= [{ n: 'Cabin weekend', v: { warmth: 30, exposure: 6, shadows: 24, fade: 18, vibrance: 22, grain: 14 } }, { n: 'Clean and bright', v: { exposure: 16, highlights: -34, shadows: 30, vibrance: 24, sharpness: 22 } }, { n: 'Rainy street', v: { warmth: -24, contrast: 22, saturation: -30, vignette: 34, sharpness: 26 } }];
  const store = () => { try { localStorage.setItem(KEY, JSON.stringify(list)); } catch { /* private window */ } };
  const num = (v, a = 100) => Math.round(Math.max(-a, Math.min(a, v)));
  const fromXmp = (text) => {
    const at = (k) => { const m = text.match(new RegExp(`crs:${k}(?:="([^"]*)"|>([^<]*)<)`)); return m ? m[1] ?? m[2] : null; }, v = {}, n = (k) => parseFloat(at(k)) || 0;
    const set = (k, x) => { if (num(x)) v[k] = num((v[k] || 0) + x); };
    set('exposure', n('Exposure2012') / 1.6 * 100); set('contrast', n('Contrast2012') * 0.7); set('highlights', n('Highlights2012')); set('shadows', n('Shadows2012')); set('warmth', n('IncrementalTemperature')); set('tint', n('IncrementalTint')); set('saturation', n('Saturation')); set('vibrance', n('Vibrance')); set('sharpness', n('Sharpness') / 1.5); set('vignette', -n('PostCropVignetteAmount')); set('grain', n('GrainAmount'));
    if (at('ConvertToGrayscale') === 'True') v.saturation = -100;
    const known = /^(Exposure2012|Contrast2012|Highlights2012|Shadows2012|IncrementalTemperature|IncrementalTint|Saturation|Vibrance|Sharpness|PostCropVignetteAmount|GrainAmount|ConvertToGrayscale)$/;
    const other = [...new Set([...text.matchAll(/crs:(\w+)="([+-]?[\d.]+)"/g)].filter((m) => !known.test(m[1]) && parseFloat(m[2]) && !/Version|Radius|Detail|Midpoint|Feather|Roundness|Frequency|Size|UUID|Cluster|Split|Smoothness/.test(m[1])).map((m) => m[1]))];
    const name = text.match(/<crs:Name>[\s\S]*?<rdf:li[^>]*>([^<]+)</);
    return { n: name?.[1]?.trim(), v, missed: other.length };
  };
  window.Presets = {
    all: () => list, pick,
    clean: (v) => Object.fromEntries(KEEP.filter((k) => k in v).map((k) => [k, k === 'look' ? (Engine.LOOKS[v.look] ? v.look : 'none') : num(+v[k] || 0)])),
    add: (n, v) => { list = [{ n, v }, ...list]; store(); }, remove: (i) => { list = list.filter((_, j) => j !== i); store(); }, rename: (i, n) => { list[i].n = n; store(); },
    read: async (file) => {
      const text = await file.text(), base = file.name.replace(/\.[^.]+$/, '');
      if (/crs:/.test(text)) { const { n, v, missed } = fromXmp(text); if (!Object.keys(v).length) throw new Error('empty'); return { n: n || base, v, missed }; }
      const j = JSON.parse(text); if (j.type !== 'gallery-preset') throw new Error('not a preset'); return { n: String(j.name || base).slice(0, 40), v: Presets.clean(j.settings || {}), missed: 0 };
    },
    file: ({ n, v }) => new Blob([JSON.stringify({ type: 'gallery-preset', version: 1, name: n, settings: v }, null, 2)], { type: 'application/json' }),
  };
}

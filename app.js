{
  const root = document.documentElement, dev = $('#dev'), small = matchMedia('(max-width:760px)');
  let idea = IDEAS[0], variant, device = 'phone', stop;
  const seg = (el, items, on, pick) => { el.innerHTML = items.map(([k, l]) => `<button data-v="${k}" aria-pressed="${k === on}" class="${k === on ? 'on' : ''}">${l}</button>`).join(''); $$('button', el).forEach((b) => b.onclick = () => pick(b.dataset.v)); };
  const pick = (k) => { variant = k; if (!small.matches && idea.best) device = idea.best[k]; show(); };
  const show = () => {
    stop?.(); Music.stop(); const v = idea.variants.find((x) => x[0] === variant) || idea.variants[0]; variant = v[0];
    if (small.matches) device = 'phone';
    const d = dev.cloneNode(false); $('#dev').replaceWith(d); d.className = 'dev ' + device;
    $('#title').textContent = idea.title; $('#lead').textContent = idea.lead; $('#hint').innerHTML = `${v[2]} <button class="goFull">Fill the screen</button>`; $('#notes').innerHTML = idea.notes; showStatus($('#status'), idea, (k) => { pick(k); $('.intro').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); });
    $('#nav').innerHTML = IDEAS.map((i) => `<a href="#${i.id}" class="${i === idea ? 'on' : ''}">${i.title}</a>`).join('');
    const at = $('#nav .on'); at.parentNode.scrollLeft = at.offsetLeft - 60;
    seg($('#variants'), idea.variants, variant, pick);
    seg($('#devices'), [['phone', 'Phone'], ['web', 'Web']], device, (k) => { device = k; show(); });
    $('.goFull').onclick = () => { root.classList.add('full'); scrollTo(0, 0); show(); const x = document.createElement('button'); x.textContent = 'Exit'; x.className = 'pill'; x.style.cssText = 'position:fixed;left:50%;top:4px;translate:-50% 0;z-index:99;min-height:28px;padding:0 12px;font-size:13px;background:#0009;color:#fff'; x.onclick = () => { root.classList.remove('full'); x.remove(); show(); }; document.body.append(x); };
    stop = idea.mount(d, variant, device);
  };
  const route = () => { const i = IDEAS.find((x) => '#' + x.id === location.hash) || IDEAS[0]; if (i !== idea || !variant) { idea = i; variant = null; show(); } };
  addEventListener('hashchange', route); small.addEventListener('change', show);
  route();
}

{
const d = document, root = d.documentElement;
requestAnimationFrame(() => requestAnimationFrame(() => root.classList.add('ready')));

/* photos fade in over their own colour */
const fadeIn = i => { if (i.complete && i.naturalWidth) i.classList.add('in'); else i.addEventListener('load', () => i.classList.add('in'), { once: true }); };
d.querySelectorAll('.ph img').forEach(fadeIn);

/* reveal on scroll */
const rvObs = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add('on'); rvObs.unobserve(x.target); } }), { rootMargin: '0px 0px -8% 0px' });
d.querySelectorAll('.rv').forEach(el => rvObs.observe(el));

/* cursor label */
const cur = d.querySelector('.cur');
const fine = matchMedia('(hover:hover)').matches;
if (cur && fine) {
  d.addEventListener('pointermove', e => { cur.style.left = e.clientX + 'px'; cur.style.top = e.clientY + 'px'; });
  d.querySelectorAll('[data-cur]').forEach(el => {
    el.addEventListener('pointerenter', () => { cur.textContent = el.dataset.cur; cur.classList.add('on'); });
    el.addEventListener('pointerleave', () => cur.classList.remove('on'));
  });
}

/* Work submenu */
const dd = d.querySelector('.dd');
if (dd) {
  const sub = dd.querySelector('ul'), link = dd.querySelector('a');
  let shut = 0;
  sub.className = 'sub';
  d.querySelector('.hd').after(sub);
  const open = () => {
    clearTimeout(shut);
    const r = link.getBoundingClientRect();
    sub.style.left = r.left - 14 + 'px'; sub.style.top = r.bottom + 8 + 'px';
    sub.classList.add('open'); dd.classList.add('open');
  };
  const close = () => { sub.classList.remove('open'); dd.classList.remove('open'); };
  const later = () => { clearTimeout(shut); shut = setTimeout(close, 180); };
  [dd, sub].forEach(el => {
    el.addEventListener('pointerenter', open); el.addEventListener('pointerleave', later);
    el.addEventListener('focusin', e => { if (e.target.matches(':focus-visible')) open(); }); el.addEventListener('focusout', later);
  });
  link.addEventListener('keydown', e => { if (e.key === 'ArrowDown') { e.preventDefault(); open(); sub.querySelector('a').focus(); } });
  addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
}

/* work: filters + view */
const wk = d.querySelector('.wk');
if (wk) {
  const items = wk.querySelectorAll('[data-cat]');
  const h1 = wk.querySelector('h1'), whole = h1.textContent, lang = d.querySelector('.hd [hreflang]');
  const name = t => {
    if (h1.dataset.to === t || (!h1.dataset.to && h1.textContent === t)) return;
    h1.dataset.to = t; h1.classList.add('swap');
    setTimeout(() => { h1.textContent = h1.dataset.to; h1.classList.remove('swap'); }, 180);
  };
  const setF = f => {
    wk.dataset.now = f;
    name(f === 'all' ? whole : wk.querySelector('[data-f="' + f + '"]').firstChild.textContent);
    if (lang) lang.hash = f === 'all' ? '' : f;
    queueMicrotask(() => [...wk.querySelectorAll('.ix li:not(.hide) i')].forEach((n, i) => { n.textContent = String(i + 1).padStart(2, '0'); }));
    wk.querySelectorAll('[data-f]').forEach(b => b.setAttribute('aria-pressed', b.dataset.f === f));
    items.forEach(it => it.classList.toggle('hide', f !== 'all' && it.dataset.cat !== f));
    d.querySelectorAll('.sub a').forEach(a => a.classList.toggle('on', a.hash === '#' + f));
  };
  wk.querySelectorAll('[data-f]').forEach(b => b.addEventListener('click', () => { setF(b.dataset.f); try { history[location.hash ? 'replaceState' : 'pushState'](null, '', '#' + b.dataset.f); } catch (e) {} }));
  wk.querySelectorAll('tr[data-href]').forEach(tr => tr.addEventListener('click', () => { location.href = tr.dataset.href; }));
  const byHash = () => { const f = location.hash.slice(1) || 'all'; if (f === 'all' || wk.querySelector('[data-f="' + CSS.escape(f) + '"]')) setF(f); };
  byHash(); addEventListener('hashchange', byHash);
  d.querySelectorAll('.sub a').forEach(a => a.addEventListener('click', () => { setF(a.hash.slice(1)); a.blur(); }));
}

/* home: black for the night work, white once the daylight work comes up */
const dawn = d.querySelector('.sel a[href*="p-pagina-internacional"]');
if (dawn) {
  const turn = () => d.body.classList.toggle('lit', dawn.closest('.row').getBoundingClientRect().top < innerHeight * .72);
  addEventListener('scroll', turn, { passive: true }); addEventListener('resize', turn); turn();
}

/* home menu: see .hd.top in the stylesheet */
const heroEl = d.querySelector('.hero');
if (heroEl) {
  const hdr = d.querySelector('.hd');
  const onTop = () => hdr.classList.toggle('top', scrollY < 80);
  addEventListener('scroll', onTop, { passive: true }); onTop();
}

/* work index: the photo follows the name under the pointer and leafs through that project; on touch it moves down the list by itself */
const ix = d.querySelector('.ix');
if (ix) {
  const ol = ix.querySelector('ol'), box = ix.querySelector('figure div'), lis = [...ol.children];
  const dir = '/img/', made = new Map();
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let cur = null, k = 0, timer = 0;
  const photo = p => {
    if (!made.has(p)) {
      const [n, w] = p.split(':'), im = new Image();
      im.alt = '';
      if (w) { im.sizes = '(max-width:720px) 92vw, 46vw'; im.srcset = dir + n + '.jpg 800w, ' + dir + n + '-l.jpg ' + w + 'w'; }
      im.src = dir + n + '.jpg';
      box.append(im); made.set(p, im);
    }
    return made.get(p);
  };
  const at = n => { const set = cur.dataset.p.split(' '); return photo(set[n % set.length]); };
  const paint = () => {
    const im = at(k), put = () => { if (at(k) === im) made.forEach(x => x.classList.toggle('on', x === im)); };
    im.decode().then(put, put);
    at(k + 1);
  };
  const pick = li => { cur = li; k = 0; lis.forEach(x => x.classList.toggle('on', x === li)); paint(); };
  const seen = () => lis.filter(x => !x.classList.contains('hide'));
  const shown = () => ix.offsetParent !== null;
  const start = () => {
    if (!shown()) return;
    if (!cur || cur.classList.contains('hide')) pick(seen()[0]);
    if (fine) lis.forEach(li => photo(li.dataset.p.split(' ')[0]));
  };
  wk.addEventListener('click', e => { if (e.target.closest('[data-f]')) start(); });
  d.querySelectorAll('.sub a').forEach(a => a.addEventListener('click', start));
  addEventListener('hashchange', start);
  if (fine) {
    const off = () => { clearInterval(timer); ol.classList.remove('live'); };
    lis.forEach(li => {
      const on = () => { clearInterval(timer); ol.classList.add('live'); if (cur !== li) pick(li); if (!calm) timer = setInterval(() => { k++; paint(); }, 1300); };
      li.addEventListener('pointerenter', on); li.addEventListener('focusin', on);
    });
    ol.addEventListener('pointerleave', off); ol.addEventListener('focusout', off);
  } else if (!calm) {
    ol.classList.add('live');
    setInterval(() => { if (shown() && !d.hidden && cur) { const v = seen(); pick(v[(v.indexOf(cur) + 1) % v.length]); } }, 2400);
  }
  start();
}

/* contact: writes the WhatsApp message as the fields change */
const form = d.querySelector('.con form');
if (form) {
  const send = form.querySelector('.send');
  const write = () => {
    const lines = [...form.querySelectorAll('[data-l]')].filter(f => f.value.trim()).map(f => f.dataset.l + ': ' + f.value.trim());
    send.href = 'https://wa.me/34690831998?text=' + encodeURIComponent([form.dataset.hi, ...lines].join('\n'));
  };
  ['input', 'change'].forEach(t => form.addEventListener(t, write));
  form.addEventListener('submit', e => { e.preventDefault(); send.click(); });
  write();
}

/* project: a strip that runs sideways, by wheel, drag, touch, arrow keys or the slider */
const pv = d.querySelector('.pv');
if (pv) {
  const st = pv.querySelector('.stage'), figs = [...st.querySelectorAll('figure')], bar = pv.querySelector('.sl input');
  const ct = pv.querySelector('.ct b'), next = pv.dataset.next, prev = pv.dataset.prev, thumbs = d.querySelector('.thumbs');
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const max = () => st.scrollWidth - st.clientWidth, mid = f => f.offsetLeft + f.offsetWidth / 2 - st.clientWidth / 2;
  let i = -1, pos = 0, goal = 0, raf = 0, last = 0;
  const halt = () => { cancelAnimationFrame(raf); raf = 0; };
  const step = t => {
    pos += (goal - pos) * (1 - Math.exp(-Math.min(50, Math.max(1, t - last)) / 110)); last = t;
    if (Math.abs(goal - pos) < .5) { pos = goal; raf = 0; } else raf = requestAnimationFrame(step);
    st.scrollLeft = pos;
  };
  const to = x => {
    goal = Math.max(0, Math.min(max(), x));
    if (calm || !fine) { st.scrollTo({ left: goal, behavior: calm ? 'auto' : 'smooth' }); return; }
    if (!raf) { pos = st.scrollLeft; last = performance.now(); raf = requestAnimationFrame(step); }
  };
  const mark = n => {
    if (n === i) return;
    i = n; ct.textContent = i + 1; bar.setAttribute('aria-valuetext', i + 1 + ' / ' + figs.length);
    figs.slice(Math.max(0, i - 1), i + 4).forEach(f => { f.firstChild.loading = 'eager'; });
    try { history.replaceState(null, '', i ? '#' + (i + 1) : location.pathname + location.search); } catch (e) {}
  };
  const sync = () => {
    const x = st.scrollLeft, m = max();
    let n = 0; figs.forEach((f, k) => { if (Math.abs(mid(f) - x) < Math.abs(mid(figs[n]) - x)) n = k; });
    mark(n);
    const p = m ? x / m : 0;
    if (!st.classList.contains('free')) bar.value = p * 1000;
    bar.style.setProperty('--p', p * 100 + '%');
  };
  const go = n => {
    if (n < 0) { location.href = prev; return; }
    if (n >= figs.length) { if (max() - st.scrollLeft > 8) to(max()); else location.href = next; return; }
    pv.classList.add('moved'); to(mid(figs[n]));
  };
  const jump = n => { halt(); st.classList.add('free'); st.scrollLeft = mid(figs[n]); st.classList.remove('free'); sync(); };
  const h = parseInt(location.hash.slice(1), 10), first = h >= 1 && h <= figs.length ? h - 1 : 0;
  jump(first);
  st.addEventListener('scroll', sync, { passive: true });
  addEventListener('resize', () => jump(i));
  /* on arrival the row slides in from the right, so it reads as a strip */
  if (!first && !calm) [...st.children].slice(0, 4).forEach((f, k) => f.animate([{ transform: 'translateX(' + (9 + k * 5) + 'vw)' }, { transform: 'none' }], { duration: 1300, easing: 'cubic-bezier(.2,.7,.1,1)' }));

  pv.addEventListener('wheel', e => {
    if (e.ctrlKey) return;
    pv.classList.add('moved');
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) { halt(); return; }
    e.preventDefault();
    to((raf ? goal : st.scrollLeft) + e.deltaY * (e.deltaMode === 1 ? 32 : e.deltaMode === 2 ? innerHeight : 1));
  }, { passive: false });

  let grab = null, slid = false;
  st.addEventListener('dragstart', e => e.preventDefault());
  st.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse' && !e.button) { halt(); grab = { x: e.clientX, s: st.scrollLeft, px: e.clientX, t: e.timeStamp, v: 0 }; slid = false; } });
  addEventListener('pointermove', e => {
    if (!grab) return;
    if (!slid && Math.abs(e.clientX - grab.x) < 5) return;
    slid = true; st.classList.add('drag'); pv.classList.add('moved');
    const dt = Math.max(1, e.timeStamp - grab.t);
    grab.v = grab.v * .6 + (e.clientX - grab.px) / dt * .4; grab.px = e.clientX; grab.t = e.timeStamp;
    st.scrollLeft = grab.s - (e.clientX - grab.x);
  });
  const drop = e => { if (!grab) return; const v = e.timeStamp - grab.t < 80 ? grab.v : 0; grab = null; st.classList.remove('drag'); if (slid && Math.abs(v) > .05) to(st.scrollLeft - v * 260); };
  addEventListener('pointerup', drop); addEventListener('pointercancel', drop);
  st.addEventListener('click', e => {
    if (slid) { e.preventDefault(); slid = false; return; }
    if (e.target.closest('.end')) return;
    const k = figs.indexOf(e.target.closest('figure'));
    if (k >= 0) go(k === i ? i + 1 : k); else go(i + (e.clientX < innerWidth / 2 ? -1 : 1));
  });

  bar.addEventListener('input', () => { halt(); pv.classList.add('moved'); st.classList.add('free'); st.scrollLeft = bar.value / 1000 * max(); });
  bar.addEventListener('change', () => { st.classList.remove('free'); sync(); });

  const openT = o => { thumbs.classList.toggle('open', o); thumbs.setAttribute('aria-hidden', !o); };
  d.querySelector('.tg').addEventListener('click', () => openT(true));
  thumbs.querySelector('.x').addEventListener('click', () => openT(false));
  thumbs.querySelectorAll('[data-i]').forEach(b => b.addEventListener('click', () => { jump(+b.dataset.i); openT(false); }));
  let aim = 0, aimT = 0;
  d.addEventListener('keydown', e => {
    if (e.key === 'Escape') { openT(false); return; }
    const s = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!s || e.altKey || e.metaKey || e.ctrlKey) return;
    e.preventDefault();
    aim = performance.now() - aimT < 500 ? Math.max(0, Math.min(figs.length - 1, aim + s)) : i + s; aimT = performance.now();
    go(aim);
  });
}
}

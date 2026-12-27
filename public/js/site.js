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

/* a row that runs sideways: eased scrolling and mouse drag, shared by the category pages and the projects */
const glide = (st, host) => {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, max = () => st.scrollWidth - st.clientWidth;
  let pos = 0, goal = 0, raf = 0, last = 0, grab = null, slid = false;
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
  const enter = list => { if (!calm) list.slice(0, 4).forEach((f, k) => f.animate([{ transform: 'translateX(' + (9 + k * 5) + 'vw)' }, { transform: 'none' }], { duration: 1300, easing: 'cubic-bezier(.2,.7,.1,1)' })); };
  st.addEventListener('dragstart', e => e.preventDefault());
  st.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse' && !e.button) { halt(); grab = { x: e.clientX, s: st.scrollLeft, px: e.clientX, t: e.timeStamp, v: 0 }; slid = false; } });
  addEventListener('pointermove', e => {
    if (!grab) return;
    if (!slid && Math.abs(e.clientX - grab.x) < 5) return;
    slid = true; st.classList.add('drag'); host.classList.add('moved');
    const dt = Math.max(1, e.timeStamp - grab.t);
    grab.v = grab.v * .6 + (e.clientX - grab.px) / dt * .4; grab.px = e.clientX; grab.t = e.timeStamp;
    st.scrollLeft = grab.s - (e.clientX - grab.x);
  });
  const drop = e => { if (!grab) return; const v = e.timeStamp - grab.t < 80 ? grab.v : 0; grab = null; st.classList.remove('drag'); if (slid && Math.abs(v) > .05) to(st.scrollLeft - v * 260); };
  addEventListener('pointerup', drop); addEventListener('pointercancel', drop);
  return { to, halt, max, enter, at: () => raf ? goal : st.scrollLeft, dragged: () => { const s = slid; slid = false; return s; }, px: e => e.deltaY * (e.deltaMode === 1 ? 32 : e.deltaMode === 2 ? innerHeight : 1) };
};

/* a category: the names stay on the left, every photograph runs beside them */
/* click a photograph to see it large, with arrows, keys or swipe to move, Esc or Cerrar to go back */
const LB = (() => {
  const en = d.documentElement.lang === 'en';
  const el = d.createElement('div'); el.className = 'lb'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-hidden', 'true');
  el.innerHTML = '<span class="n"></span><button class="x">' + (en ? 'Close' : 'Cerrar') + '</button><button class="pr" aria-label="' + (en ? 'Previous' : 'Anterior') + '"><span>←</span></button><figure><img alt=""><figcaption></figcaption></figure><button class="nx" aria-label="' + (en ? 'Next' : 'Siguiente') + '"><span>→</span></button>';
  d.body.appendChild(el);
  const img = el.querySelector('img'), cap = el.querySelector('figcaption'), num = el.querySelector('.n');
  let list = [], k = 0, label = () => '', done = null, back = null;
  const big = f => { const i = f.querySelector('img'), s = (i.getAttribute('srcset') || '').split(',').map(x => x.trim().split(/\s+/)[0]).filter(Boolean); return s[s.length - 1] || i.currentSrc || i.src; };
  const show = n => {
    k = (n + list.length) % list.length; const f = list[k], i = f.querySelector('img');
    img.src = i.currentSrc || i.src; img.alt = i.alt; const b = big(f); if (b !== img.src) { const p = new Image(); p.onload = () => { if (list[k] === f) img.src = b; }; p.src = b; }
    cap.textContent = label(f); num.textContent = (k + 1) + ' / ' + list.length;
    [k + 1, k - 1].forEach(j => { const g = list[(j + list.length) % list.length]; if (g) new Image().src = big(g); });
  };
  const close = () => { el.classList.remove('open'); el.setAttribute('aria-hidden', 'true'); d.documentElement.style.overflow = ''; if (done) done(k); if (back) back.focus({ preventScroll: true }); };
  const open = (figs, n, lab, cb) => { list = figs; label = lab || (() => ''); done = cb; back = d.activeElement; show(n); el.classList.add('open'); el.setAttribute('aria-hidden', 'false'); d.documentElement.style.overflow = 'hidden'; el.querySelector('.x').focus({ preventScroll: true }); };
  el.querySelector('.x').addEventListener('click', close);
  el.querySelector('.pr').addEventListener('click', () => show(k - 1));
  el.querySelector('.nx').addEventListener('click', () => show(k + 1));
  el.addEventListener('click', e => { if (e.target === el) close(); });
  addEventListener('keydown', e => {
    if (!el.classList.contains('open')) return;
    if (e.key === 'Escape') close(); else if (e.key === 'ArrowRight') show(k + 1); else if (e.key === 'ArrowLeft') show(k - 1); else return;
    e.preventDefault(); e.stopImmediatePropagation();
  }, true);
  let tx = 0, ty = 0;
  el.addEventListener('touchstart', e => { tx = e.touches[0].clientX; ty = e.touches[0].clientY; }, { passive: true });
  el.addEventListener('touchend', e => { const dx = e.changedTouches[0].clientX - tx, dy = e.changedTouches[0].clientY - ty; if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) show(k + (dx < 0 ? 1 : -1)); else if (dy > 90) close(); }, { passive: true });
  el.addEventListener('wheel', e => e.preventDefault(), { passive: false });
  return { open, on: () => el.classList.contains('open') };
})();

/* travel: every trip in a grid of columns, each photograph at its own shape; a click opens it large */
const vj = d.querySelector('.vj');
if (vj) {
  const list = [...vj.querySelectorAll('figure')];
  let cols = 0;
  const lay = () => {
    const n = innerWidth <= 720 ? 2 : 3; if (n === cols) return; cols = n;
    vj.style.setProperty('--c', n); vj.textContent = '';
    const cs = Array.from({ length: n }, () => vj.appendChild(Object.assign(d.createElement('div'), { className: 'col' }))), hs = cs.map(() => 0);
    list.forEach(f => { const j = hs.indexOf(Math.min(...hs)); cs[j].appendChild(f); hs[j] += 1 / (parseFloat(f.style.getPropertyValue('--r')) || 1) + .12; });
  };
  lay(); addEventListener('resize', lay);
  vj.addEventListener('click', e => { const f = e.target.closest('figure'); if (f) LB.open(list, list.indexOf(f), f => f.querySelector('figcaption').textContent); });
}

const gal = d.querySelector('.gal');
if (gal) {
  const all = [...gal.querySelectorAll('figure')], lis = [...wk.querySelectorAll('.ix li')], bar = wk.querySelector('.inf input');
  const info = wk.querySelector('.inf p'), ct = wk.querySelector('.inf .ct'), g = glide(gal, wk);
  let figs = [], i = -1, now = '', restT = 0;
  const pad = () => parseFloat(getComputedStyle(gal).paddingLeft), x = f => f.offsetLeft - pad();
  let pj = '';
  const mark = (n, p = figs[n].dataset.in) => {
    if (n === i && p === pj) return;
    i = n; pj = p; const set = figs.filter(f => f.dataset.in === p);
    ct.textContent = Math.max(1, set.indexOf(figs[n]) + 1) + ' / ' + set.length;
    figs.forEach(f => { f.classList.toggle('lead', f.classList.contains('first') && f.dataset.in === p); f.classList.toggle('act', f.dataset.in === p); });
    lis.forEach(l => { const a = l.firstChild, on = a.getAttribute('href') === p; l.classList.toggle('on', on); if (on) { a.setAttribute('aria-current', 'true'); info.textContent = a.querySelector('span').textContent; } else a.removeAttribute('aria-current'); });
    bar.setAttribute('aria-valuetext', lis.find(l => l.classList.contains('on')).querySelector('b').textContent + ', ' + ct.textContent);
    figs.slice(Math.max(0, n - 1), n + 5).forEach(f => { f.firstChild.loading = 'eager'; });
  };
  const sync = () => {
    if (!figs.length || !gal.clientWidth) return;
    const s = gal.scrollLeft, m = g.max(), p = m > 0 ? Math.min(1, s / m) : 0;
    let n = 0;
    if (p > .995) n = figs.length - 1;
    else if (gal.clientWidth < figs[0].offsetWidth * 1.7) figs.forEach((f, k) => { if (Math.abs(x(f) - s) < Math.abs(x(figs[n]) - s)) n = k; });
    else figs.forEach((f, k) => { if (x(f) <= s + 8) n = k; });
    /* the project changes as soon as its first photograph reaches the middle of the row */
    let pr = figs[n].dataset.in;
    if (p > .995) pr = figs[figs.length - 1].dataset.in;
    else figs.forEach(f => { if (f.classList.contains('first') && x(f) <= s + gal.clientWidth * .5) pr = f.dataset.in; });
    mark(n, pr);
    if (!gal.classList.contains('free')) bar.value = p * 1000;
    bar.style.setProperty('--p', p * 100 + '%');
  };
  const go = n => { wk.classList.add('moved'); g.to(x(figs[Math.max(0, Math.min(figs.length - 1, n))])); };
  /* setF has already hidden the other categories */
  const open = () => {
    if (wk.dataset.now === now) return;
    now = wk.dataset.now; if (now === 'all') return;
    g.halt(); figs = all.filter(f => !f.classList.contains('hide')); i = -1; pj = ''; scrollTo(0, 0);
    /* a small title over the first photograph of each project: its number and name */
    const vis = lis.filter(l => !l.classList.contains('hide'));
    figs.forEach(f => { if (!f.classList.contains('first')) return; const l = vis.find(l => l.firstChild.getAttribute('href') === f.dataset.in); if (l) f.dataset.t = String(vis.indexOf(l) + 1).padStart(2, '0') + '\u2002' + l.querySelector('b').textContent; });
    gal.classList.add('free'); gal.scrollLeft = 0; gal.classList.remove('free'); sync(); g.enter(figs);
  };
  new MutationObserver(open).observe(wk, { attributes: true, attributeFilter: ['data-now'] });
  open();
  gal.addEventListener('scroll', sync, { passive: true });
  addEventListener('resize', () => { if (i >= 0 && now !== 'all') { g.halt(); gal.scrollLeft = Math.min(gal.scrollLeft, g.max()); sync(); } });
  lis.forEach(l => l.firstChild.addEventListener('click', e => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault(); go(figs.findIndex(f => f.dataset.in === l.firstChild.getAttribute('href')));
  }));
  gal.addEventListener('click', e => {
    if (g.dragged()) return;
    const k = figs.indexOf(e.target.closest('figure')); if (k < 0) return;
    const name = f => { const c = f.querySelector('figcaption'); if (c) return c.textContent; const l = lis.find(l => l.firstChild.getAttribute('href') === f.dataset.in); return l ? l.querySelector('b').textContent : ''; };
    LB.open(figs, k, name, n => { if (n !== k) go(n); });
  });
  /* where the strip rests between projects: the next one waiting, faded, on the right */
  let holdT = -1e9;
  const stops = () => { const w = gal.clientWidth - pad(), v = figs.filter((f, k) => k && f.classList.contains('first')).map(f => x(f) - w * .55); return v; };
  /* the wheel moves the photographs; past the last one, after a pause, it moves the page */
  addEventListener('wheel', e => {
    if (LB.on() || !figs.length) return;
    if (now === 'all' || e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) { if (e.deltaX) { g.halt(); wk.classList.add('moved'); } return; }
    const y = g.px(e), end = y > 0 ? g.at() >= g.max() - 1 : g.at() <= 1;
    if (scrollY > 1 || (end && (y < 0 || e.timeStamp - restT > 260))) return;
    e.preventDefault(); restT = e.timeStamp;
    /* a short pause where one project ends and the next begins */
    if (e.timeStamp - holdT < 650) return;
    if (!end) {
      const cur = g.at(); let t = cur + y;
      for (const v of stops()) if (y > 0 ? cur < v - 1 && t >= v : cur > v + 1 && t <= v) { t = v; holdT = e.timeStamp; break; }
      wk.classList.add('moved'); g.to(t);
    }
  }, { passive: false });
  bar.addEventListener('input', () => { g.halt(); wk.classList.add('moved'); gal.classList.add('free'); gal.scrollLeft = bar.value / 1000 * g.max(); });
  bar.addEventListener('change', () => { gal.classList.remove('free'); sync(); });
  d.addEventListener('keydown', e => {
    const s = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!s || now === 'all' || !figs.length || e.altKey || e.metaKey || e.ctrlKey) return;
    e.preventDefault();
    const s0 = g.at(); let k = 0; figs.forEach((f, n) => { if (x(f) <= s0 + 2) k = n; });
    go(s > 0 ? k + 1 : x(figs[k]) < s0 - 2 ? k : k - 1);
  });
}

/* project: a strip that runs sideways, by wheel, drag, touch, arrow keys or the slider */
const pv = d.querySelector('.pv');
if (pv) {
  const st = pv.querySelector('.stage'), figs = [...st.querySelectorAll('figure')], bar = pv.querySelector('.sl input');
  const ct = pv.querySelector('.ct b'), next = pv.dataset.next, prev = pv.dataset.prev, thumbs = d.querySelector('.thumbs');
  const { to, halt, max, enter, at, dragged, px } = glide(st, pv), mid = f => f.offsetLeft + f.offsetWidth / 2 - st.clientWidth / 2;
  let i = -1;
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
  if (!first) enter([...st.children]);

  pv.addEventListener('wheel', e => {
    if (e.ctrlKey) return;
    pv.classList.add('moved');
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) { halt(); return; }
    e.preventDefault();
    to(at() + px(e));
  }, { passive: false });

  st.addEventListener('click', e => {
    if (dragged()) { e.preventDefault(); return; }
    if (e.target.closest('.end')) return;
    const k = figs.indexOf(e.target.closest('figure'));
    if (k >= 0) { const t = pv.querySelector('.bar h1'); LB.open(figs, k, f => { const c = f.querySelector('figcaption'); return c ? c.textContent : t ? t.textContent : ''; }, n => { if (n !== i) jump(n); }); }
    else go(i + (e.clientX < innerWidth / 2 ? -1 : 1));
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

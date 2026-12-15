// Arma la web estática (public/) y la vista previa en un solo archivo (preview/index.html).
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto';
import { site, projects, info, ui, cats } from '../src/data.mjs';
const ROOT = path.resolve(import.meta.dirname, '..');
const images = JSON.parse(fs.readFileSync(`${ROOT}/src/images.json`, 'utf8'));
const cssRaw = fs.readFileSync(`${ROOT}/src/style.css`, 'utf8');
const cssPreview = cssRaw.replaceAll('__FONTS__', 'fonts/'), css = cssRaw.replaceAll('__FONTS__', '/fonts/');
const js = fs.readFileSync(`${ROOT}/src/app.js`, 'utf8');
const ver = s => crypto.createHash('sha1').update(s).digest('hex').slice(0, 8);
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const FONTS = 'https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,100..900&family=Libre+Caslon+Text:ital,wght@0,400;0,700;1,400&display=swap';
const INTRO_JS = `try{if(sessionStorage.getItem('jp-int'))document.documentElement.classList.add('jp-noint');else sessionStorage.setItem('jp-int','1')}catch(e){}`;
const other = l => (l === 'es' ? 'en' : 'es');
const KIT = site.adobeKit ? `<link rel="preconnect" href="https://use.typekit.net" crossorigin><link rel="stylesheet" href="https://use.typekit.net/${site.adobeKit}.css">` : '';

function ctx(mode, lang) {
  const P = mode === 'preview';
  const H = key => P ? `#${lang}-${key}` : key === 'home' ? (lang === 'es' ? '/' : '/en/') : key === 'info' ? (lang === 'es' ? '/info/' : '/en/info/') : (lang === 'es' ? `/trabajo/${key}/` : `/en/work/${key}/`);
  const img = (slug, n, w) => (P ? '' : '/') + `img/${slug}/${n}-${P ? 1600 : w}.jpg`; // la vista previa usa solo la versión grande
  return { P, lang, H, img, t: o => o[lang] };
}
const imgOf = (slug, n) => images[slug].find(x => x.n === n);

function header(c, sec, altHref) {
  const cur = s => (!c.P && s === sec ? ' aria-current="page"' : '');
  return `<header class="jp-head" data-lang="${c.lang}"${c.P && c.lang !== 'es' ? ' hidden' : ''}><a class="jp-head-name" href="${c.H('home')}">${site.name}</a><nav class="jp-head-nav" aria-label="${c.lang === 'es' ? 'Principal' : 'Main'}"><a data-sec="work" href="${c.H('home')}"${cur('work')}>${c.t(site.nav.work)}</a><a data-sec="info" href="${c.H('info')}"${cur('info')}>${c.t(site.nav.info)}</a><a class="jp-head-lang" href="${altHref}" lang="${other(c.lang)}" hreflang="${other(c.lang)}">${other(c.lang).toUpperCase()}</a></nav></header>`;
}
const capLine = (c, p) => [c.lang === 'en' && p.clientEn ? p.clientEn : p.client, p.year].filter(Boolean).join(', ');
function card(c, p, cls) {
  return `<div class="jp-card ${cls || ''}" style="--jp-ink:${p.ink};--jp-bg:${p.bg}"><span class="jp-card-t">${esc(c.t(p.card))}</span><span class="jp-card-s">${c.t(ui.titleSeq)}</span></div>`;
}
function home(c) {
  const items = projects.map((p, i) => {
    const cv = p.cover && imgOf(p.slug, p.cover);
    const thumb = cv ? `<img class="jp-idx-thumb" src="${c.img(p.slug, p.cover, 800)}" width="${cv.w}" height="${cv.h}" loading="lazy" alt="">` : card(c, p, 'jp-idx-thumb');
    return `<li><a class="jp-idx-item" href="${c.H(p.slug)}" data-bg="${p.bg}" data-ink="${p.ink}">${esc(p.title)}<span class="jp-idx-role">${c.t(p.role)}</span>${thumb}</a></li>`;
  }).join('');
  const figs = projects.map((p, i) => {
    const cv = p.cover && imgOf(p.slug, p.cover), sc = p.second && imgOf(p.slug, p.second);
    const alt = `${c.t(ui.photoOf)} ${p.title}`;
    const main = cv ? `<img class="jp-stage-main" src="${c.img(p.slug, p.cover, 800)}" srcset="${c.img(p.slug, p.cover, 800)} 800w, ${c.img(p.slug, p.cover, 1600)} 1600w" sizes="38vw" width="${cv.w}" height="${cv.h}" alt="${esc(alt)}"${i ? ' loading="lazy"' : ' fetchpriority="high"'}>` : card(c, p);
    const sec = sc ? `<img class="jp-stage-sec" src="${c.img(p.slug, p.second, 800)}" width="${sc.w}" height="${sc.h}" alt="" loading="lazy">` : '';
    const cap = capLine(c, p);
    return `<figure class="jp-stage-fig${cv && cv.w > cv.h ? ' is-land' : ''}">${main}${sec}<figcaption class="jp-stage-cap"><em>${c.t(p.role)}</em>${cap ? `<br>${esc(cap)}` : ''}</figcaption></figure>`;
  }).join('');
  // tira: todas las fotos, agrupadas por categoría
  const order = Object.keys(cats); const sorted = [...projects].sort((x, y) => order.indexOf(x.cat) - order.indexOf(y.cat));
  const count = {}; let total = 0;
  for (const p of sorted) { const n = (images[p.slug] || []).length; count[p.cat] = (count[p.cat] || 0) + n; total += n; } // la placa de video no cuenta como foto
  let k = 0;
  const strip = sorted.map(p => {
    const at = `href="${c.H(p.slug)}" data-bg="${p.bg}" data-ink="${p.ink}" data-c="${esc(c.t(cats[p.cat]))}" data-n="${count[p.cat]}" data-t="${esc(p.title)}"`;
    const list = images[p.slug] || [];
    if (!list.length) { k++; return `<a class="jp-strip-item" ${at} aria-label="${esc(p.title)}">${card(c, p)}</a>`; }
    return list.map((im, j) => { k++;
      return `<a class="jp-strip-item" ${at}><img src="${c.img(p.slug, im.n, 800)}" srcset="${c.img(p.slug, im.n, 800)} 800w, ${c.img(p.slug, im.n, 1600)} 1600w" sizes="(max-width:820px) 86vw, ${Math.round(im.w / im.h * 100)}vh" width="${im.w}" height="${im.h}" alt="${esc(`${c.t(ui.photoOf)} ${p.title}, ${j + 1} / ${list.length}`)}"${k > 3 ? ' loading="lazy"' : ''}></a>`;
    }).join('');
  }).join('');
  return `<div class="jp-homewrap" data-mode="strip"><div class="jp-strip" tabindex="0" aria-label="${c.t(ui.stripLabel)}">${strip}</div>
<p class="jp-strip-label"><span class="jp-strip-cat"></span><sup class="jp-strip-n"></sup><span class="jp-strip-sub"><span class="jp-strip-t"></span><br>/${total} ${c.t(ui.photos)}</span></p>
<div class="jp-home"><ul class="jp-idx">${items}</ul><div class="jp-stage" aria-hidden="true">${figs}</div></div>
<h1 class="jp-home-foot">${c.t(site.tagline)}</h1>
<div class="jp-modes"><button type="button" data-m="strip" aria-pressed="true">${c.t(ui.modeStrip)}</button><button type="button" data-m="index" aria-pressed="false">${c.t(ui.modeIndex)}</button></div></div>`;
}
function rows(list) {
  const pat = [3, 2, 1]; let pi = 0, i = 0; const out = [];
  while (i < list.length) {
    const target = pat[pi++ % 3]; const row = []; let u = 0;
    while (i < list.length && u < target) { const cu = list[i].w > list[i].h ? 2 : 1; if (row.length && u + cu > 3) break; row.push(list[i]); u += cu; i++; }
    out.push(row);
  }
  return out;
}
function titleWidth(t) { const m = Math.max(...t.split(/\s+/).map(w => w.length)); return m <= 5 ? 125 : m <= 8 ? 108 : m <= 10 ? 84 : 66; }
function proj(c, p, idx) {
  const list = images[p.slug] || []; let solo = 0, k = 0;
  const rw = p.rows ? p.rows.map(r => r.map(n => imgOf(p.slug, n))) : rows(list);
  const gallery = rw.map(row => {
    const isSolo = row.length === 1 && row[0].h > row[0].w;
    const cls = isSolo ? ` is-solo ${['is-c', 'is-r', ''][solo++ % 3]}` : row.length === 2 ? ' is-pair' : '';
    return `<div class="jp-row${cls}">` + row.map(im => { k++;
      const alt = `${c.t(ui.photoOf)} ${p.title}, ${k} / ${list.length}`;
      return `<figure class="jp-cell" style="--jp-a:${(im.w / im.h).toFixed(4)}"><button type="button" aria-label="${esc(alt)}"><img src="${c.img(p.slug, im.n, 800)}" srcset="${c.img(p.slug, im.n, 800)} 800w, ${c.img(p.slug, im.n, 1600)} 1600w" sizes="(max-width:820px) 100vw, ${row.length === 1 ? (isSolo ? '46vw' : '100vw') : Math.round(100 / row.length) + 'vw'}" width="${im.w}" height="${im.h}" loading="lazy" alt="${esc(alt)}" data-full="${c.img(p.slug, im.n, 1600)}"></button></figure>`;
    }).join('') + '</div>';
  }).join('');
  const video = p.video ? `<div class="jp-video" style="--jp-ink:${p.ink};--jp-bg:${p.bg}"><span class="jp-video-t">${esc(p.card ? c.t(p.card) : p.videoTitle)}</span>${c.P
      ? `<a href="https://www.youtube.com/watch?v=${p.video}" target="_blank" rel="noopener">${c.t(ui.watch)}</a>`
      : `<iframe src="https://www.youtube-nocookie.com/embed/${p.video}" title="${esc(p.videoTitle)}" loading="lazy" allow="encrypted-media; picture-in-picture" allowfullscreen></iframe>`}</div>` : '';
  const dl = [[ui.client, c.lang === 'en' && p.clientEn ? p.clientEn : p.client], [ui.year, p.year], [ui.deliver, p.deliver && c.t(p.deliver)]].filter(x => x[1])
    .map(([k2, v]) => `<div><dt>${c.t(k2)}</dt><dd>${esc(v)}</dd></div>`).join('');
  const nx = projects[(idx + 1) % projects.length];
  return `<article class="jp-proj-in"><h1 class="jp-proj-title" style="--jp-tw:${titleWidth(p.title)}">${esc(p.title)}</h1>
<div class="jp-meta"><div class="jp-meta-role"><em>${c.t(p.role)}</em></div>${p.text ? `<p class="jp-meta-text">${esc(c.t(p.text))}</p>` : ''}${dl ? `<dl class="jp-meta-list">${dl}</dl>` : ''}</div>
${video}${gallery}
<a class="jp-next" href="${c.H(nx.slug)}"><small>${c.t(ui.next)}</small><span class="jp-next-t">${esc(nx.title)}</span></a>${footer(c)}</article>`;
}
function footer(c) {
  return `<footer class="jp-foot"><span>${site.name}, Madrid</span><a href="mailto:${site.email}">${site.email}</a><a href="${site.instagram}" target="_blank" rel="noopener">Instagram</a><a href="${c.H('home')}">${c.t(ui.allWork)}</a></footer>`;
}
function infoPage(c) {
  return `<div class="jp-info"><h1 class="jp-info-h1">${site.name}. ${c.t(site.tagline)}</h1>
${c.t(info.about).map(t => `<p class="jp-info-about">${esc(t)}</p>`).join('')}<p class="jp-info-scope">${c.t(info.scope)}</p>
<div class="jp-info-grid"><section class="jp-info-serv"><h2>${c.t(info.servicesTitle)}</h2><ul>${info.services.map(s => `<li><b>${c.t(s.n)}</b><span>${c.t(s.d)}</span></li>`).join('')}</ul><p>${c.t(info.servicesNote)}</p></section>
<div class="jp-info-side"><section><h2>${c.t(info.clientsTitle)}</h2><ul>${info.clients.map(x => `<li>${esc(x)}</li>`).join('')}</ul></section><section><h2>${c.t(info.studyTitle)}</h2><p>${c.t(info.study)}</p></section></div></div>
<section class="jp-contact"><h2>${c.t(info.contactTitle)}</h2><a class="jp-contact-mail" href="mailto:${site.email}">${site.email}</a><ul class="jp-contact-links"><li><a href="${site.instagram}" target="_blank" rel="noopener">Instagram</a></li><li><a href="${site.linkedin}" target="_blank" rel="noopener">LinkedIn</a></li><li><a href="${site.soundcloud}" target="_blank" rel="noopener">SoundCloud</a></li></ul></section>
${footer(c)}</div>`;
}
// todas las páginas: clave, tipo, sección, luz y contenido
function pages(c) {
  return [
    { key: 'home', kind: 'home', sec: 'work', bg: projects[0].bg, ink: projects[0].ink, body: home(c), cls: '',
      title: c.lang === 'es' ? 'Fotógrafa y directora de arte en Madrid | Julieta Palacio' : 'Photographer and art director in Madrid | Julieta Palacio',
      desc: c.lang === 'es' ? 'Portfolio de Julieta Palacio, fotógrafa y directora de arte en Madrid. Fotografía para marcas, locales y eventos.' : 'Portfolio of Julieta Palacio, photographer and art director based in Madrid. Photography for brands, venues and events.' },
    ...projects.map((p, i) => ({ key: p.slug, kind: 'proj', sec: 'work', bg: p.bg, ink: p.ink, body: proj(c, p, i), cls: 'jp-proj',
      title: `${p.title}. ${c.t(p.role)} | Julieta Palacio`, desc: p.text ? c.t(p.text).slice(0, 155) : `${p.title}. ${c.t(p.role)}${p.client ? '. ' + p.client : ''}. Julieta Palacio.` })),
    { key: 'info', kind: 'info', sec: 'info', bg: site.resting.bg, ink: site.resting.ink, body: infoPage(c), cls: '',
      title: c.lang === 'es' ? 'Info, encargos y contacto | Julieta Palacio' : 'Info, commissions and contact | Julieta Palacio',
      desc: c.lang === 'es' ? 'Julieta Palacio, fotógrafa y directora de arte en Madrid. Encargos para marcas, eventos e interiores, y contacto.' : 'Julieta Palacio, photographer and art director in Madrid. Commissions for brands, events and interiors, and contact.' },
  ];
}
const view = (c, pg, hidden) => `<main class="jp-view ${pg.cls}" id="${c.lang}-${pg.key}" data-kind="${pg.kind}" data-sec="${pg.sec}" data-lang="${c.lang}" data-alt="${other(c.lang)}-${pg.key}" data-bg="${pg.bg}" data-ink="${pg.ink}"${hidden ? ' hidden' : ''}>${pg.body}</main>`;
const intro = `<div class="jp-intro" aria-hidden="true"><span>${site.name}</span></div>`;

// ---- vista previa (un archivo) ----
{
  const es = ctx('preview', 'es'), en = ctx('preview', 'en');
  const html = `<!DOCTYPE html><html lang="es" data-jp-preview style="--jp-bg:${projects[0].bg};--jp-ink:${projects[0].ink}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="icon" href="data:,"><title>Julieta Palacio, web nueva (vista previa)</title><meta name="claude:search" content="Vista previa de la web nueva de Julieta Palacio, fotógrafa y directora de arte en Madrid. Portada con índice de nueve proyectos, páginas de proyecto con galería y visor, y página de info con encargos y contacto, en español e inglés. Portfolio de fotografía."><script>${INTRO_JS}</script><style>${cssPreview}</style></head><body>${intro}${header(es, '', '#en-home')}${header(en, '', '#es-home')}${pages(es).map(p => view(es, p, true)).join('')}${pages(en).map(p => view(en, p, true)).join('')}<script>${js}</script></body></html>`;
  fs.mkdirSync(`${ROOT}/preview`, { recursive: true }); fs.writeFileSync(`${ROOT}/preview/index.html`, html);
}
// ---- web estática ----
{
  const pub = `${ROOT}/public`; const vc = ver(css), vj = ver(js);
  fs.writeFileSync(`${pub}/style.css`, css); fs.writeFileSync(`${pub}/app.js`, js);
  const urls = [];
  for (const lang of ['es', 'en']) {
    const c = ctx('prod', lang), o = ctx('prod', other(lang));
    for (const pg of pages(c)) {
      const url = c.H(pg.key), alt = o.H(pg.key); urls.push(url);
      const esU = site.domain + (lang === 'es' ? url : alt), enU = site.domain + (lang === 'en' ? url : alt);
      const ld = pg.kind === 'home' ? `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'Person', name: site.name, jobTitle: c.t(site.tagline), url: site.domain + '/', email: site.email, address: { '@type': 'PostalAddress', addressLocality: 'Madrid', addressCountry: 'ES' }, sameAs: [site.instagram, site.linkedin] })}</script>` : '';
      const html = `<!DOCTYPE html><html lang="${lang}" style="--jp-bg:${pg.bg};--jp-ink:${pg.ink}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(pg.title)}</title><meta name="description" content="${esc(pg.desc)}"><link rel="canonical" href="${site.domain}${url}"><link rel="alternate" hreflang="es" href="${esU}"><link rel="alternate" hreflang="en" href="${enU}"><link rel="alternate" hreflang="x-default" href="${esU}"><meta property="og:type" content="website"><meta property="og:title" content="${esc(pg.title)}"><meta property="og:description" content="${esc(pg.desc)}"><meta property="og:url" content="${site.domain}${url}"><meta name="twitter:card" content="summary_large_image">${pg.kind === 'home' ? `<script>${INTRO_JS}</script>` : ''}<link rel="icon" href="/favicon.svg" type="image/svg+xml">${KIT || '<link rel="preload" href="/fonts/intertight.woff2" as="font" type="font/woff2" crossorigin>'}<link rel="stylesheet" href="/style.css?v=${vc}">${ld}</head><body>${pg.kind === 'home' ? intro : ''}${header(c, pg.sec, alt)}${view(c, pg, false)}<script src="/app.js?v=${vj}" defer></script></body></html>`;
      const dir = path.join(pub, url); fs.mkdirSync(dir, { recursive: true }); fs.writeFileSync(path.join(dir, 'index.html'), html);
    }
  }
  const today = new Date().toISOString().slice(0, 10);
  fs.writeFileSync(`${pub}/sitemap.xml`, `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map(u => `<url><loc>${site.domain}${u}</loc><lastmod>${today}</lastmod></url>`).join('')}</urlset>`);
  fs.writeFileSync(`${pub}/robots.txt`, `User-agent: *\nAllow: /\nSitemap: ${site.domain}/sitemap.xml\n`);
  console.log('paginas', urls.length);
}

// Julieta Palacio. Comportamiento: luz por proyecto, foco tipográfico, visor de fotos.
(function(){
  var doc=document, root=doc.documentElement;
  var $$=function(s,r){return Array.prototype.slice.call((r||doc).querySelectorAll(s))};
  var RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
  var MOB=matchMedia('(max-width:820px)');
  function light(bg,ink){root.style.setProperty('--jp-bg',bg);root.style.setProperty('--jp-ink',ink)}

  function initHome(v){
    var items=$$('.jp-idx-item',v), figs=$$('.jp-stage-fig',v), act=-1, last=0, t=null;
    function on(i){ if(i===act||!items[i])return; act=i;
      items.forEach(function(it,k){it.classList.toggle('is-on',k===i);it.style.setProperty('--jp-d',Math.abs(k-i))});
      figs.forEach(function(f,k){f.classList.toggle('is-on',k===i)});
      light(items[i].dataset.bg,items[i].dataset.ink) }
    items.forEach(function(it,i){
      it.addEventListener('mouseenter',function(){if(!MOB.matches){last=Date.now();on(i)}});
      it.addEventListener('focus',function(){last=Date.now();on(i)}) });
    if('IntersectionObserver' in window){
      var io=new IntersectionObserver(function(es){ if(!MOB.matches)return;
        es.forEach(function(e){if(e.isIntersecting)on(items.indexOf(e.target.querySelector('.jp-idx-item')))}) },{rootMargin:'-42% 0px -42% 0px'});
      $$('.jp-idx li',v).forEach(function(li){io.observe(li)}) }
    // tira
    var wrap=v.querySelector('.jp-homewrap'), strip=v.querySelector('.jp-strip'), its=$$('.jp-strip-item',v), cur=-1, raf=0, mode='strip';
    var catEl=v.querySelector('.jp-strip-cat'), nEl=v.querySelector('.jp-strip-n'), tEl=v.querySelector('.jp-strip-t');
    try{ if(sessionStorage.getItem('jp-mode')==='index')mode='index' }catch(e){}
    function setCur(i){ if(i===cur||!its[i])return; if(its[cur])its[cur].classList.remove('is-on'); cur=i; var el=its[i]; el.classList.add('is-on');
      catEl.textContent=el.dataset.c; nEl.textContent='( '+el.dataset.n+' )'; tEl.textContent=el.dataset.t; light(el.dataset.bg,el.dataset.ink) }
    function center(){ var mid=strip.scrollLeft+strip.clientWidth/2, best=0, bd=1e9;
      its.forEach(function(el,i){ var d=Math.abs(el.offsetLeft+el.offsetWidth/2-mid); if(d<bd){bd=d;best=i} }); setCur(best) }
    function go(el){ el.scrollIntoView({behavior:RM?'auto':'smooth',inline:'center',block:'nearest'}) }
    strip.addEventListener('scroll',function(){ if(!raf)raf=requestAnimationFrame(function(){raf=0;center()}) },{passive:true});
    strip.addEventListener('wheel',function(e){ if(Math.abs(e.deltaY)>Math.abs(e.deltaX)){ strip.scrollLeft+=e.deltaY; e.preventDefault() } },{passive:false});
    strip.addEventListener('click',function(e){ var a=e.target.closest('.jp-strip-item'); if(a&&its.indexOf(a)!==cur){ e.preventDefault(); go(a) } });
    doc.addEventListener('keydown',function(e){ if(v.hidden||mode!=='strip'||(lb&&lb.classList.contains('is-open')))return;
      if(e.key==='ArrowRight'||e.key==='ArrowLeft'){ var n=its[cur+(e.key==='ArrowRight'?1:-1)]; if(n){ go(n); e.preventDefault() } } });
    function setMode(m){ mode=m; wrap.dataset.mode=m; $$('.jp-modes button',v).forEach(function(b){b.setAttribute('aria-pressed',b.dataset.m===m?'true':'false')});
      try{sessionStorage.setItem('jp-mode',m)}catch(e){}
      if(m==='strip'){ var c=cur; cur=-1; if(c<0)center(); else setCur(c) } else { if(act<0)on(0); else {var a=act;act=-1;on(a)} } }
    $$('.jp-modes button',v).forEach(function(b){ b.addEventListener('click',function(){setMode(b.dataset.m)}) });
    addEventListener('resize',function(){ if(!v.hidden&&mode==='strip')center() });
    v.__show=function(){ setMode(mode);
      clearInterval(t); if(!RM) t=setInterval(function(){ if(mode!=='index'||v.hidden||MOB.matches||doc.hidden||Date.now()-last<7000)return; on((act+1)%items.length) },4200) };
    v.__hide=function(){clearInterval(t)};
  }
  function initProj(v){
    v.__show=function(){ light(v.dataset.bg,v.dataset.ink); v.classList.remove('is-in'); void v.offsetWidth;
      requestAnimationFrame(function(){requestAnimationFrame(function(){v.classList.add('is-in')})}) };
  }
  function initInfo(v){ v.__show=function(){light(v.dataset.bg,v.dataset.ink)} }

  // visor
  var lb=null, lbImgs=[], lbI=0;
  function lbBuild(){ lb=doc.createElement('div'); lb.className='jp-lb'; lb.setAttribute('role','dialog'); lb.setAttribute('aria-modal','true');
    var L=root.lang==='en'?{c:'Close',p:'Previous',n:'Next'}:{c:'Cerrar',p:'Anterior',n:'Siguiente'};
    lb.innerHTML='<div class="jp-lb-bar"><span class="jp-lb-count"></span><button type="button" class="jp-lb-close">'+L.c+'</button></div><button type="button" class="jp-lb-nav jp-lb-prev" aria-label="'+L.p+'"></button><button type="button" class="jp-lb-nav jp-lb-next" aria-label="'+L.n+'"></button><img alt="">';
    doc.body.appendChild(lb);
    lb.querySelector('.jp-lb-close').addEventListener('click',lbClose);
    lb.querySelector('.jp-lb-prev').addEventListener('click',function(){lbGo(lbI-1)});
    lb.querySelector('.jp-lb-next').addEventListener('click',function(){lbGo(lbI+1)});
    doc.addEventListener('keydown',function(e){ if(!lb.classList.contains('is-open'))return;
      if(e.key==='Escape')lbClose(); if(e.key==='ArrowLeft')lbGo(lbI-1); if(e.key==='ArrowRight')lbGo(lbI+1) }) }
  function lbGo(i){ lbI=(i+lbImgs.length)%lbImgs.length; var im=lbImgs[lbI], el=lb.querySelector('img');
    el.src=im.dataset.full; el.alt=im.alt; lb.querySelector('.jp-lb-count').textContent=(lbI+1)+' / '+lbImgs.length }
  function lbClose(){ lb.classList.remove('is-open'); doc.body.style.overflow=''; if(lbImgs[lbI])lbImgs[lbI].closest('button').focus() }
  doc.addEventListener('click',function(e){ var b=e.target.closest&&e.target.closest('.jp-cell button'); if(!b)return;
    if(!lb)lbBuild(); lbImgs=$$('.jp-cell img',b.closest('.jp-view')); lbGo(lbImgs.indexOf(b.querySelector('img')));
    lb.classList.add('is-open'); doc.body.style.overflow='hidden'; lb.querySelector('.jp-lb-close').focus() });

  var views=$$('.jp-view');
  views.forEach(function(v){ var k=v.dataset.kind; if(k==='home')initHome(v); else if(k==='proj')initProj(v); else initInfo(v) });

  // Vista previa en una sola página: las rutas son #es-yuku, #en-info, etc.
  if(root.hasAttribute('data-jp-preview')){
    var cur=null;
    function go(){ var id=(location.hash||'').slice(1), v=doc.getElementById(id)||doc.getElementById('es-home');
      if(v===cur)return; if(cur){cur.hidden=true;cur.__hide&&cur.__hide()} cur=v; v.hidden=false; root.lang=v.dataset.lang;
      $$('.jp-head').forEach(function(h){h.hidden=h.dataset.lang!==v.dataset.lang});
      $$('.jp-head-nav a').forEach(function(a){ if(!a.dataset.sec)return; if(a.dataset.sec===v.dataset.sec)a.setAttribute('aria-current','page'); else a.removeAttribute('aria-current'); });
      $$('.jp-head-lang').forEach(function(a){a.setAttribute('href','#'+v.dataset.alt)});
      window.scrollTo(0,0); v.__show&&v.__show() }
    addEventListener('hashchange',go); go();
  } else { var v0=views[0]; if(v0&&v0.__show)v0.__show() }
})();

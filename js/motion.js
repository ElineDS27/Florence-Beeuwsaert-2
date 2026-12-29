(function(){
  var reduceM=matchMedia('(prefers-reduced-motion: reduce)').matches;
  /* logo-tussenscherm bij paginawissel */
  if(!reduceM){
    var tr=document.querySelector('.fb-trans'),root=document.documentElement;
    if(root.classList.contains('trans-in'))setTimeout(function(){root.classList.remove('trans-in')},root.classList.contains('first')?1000:600);
    document.addEventListener('click',function(e){
      var a=e.target.closest&&e.target.closest('a[href]');
      if(!a||!tr||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||e.button||a.target==='_blank')return;
      var h=a.getAttribute('href');
      if(!h||/^(mailto:|tel:|https?:|#)/.test(h)||!/\.html/.test(h))return;
      var path=h.split('#')[0],here=location.pathname.split('/').pop()||'index.html';
      if(path===here)return;
      try{sessionStorage.setItem('fbtrans','1')}catch(x){return}
      e.preventDefault();tr.classList.add('leaving');setTimeout(function(){location.href=h},450);
    });
    window.addEventListener('pageshow',function(e){if(e.persisted&&tr)tr.classList.remove('leaving')});
  }
  if(!window.gsap||!window.ScrollTrigger||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  var gsap=window.gsap,ST=window.ScrollTrigger,fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
  var $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
  function safe(f){try{f()}catch(e){}}
  gsap.registerPlugin(ST);
  var lenis=null;
  safe(function(){if(!window.Lenis)return;lenis=new Lenis({lerp:.1});window.fbLenis=lenis;lenis.on('scroll',ST.update);gsap.ticker.add(function(t){lenis.raf(t*1000)});gsap.ticker.lagSmoothing(0)});
  document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href^="#"]');if(!a||!lenis)return;var t=document.querySelector(a.getAttribute('href'));if(t&&!e.defaultPrevented){e.preventDefault();lenis.scrollTo(t,{offset:-10})}});
  /* zachte inkomst per element */
  safe(function(){
    var sel='.concept .script,.concept h2,.concept p,.row-head,.page-head>*,.about .txt>*,.portrait,.woorden h2,.werk .txt>*,.werk h2,.contact .txt>*,form.f,.two>*,.droom,.meta-row,.cta h2,.cta .btn,.cta-band>*,.foot-top>*';
    $$(sel).forEach(function(el){gsap.from(el,{opacity:0,y:36,duration:1,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 90%',once:true}})});
    function group(parent,child,vars){$$(parent).forEach(function(p){gsap.from($$(child,p),Object.assign({opacity:0,y:60,duration:1.1,stagger:.14,ease:'power3.out',scrollTrigger:{trigger:p,start:'top 85%',once:true}},vars||{}))})}
    group('.grid3','.card');group('.steps','.step',{y:40,onComplete:function(){var s=document.querySelector('.steps');if(s)s.classList.add('ready')}});group('.pills','.pill',{y:24,scale:.8,ease:'back.out(1.6)',stagger:.08});group('.grid2','img',{y:50});
    $$('.card .ph').forEach(function(ph){gsap.from(ph,{clipPath:'inset(0 0 100% 0 round 0px)',duration:1.3,ease:'expo.out',scrollTrigger:{trigger:ph,start:'top 90%',once:true}})});
    var d=document.querySelector('.dream>img');if(d)gsap.fromTo(d,{yPercent:-6},{yPercent:6,ease:'none',scrollTrigger:{trigger:'.dream',start:'top bottom',end:'bottom top',scrub:true}});
    var ht=document.querySelector('.hero-title div');if(ht)gsap.to(ht,{y:-70,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
    var big=document.querySelector('img.big');if(big)gsap.fromTo(big,{clipPath:'inset(0 12% 0 12% round 40px)'},{clipPath:'inset(0 0% 0 0% round 0px)',ease:'none',scrollTrigger:{trigger:big,start:'top 92%',end:'top 35%',scrub:true}});
  });
  if(!fine){window.addEventListener('load',function(){ST.refresh()});return}
  /* cursor-label op projectkaarten */
  safe(function(){
    var c=document.createElement('div');c.className='fb-cursor';c.setAttribute('aria-hidden','true');document.body.appendChild(c);
    gsap.set(c,{xPercent:-50,yPercent:-50});
    var xt=gsap.quickTo(c,'x',{duration:.4,ease:'power3'}),yt=gsap.quickTo(c,'y',{duration:.4,ease:'power3'});
    window.addEventListener('mousemove',function(e){xt(e.clientX);yt(e.clientY)},{passive:true});
    $$('.card').forEach(function(card){var soon=card.classList.contains('soon');
      card.addEventListener('mouseenter',function(){c.textContent=soon?'Binnenkort':'Ontdek de droom';c.classList.add('on')});
      card.addEventListener('mouseleave',function(){c.classList.remove('on')});
      var ph=card.querySelector('.ph');
      card.addEventListener('mousemove',function(e){var r=ph.getBoundingClientRect();gsap.to(ph,{rotateY:((e.clientX-r.left)/r.width-.5)*6,rotateX:-((e.clientY-r.top)/r.height-.5)*6,transformPerspective:900,duration:.6,ease:'power3.out'})});
      card.addEventListener('mouseleave',function(){gsap.to(ph,{rotateX:0,rotateY:0,duration:.9,ease:'elastic.out(1,.5)'})});
    });
  });
  /* magnetische knoppen */
  $$('.btn').forEach(function(b){b.addEventListener('mousemove',function(e){var r=b.getBoundingClientRect();gsap.to(b,{x:(e.clientX-r.left-r.width/2)*.25,y:(e.clientY-r.top-r.height/2)*.35,duration:.4,ease:'power3.out'})});b.addEventListener('mouseleave',function(){gsap.to(b,{x:0,y:0,duration:.9,ease:'elastic.out(1,.4)'})})});
  /* pills veren mee */
  $$('.pill').forEach(function(p){p.addEventListener('mouseenter',function(){gsap.to(p,{scale:1.1,rotate:gsap.utils.random(-6,6),duration:.45,ease:'back.out(2)'})});p.addEventListener('mouseleave',function(){gsap.to(p,{scale:1,rotate:0,duration:.8,ease:'elastic.out(1,.5)'})})});
  window.addEventListener('load',function(){ST.refresh()});
})();
/* links naar een onderdeel (bv. #werkwijze): meteen juist uitkomen */
(function(){
  var moved=false;
  ['wheel','touchstart','keydown','mousedown'].forEach(function(ev){window.addEventListener(ev,function(){moved=true},{passive:true})});
  function ga(t,direct){
    var l=window.fbLenis,head=document.querySelector('.site-head'),off=-10;
    if(l){l.resize();l.scrollTo(t,{offset:off,immediate:direct,force:true})}
    else window.scrollTo({top:t.getBoundingClientRect().top+window.pageYOffset+off,behavior:direct?'instant':'smooth'});
  }
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a[href*="#"]');
    if(!a||e.metaKey||e.ctrlKey||e.shiftKey||e.button)return;
    var p=a.getAttribute('href').split('#'),here=location.pathname.split('/').pop()||'index.html';
    if(!p[1]||(p[0]&&p[0]!==here))return;
    var t=document.getElementById(p[1]);if(!t)return;
    e.preventDefault();history.replaceState(null,'','#'+p[1]);
    var n=document.querySelector('.nav');if(n)n.classList.remove('open');
    ga(t,false);
  },true);
  var t=location.hash&&document.getElementById(location.hash.slice(1));
  if(!t)return;
  function zet(){if(!moved)ga(t,true)}
  window.addEventListener('load',function(){zet();setTimeout(zet,300);setTimeout(zet,900)});
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(zet);
})();

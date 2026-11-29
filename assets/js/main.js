(function(){
  'use strict';
  var d=document,root=d.documentElement;
  root.classList.remove('no-js');
  var header=d.querySelector('.site-header');
  var toggle=d.querySelector('.nav-toggle');
  var up=d.querySelector('.f-up');
  function onScroll(){
    var y=window.pageYOffset||root.scrollTop;
    if(header)header.classList.toggle('scrolled',y>10);
    if(up)up.classList.toggle('show',y>600);
  }
  window.addEventListener('scroll',onScroll,{passive:true});onScroll();
  if(toggle){
    toggle.addEventListener('click',function(){
      var open=header.classList.toggle('nav-open');
      toggle.setAttribute('aria-expanded',open?'true':'false');
      d.body.style.overflow=open?'hidden':'';
    });
    d.querySelectorAll('.nav a').forEach(function(a){
      a.addEventListener('click',function(){header.classList.remove('nav-open');toggle.setAttribute('aria-expanded','false');d.body.style.overflow='';});
    });
  }
  if(up)up.addEventListener('click',function(){window.scrollTo({top:0,behavior:'smooth'});});
  var els=d.querySelectorAll('[data-reveal]');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){
      es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});
    },{rootMargin:'0px 0px -8% 0px'});
    els.forEach(function(el){io.observe(el);});
  }else{els.forEach(function(el){el.classList.add('in');});}
  var form=d.querySelector('form[data-form]');
  if(form){
    form.addEventListener('submit',function(e){
      var hp=form.querySelector('.hp input');
      if(hp&&hp.value){e.preventDefault();return;}
      var btn=form.querySelector('button[type=submit]');
      if(btn){btn.disabled=true;btn.textContent=btn.getAttribute('data-sending')||'...';}
    });
  }

  /* cookie consent + consent-gated third-party content */
  var KEY='izs_cc',cc=d.getElementById('cc');
  function getC(){try{return localStorage.getItem(KEY);}catch(e){return null;}}
  function setC(v){try{localStorage.setItem(KEY,v);}catch(e){}}
  function loadMap(box){
    if(!box||box.querySelector('iframe'))return;
    var f=d.createElement('iframe');
    f.src=box.getAttribute('data-map');f.title=box.getAttribute('data-title')||'Map';
    f.loading='lazy';f.referrerPolicy='no-referrer-when-downgrade';f.setAttribute('allowfullscreen','');
    box.innerHTML='';box.appendChild(f);
  }
  function loadGA(){
    var id=cc&&cc.getAttribute('data-ga');
    if(!id||window.__ga)return;window.__ga=1;
    window.dataLayer=window.dataLayer||[];
    window.gtag=function(){window.dataLayer.push(arguments);};
    gtag('js',new Date());gtag('config',id,{anonymize_ip:true});
    var s=d.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(id);d.head.appendChild(s);
  }
  function applyC(v){
    if(v==='all'){loadGA();d.querySelectorAll('[data-map]').forEach(loadMap);}
  }
  var cur=getC();
  if(cur){applyC(cur);}else if(cc){cc.hidden=false;}
  d.addEventListener('click',function(e){
    var t=e.target.closest?e.target.closest('[data-cc],[data-cc-open],[data-map-show]'):null;
    if(!t)return;
    if(t.hasAttribute('data-map-show')){loadMap(t.closest('[data-map]'));return;}
    if(t.hasAttribute('data-cc-open')){if(cc)cc.hidden=false;return;}
    var v=t.getAttribute('data-cc');setC(v);if(cc)cc.hidden=true;applyC(v);
  });
})();

/* Motion layer. See site/add_motion.py. */
(function(){
  var H=document.documentElement; clearTimeout(window.__moT);
  if(!H.classList.contains('mo')) return;
  var items=[].slice.call(document.querySelectorAll('.stage .lead,.stage .sub,.stage .ct,.sbar,main.page>.kick,main.page>h1,main.page>.lede,main.page>.dek,main.page>p,main.page>.sub,.desc .dl>*,.bt .bh,.sec,.grp .gh,.ebody,.cols,.elist a,.rows a,.enav a,.pn a,.foot .big,.hero .copy>div>*,.bt .bf .fg,.media figure,.smedia figure,.tiles .tile,.tn a,.cards .card,.strip .case'));
  function watch(){
    if(!('IntersectionObserver' in window)){items.forEach(function(e){e.classList.add('in')});return}
    var io=new IntersectionObserver(function(es){var n=0;es.forEach(function(x){if(!x.isIntersecting)return;
      var e=x.target;e.style.setProperty('--d',Math.min(n++,8)*70+'ms');e.classList.add('in');io.unobserve(e);
      setTimeout(function(){e.style.removeProperty('--d')},1600)})},{rootMargin:'0px 0px -6% 0px',threshold:.05});
    items.forEach(function(e){io.observe(e)});
    /* nothing may stay hidden: whatever is still waiting after a long idle scroll position is shown */
    /* anything the visitor jumped past (anchor, fast flick, End key) is shown without waiting */
    var tick=false;addEventListener('scroll',function(){if(tick)return;tick=true;requestAnimationFrame(function(){tick=false;
      items=items.filter(function(e){if(e.classList.contains('in'))return false;var r=e.getBoundingClientRect();
        if(r.bottom<0||(!r.width&&!r.height)){e.classList.add('in');io.unobserve(e);return false}return true})})},{passive:true});
  }
  var I=document.querySelector('.mo-intro');
  if(I&&H.classList.contains('intro-on')){
    var done=false,t;
    var out=function(){if(done)return;done=true;clearTimeout(t);H.classList.add('intro-out');setTimeout(watch,250);
      setTimeout(function(){H.classList.remove('intro-on');H.classList.remove('intro-out');if(I.parentNode)I.parentNode.removeChild(I)},900)};
    var R=document.getElementById('mo-rot'),ws=R?R.getAttribute('data-w').split('|'):[],k=0,box=R&&R.parentNode;
    var step=function(){if(done)return;k++;if(k>=ws.length){t=setTimeout(out,1100);return}
      box.style.animation='none';box.style.transform='translateY(112%)';void box.offsetWidth;R.textContent=ws[k];
      box.style.animation='mo-up .5s cubic-bezier(.16,1,.3,1) forwards';t=setTimeout(step,680)};
    t=setTimeout(step,1500);
    ['click','keydown','wheel','touchstart'].forEach(function(ev){addEventListener(ev,out,{once:true,passive:true})});
  } else watch();
  /* the clicked thumbnail becomes the hero of the next page (browsers with cross-document view transitions) */
  document.addEventListener('click',function(ev){var a=ev.target.closest&&ev.target.closest('a.tile,a.case,a.card');if(!a||document.querySelector('.hero'))return;
    var im=a.querySelector('.img');if(im)im.style.viewTransitionName='hero'},true);
  addEventListener('pageshow',function(ev){if(ev.persisted)[].forEach.call(document.querySelectorAll('.img'),function(i){i.style.viewTransitionName=''})});
})();

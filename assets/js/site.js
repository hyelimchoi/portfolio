
(function(){
  var h=document.querySelector('.hdr'),b=document.getElementById('mb'); if(!h||!b) return;
  function set(o){h.classList.toggle('open',o);b.setAttribute('aria-expanded',o);document.documentElement.style.overflow=o?'hidden':'';}
  b.addEventListener('click',function(){set(!h.classList.contains('open'));});
  [].forEach.call(h.querySelectorAll('nav a'),function(a){a.addEventListener('click',function(){set(false);});});
  addEventListener('keydown',function(e){if(e.key==='Escape'&&h.classList.contains('open'))set(false);});
  /* tile clips load and play only while they are on screen */
  if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){var v=e.target;
    if(e.isIntersecting){var p=v.play();if(p&&p.catch)p.catch(function(){});}else v.pause();});},{rootMargin:'200px 0px'});
    [].forEach.call(document.querySelectorAll('.tile video'),function(v){io.observe(v);});}
})();

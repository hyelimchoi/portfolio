
/* Body clips carry no autoplay attribute and preload="none" (build.py video_tag): each one starts when it comes
   within three quarters of a screen of the viewport and pauses when it leaves, so a page with forty clips opens
   as fast as a page with none. The hero video, if there is one, keeps its own autoplay. */
(function(){
  var vs=[].slice.call(document.querySelectorAll('video'));
  function go(v){var p=v.play(); if(p&&p.catch) p.catch(function(){});}
  if(!('IntersectionObserver' in window)){vs.forEach(go);return;}
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting) go(e.target); else e.target.pause();});},{rootMargin:'75% 0px'});
  vs.forEach(function(v){io.observe(v);});
})();

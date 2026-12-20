
/* phone menu */
(function(){
  var h=document.querySelector('.hdr'),b=document.getElementById('mb'); if(!h||!b) return;
  function set(o){h.classList.toggle('open',o);b.setAttribute('aria-expanded',o);document.documentElement.style.overflow=o?'hidden':'';}
  b.addEventListener('click',function(){set(!h.classList.contains('open'));});
  [].forEach.call(h.querySelectorAll('nav a'),function(a){a.addEventListener('click',function(){set(false);});});
  addEventListener('keydown',function(e){if(e.key==='Escape'&&h.classList.contains('open'))set(false);});
})();

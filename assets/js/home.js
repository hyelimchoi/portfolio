
(function(){
  const strip=document.getElementById('strip'),prev=document.getElementById('prev'),next=document.getElementById('next');
  const vo=new IntersectionObserver(es=>es.forEach(e=>{const v=e.target;
    if(e.isIntersecting){if(!v.src)v.src=v.dataset.src;v.play().then(()=>v.classList.add('on')).catch(()=>{})}else v.pause()}),{root:null,threshold:.25});
  strip.querySelectorAll('video.auto').forEach(v=>vo.observe(v));
  // the page scrolls normally; the strip moves with the two arrow buttons, a sideways swipe, a drag or the arrow keys
  const step=()=>{const c=strip.querySelector('.case');return c?c.getBoundingClientRect().width+9:400};
  const upd=()=>{prev.disabled=strip.scrollLeft<4;next.disabled=strip.scrollLeft>strip.scrollWidth-strip.clientWidth-4};
  prev.addEventListener('click',()=>strip.scrollBy({left:-step(),behavior:'smooth'}));
  next.addEventListener('click',()=>strip.scrollBy({left:step(),behavior:'smooth'}));
  strip.addEventListener('scroll',upd,{passive:true});addEventListener('resize',upd);upd();
  let down=false,sx=0,sl=0,moved=0;
  strip.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')return;down=true;moved=0;sx=e.clientX;sl=strip.scrollLeft});
  addEventListener('pointermove',e=>{if(!down)return;const d=e.clientX-sx;moved=Math.max(moved,Math.abs(d));if(moved>4)strip.classList.add('drag');strip.scrollLeft=sl-d});
  addEventListener('pointerup',()=>{down=false;setTimeout(()=>strip.classList.remove('drag'),0)});
  strip.addEventListener('click',e=>{if(moved>4){e.preventDefault();e.stopPropagation()}},true);
  strip.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();next.click()}if(e.key==='ArrowLeft'){e.preventDefault();prev.click()}});
})();

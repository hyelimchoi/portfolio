(function(){
  const strip=document.getElementById('strip'),prev=document.getElementById('prev'),next=document.getElementById('next');
  if(!strip||!prev||!next)return;
  const vertical=matchMedia('(max-width:767px), (hover:none) and (pointer:coarse) and (max-width:950px) and (max-height:600px)');
  const appleMobile=/iPhone|iPad|iPod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
  const clips=Array.from(strip.querySelectorAll('video.auto'));
  const states=new Map();
  function showButton(v,show){
    const button=v.closest('.work-card').querySelector('.preview-play');
    if(button)button.hidden=!show||states.get(v).animation;
  }
  function clearPending(s){clearTimeout(s.timer);s.timer=0;}
  function poster(v){return v.closest('.img').querySelector('img');}
  function useAnimation(v){
    const s=states.get(v),img=poster(v);
    if(!v.dataset.animatedSrc||s.fallbackFailed)return false;
    if(!s.animation){
      s.animation=true;s.pending=false;clearPending(s);
      v.classList.add('using-animation');v.autoplay=false;v.pause();
      if(v.getAttribute('src')){v.removeAttribute('src');v.load();}
      showButton(v,false);
    }
    if(s.visible&&!document.hidden&&img.getAttribute('src')!==v.dataset.animatedSrc)img.src=v.dataset.animatedSrc;
    return true;
  }
  function play(v,manual){
    const s=states.get(v);
    if(!s.visible||document.hidden)return;
    if(!manual&&(s.animation||(appleMobile&&vertical.matches)||s.blocked)){
      if(useAnimation(v))return;
      if(s.blocked){showButton(v,true);return;}
    }
    if(s.pending)return;
    v.defaultMuted=true;v.muted=true;v.playsInline=true;
    v.setAttribute('muted','');v.setAttribute('playsinline','');v.setAttribute('webkit-playsinline','');
    v.autoplay=true;
    if(!v.getAttribute('src'))v.src=v.dataset.src;
    s.pending=true;s.blocked=false;
    clearPending(s);
    s.timer=setTimeout(()=>{
      if(s.visible&&(v.paused||v.readyState<2)){
        if(!vertical.matches||!useAnimation(v))showButton(v,true);
      }
    },3200);
    const attempt=v.play();
    if(attempt&&attempt.then)attempt.then(()=>{
      s.pending=false;
      if(s.animation||!s.visible||document.hidden)v.pause();
    }).catch(err=>{
      s.pending=false;clearPending(s);
      if(s.animation)return;
      if(s.visible&&!document.hidden){
        s.blocked=err.name==='NotAllowedError';
        if(!vertical.matches&&!s.blocked||!useAnimation(v))showButton(v,true);
      }
    });
    else s.pending=false;
  }
  function setVisible(v,visible){
    const s=states.get(v);
    if(s.visible===visible)return;
    s.visible=visible;
    if(visible)play(v,false);
    else{clearPending(s);v.pause();if(s.animation)poster(v).src=v.getAttribute('poster');showButton(v,false);}
  }
  clips.forEach(v=>{
    const s={visible:false,pending:false,blocked:false,timer:0,animation:false,fallbackFailed:false};states.set(v,s);
    v.defaultMuted=true;v.muted=true;v.playsInline=true;
    poster(v).addEventListener('error',()=>{
      const img=poster(v);
      if(!s.animation||img.getAttribute('src')!==v.dataset.animatedSrc)return;
      s.animation=false;s.fallbackFailed=true;
      img.src=v.getAttribute('poster');v.classList.remove('using-animation');
      if(s.visible)showButton(v,true);
    });
    v.addEventListener('playing',()=>{
      s.pending=false;clearPending(s);
      if(s.animation||!s.visible||document.hidden){v.pause();return;}
      s.blocked=false;showButton(v,false);
    });
    v.addEventListener('error',()=>{s.pending=false;clearPending(s);if(s.visible&&!s.animation){if(!vertical.matches||!useAnimation(v))showButton(v,true);}});
    v.addEventListener('pause',()=>{if(s.visible&&!document.hidden&&!s.pending&&!s.animation){if(!vertical.matches||!useAnimation(v))showButton(v,true);}});
    const button=v.closest('.work-card').querySelector('.preview-play');
    button.addEventListener('click',e=>{
      e.stopPropagation();s.visible=true;s.pending=false;s.animation=false;v.classList.remove('using-animation');poster(v).src=v.getAttribute('poster');
      if(v.error){v.removeAttribute('src');v.load();}
      play(v,true);
    });
  });
  if('IntersectionObserver' in window){
    const observer=new IntersectionObserver(entries=>entries.forEach(e=>setVisible(e.target,e.isIntersecting&&e.intersectionRatio>=.18)),{threshold:[0,.18,.5]});
    clips.forEach(v=>observer.observe(v));
  }else{
    const check=()=>clips.forEach(v=>{const r=v.getBoundingClientRect();const overlap=Math.max(0,Math.min(r.bottom,innerHeight)-Math.max(r.top,0))*Math.max(0,Math.min(r.right,innerWidth)-Math.max(r.left,0));setVisible(v,overlap>=r.width*r.height*.18&&overlap>0);});
    addEventListener('scroll',check,{passive:true,capture:true});addEventListener('resize',check);check();
  }
  document.addEventListener('visibilitychange',()=>clips.forEach(v=>{if(document.hidden){clearPending(states.get(v));v.pause();if(states.get(v).animation)poster(v).src=v.getAttribute('poster');}else if(states.get(v).visible)play(v,false);}));
  addEventListener('pageshow',()=>clips.forEach(v=>{if(states.get(v).visible)play(v,false);}));

  // Desktop retains its horizontal gallery. On phones the page scrolls normally.
  const step=()=>{const c=strip.querySelector('.work-card');return c?c.getBoundingClientRect().width+9:400};
  const upd=()=>{prev.disabled=vertical.matches||strip.scrollLeft<4;next.disabled=vertical.matches||strip.scrollLeft>strip.scrollWidth-strip.clientWidth-4};
  prev.addEventListener('click',()=>{if(!vertical.matches)strip.scrollBy({left:-step(),behavior:'smooth'});});
  next.addEventListener('click',()=>{if(!vertical.matches)strip.scrollBy({left:step(),behavior:'smooth'});});
  strip.addEventListener('scroll',upd,{passive:true});addEventListener('resize',upd);upd();
  let down=false,sx=0,sl=0,moved=0;
  strip.addEventListener('pointerdown',e=>{if(vertical.matches||e.pointerType!=='mouse'||e.target.closest('button'))return;down=true;moved=0;sx=e.clientX;sl=strip.scrollLeft});
  addEventListener('pointermove',e=>{if(vertical.matches||!down)return;const d=e.clientX-sx;moved=Math.max(moved,Math.abs(d));if(moved>4)strip.classList.add('drag');strip.scrollLeft=sl-d});
  function endDrag(){down=false;setTimeout(()=>{strip.classList.remove('drag');moved=0;},0);}
  addEventListener('pointerup',endDrag);addEventListener('pointercancel',endDrag);
  strip.addEventListener('click',e=>{if(!vertical.matches&&moved>4){e.preventDefault();e.stopPropagation()}},true);
  strip.addEventListener('keydown',e=>{if(vertical.matches)return;if(e.key==='ArrowRight'){e.preventDefault();next.click()}if(e.key==='ArrowLeft'){e.preventDefault();prev.click()}});
})();

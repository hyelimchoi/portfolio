/* Language switch. See site/add_i18n.py. */
(function(){
  var S=document.currentScript,B=S.getAttribute('data-base')||'',Q=".hdr nav a,.allw a,.foot .k,.pn small,.enav small,.vt,h1.lead,p.sub,.gh h2,.gh p,main.page>h1,main.page>.dek,main.page>.kick,.cols h2,.cols p,.cols dt,.cols dd,.cols li,.desc .intro,.kp h3,.kp p,dl.meta dt,dl.meta dd,.bh .k,.elist small,.elist .d,.rows small,.rows .d,.elist span,.rows span",KEY='lc_lang',LS=['en','ko','ja'],orig=new Map(),cache={};
  var NOTE={ko:'\uc694\uc57d\uc740 \ud55c\uad6d\uc5b4\ub85c, \ubcf8\ubb38\uc740 \uc601\uc5b4\ub85c \uc81c\uacf5\ub429\ub2c8\ub2e4.',ja:'\u8981\u7d04\u306f\u65e5\u672c\u8a9e\u3001\u672c\u6587\u306f\u82f1\u8a9e\u3067\u3059\u3002'};
  function norm(e){return e.innerHTML.replace(/\s+/g,' ').trim()}
  function els(){return [].filter.call(document.querySelectorAll(Q),function(e){return !e.querySelector('h1,h2,h3,p,li,dt,dd,div,section,small')})}
  function get(){try{var v=localStorage.getItem(KEY);if(LS.indexOf(v)>=0)return v}catch(e){}
    var n=(navigator.language||'en').slice(0,2).toLowerCase();return n==='ko'||n==='ja'?n:'en'}
  function mark(l){[].forEach.call(document.querySelectorAll('.lang button'),function(b){b.setAttribute('aria-pressed',b.getAttribute('data-l')===l?'true':'false')})}
  function note(l){var n=document.querySelector('.i18n-note');if(n)n.parentNode.removeChild(n);if(l==='en')return;
    var a=document.querySelector('.desc .intro')||document.querySelector('main.essay>.dek');if(!a)return;
    n=document.createElement('p');n.className='i18n-note';n.textContent=NOTE[l];a.parentNode.insertBefore(n,a.nextSibling)}
  function apply(l,d){els().forEach(function(e){if(!orig.has(e))orig.set(e,norm(e));var k=orig.get(e);e.innerHTML=(d&&d[k])||k});
    document.documentElement.lang=l;mark(l);note(l)}
  function set(l,save){if(save){try{localStorage.setItem(KEY,l)}catch(e){}}
    if(l==='en'){apply('en',null);return}
    if(cache[l]){apply(l,cache[l]);return}
    fetch(B+'assets/i18n/'+l+'.json').then(function(r){return r.json()}).then(function(d){cache[l]=d;apply(l,d)}).catch(function(){mark('en')})}
  document.addEventListener('click',function(ev){var b=ev.target.closest&&ev.target.closest('.lang button');if(b)set(b.getAttribute('data-l'),true)});
  var l=get();mark(l);if(l!=='en')set(l,false);
})();

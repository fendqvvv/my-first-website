(()=>{
'use strict';
const one=s=>document.querySelector(s),many=s=>Array.from(document.querySelectorAll(s));
const curtain=one('#curtain'),reduce=window.matchMedia('(prefers-reduced-motion: reduce)'),mobileMenu=one('#nav');
function skip(){curtain.hidden=true;document.documentElement.classList.add('warm')}
curtain.onclick=skip;
curtain.addEventListener('animationend',e=>{if(e.animationName==='drawCurtain')skip()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'||e.key==='Tab')skip()});
setTimeout(skip,1900);
const slides=many('.shot'),dots=many('.steps button'),reel=one('.reel'),player=one('#reelToggle');
let active=0,stopped=reduce.matches||navigator.connection?.saveData||false,visible=true,start,dragged=false,cycle;
function run(){
 clearTimeout(cycle);
 if(visible&&!stopped&&!document.hidden)cycle=setTimeout(()=>show(active+1),6300);
}
function show(index){
 active=(index+slides.length)%slides.length;
 slides.forEach((s,i)=>{const on=active===i;s.toggleAttribute('data-on',on);s.tabIndex=on?0:-1;s.setAttribute('aria-hidden',String(!on));dots[i].setAttribute('aria-pressed',String(on))});
 run();
}
function pause(v){stopped=v;player.setAttribute('aria-label',v?'Включить показ работ':'Остановить показ работ');player.querySelector('path').setAttribute('d',v?'M6 4 20 12 6 20Z':'M8 5V19M16 5V19');reel.style.setProperty('--anim',v?'paused':'running');run()}
player.onclick=()=>pause(!stopped);
dots.forEach((b,i)=>b.onclick=()=>{show(i);pause(true)});
reel.addEventListener('touchstart',e=>{start=e.touches.length===1?e.touches[0]:null;dragged=false},{passive:true});
reel.addEventListener('touchend',e=>{if(!start)return;const x=e.changedTouches[0].clientX-start.clientX,y=e.changedTouches[0].clientY-start.clientY;if(Math.abs(x)>39&&Math.abs(x)>1.35*Math.abs(y)){dragged=true;pause(true);show(active+(x<0?1:-1));setTimeout(()=>dragged=false,410)}start=null},{passive:true});
reel.addEventListener('click',e=>{if(dragged)e.preventDefault()},true);
one('.frames').addEventListener('focusin',()=>pause(true));
document.addEventListener('visibilitychange',run);reduce.addEventListener?.('change',()=>pause(reduce.matches));
if('IntersectionObserver' in window)new IntersectionObserver(items=>{visible=items[0].isIntersecting;run()}).observe(reel);
pause(stopped);
const filters=many('.filter'),pieces=many('.piece');
function refresh(){window.requestAnimationFrame(()=>{window.ScrollTrigger?.refresh();window.portfolioSmooth?.resize?.()})}
filters.forEach((b,index)=>{b.onclick=()=>{
 filters.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
 let k=0;
 pieces.forEach(card=>{
  card.hidden=index!==0&&card.dataset.type!==b.textContent;
  if(!card.hidden&&!reduce.matches){card.animate?.([{opacity:.15,transform:'translateY(17px)'},{opacity:1,transform:'none'}],{duration:480,delay:Math.min(k++,4)*42,easing:'cubic-bezier(.16,.76,.21,1)'})}
 });refresh()
}});
const vault=one('#archive'),rows=many('#indexed a'),search=one('#findWork'),section=one('#sortWork'),back=one('.backPage'),forward=one('.nextPage');
let page=0,per=9;
const norm=t=>t.toLocaleLowerCase('ru').replace(/ё/g,'е').trim();
function find(){
 let keys=norm(search.value).split(/\s+/);
 const matches=rows.filter(a=>{let src=norm(a.querySelector('strong').textContent+' '+a.querySelector('small').textContent);return (!section.selectedIndex||a.dataset.group===section.value)&&keys.every(w=>src.includes(w))});
 page=Math.max(0,Math.min(page,Math.ceil(matches.length/per)-1));
 const selected=new Set(matches.slice(page*per,(page+1)*per));
 rows.forEach(row=>row.hidden=!selected.has(row));
 one('#matches').textContent=matches.length?'Найдено '+matches.length:'Ничего не найдено';
 back.disabled=page===0;forward.disabled=(page+1)*per>=matches.length;
 one('#paging').textContent='Страница '+(page+1)+' из '+Math.ceil(matches.length/per);
 one('.pages').hidden=matches.length<=per;refresh()
}
function move(step){page+=step;find();one('.searchstrip').scrollIntoView({block:'start',behavior:reduce.matches?'instant':'smooth'})}
back.onclick=()=>move(-1);forward.onclick=()=>move(1);search.oninput=section.onchange=()=>{page=0;find()};find();
function open(){vault.open=true;refresh()}
many('a[href="#archive"]').forEach(a=>a.addEventListener('click',open));
if(location.hash==='#archive')open();window.addEventListener('hashchange',()=>{if(location.hash==='#archive')open()});
vault.addEventListener('toggle',refresh);
})();
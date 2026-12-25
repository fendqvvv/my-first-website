(()=>{
'use strict';
const $=q=>document.querySelector(q), all=q=>[...document.querySelectorAll(q)],D=JSON.parse($('#data').textContent),L=window.GR,money=L.money,view=$('#view'),panel=$('#panel'),reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const icon=(icon,size=22)=>{const d={arrow:'M3 12h18m-7-7 7 7-7 7',diag:'M5 19 19 5M5 5h14v14',down:'M12 3v18m-7-7 7 7 7-7',bag:'M4 7h16l1 14H3L4 7Zm4 1V6a4 4 0 0 1 8 0v2',menu:'M2 8h20M2 16h20',close:'M4 4l16 16M20 4 4 20',plus:'M4 12h16M12 4v16',minus:'M4 12h16',left:'M21 12H3m7-7-7 7 7 7',pin:'M12 22S4 14 4 9a8 8 0 1 1 16 0c0 5-8 13-8 13Zm3-13a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z',rotate:'M4 11c0-5 16-5 16 1S4 18 4 14m0 0 3 3m-3-3-2 4M12 4v16',phone:'M6 3H3c-1 10 8 19 18 18v-5l-5-2-2 2c-3-1-5-3-6-6l2-2-2-5H6Z',time:'M12 6v6l4 2m6-2a10 10 0 1 1-20 0 10 10 0 1 1 20 0Z',ig:'M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4ZM16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0Zm1-5h.2',tg:'M2 11 22 3l-4 18-8-6 7-7-10 6-5-3Zm8 4v5l3-3',wa:'M4 17a10 10 0 1 1 3 3l-5 2 2-5ZM8 7c-2 2 0 5 2 7s5 4 7 1l-3-2-1 1c-1 0-3-2-3-3l1-1-2-3H8Z',check:'M3 12l6 6 12-13',expand:'M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6'};return '<svg width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+d[icon]+'"/></svg>'};
const arrow=icon('diag',19), plus=icon('plus',18),minus=icon('minus',18),key='gr.bag.2026';
let introTimer=0,slide=0,slideTouch=null,bag={},bookingDraft={},look=-1,mode='',focusReturn;
function introEnd(){clearTimeout(introTimer);$('#intro').hidden=true;document.body.classList.add('skipintro')}
function introStart(){clearTimeout(introTimer);$('#intro').hidden=false;document.body.classList.remove('skipintro');introTimer=setTimeout(introEnd,2600)}
if(reduced||location.hash)introEnd();else introStart();
$('#skip').onclick=introEnd;$('#replay').onclick=()=>{introEnd();scrollTo({top:0,behavior:'instant'});void $('#intro').offsetHeight;introStart()};
function onScroll(){document.body.classList.toggle('scrolled',scrollY>35)}
window.addEventListener('scroll',onScroll,{passive:true});onScroll();
function fit(){
 let el=$('h1'),word=$('h1>span');el.style.fontSize='';
 const allowed=$('.hero-body').clientWidth*(innerWidth<=700?.995:.626);
 if(word.scrollWidth>allowed)el.style.fontSize=(parseFloat(getComputedStyle(el).fontSize)*allowed/word.scrollWidth)+'px';
 const reel=$('.reel'),bar=$('.meter i'),w=reel.clientWidth/Math.max(1,reel.scrollWidth);
 bar.style.width=w*100+'%';bar.style.transform='translateX('+(100*reel.scrollLeft/Math.max(1,reel.clientWidth))+'%)';
}
window.addEventListener('resize',fit);fit();document.fonts?.ready.then(fit);
function setSlide(step){
 const shots=all('.cover');slide=(slide+step+shots.length)%shots.length;
 shots.forEach((s,i)=>s.classList.toggle('active',i===slide));
 $('#caption').textContent=['Форма бороды','Точный фейд','Бритьё'][slide];$('#count').textContent='0'+(slide+1)+' / 03';$('.rail i').style.width=(slide+1)*100/3+'%';
}
$('#home').addEventListener('touchstart',ev=>{slideTouch=ev.touches[0]},{passive:true});
$('#home').addEventListener('touchend',ev=>{if(!slideTouch)return;let t=ev.changedTouches[0],x=t.clientX-slideTouch.clientX,y=t.clientY-slideTouch.clientY;if(Math.abs(x)>60&&Math.abs(x)>Math.abs(y)*1.5)setSlide(x<0?1:-1);slideTouch=null},{passive:true});
function chooseCat(c){
 all('[data-category]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.category===c)));
 all('[data-group]').forEach(x=>{x.hidden=x.dataset.group!==c;x.open=false})
}
const reel=$('.reel');
reel.addEventListener('scroll',()=>{$('.meter i').style.transform='translateX('+(100*reel.scrollLeft/reel.clientWidth)+'%)'},{passive:true});
function moveReel(step){
 let size=all('.look')[1].offsetLeft-all('.look')[0].offsetLeft;
 let left=reel.scrollLeft+step*size,limit=reel.scrollWidth-reel.clientWidth;
 if(reel.scrollLeft<2&&step<0)left=limit;else if(reel.scrollLeft>=limit-2&&step>0)left=0;
 reel.scrollTo({left,behavior:reduced?'instant':'smooth'})
}
$('#mapToggle').onclick=()=>{
 const enabled=$('.map').classList.toggle('isMap');
 $('#mapToggle').innerHTML=enabled?'Интерьер '+icon('arrow',17):'Показать карту '+icon('pin',17);
};
try{const raw=JSON.parse(localStorage.getItem(key)||'{}');if(raw&&typeof raw==='object')L.cartRows(D,raw).forEach(x=>bag[x.index]=x.qty)}catch{}
function save(){
 const num=L.cartRows(D,bag).reduce((a,r)=>a+r.qty,0);
 $('#amount').textContent=num;$('.bag').setAttribute('aria-label','Корзина, товаров '+num);
 try{localStorage.setItem(key,JSON.stringify(bag))}catch{}
}
save();
function modal(type,title,html,keep=false){
 const sc=panel.scrollTop;
 mode=type;$('#modalHeading').textContent=title;view.innerHTML=html;
 if(!panel.open){focusReturn=document.activeElement;panel.showModal();window.grScroll?.stop()}
 panel.scrollTop=keep?sc:0;
}
panel.addEventListener('close',()=>{window.grScroll?.start();view.innerHTML='';mode='';if(focusReturn?.isConnected)focusReturn.focus({preventScroll:true})});
panel.addEventListener('click',e=>{if(e.target===panel&&e.clientX<panel.getBoundingClientRect().left)panel.close()});
function lookAt(i){
 look=(i+D.styles.length)%D.styles.length;
 const [img,title,note,k]=D.styles[look],service=D.services[k];
 modal('gallery',title,'<img alt="'+note+'" class="feature" src="images/'+img+'.webp"><h3>'+note+'</h3><div class="split-price"><span>'+service[1]+' · '+service[3]+' мин</span><strong>'+money(service[2])+'</strong></div><button class="silver" data-style="'+look+'">Записаться на эту стрижку '+arrow+'</button><div class="modal-bottom"><button class="underline" data-nextlook="-1">'+icon('left',18)+' Назад</button><button class="underline" data-nextlook="1">Следующая работа '+icon('arrow',18)+'</button></div>')
}
document.addEventListener('keydown',e=>{if(e.key==='Escape')introEnd();if(panel.open&&mode==='gallery'){if(e.key==='ArrowRight')lookAt(look+1);if(e.key==='ArrowLeft')lookAt(look-1)}});
function product(i){
 const [title,eng,volume,price,desc]=D.products[i];
 modal('shop',title,'<img alt="'+title+'" class="feature" src="images/no-'+i+'.svg"><p>'+desc+'</p><div class="split-price"><span>'+volume+'</span><strong>'+money(price)+'</strong></div><button class="silver" data-add="'+i+'">Добавить в корзину '+plus+'</button>')
}
function change(i,n){
 if(!D.products[i])return;
 bag[i]=Math.max(0,Math.min(99,(bag[i]||0)+n));if(!bag[i])delete bag[i];save();
}
function basket(keep=false){
 const rows=L.cartRows(D,bag);
 if(!rows.length)return modal('cart','Корзина','<div class="empty"><p>Здесь появятся выбранные средства для волос и бороды.</p><a class="silver" href="#shop">Перейти в магазин '+arrow+'</a></div>');
 const html=rows.map(({index:i,label,qty,volume,subtotal})=>'<article class="drawer-row"><img class="thumb" src="images/no-'+i+'.svg" alt=""><div><b>'+label+'</b><span class="micro">'+volume+'</span><div class="stepper"><button data-sub="'+i+'" aria-label="Уменьшить — '+label+'">'+minus+'</button><span>'+qty+'</span><button data-more="'+i+'" aria-label="Увеличить — '+label+'" '+(qty>=99?'disabled':'')+'>'+plus+'</button><button data-delete="'+i+'">Убрать</button></div></div><span>'+money(subtotal)+'</span></article>').join('');
 modal('cart','Корзина',html+'<div class="basket-total"><span>Итого</span><strong>'+money(L.total(rows))+'</strong></div><p class="notice">Самовывоз в барбершопе. Наличие согласуем в WhatsApp. Оплата при получении.</p><button class="silver" data-order>Оформить заказ '+arrow+'</button><div class="checkout-links"><button class="underline" data-close>Продолжить выбор</button><button class="underline" data-empty>Очистить</button></div>',keep)
}
function opts(list){return list.map(([value,label])=>'<option value="'+value+'">'+label+'</option>').join('')}
function book(i=0,master=-1,work=-1,restore=false){
 if(!restore)bookingDraft={service:i,master,look:work,name:'',comment:''};
 const a=bookingDraft;
 let services=D.cats.map((g,j)=>'<optgroup label="'+g+'">'+opts(D.services.map((s,k)=>[k,s[1]+' · '+money(s[2]),s[0]]).filter(t=>t[2]===j))+'</optgroup>').join('');
 modal('book','Запись','<form id="request"><div class="inset" id="chosen" hidden></div><label><small>Услуга</small><select name="service">'+services+'</select></label><label><small>Барбер</small><select name="master">'+opts([[-1,'Любой мастер'],...D.masters.map((x,k)=>[k,x[0]])])+'</select></label><div class="form-pair"><label><small>Дата</small><select name="date" required></select></label><label><small>Время · МСК</small><select name="time" required></select></label></div><label><small>Как вас зовут</small><input type="text" name="guest" autocomplete="given-name" maxlength="60" placeholder="Имя"></label><label><small>Пожелания</small><textarea name="comment" rows="2" placeholder="Например, сохранить длину сверху" maxlength="280"></textarea></label><div class="split-price" id="summary"></div><p class="problem" role="alert"></p><button class="silver" type="submit">Проверить запись '+arrow+'</button><p class="notice">Время указано как пожелание. Визит нужно подтвердить у администратора. Демо-номер WhatsApp.</p></form>');
 const form=$('#request'),f=form.elements;
 f.service.value=a.service;f.master.value=a.master;f.guest.value=a.name;f.comment.value=a.comment;
 function times(){
  const old=f.time.value||a.time,duration=D.services[f.service.value][3],slots=L.slots(f.date.value,duration);
  f.time.innerHTML=opts(slots.map(t=>[t,t]));if(slots.includes(old))f.time.value=old;
 }
 function dates(){
  const selected=f.date.value||a.date,service=D.services[f.service.value];
  const days=L.calendar().filter(day=>L.slots(day,service[3]).length>0);
  f.date.innerHTML=opts(days.map(day=>[day,L.dateName(day)]));if(days.includes(selected))f.date.value=selected;
  times();$('#summary').innerHTML='<span>'+service[3]+' мин</span><strong>'+money(service[2])+'</strong>';
  const photo=D.styles[a.look],chosen=$('#chosen');
  chosen.hidden=!photo||photo[3]!==+f.service.value;
  if(!chosen.hidden){chosen.innerHTML='<img class="thumb" src="images/'+photo[0]+'.webp" alt=""><span>'+photo[1]+'</span><button type="button" aria-label="Убрать образ">'+icon('close',19)+'</button>';chosen.querySelector('button').onclick=()=>{a.look=-1;chosen.hidden=true}}
 }
 dates();f.service.onchange=dates;f.date.onchange=times;
 form.onsubmit=e=>{
  e.preventDefault();Object.assign(a,{service:+f.service.value,master:+f.master.value,name:f.guest.value,comment:f.comment.value,date:f.date.value,time:f.time.value});
  try{preview('book',L.booking(D,a))}catch(err){dates();$('.problem').textContent=err.message}
 }
}
function preview(type,text){
 const order=type==='cart';
 modal('send',order?'Ваш заказ':'Ваш визит','<div class="badge">'+icon('wa',20)+D.pretty+'</div><textarea class="message" aria-label="Текст сообщения" readonly></textarea><p class="notice">Откроется WhatsApp с готовым текстом. Номер тестовый, отправка и подтверждение не гарантированы.</p><a id="send" class="silver" target="_blank" rel="noopener noreferrer">Отправить запрос '+arrow+'</a><div class="checkout-links"><button class="underline" id="back">'+icon('left',17)+' Изменить</button><button class="underline" id="copy">Скопировать текст</button></div><p class="notice" role="status" id="copied"></p>');
 $('.message').value=text;$('#send').href=L.wa(D,text);
 $('#send').onclick=e=>{if(!order&&!L.slots(bookingDraft.date,D.services[bookingDraft.service][3]).includes(bookingDraft.time)){e.preventDefault();book(0,-1,-1,true);$('.problem').textContent='Указанное время прошло. Выберите новое.'}};
 $('#back').onclick=()=>order?basket():book(0,-1,-1,true);
 $('#copy').onclick=async()=>{const out=$('#copied'),area=$('.message');try{await navigator.clipboard.writeText(text);out.textContent='Текст скопирован.'}catch{area.select();out.textContent='Текст выделен. Выберите «Копировать».'}}
}
document.addEventListener('click',e=>{
 const target=e.target.closest('button,a');if(!target)return;
 const t=target.dataset;
 if(target.matches('a[href^="#"]')&&panel.open){const node=document.querySelector(target.hash);e.preventDefault();panel.close();setTimeout(()=>node?.scrollIntoView(),40);return}
 if('close'in t){panel.close();return}
 if(t.open==='menu')modal('menu','Меню',$('#mobileLinks').innerHTML);
 if(t.open==='cart')basket();
 if('slide'in t)setSlide(+t.slide);
 if('scroll'in t)moveReel(+t.scroll);
 if('category'in t)chooseCat(t.category);
 if('look'in t)lookAt(+t.look);
 if('nextlook'in t)lookAt(look+Number(t.nextlook));
 if('book'in t)book(+t.book);
 if('style'in t)book(D.styles[+t.style][3],-1,+t.style);
 if('master'in t)book([0,6,2][+t.master],+t.master);
 if('product'in t)product(+t.product);
 if('add'in t){change(+t.add,1);basket()}
 if('more'in t){change(+t.more,1);basket(true)}
 if('sub'in t){change(+t.sub,-1);basket(true)}
 if('delete'in t){change(+t.delete,-99);basket(true)}
 if('empty'in t){bag={};save();basket()}
 if('order'in t)preview('cart',L.order(D,bag))
});
})();
(()=>{
'use strict';
const spec=JSON.parse(document.getElementById('setup').textContent),{id,brand,fields}=spec;
const el=id=>document.getElementById(id),form=el('choices'),receipt=el('receipt'),price=el('price'),info=el('insight'),personal=el('personal'),draft=el('draft'),hint=el('hint');
const money=n=>Math.round(n).toLocaleString('ru-RU')+' ₽';
const offset=n=>{let d=new Date();d.setDate(d.getDate()+n);return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')};
const annotate=(id,v,fmt,day)=>{
const extra=(s,n)=>{let t=new Date(s+"T12:00:00");t.setDate(t.getDate()+n);return t.toLocaleDateString('ru-RU',{day:'numeric',month:'long'})};
switch(id){
case 'vektor':return 'Поездка с '+v[3]+' до '+(Number(v[3].slice(0,2))+(v[3].endsWith('30')?1:0))+':'+(v[3].endsWith('30')?'10':'40');
case 'porte':return fmt(v[0]+v[1]+v[2]+v[3])+' за один комплект';
case 'sreda':{let m=({3200:75,1800:45,4900:120})[v[0]]+(v[4]?20:0),end=Number(v[3].slice(0,2))*60+Number(v[3].slice(3))+m;return m+' мин. Окончание в '+Math.floor(end/60)+':'+String(end%60).padStart(2,'0')}
case 'merenga':return 'Примерно '+Math.round(v[1]/.15)+' порц. по 150 г. '+fmt(v[0])+' за кг';
case 'forma':return 'Один стул с выбранным основанием стоит '+fmt(v[0]+v[1]);
case 'mora':return v[3]?'Гравировка за 1 500 ₽. Предпросмотр ниже.':'Можно добавить гравировку за 1 500 ₽';
case 'pole':return fmt(v[0])+' за стебель. Доставка '+fmt(v[4]);
case 'kedr':return 'Выезд '+extra(v[1]||day,v[2])+' до 12:00';
case 'tempo':return 'Одно занятие стоит '+fmt(v[0]*(v[1]===8?.85:v[1]===4?.9:1))+(v[1]===8?'. Скидка 15%':v[1]===4?'. Скидка 10%':'');
case 'kado':return v.slice(0,4).reduce((a,b)=>a+b,0)+' порц. Выбрано блюд '+v.slice(0,4).filter(Boolean).length;
case 'frame':return 'Зал до '+(parseInt(v[1],10)+v[2])+':00. Час со светом '+fmt(2100+v[3]);
case 'svod':return fmt(v[2])+' за м². На один этаж в среднем '+v[1]/(v[0]==='Один этаж'?1:2)+' м²';
}};
const calc=window.fendPrice;
function value(i,f){
 const node=form.elements.namedItem('f'+i),raw=node.value;
 if(f[0]==='c'){let j=Number(raw);return [f[3]?f[3][j]:f[2].split('|')[j],f[2].split('|')[j]]}
 if(f[0]==='b'||f[0]==='n'){const n=Number(raw),s=String(n).replace('.',',')+(f[6]?' '+f[6]:'');el('out'+i).textContent=f[0]==='b'?String(n):s;return [n,s]}
 if(f[0]==='d')return [raw,raw.split('-').reverse().join('.')];
 return [raw.trim(),raw.trim()]
}
function sync(){
 const values=fields.map((f,i)=>value(i,f)),v=values.map(x=>x[0]),sum=calc(v);
 const empty=id==='kado'&&!v.slice(0,4).some(Boolean);
 price.textContent=empty?'Выберите блюда':id==='vektor'?'Без оплаты':money(sum);
 info.textContent=annotate(id,v,money,offset(1));
 if(personal){personal.textContent=id==='mora'?v[3]:v[2];personal.hidden=!personal.textContent}
 hint.textContent=empty?'Добавьте хотя бы одну порцию.':'';
 el('make').disabled=empty;
 const lines=fields.map((f,i)=>!values[i][1]||(f[0]==='b'&&!v[i])?'':f[1]+' — '+values[i][1]+(f[0]==='b'?' порц. за '+money(f[2]*v[i]):'')).filter(Boolean);
 const result=[brand+' — демопроект',...lines,info.textContent,price.textContent].join('\n');
 receipt.textContent=lines.join('\n');
 draft.value=result;
 el('wa').href='https://wa.me/?text='+encodeURIComponent(result);
 el('final-price').textContent=price.textContent;
 el('final-info').textContent=info.textContent;
 return result;
}
fields.forEach((f,i)=>{const node=form.elements.namedItem('f'+i);if(f[0]==='d'){node.min=offset(f[2]);node.value=node.min}
 if(f[0]==='b'){const set=step=>{node.value=Math.max(0,Math.min(24,Number(node.value)+step));sync()};el('less'+i).onclick=()=>set(-1);el('more'+i).onclick=()=>set(1)}
});
form.addEventListener('input',sync);form.addEventListener('change',sync);sync();
form.onsubmit=e=>{e.preventDefault();sync();if(el('make').disabled)return;el('copystate').textContent='';el('review').showModal()};
el('edit').onclick=()=>el('review').close();
el('copy').onclick=async()=>{try{await navigator.clipboard.writeText(draft.value);el('copystate').textContent='Текст скопирован'}catch{draft.hidden=false;draft.focus();draft.select();draft.setSelectionRange(0,draft.value.length);el('copystate').textContent='Выделите и скопируйте текст вручную.'}};
el('restart').onclick=()=>{form.reset();fields.forEach((f,i)=>{if(f[0]==='d')el('f'+i).value=offset(f[2]);if(f[0]==='b')el('f'+i).value=f[3]});sync()};
if(!matchMedia('(prefers-reduced-motion:reduce)').matches&&'IntersectionObserver' in window){
 const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){observer.unobserve(e.target);e.target.animate?.([{opacity:0,transform:'translateY(25px)'},{opacity:1,transform:'translateY(0)'}],{duration:760,easing:'cubic-bezier(.16,.76,.21,1)'})}}),{threshold:.03});
 document.querySelectorAll('.story,.configHead,fieldset,.quote').forEach(n=>observer.observe(n));
}
})();
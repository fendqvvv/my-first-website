(function(global){
'use strict';
const money=n=>n.toLocaleString('ru-RU')+' ₽',pad=n=>String(n).padStart(2,'0');
function calendar(now=Date.now()){
 const m=new Date(now+3*3600000);
 return Array.from({length:15},(_,i)=>new Date(Date.UTC(m.getUTCFullYear(),m.getUTCMonth(),m.getUTCDate()+i)).toISOString().slice(0,10));
}
function slots(day,duration,now=Date.now()){
 if(!calendar(now).includes(day))return [];
 const options=[];
 for(let m=600;m+duration<=1320;m+=30){
  const t=pad(Math.floor(m/60))+':'+pad(m%60);
  if(Date.parse(day+'T'+t+':00+03:00')>=now+30*60000)options.push(t);
 }
 return options
}
function dateName(day){return new Date(day+'T12:00:00Z').toLocaleDateString('ru-RU',{weekday:'short',day:'numeric',month:'long',timeZone:'UTC'})}
function cartRows(catalog,bag){
 return catalog.products.flatMap(([label,,volume,price],index)=>{
  const qty=bag[index];
  return Number.isInteger(qty)&&qty>0&&qty<=99?[{index,label,volume,price,qty,subtotal:price*qty}]:[]
 });
}
function total(rows){return rows.reduce((a,b)=>a+b.subtotal,0)}
function order(data,bag){
 const rows=cartRows(data,bag);
 if(!rows.length)throw Error('Корзина пуста');
 return ['Здравствуйте! Хочу заказать средства Gentleman Rose с самовывозом.',...rows.map(row=>row.label+' · '+row.volume+' × '+row.qty+' — '+money(row.subtotal)),'Итого: '+money(total(rows)),'Подтвердите, пожалуйста, наличие и время получения.'].join('\n')
}
function booking(data,choice,now=Date.now()){
 const service=data.services[choice.service],master=data.masters[choice.master];
 if(!service||!slots(choice.date,service[3],now).includes(choice.time))throw Error('Выберите другую дату или время.');
 const look=data.styles[choice.look];
 return ['Здравствуйте! Хочу записаться в Gentleman Rose.',service[1]+' · '+service[3]+' мин · '+money(service[2]),look&&look[3]===Number(choice.service)?'Образ из галереи: '+look[1]:'','Барбер: '+(master?master[0]:'любой мастер'),'Дата: '+dateName(choice.date)+', '+choice.time+' (мск)',choice.name?.trim()?'Имя: '+choice.name.trim():'',choice.comment?.trim()?'Пожелания: '+choice.comment.trim():'','Подтвердите, пожалуйста, время.'].filter(Boolean).join('\n')
}
function wa(data,text){return 'https://wa.me/'+data.phone+'?text='+encodeURIComponent(text)}
global.GR={money,calendar,slots,dateName,cartRows,total,order,booking,wa};
})(window);
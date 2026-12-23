'use strict';
const target='3.0.0-beta.2',button=document.querySelector('#go'),status=document.querySelector('#status'),link=document.querySelector('#open');
function version(worker){return new Promise(resolve=>{if(!worker){resolve(null);return}const channel=new MessageChannel(),timer=setTimeout(()=>{channel.port1.close();resolve(null)},700);channel.port1.onmessage=e=>{clearTimeout(timer);channel.port1.close();resolve(e.data)};try{worker.postMessage('RB_VERSION',[channel.port2])}catch(e){clearTimeout(timer);channel.port1.close();resolve(null)}})}
button.addEventListener('click',async()=>{
  button.disabled=true;link.hidden=true;status.textContent='Перевіряємо файли та встановлюємо кеш…';
  try{
    if(!('serviceWorker' in navigator))throw Error('Service Worker недоступний у цьому браузері.');
    const reg=await navigator.serviceWorker.register('sw.js',{scope:'./',updateViaCache:'none'});
    await reg.update();
    const until=Date.now()+25000;
    while(Date.now()<until){
      if(await version(navigator.serviceWorker.controller)===target){status.textContent='3.0.0-beta.2 активовано. Можна відкрити програму.';link.hidden=false;return}
      if(reg.installing?.state==='redundant')throw Error('Не вдалося встановити кеш 3.0.0-beta.2.');
      await new Promise(r=>setTimeout(r,350));
    }
    throw Error('3.0.0-beta.2 не активовано. Перевірте, чи всі файли 3.0.0-beta.2 опубліковано на GitHub Pages.');
  }catch(e){status.textContent='Помилка: '+e.message+'\nФінансові дані не видалено.'}finally{button.disabled=false}
});

// Only load the finance module (including exchange-rate requests) after acceptance.
(()=>{
  const src=document.currentScript.dataset.app, key='rb-legal', revision='3-beta-1';
  const dialog=document.querySelector('#welcome');
  const copy={
    uk:['Перед початком','Бета-версія для тестових записів. Бюджет зберігається на пристрої. Якщо відкрити хмарний профіль, його дані синхронізуватимуться через Supabase. Для оновлення курсів застосунок звертається до зовнішніх сервісів.','Умови використання','Політика конфіденційності','Приймаю умови використання та підтверджую, що ознайомився(-лася) з політикою конфіденційності.','Продовжити','Не зараз','Можна закрити вкладку або повернутися до умов.','Повернутися','Не вдалося зберегти вибір. Перевір доступ до сховища браузера.','Не вдалося завантажити застосунок. Онови сторінку.'],
    en:['Before you start','Beta for test records only. Budgets are saved on this device. Opening a cloud profile syncs its data via Supabase. The app contacts external services to update exchange rates.','Terms of use','Privacy policy','I accept the terms of use and acknowledge that I have read the privacy policy.','Continue','Not now','You can close this tab or return to the terms.','Go back','Could not save your choice. Check browser storage permissions.','Could not load the app. Refresh this page.'],
    pl:['Zanim zaczniesz','Wersja beta do testów. Budżet jest zapisany na urządzeniu. Otwarcie profilu w chmurze włącza synchronizację jego danych przez Supabase. Aplikacja pobiera kursy walut z zewnętrznych serwisów.','Warunki korzystania','Polityka prywatności','Akceptuję warunki korzystania i potwierdzam zapoznanie się z polityką prywatności.','Kontynuuj','Nie teraz','Możesz zamknąć kartę lub wrócić do warunków.','Wróć','Nie udało się zapisać wyboru. Sprawdź ustawienia pamięci przeglądarki.','Nie udało się uruchomić aplikacji. Odśwież stronę.']
  };
  let lang=navigator.language.slice(0,2),accepted=false;
  try{lang=JSON.parse(localStorage.getItem('rb-set'))?.lang||lang}catch{}
  if(!Object.hasOwn(copy,lang))lang='uk';
  try{accepted=JSON.parse(localStorage.getItem(key))?.revision===revision}catch{}
  async function start(){
    await window.rbInit();
    if(dialog.open)dialog.close();
    const js=document.createElement('script');
    js.src=src;
    js.onerror=()=>{document.querySelector('#app').textContent=copy[lang][10]};
    document.body.append(js);
  }
  if(accepted)return start();
  if(navigator.serviceWorker)navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).catch(()=>{});
  function show(paused=false){
    const c=copy[lang];
    document.documentElement.lang=lang;
    dialog.innerHTML='<header><img src="icon-192.png" alt="" width="40" height="40"><b>R Budget</b><select aria-label="Мова / Language / Język"><option value="uk">Українська</option><option value="pl">Polski</option><option value="en">English</option></select></header>'+
      '<h1 id="welcomeTitle">'+c[0]+'</h1>'+
      (paused?'<p>'+c[7]+'</p><button class="sec">'+c[8]+'</button>':
      '<p>'+c[1]+'</p><a target="_blank" rel="noopener" href="privacy.html#terms-'+lang+'">'+c[2]+' ↗</a><a target="_blank" rel="noopener" href="privacy.html#'+lang+'">'+c[3]+' ↗</a><label><input type="checkbox">'+c[4]+'</label><div role="alert"></div><button class="main" disabled>'+c[5]+'</button><button class="sec">'+c[6]+'</button>');
    const select=dialog.querySelector('select');
    select.value=lang;
    select.onchange=()=>{lang=select.value;show(paused);dialog.querySelector('select').focus()};
    dialog.querySelector('.sec').onclick=()=>{show(!paused);dialog.querySelector('select').focus()};
    if(paused)return;
    const box=dialog.querySelector('input'),go=dialog.querySelector('.main');
    box.onchange=()=>{go.disabled=!box.checked};
    go.onclick=()=>{
      if(!box.checked)return;
      try{
        const settings=JSON.parse(localStorage.getItem('rb-set')||'{}');
        localStorage.setItem('rb-set',JSON.stringify({...settings,lang}));
        const value=JSON.stringify({revision,lang,at:new Date().toISOString()});
        localStorage.setItem(key,value);
        if(localStorage.getItem(key)!==value)throw Error();
      }catch{dialog.querySelector('[role=alert]').textContent=c[9];return}
      start();
    };
  }
  dialog.oncancel=e=>{e.preventDefault();show(true);dialog.querySelector('.sec').focus()};
  show();dialog.showModal();
})();

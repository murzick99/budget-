'use strict';
const $=s=>document.querySelector(s);
const p=n=>String(n).padStart(2,'0');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const tod=()=>{const d=new Date();return d.getFullYear()+'-'+p(d.getMonth()+1)+'-'+p(d.getDate())};
const CUR={UAH:'₴',USD:'$',EUR:'€',PLN:'zł',GBP:'£'},CK=Object.keys(CUR),FOR=CK.filter(c=>c!=='UAH');
const LOC={uk:'uk-UA',en:'en-GB',pl:'pl-PL'};
const CO=['food','home','utils','transport','fun','health','clothes','other'],CI=['salary','side','gift','otherin'];
const OLD={'Їжа':'food','Житло':'home','Комунальні':'utils','Транспорт':'transport','Розваги':'fun','Здоров’я':'health','Одяг':'clothes','Інше':'other','Зарплата':'salary','Підробіток':'side','Подарунок':'gift'};
const COL=['#2f7d68','#3b6fb6','#c4553d','#8a5fb3','#d49a2a','#4a4f57'];
const IC={bal:'<path d="M4 7h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/><path d="M4 7l11-3v3"/><circle cx="16" cy="13.5" r="1.3"/>',home:'<path d="M12 3a9 9 0 1 0 9 9h-9z"/><path d="M15 3.5A9 9 0 0 1 20.5 9H15z"/>',add:'<circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/>',tbl:'<path d="M4 6h16M4 12h16M4 18h16"/>',set:'<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>'};
const T={
uk:{nb:'Сальдо',home:'Огляд',add:'Додати',tbl:'Таблиця',set:'Налаштування',left:'Залишилось',in:'Дохід',ex:'Витрата',exs:'Витрати',spent:'Витрачено {0}% доходу',perday:'Можна витрачати близько {0} на день (днів залишилось: {1})',where:'Куди йдуть гроші',noexp:'Витрат за цей місяць ще немає',recent:'Останні записи',norec:'Записів ще немає',del:'Видалити',sure:'Точно?',byc:'Залишок за валютами',vAll:'Разом {0}',vSep:'За валютами',rates:'Курси валют',upd:'Оновити',sLive:'Оновлено: {0}',sSnap:'Вбудовані курси НБУ від 08.12.2026',sOff:'Немає інтернету. Використовуються останні збережені курси',sErr:'Не вдалося оновити. Використовуються останні збережені курси',sBusy:'Оновлюю…',okr:'Курси оновлено',amt:'Сума',cur:'Валюта',cat:'Категорія',date:'Дата',note:'Нотатка (необов’язково)',ph:'Наприклад, «АТБ»',added:'Додано',colB:'Сальдо',tot:'Разом',nom:'Записів за цей місяць ще немає',bt:'Ваші сальдо',bs:'Торкніться сальдо, щоб працювати з ним: записи додаватимуться саме в нього',bnew:'Нове сальдо',name:'Назва',bph:'Наприклад, картка Mono',bcur:'Основна валюта',color:'Колір',mk:'Створити',edit:'Змінити',save:'Зберегти',cancel:'Скасувати',act:'Активне',sure2:'Точно? Усі записи цього сальдо зникнуть',picked:'Активне сальдо: {0}',theme:'Тема',tA:'Авто',tL:'Світла',tD:'Темна',lang:'Мова',data:'Дані й резервна копія',dnote:'Записи зберігаються лише на цьому пристрої. Зробіть копію, щоб не втратити їх.',bkp:'Скопіювати копію',rst:'Відновити з копії',rstPh:'Вставте сюди текст копії',copied:'Копію скопійовано',bad:'Не вдалося прочитати копію',rdone:'Відновлено',def:'Основне',UAH:'Гривня',USD:'Долар',EUR:'Євро',PLN:'Злотий',GBP:'Фунт',c_food:'Їжа',c_home:'Житло',c_utils:'Комунальні',c_transport:'Транспорт',c_fun:'Розваги',c_health:'Здоров’я',c_clothes:'Одяг',c_other:'Інше',c_salary:'Зарплата',c_side:'Підробіток',c_gift:'Подарунок',c_otherin:'Інше'},
en:{nb:'Balances',home:'Overview',add:'Add',tbl:'Table',set:'Settings',left:'Left',in:'Income',ex:'Expense',exs:'Expenses',spent:'Spent {0}% of income',perday:'You can spend about {0} per day ({1} days left)',where:'Where the money goes',noexp:'No expenses this month yet',recent:'Recent entries',norec:'No entries yet',del:'Delete',sure:'Sure?',byc:'Balance by currency',vAll:'Total {0}',vSep:'By currency',rates:'Exchange rates',upd:'Update',sLive:'Updated: {0}',sSnap:'Built-in NBU rates from 08.12.2026',sOff:'No internet. Last saved rates are used',sErr:'Could not update. Last saved rates are used',sBusy:'Updating…',okr:'Rates updated',amt:'Amount',cur:'Currency',cat:'Category',date:'Date',note:'Note (optional)',ph:'E.g. “Tesco”',added:'Added',colB:'Balance',tot:'Total',nom:'No entries this month yet',bt:'Your balances',bs:'Tap a balance to work with it: new entries go into it',bnew:'New balance',name:'Name',bph:'E.g. Mono card',bcur:'Main currency',color:'Color',mk:'Create',edit:'Edit',save:'Save',cancel:'Cancel',act:'Active',sure2:'Sure? All entries of this balance will be lost',picked:'Active balance: {0}',theme:'Theme',tA:'Auto',tL:'Light',tD:'Dark',lang:'Language',data:'Data and backup',dnote:'Entries are stored only on this device. Make a copy so you don’t lose them.',bkp:'Copy backup',rst:'Restore from backup',rstPh:'Paste the backup text here',copied:'Backup copied',bad:'Could not read the backup',rdone:'Restored',def:'Main',UAH:'Hryvnia',USD:'Dollar',EUR:'Euro',PLN:'Zloty',GBP:'Pound',c_food:'Food',c_home:'Housing',c_utils:'Utilities',c_transport:'Transport',c_fun:'Fun',c_health:'Health',c_clothes:'Clothes',c_other:'Other',c_salary:'Salary',c_side:'Side income',c_gift:'Gift',c_otherin:'Other'},
pl:{nb:'Salda',home:'Przegląd',add:'Dodaj',tbl:'Tabela',set:'Ustawienia',left:'Pozostało',in:'Przychód',ex:'Wydatek',exs:'Wydatki',spent:'Wydano {0}% przychodu',perday:'Możesz wydawać około {0} dziennie (dni do końca: {1})',where:'Na co idą pieniądze',noexp:'Brak wydatków w tym miesiącu',recent:'Ostatnie wpisy',norec:'Brak wpisów',del:'Usuń',sure:'Na pewno?',byc:'Saldo według walut',vAll:'Razem {0}',vSep:'Wg walut',rates:'Kursy walut',upd:'Odśwież',sLive:'Zaktualizowano: {0}',sSnap:'Wbudowane kursy NBU z 08.12.2026',sOff:'Brak internetu. Używane są ostatnio zapisane kursy',sErr:'Nie udało się zaktualizować. Używane są ostatnio zapisane kursy',sBusy:'Aktualizuję…',okr:'Kursy zaktualizowane',amt:'Kwota',cur:'Waluta',cat:'Kategoria',date:'Data',note:'Notatka (opcjonalnie)',ph:'Np. „Biedronka”',added:'Dodano',colB:'Saldo',tot:'Razem',nom:'Brak wpisów w tym miesiącu',bt:'Twoje salda',bs:'Dotknij salda, aby z nim pracować: nowe wpisy trafią do niego',bnew:'Nowe saldo',name:'Nazwa',bph:'Np. karta Mono',bcur:'Waluta główna',color:'Kolor',mk:'Utwórz',edit:'Zmień',save:'Zapisz',cancel:'Anuluj',act:'Aktywne',sure2:'Na pewno? Wszystkie wpisy tego salda znikną',picked:'Aktywne saldo: {0}',theme:'Motyw',tA:'Auto',tL:'Jasny',tD:'Ciemny',lang:'Język',data:'Dane i kopia zapasowa',dnote:'Wpisy są zapisane tylko na tym urządzeniu. Zrób kopię, aby ich nie stracić.',bkp:'Skopiuj kopię',rst:'Przywróć z kopii',rstPh:'Wklej tutaj tekst kopii',copied:'Skopiowano kopię',bad:'Nie udało się odczytać kopii',rdone:'Przywrócono',def:'Główne',UAH:'Hrywna',USD:'Dolar',EUR:'Euro',PLN:'Złoty',GBP:'Funt',c_food:'Jedzenie',c_home:'Mieszkanie',c_utils:'Opłaty',c_transport:'Transport',c_fun:'Rozrywka',c_health:'Zdrowie',c_clothes:'Ubrania',c_other:'Inne',c_salary:'Pensja',c_side:'Dodatkowe',c_gift:'Prezent',c_otherin:'Inne'}};
/* ---- збереження ---- */
const K='budget-v1',KS='rb-set';
let D={tx:[],bals:[],act:0,view:'all',cur:'UAH',rates:{USD:45.035,EUR:48.9118,PLN:11.0231,GBP:58.36},rt:{src:'snap',ts:'2026-12-08'}};
let ST={theme:'auto',lang:'uk'};
try{
  const o=JSON.parse(localStorage.getItem(K)||'{}');Object.assign(D,o);
  const s=JSON.parse(localStorage.getItem(KS)||'null');
  if(s)Object.assign(ST,s);else{if(o.theme)ST.theme=o.theme;if(o.lang)ST.lang=o.lang;}
}catch(e){}
if(!T[ST.lang])ST.lang='uk';
if(!['auto','light','dark'].includes(ST.theme))ST.theme='auto';
if(D.view!=='sep')D.view='all';
if(D.rt.src==='manual')D.rt={src:'snap',ts:'2026-12-08'};
if(!D.bals.length)D.bals=[{id:1,name:T[ST.lang].def,cur:'UAH'}];
D.bals.forEach((b,i)=>{if(!b.color)b.color=COL[i%COL.length]});
if(!D.bals.some(b=>b.id===D.act))D.act=D.bals[0].id;
D.tx.forEach(x=>{if(!CUR[x.cur])x.cur='UAH';if(!x.bid)x.bid=D.bals[0].id;if(OLD[x.cat])x.cat=(x.cat==='Інше'&&x.type==='in')?'otherin':OLD[x.cat]});
const saveD=()=>{try{localStorage.setItem(K,JSON.stringify(D))}catch(e){}};
const saveS=()=>{try{localStorage.setItem(KS,JSON.stringify(ST))}catch(e){}};
saveD();saveS();
try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}
/* ---- допоміжне ---- */
const t=(k,...a)=>((T[ST.lang]||T.uk)[k]??T.uk[k]??k).replace(/\{(\d)\}/g,(m,i)=>a[i]);
const B=()=>D.bals.find(b=>b.id===D.act)||D.bals[0];
const R=c=>c==='UAH'?1:D.rates[c];
const cv=(a,f,to)=>f===to?a:a*R(f)/R(to);
const fm=(n,c)=>n.toLocaleString(LOC[ST.lang],{maximumFractionDigits:2})+' '+CUR[c];
const fr=(n,c)=>n.toLocaleString(LOC[ST.lang],{maximumFractionDigits:n<1?4:2})+' '+CUR[c];
const cn=k=>t('c_'+k);
let tab='home',ym=tod().slice(0,7),ft='out',ask=null,askb=null,M=null,rerr=0,busy=false,draft={amt:'',note:'',date:tod(),cat:'',cur:''},tt;
function toast(m){const e=$('#toast');e.textContent=m;e.classList.add('show');clearTimeout(tt);tt=setTimeout(()=>e.classList.remove('show'),2300)}
function applyTheme(){
  if(ST.theme==='auto')document.documentElement.removeAttribute('data-theme');
  else document.documentElement.setAttribute('data-theme',ST.theme);
  const dark=ST.theme==='dark'||(ST.theme==='auto'&&window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches);
  const m=document.querySelector('meta[name=theme-color]');if(m)m.content=dark?'#0e1211':'#f4f2ec';
}
function sum(list,to){
  let inc=0,out=0,by={};
  list.forEach(x=>{const a=to?cv(x.amt,x.cur,to):x.amt;if(x.type==='in')inc+=a;else{out+=a;by[x.cat]=(by[x.cat]||0)+a}});
  return {inc,out,by};
}
const seg=(items,cur,a)=>`<div class="seg">${items.map(([v,l])=>`<button data-a="${a}" data-v="${v}" class="${v===cur?'on':''}">${l}</button>`).join('')}</div>`;
/* ---- блоки ---- */
function hero(s,c,lbl,y,m){
  const left=s.inc-s.out,pct=s.inc>0?Math.min(100,s.out/s.inc*100):(s.out>0?100:0);
  let hint='';
  if(ym===tod().slice(0,7)&&left>0){const dl=new Date(y,m,0).getDate()-new Date().getDate()+1;hint=`<div class="hs" style="margin-top:6px">${t('perday',fm(left/dl,c),dl)}</div>`}
  return `<section class="hero"><div class="hl">${t('left')} · ${lbl}</div><div class="hbig">${fm(left,c)}</div>
  <div class="hrow"><span>▲ ${t('in')} ${fm(s.inc,c)}</span><span>▼ ${t('exs')} ${fm(s.out,c)}</span></div>
  <div class="hbar"><i style="width:${pct}%"></i></div><div class="hs">${t('spent',Math.round(pct))}</div>${hint}</section>`;
}
function cats(s,c){
  const rows=Object.entries(s.by).sort((a,b)=>b[1]-a[1]);
  return `<div class="card"><h3>${t('where')}</h3>`+(rows.length?rows.map(([k,v])=>`<div class="cat"><div class="row"><span>${esc(cn(k))}</span><span>${fm(v,c)} <span class="lbl">· ${Math.round(v/s.out*100)}%</span></span></div><div class="bar"><i style="width:${v/s.out*100}%"></i></div></div>`).join(''):`<div class="empty">${t('noexp')}</div>`)+'</div>';
}
function tbl(rows,to,c,lbl){
  let run=0,inc=0,out=0;
  let h=`<div class="card"><h3>${lbl}</h3><div class="tw"><table><thead><tr><th>${t('date')}</th><th>${t('cat')}</th><th>${t('in')}</th><th>${t('ex')}</th><th>${t('colB')}</th><th></th></tr></thead><tbody>`;
  rows.forEach(x=>{
    const a=to?cv(x.amt,x.cur,to):x.amt,isIn=x.type==='in';
    run+=isIn?a:-a;if(isIn)inc+=a;else out+=a;
    const o=to&&x.cur!==to?`<small>${fm(x.amt,x.cur)}</small>`:'';
    h+=`<tr><td>${x.date.slice(8)}.${x.date.slice(5,7)}</td><td>${esc(cn(x.cat))}${x.note?`<small>${esc(x.note)}</small>`:''}</td><td class="in">${isIn?fm(a,c)+o:''}</td><td class="out">${isIn?'':fm(a,c)+o}</td><td class="${run<0?'out':''}">${fm(run,c)}</td><td><button class="x${ask===x.id?' ask':''}" data-a="del" data-id="${x.id}">${ask===x.id?'?':'🗑'}</button></td></tr>`;
  });
  return h+`</tbody><tfoot><tr><td colspan="2">${t('tot')}</td><td class="in">${fm(inc,c)}</td><td class="out">${fm(out,c)}</td><td class="${inc-out<0?'out':''}">${fm(inc-out,c)}</td><td></td></tr></tfoot></table></div></div>`;
}
function status(){
  const r=D.rt;let s;
  if(busy)return t('sBusy');
  if(r.src==='live')s=t('sLive',new Date(r.ts).toLocaleString(LOC[ST.lang],{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'}));
  else s=t('sSnap');
  if(rerr)s=t(rerr===2?'sOff':'sErr')+' · '+s;
  return s;
}
const optC=sel=>CK.map(c=>`<option value="${c}"${c===sel?' selected':''}>${CUR[c]} ${esc(t(c))}</option>`).join('');
/* ---- вкладки ---- */
function tabBal(y,m){
  const inM=x=>x.date.startsWith(ym);
  let h=`<div class="ptitle">${t('bt')}</div><p class="sub">${t('bs')}</p>`;
  D.bals.forEach(x=>{
    const s=sum(D.tx.filter(z=>z.bid===x.id&&inM(z)),x.cur),l=s.inc-s.out,on=x.id===D.act;
    h+=`<div class="card bc${on?' on':''}" style="--bc:${x.color}" data-a="pick" data-id="${x.id}"><div class="row"><div><b>${esc(x.name)}</b><div class="lbl">${esc(t(x.cur))} ${CUR[x.cur]}</div></div>${on?`<span class="badge">✓ ${t('act')}</span>`:''}</div>
    <div class="bnum ${l<0?'out':''}">${fm(l,x.cur)}</div>
    <div class="row lbl"><span>▲ ${fm(s.inc,x.cur)} &nbsp; ▼ ${fm(s.out,x.cur)}</span><button class="lnk" data-a="edit" data-id="${x.id}">${t('edit')}</button></div>
    ${on?`<div class="qa"><button data-a="tab" data-t="home">${t('home')}</button><button class="pri" data-a="tab" data-t="add">＋ ${t('add')}</button></div>`:''}</div>`;
  });
  return h+`<button class="main" data-a="new">＋ ${t('bnew')}</button>`;
}
function tabHome(list,used,b,y,m){
  const base=b.cur,sep=D.view==='sep';
  let h=seg([['all',t('vAll',CUR[base])],['sep',t('vSep')]],D.view,'view');
  if(sep)(used.length?used:[base]).forEach(c=>{const s=sum(list.filter(x=>x.cur===c),null);h+=hero(s,c,esc(t(c))+' '+CUR[c],y,m)+cats(s,c)});
  else{
    const s=sum(list,base);h+=hero(s,base,esc(b.name),y,m)+cats(s,base);
    if(used.length>1||(used.length===1&&used[0]!==base))h+=`<div class="card"><h3>${t('byc')}</h3>`+used.map(c=>{const z=sum(list.filter(x=>x.cur===c),null),l=z.inc-z.out;return `<div class="row" style="padding:6px 0"><span>${esc(t(c))}</span><span class="${l<0?'out':''}">${fm(l,c)}</span></div>`}).join('')+'</div>';
  }
  h+=`<div class="card"><h3>${t('recent')}</h3>`+(list.length?list.slice().reverse().slice(0,8).map(x=>`<div class="rec"><div>${esc(cn(x.cat))}${x.note?` · ${esc(x.note)}`:''}<small>${x.date.slice(8)}.${x.date.slice(5,7)}</small></div><b class="${x.type==='in'?'in':'out'}">${x.type==='in'?'+':'−'}${fm(x.amt,x.cur)}</b><button class="del${ask===x.id?' ask':''}" data-a="del" data-id="${x.id}">${ask===x.id?t('sure'):t('del')}</button></div>`).join(''):`<div class="empty">${t('norec')}</div>`)+'</div>';
  h+=`<div class="card"><div class="row"><h3>${t('rates')}</h3><button class="lnk" data-a="upd">↻ ${t('upd')}</button></div><div class="rg">${CK.filter(c=>c!==base).map(c=>`<div class="rt"><span>1 ${CUR[c]}</span><b>${fr(R(c)/R(base),base)}</b></div>`).join('')}</div><div class="lbl">${status()}</div></div>`;
  return h;
}
function tabAdd(b){
  const cs=ft==='in'?CI:CO;if(!cs.includes(draft.cat))draft.cat=cs[0];if(!CUR[draft.cur])draft.cur=b.cur;
  return `<div class="card">${seg([['in',t('in')],['out',t('ex')]],ft,'type')}
  <label for="amt" style="margin-top:0">${t('amt')}</label><input id="amt" class="amt" type="text" inputmode="decimal" placeholder="0" value="${esc(draft.amt)}">
  <label>${t('cur')}</label><div class="chips">${CK.map(c=>`<button class="chip${c===draft.cur?' on':''}" data-a="pcur" data-v="${c}">${CUR[c]} ${c}</button>`).join('')}</div>
  <label>${t('cat')}</label><div class="chips">${cs.map(c=>`<button class="chip${c===draft.cat?' on':''}" data-a="pcat" data-v="${c}">${esc(cn(c))}</button>`).join('')}</div>
  <label for="dt">${t('date')}</label><input id="dt" type="date" value="${draft.date}">
  <label for="nt">${t('note')}</label><input id="nt" type="text" placeholder="${esc(t('ph'))}" value="${esc(draft.note)}">
  <button class="main" data-a="add">${t('add')}</button></div>`;
}
function tabTbl(list,used,b){
  const base=b.cur,sep=D.view==='sep';
  let h=seg([['all',t('vAll',CUR[base])],['sep',t('vSep')]],D.view,'view');
  if(!list.length)return h+`<div class="card"><div class="empty">${t('nom')}</div></div>`;
  if(sep)used.forEach(c=>{h+=tbl(list.filter(x=>x.cur===c),null,c,esc(t(c))+' '+CUR[c])});
  else h+=tbl(list,base,base,esc(b.name)+' · '+CUR[base]);
  return h;
}
function tabSet(){
  return `<div class="card"><h3>${t('theme')}</h3>${seg([['auto',t('tA')],['light',t('tL')],['dark',t('tD')]],ST.theme,'theme').replace('class="seg"','class="seg" style="margin:8px 0 0;box-shadow:none;background:var(--bg)"')}</div>
  <div class="card"><h3>${t('lang')}</h3>${seg([['uk','Українська'],['en','English'],['pl','Polski']],ST.lang,'lang').replace('class="seg"','class="seg" style="margin:8px 0 0;box-shadow:none;background:var(--bg)"')}</div>
  <div class="card"><h3>${t('data')}</h3><div class="lbl">${t('dnote')}</div><button class="sec" data-a="bkp">${t('bkp')}</button>
  <label for="rs">${t('rst')}</label><textarea id="rs" rows="3" placeholder="${esc(t('rstPh'))}"></textarea><button class="sec" data-a="rstGo">${t('rst')}</button></div>`;
}
function render(){
  document.documentElement.lang=ST.lang;
  const b=B(),[y,m]=ym.split('-').map(Number);
  const list=D.tx.filter(x=>x.bid===b.id&&x.date.startsWith(ym)).sort((a,c)=>a.date.localeCompare(c.date)||a.id-c.id);
  const used=CK.filter(c=>list.some(x=>x.cur===c));
  let h='';
  if(tab==='set')h+=`<div class="ptitle">${t('set')}</div>`;
  else h+=`<button class="bchip" style="--bc:${b.color}" data-a="tab" data-t="bal"><i></i><span>${esc(b.name)}</span><em>${CUR[b.cur]}</em></button><div class="mnav"><button class="ib" data-a="prev">‹</button><b>${new Date(y,m-1,1).toLocaleDateString(LOC[ST.lang],{month:'long',year:'numeric'})}</b><button class="ib" data-a="next">›</button></div>`;
  h+={bal:()=>tabBal(y,m),home:()=>tabHome(list,used,b,y,m),add:()=>tabAdd(b),tbl:()=>tabTbl(list,used,b),set:tabSet}[tab]();
  $('#app').innerHTML=h;
  $('#nav').innerHTML=['bal','home','add','tbl','set'].map(k=>`<button data-a="tab" data-t="${k}" class="${tab===k?'on':''}"><svg viewBox="0 0 24 24">${IC[k]}</svg>${t(k==='bal'?'nb':k)}</button>`).join('');
}
function renderModal(){
  if(!M){$('#modal').innerHTML='';return}
  const del=M.id&&D.bals.length>1;
  $('#modal').innerHTML=`<div class="ov"><div class="sheet"><h3 style="font-size:20px">${M.id?t('edit'):t('bnew')}</h3>
  <label for="mn">${t('name')}</label><input id="mn" type="text" maxlength="30" placeholder="${esc(t('bph'))}" value="${esc(M.name)}">
  <label for="mc">${t('bcur')}</label><select id="mc">${optC(M.cur)}</select>
  <label>${t('color')}</label><div class="sw">${COL.map(c=>`<button style="--c:${c}" class="${c===M.color?'on':''}" data-a="mcol" data-v="${c}"></button>`).join('')}</div>
  <button class="main" data-a="msave">${M.id?t('save'):t('mk')}</button>
  ${del?`<button class="sec dng" data-a="mdel">${askb===M.id?t('sure2'):t('del')}</button>`:''}
  <button class="sec" data-a="close">${t('cancel')}</button></div></div>`;
}
function grab(){if(tab==='add'&&$('#amt')){draft.amt=$('#amt').value;draft.date=$('#dt').value;draft.note=$('#nt').value}}
function grabM(){if(M&&$('#mn')){M.name=$('#mn').value;M.cur=$('#mc').value}}
const soft=()=>{grab();render()};
/* ---- курси ---- */
function applyRates(n){D.rates=Object.assign({},D.rates,n);D.rt={src:'live',ts:new Date().toISOString()};rerr=0;saveD()}
async function upd(man){
  if(busy)return;
  if(typeof navigator!=='undefined'&&navigator.onLine===false){rerr=2;soft();if(man)toast(t('sOff'));return}
  busy=true;rerr=0;soft();
  const ok=n=>FOR.every(c=>Number.isFinite(n[c])&&n[c]>0);
  const fin=g=>{busy=false;if(g){applyRates(g);if(man)toast(t('okr'))}else{rerr=1;if(man)toast(t('sErr'))}soft()};
  try{
    const r=await fetch('https://open.er-api.com/v6/latest/UAH',{cache:'no-store'});const j=await r.json();
    const n={};FOR.forEach(c=>n[c]=1/j.rates[c]);if(!ok(n))throw 0;return fin(n);
  }catch(e){}
  try{
    const r=await fetch('https://bank.gov.ua/NBUStatService/v1/statdirectory/exchange?json',{cache:'no-store'});const j=await r.json();
    const n={};FOR.forEach(c=>{const x=j.find(z=>z.cc===c);n[c]=x?Number(x.rate):NaN});if(!ok(n))throw 0;return fin(n);
  }catch(e){}
  fin(null);
}
/* ---- події ---- */
document.addEventListener('click',e=>{
  if(e.target.classList&&e.target.classList.contains('ov')){M=null;askb=null;renderModal();return}
  const bt=e.target.closest('[data-a]');if(!bt)return;
  const a=bt.dataset.a,id=+bt.dataset.id,v=bt.dataset.v;
  if(a==='tab'){grab();tab=bt.dataset.t;ask=null}
  else if(a==='prev'||a==='next'){
    grab();let [y,m]=ym.split('-').map(Number);m+=a==='next'?1:-1;
    if(m<1){m=12;y--}if(m>12){m=1;y++}ym=y+'-'+p(m);ask=null;
  }
  else if(a==='view'){D.view=v;saveD()}
  else if(a==='theme'){ST.theme=v;saveS();applyTheme()}
  else if(a==='lang'){ST.lang=v;saveS()}
  else if(a==='pick'){D.act=id;saveD();toast(t('picked',B().name))}
  else if(a==='edit'){const x=D.bals.find(z=>z.id===id);M={id,name:x.name,cur:x.cur,color:x.color};askb=null;renderModal();render();return}
  else if(a==='new'){M={id:0,name:'',cur:D.cur||'UAH',color:COL[D.bals.length%COL.length]};askb=null;renderModal();return}
  else if(a==='mcol'){grabM();M.color=v;renderModal();return}
  else if(a==='close'){M=null;askb=null;renderModal();return}
  else if(a==='msave'){
    grabM();const nm=M.name.trim()||(t('bnew')+' '+(D.bals.length+1));
    if(M.id){const x=D.bals.find(z=>z.id===M.id);if(x){x.name=nm;x.cur=M.cur;x.color=M.color}}
    else{const nb={id:Date.now(),name:nm,cur:M.cur,color:M.color};D.bals.push(nb);D.act=nb.id;D.cur=nb.cur}
    saveD();M=null;askb=null;renderModal();
  }
  else if(a==='mdel'){
    if(askb===M.id){D.bals=D.bals.filter(z=>z.id!==M.id);D.tx=D.tx.filter(z=>z.bid!==M.id);if(D.act===M.id)D.act=D.bals[0].id;saveD();M=null;askb=null;renderModal()}
    else{askb=M.id;grabM();renderModal();return}
  }
  else if(a==='type'){grab();ft=v;draft.cat=''}
  else if(a==='pcat'){grab();draft.cat=v}
  else if(a==='pcur'){grab();draft.cur=v}
  else if(a==='upd'){upd(true);return}
  else if(a==='add'){
    grab();const n=parseFloat(String(draft.amt).replace(/\s/g,'').replace(',','.'));
    if(!(n>0)||!draft.date){$('#amt').focus();return}
    D.tx.push({id:Date.now(),bid:B().id,type:ft,amt:n,cur:draft.cur,cat:draft.cat,note:draft.note.trim(),date:draft.date});D.cur=draft.cur;saveD();
    ym=draft.date.slice(0,7);draft={amt:'',note:'',date:tod(),cat:'',cur:''};tab='home';toast(t('added'));
  }
  else if(a==='del'){if(ask===id){D.tx=D.tx.filter(z=>z.id!==id);saveD();ask=null}else ask=id}
  else if(a==='bkp'){
    const txt=JSON.stringify({d:D,s:ST});$('#rs').value=txt;
    try{navigator.clipboard.writeText(txt).then(()=>toast(t('copied')),()=>{$('#rs').select()})}catch(err){$('#rs').select()}
    return;
  }
  else if(a==='rstGo'){
    try{
      const o=JSON.parse($('#rs').value);
      if(!o.d||!Array.isArray(o.d.tx)||!Array.isArray(o.d.bals)||!o.d.bals.length)throw 0;
      D=Object.assign(D,o.d);if(o.s&&T[o.s.lang])ST=Object.assign(ST,o.s);
      if(!D.bals.some(z=>z.id===D.act))D.act=D.bals[0].id;
      saveD();saveS();applyTheme();toast(t('rdone'));
    }catch(err){toast(t('bad'));return}
  }
  render();renderModal();
});
window.addEventListener('online',()=>upd(false));
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&(D.rt.src!=='live'||Date.now()-new Date(D.rt.ts)>600000))upd(false)});
applyTheme();render();upd(false);
if('serviceWorker' in navigator&&/^https?:$/.test(location.protocol))navigator.serviceWorker.register('sw.js').catch(()=>{});

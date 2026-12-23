(()=>{
'use strict';
const host='https://czbwiwyhaqlbkvjptmas.supabase.co',key='sb_publishable_H1QxgQUF_pf5mAUGbkm9DQ_RardZY7I';
const modal=document.querySelector('#cloud'),active='rb3-active',slot=id=>'rb3-data-'+id;
let auth,uid='',email='',status='local',busy=false,timer,ready=false,blocked=false;
const words={
uk:'Акаунт і синхронізація|Лише на пристрої|Увійти|Реєстрація|Відновити пароль|Електронна пошта|Пароль (від 12 символів)|Закрити|Підтвердити|Код із листа|Новий пароль|Оновити пароль|Синхронізувати|Вийти|Синхронізовано|Зміни на пристрої. Повторимо пізніше.|Перевіряємо…|Не вдалося виконати дію. Перевір мережу, дані входу й налаштування сервера.|Продовжити з хмарним бюджетом|Скопіювати місцевий бюджет у хмару|Почати з порожнього бюджету|У хмарі вже є бюджет. Локальний бюджет залишиться окремо.|Копія включає рахунки, операції, нотатки та плани. Дані доступні адміністратору сервера. На пристрої залишається локальна копія.|Зміни на обох пристроях. Автоматичну заміну зупинено.|Є нові дані. Відкрий налаштування та синхронізуй.|Отримати версію з сервера|Зберегти на сервері мою версію|Замінити іншу версію бюджету? Спершу завантаж обидві копії.|Завантажити серверну копію|Завантажити мою копію|Є невідправлені зміни. Вони залишаться на цьому пристрої до наступного входу. Вийти?|Вхід потрібен повторно|Пошта та дані синхронізації обробляються Supabase. Див. політику конфіденційності.|Перевір пошту. Введи код із листа.|Увійти знову|Дані не вдалося перевірити. Синхронізацію зупинено.',
en:'Account and sync|On this device only|Sign in|Register|Reset password|Email|Password (12+ characters)|Close|Verify|Email code|New password|Update password|Sync now|Sign out|Synced|Saved locally. Will retry later.|Checking…|Could not complete the action. Check connection, credentials and server settings.|Open cloud budget|Copy local budget to cloud|Start with an empty budget|A cloud budget exists. Your local budget stays separate.|Includes accounts, transactions, notes and plans. Server administrators can access the data. A local copy remains on this device.|Changes on both devices. Automatic replacement paused.|New data available. Sync in settings.|Use server version|Replace server with my version|Replace the other budget version? Download both copies first.|Download server copy|Download my copy|Unsynced changes will stay on this device until you sign in again. Sign out?|Sign in again to sync|Supabase processes email and sync data. See the privacy policy.|Check your email and enter the code.|Sign in again|Validation failed. Sync paused.',
pl:'Konto i synchronizacja|Tylko na urządzeniu|Zaloguj się|Zarejestruj się|Odzyskaj hasło|E-mail|Hasło (min. 12 znaków)|Zamknij|Potwierdź|Kod z wiadomości|Nowe hasło|Zmień hasło|Synchronizuj|Wyloguj się|Zsynchronizowano|Zapisano lokalnie. Spróbujemy później.|Sprawdzanie…|Nie udało się wykonać operacji. Sprawdź sieć, dane logowania i ustawienia serwera.|Otwórz budżet w chmurze|Skopiuj lokalny budżet do chmury|Zacznij z pustym budżetem|Budżet w chmurze już istnieje. Lokalny budżet pozostanie oddzielny.|Kopia zawiera konta, transakcje, notatki i plany. Administrator serwera ma dostęp do danych. Na urządzeniu pozostaje lokalna kopia.|Zmiany na obu urządzeniach. Automatyczne zastępowanie wstrzymane.|Dostępne nowe dane. Zsynchronizuj w ustawieniach.|Użyj wersji z serwera|Zastąp dane na serwerze moją wersją|Zastąpić drugą wersję budżetu? Najpierw pobierz obie kopie.|Pobierz kopię z serwera|Pobierz moją kopię|Niewysłane zmiany pozostaną na urządzeniu do kolejnego logowania. Wylogować się?|Zaloguj się ponownie|Supabase przetwarza e-mail i dane synchronizacji. Zobacz politykę prywatności.|Sprawdź pocztę i wpisz kod.|Zaloguj się ponownie|Nie można zweryfikować danych. Synchronizacja zatrzymana.'
};
const w=i=>words[ST.lang].split('|')[i],btn=(a,i)=>'<button type="button" class="sec" data-cloud="'+a+'">'+w(i)+'</button>';
window.rbContent=d=>JSON.stringify([d.bals,d.tx,d.budgets,d.goals,d.recurring,d.quarantine]);
const client=()=>auth??=new RBAuth.AuthClient({url:host+'/auth/v1',headers:{apikey:key,Authorization:'Bearer '+key},storageKey:'rb3-session',detectSessionInUrl:false});
async function session(){const {data,error}=await client().getSession();if(error||!data.session)throw Error('session');return data.session}
window.rbInit=async()=>{
 try{
  const id=localStorage.getItem(active);if(!id)return;
  const s=await session();
  if(id===s.user.id&&localStorage.getItem(slot(id))){uid=id;email=s.user.email;window.rbKey=slot(id);status=16}
 }catch{status=31}
};
window.rbCard=()=>'<div class="card"><h3>'+w(0)+'</h3><div class="lbl" role="status" id="rbstatus">'+esc(email)+' '+w(status==='local'?1:status)+'</div>'+(!uid?btn('login',2)+btn('signup',3)+btn('reset',4):btn('sync',12)+'<button type="button" class="sec" data-cloud="mail">'+label(0)+'</button>'+btn('logout',13))+'</div>';
function note(n){status=n;const el=document.querySelector('#rbstatus');if(el)el.textContent=email+' '+w(n)}
function show(html){
 modal.innerHTML='<h2 id="cloudTitle">'+w(0)+'</h2>'+html+'<div role="alert"></div>'+btn('close',7);
 if(!modal.open)modal.showModal();
 modal.querySelector('input,button')?.focus()
}
function field(name,type,label,auto){return '<label>'+w(label)+'<input required name="'+name+'" type="'+type+'" autocomplete="'+auto+'" '+(auto==='new-password'?'minlength="12"':'')+'></label>'}
function form(mode){
 const code=['verify','recover'].includes(mode);
 show('<form data-mode="'+mode+'"><p>'+w(code?33:32)+'</p>'+
 (code?field('token','text',9,'one-time-code'):mode==='change'?'':field('email','email',5,'email'))+
 (code||mode==='reset'?'':field('password','password',mode==='change'?10:6,mode==='login'?'current-password':'new-password'))+
 '<button class="main">'+w(({login:2,signup:3,reset:4,verify:8,recover:8,change:11})[mode])+'</button></form>')
}
let account,remote,pendingEmail;
async function api(id,method='GET',payload,revision){
 const s=await session();if(s.user.id!==id)throw Error('session');
 const query=method==='POST'?'':('?owner_id=eq.'+encodeURIComponent(id)+(revision?'&revision=eq.'+encodeURIComponent(revision):''));
 const res=await fetch(host+'/rest/v1/rb_v3'+query,{method,headers:{apikey:key,Authorization:'Bearer '+s.access_token,'Content-Type':'application/json',Prefer:'return=representation'},body:payload===undefined?undefined:JSON.stringify({payload}),cache:'no-store',signal:AbortSignal.timeout(18000)});
 if(!res.ok)throw Error(res.status===401?'session':'api');
 const rows=await res.json();if(!Array.isArray(rows)||rows.length>1||rows.some(r=>r.owner_id!==id||!r.revision))throw Error('invalid');
 return rows[0]
}
function decode(row){
 const r=parseBackup(row.payload);
 if(!r.ok||r.warn.length||r.data.v!==VER)throw Error('invalid');
 return {...r.data,rbRevision:row.revision,rbDirty:false}
}
async function choose(){
 account=(await session()).user.id;
 remote=await api(account);
 if(remote)decode(remote);
 show('<p>'+w(22)+'</p>'+(remote||localStorage.getItem(slot(account))?'<p>'+w(21)+'</p>'+btn('open',18):btn('copy',19)+btn('empty',20)))
}
async function enter(action){
 const k=slot(account);
 if((await session()).user.id!==account)throw Error('session');
 if(!localStorage.getItem(k)){
  if(action==='open'){if(!remote)throw Error();localStorage.setItem(k,JSON.stringify(decode(remote)))}
  else if(action==='copy'){
   if(LOCK||saveFail||expectedRaw!==localStorage.getItem(K))throw Error('invalid');
   localStorage.setItem(k,JSON.stringify({...D,rbDirty:true,rbRevision:''}))
  }else if(action==='empty')localStorage.setItem(k,JSON.stringify({v:VER,bals:[],tx:[],rbDirty:true,rbRevision:''}));
 }
 localStorage.setItem(active,account);location.reload()
}
const mailLabels={
 uk:['Змінити пошту','Нова адреса','Надіслати коди','Введи код із листа на нову адресу','Тепер введи код із листа на попередню адресу','Пошту змінено','Вкажи іншу адресу','Код недійсний або застарів. Перевір адресу й код.','Зачекай перед повторною спробою.','Запит не завершено. Перевір обидві скриньки та спробуй ще раз.'],
 en:['Change email','New email address','Send codes','Enter the code sent to your new address','Now enter the code sent to your previous address','Email updated','Enter a different address','Invalid or expired code. Check the address and code.','Wait before retrying.','Request incomplete. Check both inboxes and try again.'],
 pl:['Zmień e-mail','Nowy adres e-mail','Wyślij kody','Wpisz kod wysłany na nowy adres','Teraz wpisz kod wysłany na poprzedni adres','Adres e-mail zmieniony','Wpisz inny adres','Kod jest błędny lub wygasł. Sprawdź adres i kod.','Odczekaj przed ponowną próbą.','Nie ukończono zmiany. Sprawdź obie skrzynki i spróbuj ponownie.']
};
const label=i=>(mailLabels[ST.lang]||mailLabels.en)[i];
let change=null;
function mailForm(step){
 const target=step==='new'?change.next:change.old;
 show('<form data-mode="mail-'+step+'"><label>'+(step==='start'?label(1):
 label(step==='new'?3:4)+'<br><b style="overflow-wrap:anywhere">'+esc(target)+'</b>')+
 (step==='start'?'<input required type="email" name="address" autocomplete="off" maxlength="254">':
 '<input required name="otp" inputmode="numeric" autocomplete="one-time-code" pattern="[0-9]{6,10}" maxlength="10">')+
 '</label><button class="main">'+(step==='start'?label(2):w(8))+'</button></form>')
}
async function mailUser(){
 if(!uid||localStorage.getItem(active)!==uid||(await session()).user.id!==uid)throw Error('session');
 const {data,error}=await client().getUser();
 if(error)throw error;
 if(data.user?.id!==uid)throw Error('session');
 return data.user
}
function mailDone(user){
 email=user.email;note(status);change=null;
 show('<p>'+label(5)+'</p><b style="overflow-wrap:anywhere">'+esc(email)+'</b>')
}
async function mailSubmit(mode,values){
 const fail=i=>{modal.querySelector('[role=alert]').textContent=label(i)};
 if(!change)throw Error('session');
 const user=await mailUser();
 if(change.next&&user.email===change.next)return mailDone(user);
 if(user.email!==change.old)throw Error('session');
 if(mode==='mail-start'){
  const next=values.address.trim().toLowerCase();
  if(next===user.email.toLowerCase())return fail(6);
  const {data,error}=await client().updateUser({email:next});
  if(error)return fail(error.status===429?8:9);
  if(data.user?.id!==uid)throw Error('session');
  change.next=next;
  return mailForm('new')
 }
 if(!change.next||user.new_email&&user.new_email!==change.next)return fail(9);
 const first=mode==='mail-new';
 const {data,error}=await client().verifyOtp({type:'email_change',email:first?change.next:change.old,token:values.otp.trim()});
 if(error)return fail(error.status===429?8:error.status===403||error.status===400?7:9);
 if(data.user?.id&&data.user.id!==uid)throw Error('session');
 const current=await mailUser();
 if(current.email===change.next)return mailDone(current);
 if(first&&current.email===change.old)return mailForm('old');
 fail(9)
}
async function submit(f){
 const mode=f.dataset.mode,o=Object.fromEntries(new FormData(f)),a=client();
 if(mode.startsWith('mail-'))return mailSubmit(mode,o);
 if(o.email)pendingEmail=o.email.trim();
 let result;
 if(mode==='login')result=await a.signInWithPassword(o);
 if(mode==='signup')result=await a.signUp(o);
 if(mode==='reset')result=await a.resetPasswordForEmail(pendingEmail);
 if(mode==='change')result=await a.updateUser(o);
 if(mode==='verify'||mode==='recover')result=await a.verifyOtp({email:pendingEmail,token:o.token.trim(),type:mode==='verify'?'signup':'recovery'});
 if(result.error)throw result.error;
 if(mode==='signup'&&!result.data.session)return form('verify');
 if(mode==='reset')return form('recover');
 if(mode==='recover')return form('change');
 await choose()
}
function assertCurrent(){
 if(LOCK||saveFail||expectedRaw!==localStorage.getItem(K)||localStorage.getItem(active)!==uid)throw Error('invalid')
}
function install(row){
 assertCurrent();
 const d=decode(row);
 localStorage.setItem(K+'-pre-restore',JSON.stringify({at:new Date().toISOString(),data:expectedRaw}));
 localStorage.setItem(K,JSON.stringify(d));ready=false;location.reload()
}
async function push(base){
 assertCurrent();
 const content=window.rbContent(D),payload=makeBackup();
 if(!parseBackup(payload).ok||new Blob([payload]).size>4194304)throw Error('invalid');
 const row=await api(uid,base?'PATCH':'POST',payload,base);
 if(!row){note(23);return}
 assertCurrent();
 D.rbRevision=row.revision;D.rbDirty=content!==window.rbContent(D);
 if(!saveD())throw Error('invalid');
 note(D.rbDirty?15:14)
}
async function sync(manual){
 if(!uid||!ready||modal.open)return;
 assertCurrent();
 if(!navigator.onLine){note(15);return}
 note(16);
 const row=await api(uid);assertCurrent();
 if(!row){
  if(D.rbRevision)throw Error('invalid');
  return push('')
 }
 const d=decode(row);
 if(row.revision===D.rbRevision)return D.rbDirty?push(row.revision):note(14);
 if(window.rbContent(D)===window.rbContent(d)){
  D.rbRevision=row.revision;D.rbDirty=false;if(!saveD())throw Error('invalid');return note(14)
 }
 if(!D.rbDirty){
  if(!modal.open&&!M&&(tab==='home'||(manual&&tab==='set'))&&!document.querySelector('input:focus,textarea:focus'))return install(row);
  return note(24)
 }
 note(23);
 if(manual){
  remote=row;
  show('<p>'+w(23)+'</p>'+btn('mine',29)+btn('theirs',28)+btn('pull',25)+btn('push',26))
 }
}
async function run(fn){
 if(busy)return;
 busy=true;
 try{await fn()}catch(e){
  const n=e.message==='invalid'?35:e.message==='session'?31:!navigator.onLine||e.name==='TimeoutError'?15:17;
  if(modal.open)modal.querySelector('[role=alert]').textContent=w(n);
  else note(n)
 }finally{busy=false}
}
window.rbQueue=()=>{clearTimeout(timer);timer=setTimeout(()=>run(()=>sync(false)),1200)};
window.rbReady=()=>{
 if(!uid)return;
 ready=true;window.rbQueue();setInterval(()=>{if(!document.hidden)run(()=>sync(false))},30000);
 window.addEventListener('online',window.rbQueue);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)window.rbQueue()})
};
window.addEventListener('storage',e=>{if(e.key===active||(uid&&e.key==='rb3-session'&&!e.newValue))location.reload()});
modal.addEventListener('submit',e=>{e.preventDefault();run(()=>submit(e.target))});
modal.addEventListener('cancel',e=>{if(busy)e.preventDefault()});
modal.addEventListener('close',()=>{change=null;modal.replaceChildren()});
document.addEventListener('click',e=>{
 const action=e.target.closest('[data-cloud]')?.dataset.cloud;if(!action)return;
 run(async()=>{
  if(action==='mail'){
   const u=await mailUser();
   email=u.email;note(status);change={old:email};
   return mailForm('start')
  }
  if(action==='close')return modal.close();
  if(['login','signup','reset'].includes(action))return form(action);
  if(['copy','empty','open'].includes(action))return enter(action);
  if(action==='sync')return sync(true);
  if(action==='mine'||action==='theirs')return dl('r-budget-'+action+'.json','application/json',action==='mine'?makeBackup():remote.payload);
  if(action==='pull'||action==='push'){
   if(!confirm(w(27)))return;
   if(action==='pull')return install(remote);
   await push(remote.revision);modal.close();return
  }
  if(action==='logout'){
   if(D.rbDirty&&!confirm(w(30)))return;
   ready=false;
   localStorage.removeItem(active);
   try{await client().signOut({scope:'local'})}finally{localStorage.removeItem('rb3-session');location.reload()}
  }
 })
});
})();

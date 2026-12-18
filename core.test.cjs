/* Node.js integration tests of the shipped app.js. DOM and localStorage are mocked;
   these tests do not replace browser/device QA. Run: node --test tests/*.test.cjs */
const {test}=require('node:test');const assert=require('node:assert/strict');
const fs=require('node:fs');const path=require('node:path');const vm=require('node:vm');
const source=fs.readFileSync(path.join(__dirname,'app.js'),'utf8');
const K='budget-v1';
function boot(seed,options={}){
  const store=new Map(Object.entries(options.store||{}));if(seed!==undefined)store.set(K,typeof seed==='string'?seed:JSON.stringify(seed));
  const handlers={},els={};
  const el=()=>({innerHTML:'',textContent:'',classList:{add(){},remove(){},contains(){return false}},setAttribute(){},removeAttribute(){},focus(){},click(){},appendChild(){},remove(){}});
  for(const key of ['#app','#nav','#modal','#toast','meta[name=theme-color]'])els[key]=el();
  const attrs={};const document={querySelector:s=>els[s]||null,querySelectorAll:()=>[],documentElement:{setAttribute:(k,v)=>attrs[k]=v,removeAttribute:k=>delete attrs[k],lang:''},addEventListener:(k,fn)=>handlers[k]=fn,hidden:false,body:el(),createElement:()=>el()};
  const storage={getItem:k=>store.has(k)?store.get(k):null,setItem:(k,v)=>{if(options.fail&&options.fail(k))throw Error('quota');store.set(k,String(v))},key:i=>[...store.keys()][i],get length(){return store.size}};
  const ctx=vm.createContext({console,document,localStorage:storage,navigator:{onLine:false},window:{addEventListener(){}},location:{search:'',protocol:'http:',reload(){}},setTimeout:()=>0,clearTimeout(){},setInterval:()=>0,Date,URL,Blob,AbortController,fetch:()=>Promise.reject(Error('offline'))});
  vm.runInContext(source,ctx,{filename:'app.js'});
  const run=s=>vm.runInContext(s,ctx);const get=s=>JSON.parse(JSON.stringify(run(s)));
  function click(a,more={}){handlers.click({target:{classList:{contains:()=>false},closest:()=>({dataset:{a,...more}})}})}
  function acc(name,cur,init=0){run(`D.bals.push({id:uid(),name:${JSON.stringify(name)},cur:${JSON.stringify(cur)},init:${init},dn:0,ty:'bank',color:COL[0],ic:'🏦',ar:0});D.act=D.bals.at(-1).id;saveD()`);return run('D.act')}
  function tx(bid,type,a,{cur,date,note='',rate='',cat=type==='in'?'salary':'food',edit=null}={}){run(`D.act=${bid};ft=${JSON.stringify(type)};tab='add';editId=${edit??'null'};editG=null;draft={...blank(),amt:${JSON.stringify(String(a))},cur:${JSON.stringify(cur||run('B().cur'))},date:${JSON.stringify(date||run('tod()'))},rate:${JSON.stringify(String(rate))},note:${JSON.stringify(note)},cat:${JSON.stringify(cat)},bid:${bid}}`);click('add');return run('D.tx.at(-1)?.id')}
  function transfer(from,to,amount,fee='',recv='',rate='',edit=null){run(`tab='add';ft='tr';editId=null;editG=${edit??'null'};draft={...blank(),from:${from},to:${to},amt:${JSON.stringify(String(amount))},fee:${JSON.stringify(String(fee))},recv:${JSON.stringify(String(recv))},rate:${JSON.stringify(String(rate))}}`);return run('saveTr()')}
  return {run,get,click,acc,tx,transfer,store,els,attrs,handlers};
}
const sample=()=>({v:3,bals:[{id:11,name:'A',cur:'PLN',init:100000}],tx:[{id:12,bid:11,type:'in',cur:'USD',a:10000,eq:40000,rate:4,date:'2026-10-01',cat:'salary'}],rates:{USD:40,EUR:50,GBP:60,PLN:10},act:11});

test('01 fresh start, all five tabs render without exceptions',()=>{const a=boot();assert.equal(a.run('D.v'),8);for(const tab of ['home','bal','add','ana','tbl','set']){a.run(`tab='${tab}';render()`);assert.ok(a.els['#app'].innerHTML.length>100);assert.doesNotMatch(a.els['#app'].innerHTML,/NaN|Infinity/)}});
test('02 correct initial balance, rollover and monthly cash flow',()=>{const a=boot(),b=a.acc('PLN','PLN',100000);a.tx(b,'in',3000,{date:'2026-11-02'});a.tx(b,'out',2000,{date:'2026-11-03'});const x=a.get(`calc(B(),'2026-11','PLN').H`),y=a.get(`calc(B(),'2026-12','PLN').H`);assert.deepEqual([x.open,x.inc,x.out,x.close],[100000,300000,200000,200000]);assert.deepEqual([y.open,y.inc,y.out,y.close],[200000,0,0,200000]);assert.equal((x.out/x.inc*100).toFixed(2),'66.67');assert.equal(((x.inc-x.out)/x.inc*100).toFixed(2),'33.33')});
test('03 overspending 150%, negative balance, zero-income UI',()=>{const a=boot(),b=a.acc('PLN','PLN');a.tx(b,'in',1000);a.tx(b,'out',1500);a.run("ST.dc='PLN';ds=B().id;render()");assert.match(a.els['#app'].innerHTML,/150\s*%/);assert.match(a.els['#app'].innerHTML,/[−-]50\s*%/);assert.equal(a.run('capital("PLN").net'),-50000);a.run("D.tx=D.tx.filter(x=>x.type==='out');render()");assert.doesNotMatch(a.els['#app'].innerHTML,/NaN|Infinity/)});
test('04 integer cent rounding, invalid date and invalid money',()=>{const a=boot();assert.deepEqual(a.get("[parseMoney('0.01',false),parseMoney('-2,50',true),parseMoney('1.001',false),parseMoney('-1',false),conv(1,0.5),conv(-1,0.5),validDate('2026-02-29'),validDate('2024-02-29')]"),[1,-250,null,null,1,-1,false,true]);assert.throws(()=>a.run('conv(99999999999,999999)'))});
test('05 five-currency historical income remains fixed after rates refresh and restart',()=>{const a=boot(),b=a.acc('A','PLN');a.tx(b,'in','10.01',{cur:'USD',rate:'4.1',date:'2026-11-03'});assert.equal(a.run('D.tx[0].eq'),4104);const expr="CK.map(c=>calc(B(),'2026-11',c).H.inc)";const before=a.get(expr);a.run('D.rates={USD:60,EUR:90,PLN:12,GBP:100};saveD()');assert.deepEqual(a.get(expr),before);const reload=boot(undefined,{store:Object.fromEntries(a.store)});assert.deepEqual(reload.get(expr),before)});
test('06 valuation uses current rates; historical transaction retains recorded amount',()=>{const a=boot(),b=a.acc('A','PLN');a.tx(b,'in',100,{cur:'USD',rate:'4',date:'2026-11-03'});const v=a.run("capital('PLN').net");a.run('D.rates.USD*=2');assert.equal(a.run("calc(B(),'2026-11','PLN').H.inc"),40000);assert.ok(a.run("capital('PLN').net")>v)});
test('07 same-currency transfer, fee only is expense, balances reconcile',()=>{const a=boot(),f=a.acc('A','PLN',100000),t=a.acc('B','PLN',10000);assert.equal(a.transfer(f,t,500,10),true);assert.equal(a.run('D.tx.length'),3);assert.equal(a.run('new Set(D.tx.map(x=>x.gid)).size'),1);assert.deepEqual(a.get(`[valN(natMap(tod()).get(${f}),'PLN'),valN(natMap(tod()).get(${t}),'PLN'),capital('PLN').net]`),[49000,60000,109000]);assert.deepEqual(a.get("(()=>{const v=flow(range(),new Set(D.bals.map(b=>b.id)),'PLN',new Map(D.bals.map(b=>[b.id,b])));return [v.inc,v.out]})()"),[0,1000])});
test('08 cross-currency transfer uses actual received amount; editing preserves linked legs',()=>{const a=boot(),f=a.acc('A','PLN',100000),t=a.acc('B','EUR',0);assert.equal(a.transfer(f,t,500,5,100),true);const gid=a.run('D.tx[0].gid');assert.equal(a.run("D.tx.find(x=>x.type==='tin').a"),10000);assert.equal(a.run("D.tx.find(x=>x.type==='tin').trate"),.2);a.run(`M={k:'tr',gid:${gid}}`);a.click('tredit');assert.equal(a.run('saveTr()'),true);assert.equal(a.run('D.tx.length'),3);assert.equal(a.run("D.tx.find(x=>x.type==='tin').a"),10000);a.run(`M={k:'tr',gid:${gid}}`);a.click('trdel');assert.equal(a.run('D.tx.length'),3);a.click('trdel');assert.equal(a.run('D.tx.length'),0)});
test('09 reject same-account transfer and negative fee',()=>{const a=boot(),f=a.acc('A','PLN'),t=a.acc('B','PLN');assert.equal(a.transfer(f,f,100),false);assert.equal(a.transfer(f,t,100,'-1'),false);assert.equal(a.run('D.tx.length'),0)});
test('10 edit and delete ordinary transaction by ID; display correct account',()=>{const a=boot(),f=a.acc('A','PLN'),id=a.tx(f,'in',10,{cur:'USD',rate:4,note:'note'}),t=a.acc('B','EUR');a.run(`M={k:'tx',id:${id}};renderModal()`);assert.match(a.els['#modal'].innerHTML,/zł/);a.click('txedit');assert.equal(a.run('draft.bid'),f);a.run("draft.amt='20';draft.note='changed'");a.click('add');assert.equal(a.run('D.tx.length'),1);assert.equal(a.run('D.tx[0].id'),id);assert.equal(a.run('D.tx[0].a'),2000);assert.equal(a.run('D.tx[0].eq'),8000);a.run(`M={k:'tx',id:${id}}`);a.click('txdel');assert.equal(a.run('D.tx.length'),1);a.click('txdel');assert.equal(a.run('D.tx.length'),0)});
test('11 backup roundtrip preserves accounts, transactions, FX and original data',()=>{const a=boot(),b=a.acc('A','PLN',100000);a.tx(b,'out',25,{cur:'USD',rate:4});const data=a.get('D.tx');const bk=a.run('makeBackup()');a.run('D.tx=[];saveD()');assert.equal(a.run(`applyImport(parseBackup(${JSON.stringify(bk)}))`),true);assert.deepEqual(a.get('D.tx'),data);assert.ok(a.store.has(K+'-pre-restore'));const r=boot(undefined,{store:Object.fromEntries(a.store)});assert.deepEqual(r.get('D.tx'),data)});
test('12 malformed, tampered, partially invalid and newer backup rejected',()=>{const a=boot(),b=a.acc('A','PLN');a.tx(b,'out',1);const bk=JSON.parse(a.run('makeBackup()'));bk.data.tx[0].a=1000;assert.equal(a.run(`parseBackup(${JSON.stringify(JSON.stringify(bk))}).err`),'Sum');assert.equal(a.run("parseBackup('{bad').err"),'Json');assert.equal(a.run("parseBackup(JSON.stringify({v:99,tx:[],bals:[{id:1}]})).err"),'Newer');const bad={...sample(),tx:[...sample().tx,{id:20,bid:11,type:'out',a:100,cur:'PLN',date:'bad'}]};assert.equal(a.run(`parseBackup(${JSON.stringify(JSON.stringify(bad))}).err`),'Format')});
test('13 v3 migration saves exact pre-migration backup and freezes estimated rates',()=>{const raw=sample(),a=boot(raw);assert.equal(a.run('D.v'),8);assert.equal(a.run('D.tx[0].eq'),40000);assert.equal(a.run('D.tx[0].fxApprox'),true);assert.equal(a.store.get(K+'-premig-v3'),JSON.stringify(raw));assert.equal(JSON.parse(a.store.get(K)).v,8)});
test('14 migration backup quota failure does not overwrite legacy state',()=>{const raw=sample(),a=boot(raw,{fail:k=>k.startsWith(K+'-premig')});assert.equal(a.run('LOCK'),'corrupt');assert.equal(a.store.get(K),JSON.stringify(raw));assert.equal(a.run('saveD()'),false)});
test('15 invalid JSON and future schema do not get overwritten',()=>{for(const raw of ['{broken',JSON.stringify({v:99,bals:[],tx:[]})]){const a=boot(raw);assert.ok(a.run('LOCK'));assert.equal(a.store.get(K),raw);assert.equal(a.run('saveD()'),false)}});
test('16 import fails safely if protective copy cannot be written',()=>{let fail=false;const a=boot(sample(),{fail:k=>fail&&k===K+'-pre-restore'});const original=a.store.get(K);const bk=a.run('makeBackup()');fail=true;assert.equal(a.run(`applyImport(parseBackup(${JSON.stringify(bk)}))`),false);assert.equal(a.store.get(K),original)});
test('17 stale second tab cannot overwrite newer stored data',()=>{const a=boot();const external=JSON.stringify({...JSON.parse(a.store.get(K)),act:123});a.store.set(K,external);assert.equal(a.run('saveD()'),false);assert.equal(a.store.get(K),external)});
test('18 failed daily snapshot not falsely marked successful',()=>{let fail=false;const a=boot(undefined,{fail:k=>fail&&k===K+'-snap'});a.run("D.meta.snapDay=''");fail=true;assert.equal(a.run('saveD()'),true);assert.equal(a.run('D.meta.snapDay'),'');fail=false;assert.equal(a.run('saveD()'),true);assert.ok(a.store.has(K+'-snap'));assert.equal(a.run('D.meta.snapDay'),a.run('tod()'))});
test('19 XSS escaping and CSV formula-injection defense',()=>{const a=boot(),b=a.acc('<img src=x onerror=alert(1)>','PLN');a.tx(b,'out',1,{note:'<script>alert(1)</script>'});assert.doesNotMatch(a.els['#app'].innerHTML,/<script>alert/);assert.match(a.els['#app'].innerHTML,/&lt;script&gt;/);assert.equal(a.run("csvQ(' =2+2')"),"' =2+2");assert.equal(a.run("csvQ('@foo')"),"'@foo")});
test('20 language and theme settings; all tabs render in each locale',()=>{const a=boot(),b=a.acc('A','PLN',100);a.tx(b,'in',2);for(const lang of ['uk','pl','en']){a.click('lang',{v:lang});for(const tab of ['home','ana','bal','tbl','set','add']){a.run(`tab='${tab}';render()`);assert.equal(a.run('document.documentElement.lang'),lang);assert.doesNotMatch(a.els['#app'].innerHTML,/NaN|Infinity/)}}for(const v of ['light','dark','auto']){a.click('theme',{v});assert.equal(a.run('ST.theme'),v);assert.equal(a.attrs['data-theme'],v==='auto'?undefined:v)}});
test('21 archive retains balance; archived accounts reject new transfers',()=>{const a=boot(),f=a.acc('A','PLN',100000),t=a.acc('B','PLN',0);a.run(`M={k:'bal',id:${f}}`);a.click('march');assert.equal(a.run(`D.bals.find(b=>b.id===${f}).ar`),1);assert.equal(a.run("capital('PLN').net"),100000);assert.equal(a.transfer(f,t,100),false)});
test('22 zero legacy ID remaps linked transactions without loss',()=>{const raw=sample();raw.bals[0].id=0;raw.tx[0].bid=0;raw.act=0;const a=boot(raw);assert.equal(a.run('LOCK'),'');assert.equal(a.run('D.tx.length'),1);assert.equal(a.run('D.tx[0].bid'),a.run('D.bals[0].id'))});
test('23 deletion of selected account clears stale dashboard filter',()=>{const a=boot(),b=a.acc('A','PLN');a.run(`ds=${b};M={k:'bal',id:${b}}`);a.click('mdel');a.click('mdel');assert.equal(a.run('ds'),0);assert.equal(a.run(`D.bals.some(x=>x.id===${b})`),false)});
test('24 duplicate quick save ignored',()=>{const a=boot(),b=a.acc('A','PLN');a.tx(b,'in',100);a.tx(b,'in',100);assert.equal(a.run('D.tx.length'),1)});
test('29 malformed transfer pair rejected instead of becoming income',()=>{const a=boot(),r=sample();r.tx=[{id:12,bid:11,type:'tin',gid:88,cur:'PLN',a:1000,rate:1,eq:1000,date:'2026-10-01'}];assert.equal(a.run(`parseBackup(${JSON.stringify(JSON.stringify(r))}).err`),'Format')});
test('30 custom month drill respects date boundaries and long period shows latest 36 months',()=>{const a=boot(),b=a.acc('A','PLN');a.tx(b,'out',11,{date:'2026-11-02',note:'outside-period'});a.tx(b,'out',22,{date:'2026-11-15',note:'inside-period'});a.run("dp.m='custom';dp.from='2026-11-10';dp.to='2026-11-20';ad='m:2026-11';tab='ana';render()");const h=a.els['#app'].innerHTML;assert.match(h,/inside-period/);assert.doesNotMatch(h,/outside-period/);assert.deepEqual(a.get("(()=>{const l=monthsList({from:'1990-01-01',to:'2026-12-31'});return [l.length,l.at(-1)]})()"),[36,'2026-12'])});

test('31 malformed local record is isolated, original backup retained and warning persists',()=>{const r=sample();r.v=4;r.tx.push({id:99,bid:11,type:'out',a:100,cur:'PLN',date:'bad'});const a=boot(r);assert.equal(a.run('LOCK'),'');assert.equal(a.run('D.tx.length'),1);assert.deepEqual(a.get('D.quarantine[0].record'),r.tx[1]);assert.equal(a.store.get(K+'-pre-quarantine'),JSON.stringify(r));assert.equal(a.store.get(K+'-premig-v4'),JSON.stringify(r));assert.match(a.els['#app'].innerHTML,/Ізольовано/);const b=boot(undefined,{store:Object.fromEntries(a.store)});assert.equal(b.run('D.quarantine.length'),1);assert.equal(b.run('parseBackup(makeBackup()).n.quarantine.length'),1)});
test('32 account and transaction may share ID, duplicate transactions still isolated',()=>{const r=sample();r.tx[0].id=11;r.tx.push({...r.tx[0],a:200});const a=boot(r);assert.equal(a.run('LOCK'),'');assert.equal(a.run('D.tx.length'),1);assert.equal(a.run('D.tx[0].id'),11);assert.equal(a.run('D.quarantine.length'),1)});
test('33 invalid transfer leg quarantines entire group including fee',()=>{const r=sample();r.bals.push({id:22,name:'B',cur:'PLN'});r.tx.push({id:30,bid:11,type:'tout',a:100,cur:'PLN',date:'2026-10-01',gid:88},{id:31,bid:22,type:'tin',a:100,cur:'PLN',date:'bad',gid:88},{id:32,bid:11,type:'out',a:5,cur:'PLN',date:'2026-10-01',cat:'fee',gid:88});const a=boot(r);assert.equal(a.run('D.tx.length'),1);assert.equal(a.run('D.quarantine.length'),3);assert.equal(a.run('LOCK'),'')});
test('34 quarantine backup failure preserves original state without overwrite',()=>{const r=sample();r.tx.push(null);const a=boot(r,{fail:k=>k===K+'-pre-quarantine'});assert.equal(a.run('LOCK'),'corrupt');assert.equal(a.store.get(K),JSON.stringify(r))});
test('35 actual totals exclude future entries, but future ledger remains editable',()=>{const a=boot(),b=a.acc('A','PLN',10000),future=a.run('addDays(tod(),1)');a.tx(b,'in',10);a.tx(b,'in',500,{date:future,note:'future-only'});assert.equal(a.run("capital('PLN').net"),11000);assert.equal(a.run("flow({from:'1990-01-01',to:'2100-01-01'},new Set(D.bals.map(b=>b.id)),'PLN',new Map(D.bals.map(b=>[b.id,b]))).inc"),1000);a.run("dp.m='all';render()");assert.doesNotMatch(a.els['#app'].innerHTML,/future-only/);a.run(`ym='${future.slice(0,7)}';tab='tbl';render()`);assert.match(a.els['#app'].innerHTML,/future-only/);assert.match(a.els['#app'].innerHTML,/Майбутні операції/)});
test('36 hostile metadata date cannot inject HTML',()=>{const r=sample();r.meta={lastExport:'<img src=x onerror=alert(1)>'};const a=boot(r);a.run("tab='set';render()");assert.doesNotMatch(a.els['#app'].innerHTML,/<img src=x/);assert.equal(a.run('D.meta.lastExport'),'')});
test('37 repaired export can be imported and clears quarantine only after validation',()=>{const r=sample();r.tx.push({id:77,bid:11,type:'out',a:100,cur:'PLN',date:'bad'});const a=boot(r);assert.equal(a.run('D.quarantine.length'),1);const repaired=a.run("JSON.stringify({...D,tx:D.tx.concat(D.quarantine.map(z=>({...z.record,date:'2026-10-02'}))),quarantine:[]})");assert.equal(a.run(`applyImport(parseBackup(${JSON.stringify(repaired)}))`),true);assert.equal(a.run('D.quarantine.length'),0);assert.equal(a.run('D.tx.length'),2)});

test('Goals: reserve and release existing funds without affecting capital or ledger',()=>{const a=boot(),b=a.acc('Savings','PLN',100000);assert.equal(a.run(`saveGoal({bid:${b},name:'Laptop',target:'2000',deadline:''})`),true);const g=a.run('D.goals[0].id');assert.equal(a.run(`reserveGoal(${g},'300')`),true);assert.equal(a.run(`goalFree(${b})`),70000);assert.equal(a.run(`reserveGoal(${g},'100',true)`),true);assert.equal(a.run('D.goals[0].reserved'),20000);assert.equal(a.run("capital('PLN').net"),100000);assert.equal(a.run('D.tx.length'),0)});
test('Goals: multiple goals cannot reserve the same funds twice',()=>{const a=boot(),b=a.acc('Savings','EUR',100000);for(const n of ['A','B'])assert.ok(a.run(`saveGoal({bid:${b},name:'${n}',target:'1000',deadline:''})`));assert.ok(a.run("reserveGoal(D.goals[0].id,'700')"));assert.equal(a.run("reserveGoal(D.goals[1].id,'301')"),false);assert.ok(a.run("reserveGoal(D.goals[1].id,'300')"));assert.equal(a.run("reserveGoal(D.goals[1].id,'301',true)"),false)});
test('Goals: all currencies, backup and reload',()=>{const a=boot();for(const c of ['UAH','USD','EUR','PLN','GBP']){const b=a.acc(c,c,10000);assert.ok(a.run(`saveGoal({bid:${b},name:'${c}',target:'100',deadline:''})`));assert.ok(a.run("reserveGoal(D.goals.at(-1).id,'25')"))}const before=a.get('D.goals');const b=boot(undefined,{store:Object.fromEntries(a.store)});assert.deepEqual(b.get('D.goals'),before);const bk=a.run('makeBackup()');assert.ok(b.run(`applyImport(parseBackup(${JSON.stringify(bk)}))`));assert.deepEqual(b.get('D.goals'),before)});
test('Goals: v5 migration preserves original and rejects broken imported goals',()=>{const old={...sample(),v:5,quarantine:[]};const a=boot(old);assert.equal(a.run('D.v'),8);assert.deepEqual(a.get('D.goals'),[]);assert.equal(a.store.get(K+'-premig-v5'),JSON.stringify(old));assert.equal(a.run(`parseBackup(JSON.stringify({...D,goals:[{id:1,bid:999}]})).err`),'Format')});
test('Goals: saving failure does not change goal state',()=>{let fail=false;const a=boot(undefined,{fail:k=>fail&&k===K}),b=a.acc('Cash','PLN',100000);fail=true;assert.equal(a.run(`saveGoal({bid:${b},name:'A',target:'100',deadline:''})`),false);assert.deepEqual(a.get('D.goals'),[])});
test('Goals: warnings after spending, account deletion protection, translations and escaped names',()=>{const a=boot(),b=a.acc('Cash','PLN',100000);assert.ok(a.run(`saveGoal({bid:${b},name:'<script>bad</script>',target:'2000',deadline:'2099-01-01'})`));assert.ok(a.run("reserveGoal(D.goals[0].id,'900')"));a.tx(b,'out',200);assert.equal(a.run(`goalFree(${b})`),-10000);for(const lang of ['uk','pl','en']){a.run(`ST.lang='${lang}';tab='goals';render()`);assert.match(a.els['#app'].innerHTML,/role="alert"/);assert.doesNotMatch(a.els['#app'].innerHTML,/<script>bad/);assert.doesNotMatch(a.els['#app'].innerHTML,/NaN|Infinity/)}a.run(`M={k:'bal',id:${b}};askb=${b}`);a.click('mdel');assert.ok(a.run(`D.bals.some(b=>b.id===${b})`))});
test('Goals: edit target, monthly calculation and future income excluded',()=>{const a=boot(),b=a.acc('Cash','PLN',10000),date=a.run('addDays(tod(),60)');assert.ok(a.run(`saveGoal({bid:${b},name:'A',target:'600',deadline:'${date}'})`));assert.equal(a.run('goalMonthly(D.goals[0])'),30000);a.tx(b,'in',1000,{date:a.run('addDays(tod(),1)')});assert.equal(a.run("reserveGoal(D.goals[0].id,'101')"),false);assert.ok(a.run(`saveGoal({bid:${b},name:'B',target:'300',deadline:'${date}'},D.goals[0].id)`));assert.equal(a.run('goalMonthly(D.goals[0])'),15000)});

test('Budgets: monthly total and category limits, future transactions excluded, over 100 percent',()=>{const a=boot(),b=a.acc('Cash','PLN',100000),m=a.run('tod().slice(0,7)');assert.ok(a.run(`saveBudget({month:'${m}',cat:'all',cur:'PLN',limit:'100'})`));assert.ok(a.run(`saveBudget({month:'${m}',cat:'food',cur:'PLN',limit:'50'})`));a.tx(b,'out',75,{cat:'food'});a.tx(b,'out',50,{cat:'home'});a.tx(b,'out',10,{cat:'food',date:a.run('addDays(tod(),1)')});const stats=a.get('D.budgets.map(budgetStats)');assert.equal(stats[0].spent,12500);assert.equal(stats[0].pct,125);assert.equal(stats[0].daily,0);assert.equal(stats[1].spent,7500);assert.equal(stats[1].remaining,-2500);assert.equal(a.run("capital('PLN').net"),87500)});
test('Budgets: historical exchange rate is stable, transfer principal excluded, fees counted',()=>{const a=boot(),b=a.acc('Cash','PLN',100000),d=a.acc('Bank','PLN',0),m=a.run('tod().slice(0,7)');a.run('D.rates.USD=40;D.rates.PLN=10');assert.ok(a.run(`saveBudget({month:'${m}',cat:'all',cur:'PLN',limit:'1000'})`));a.tx(b,'out',10,{cur:'USD',rate:'4'});assert.ok(a.transfer(b,d,100,'5'));assert.equal(a.run('budgetStats(D.budgets[0]).spent'),4500);a.run('D.rates.USD=80');assert.equal(a.run('budgetStats(D.budgets[0]).spent'),4500)});
test('Budgets: duplicate category/month rejected, edit and other month supported',()=>{const a=boot();assert.ok(a.run("saveBudget({month:'2026-01',cat:'food',cur:'EUR',limit:'200'})"));assert.equal(a.run("saveBudget({month:'2026-01',cat:'food',cur:'PLN',limit:'500'})"),false);assert.ok(a.run("saveBudget({month:'2026-02',cat:'food',cur:'PLN',limit:'500'})"));assert.ok(a.run("saveBudget({month:'2026-01',cat:'food',cur:'GBP',limit:'300'},D.budgets[0].id)"));assert.equal(a.run('D.budgets[0].limit'),30000);assert.equal(a.run('D.budgets[0].cur'),'GBP');assert.equal(a.run('budgetStats(D.budgets[0]).daily'),null)});
test('Budgets: migration v6, reload and backup retain goals and budgets',()=>{const a=boot(),b=a.acc('Cash','PLN',100000);assert.ok(a.run(`saveGoal({bid:${b},name:'A',target:'100',deadline:''})`));const old=JSON.parse(a.store.get(K));old.v=6;delete old.budgets;const n=boot(old);assert.equal(n.store.get(K+'-premig-v6'),JSON.stringify(old));assert.deepEqual(n.get('D.goals'),old.goals);assert.ok(n.run("saveBudget({month:'2026-12',cat:'all',cur:'UAH',limit:'500'})"));const copy=boot(undefined,{store:Object.fromEntries(n.store)});assert.deepEqual(copy.get('D.budgets'),n.get('D.budgets'));assert.ok(a.run(`applyImport(parseBackup(${JSON.stringify(n.run('makeBackup()'))}))`));assert.deepEqual(a.get('D.budgets'),n.get('D.budgets'));assert.deepEqual(a.get('D.goals'),old.goals)});
test('Budgets: failed save restores previous list; invalid import rejected',()=>{let fail=false;const a=boot(undefined,{fail:k=>fail&&k===K});fail=true;assert.equal(a.run("saveBudget({month:'2026-12',cat:'all',cur:'PLN',limit:'100'})"),false);assert.equal(a.run('D.budgets.length'),0);assert.equal(a.run("parseBackup(JSON.stringify({...D,budgets:[{id:1,month:'2026-13',cat:'all',cur:'PLN',limit:1}]})).err"),'Format')});
test('Budgets: all locales, currencies and action form render',()=>{const a=boot();for(const [i,c] of ['UAH','USD','EUR','PLN','GBP'].entries())assert.ok(a.run(`saveBudget({month:'2026-12',cat:CO[${i}],cur:'${c}',limit:'100'})`));for(const l of ['uk','en','pl']){a.run(`ST.lang='${l}';budgetMonth='2026-12';tab='budgets';render()`);assert.match(a.els['#app'].innerHTML,/data-a="bsave"/);assert.match(a.els['#app'].innerHTML,/data-a="bedit"/);assert.doesNotMatch(a.els['#app'].innerHTML,/NaN|Infinity|undefined/)}});
function recurringFixture(a,extra={}){const b=a.acc('Recurring','PLN',100000);const r={bid:b,name:'Rent',type:'out',cat:'home',amount:'100',freq:'monthly',next:a.run('tod()'),...extra};assert.ok(a.run(`saveRecurring(${JSON.stringify(r)})`));return b}
test('Recurring: schedule does not change capital; confirmation is atomic and duplicate date rejected after reload',()=>{const a=boot(),b=recurringFixture(a),d=a.run('tod()');assert.equal(a.run("capital('PLN').net"),100000);assert.ok(a.run(`processRecurring(D.recurring[0].id,'${d}')`));assert.equal(a.run("capital('PLN').net"),90000);assert.equal(a.run('D.tx.length'),1);const n=boot(undefined,{store:Object.fromEntries(a.store)});assert.equal(n.run(`processRecurring(D.recurring[0].id,'${d}')`),false);assert.equal(n.run('D.tx.length'),1)});
test('Recurring: month end and leap dates preserve anchor; daily and weekly',()=>{const a=boot();assert.deepEqual(a.get("[nextRecurring('2024-01-31','monthly',31),nextRecurring('2024-02-29','monthly',31),nextRecurring('2024-02-29','yearly',29),nextRecurring('2025-02-28','yearly',29),nextRecurring('2026-12-31','daily',31),nextRecurring('2026-12-31','weekly',31)]"),['2024-02-29','2024-03-31','2025-02-28','2026-02-28','2027-01-01','2027-01-07'])});
test('Recurring: skip, pause and future confirmation do not post',()=>{const a=boot();recurringFixture(a);const d=a.run('tod()');assert.ok(a.run(`processRecurring(D.recurring[0].id,'${d}',true)`));assert.equal(a.run('D.tx.length'),0);assert.equal(a.run('processRecurring(D.recurring[0].id,D.recurring[0].next)'),false);a.run('D.recurring[0].paused=true');assert.equal(a.run('recurringForecast().out'),0)});
test('Recurring: failed storage commit restores transaction and rule',()=>{let fail=false;const a=boot(undefined,{fail:k=>fail&&k===K});recurringFixture(a);const before=a.get('D.recurring');fail=true;assert.equal(a.run('processRecurring(D.recurring[0].id,tod())'),false);assert.deepEqual(a.get('D.recurring'),before);assert.equal(a.run('D.tx.length'),0)});
test('Recurring: v7 migration and backup roundtrip, invalid imported rule rejected',()=>{const old={...sample(),v:7,goals:[],budgets:[],quarantine:[]};const a=boot(old);assert.equal(a.store.get(K+'-premig-v7'),JSON.stringify(old));assert.deepEqual(a.get('D.recurring'),[]);recurringFixture(a);const b=boot();assert.ok(b.run(`applyImport(parseBackup(${JSON.stringify(a.run('makeBackup()'))}))`));assert.deepEqual(b.get('D.recurring'),a.get('D.recurring'));assert.equal(b.run('parseBackup(JSON.stringify({...D,recurring:[{id:1}]})).err'),'Format')});
test('Recurring: forecast uses schedule only, all locales render and names escaped',()=>{const a=boot();recurringFixture(a,{name:'<script>bad</script>',type:'in',cat:'salary',freq:'daily'});a.run("ST.dc='PLN'");const z=a.get('recurringForecast()');assert.ok(z.inc>=280000&&z.inc<=310000);assert.equal(z.out,0);assert.equal(a.run('D.tx.length'),0);for(const l of ['uk','en','pl']){a.run(`ST.lang='${l}';tab='recurring';render()`);assert.match(a.els['#app'].innerHTML,/data-a="rsave"/);assert.doesNotMatch(a.els['#app'].innerHTML,/<script>bad|NaN|Infinity|undefined/)}});
test('Recurring: linked account deletion protected and archived accounts cannot post',()=>{const a=boot(),b=recurringFixture(a);a.run(`M={k:'bal',id:${b}};askb=${b}`);a.click('mdel');assert.ok(a.run(`D.bals.some(b=>b.id===${b})`));a.run(`D.bals.find(b=>b.id===${b}).ar=1`);assert.equal(a.run('processRecurring(D.recurring[0].id,tod())'),false);assert.equal(a.run('recurringForecast().out'),0)});

test('Navigation: planning shortcuts follow financial summary and are absent from settings',()=>{const a=boot(),h=a.els['#app'].innerHTML;assert.ok(h.indexOf('class="hero full"')<h.indexOf('quick-nav'));for(const k of ['budgets','goals','recurring'])assert.match(h,new RegExp('data-t="'+k+'"'));a.click('tab',{t:'set'});assert.doesNotMatch(a.els['#app'].innerHTML,/data-t="(?:budgets|goals|recurring)"/)});
test('Navigation: mobile More opens every planning section and settings without changing data',()=>{const a=boot();const before=a.run('JSON.stringify(D)');for(const k of ['budgets','goals','recurring','tbl','set']){a.click('tab',{t:'more'});assert.match(a.els['#app'].innerHTML,new RegExp('data-t="'+k+'"'));a.click('tab',{t:k});assert.equal(a.run('tab'),k);assert.match(a.els['#nav'].innerHTML,/data-t="more" class="nav-mobile on"/);assert.doesNotMatch(a.els['#app'].innerHTML,/NaN|Infinity/)}assert.equal(a.run('JSON.stringify(D)'),before)});
test('Navigation: desktop sections and translated More labels remain accessible',()=>{const a=boot();for(const [lang,label] of [['uk','Більше'],['pl','Więcej'],['en','More']]){a.click('lang',{v:lang});a.click('tab',{t:'more'});assert.ok(a.els['#nav'].innerHTML.includes(label));for(const k of ['budgets','goals','recurring','tbl','set'])assert.match(a.els['#nav'].innerHTML,new RegExp('data-t="'+k+'" class="nav-desktop'));assert.equal(a.run('D.v'),8)}});

test('Navigation: Back in each More subpage, not on primary screens; data unchanged',()=>{
  const a=boot(),before=a.run('JSON.stringify(D)');
  for(const [lang,label] of [['uk','Назад'],['en','Back'],['pl','Wstecz']]){
    a.click('lang',{v:lang});
    for(const k of ['budgets','goals','recurring','tbl','set']){
      a.click('tab',{t:'more'});
      assert.doesNotMatch(a.els['#app'].innerHTML,/class="page-back"/);
      a.click('tab',{t:k});
      assert.match(a.els['#app'].innerHTML,new RegExp('class="page-back" data-a="tab" data-t="more".*'+label));
      a.click('tab',{t:'more'});
      assert.equal(a.run('tab'),'more');
    }
    for(const k of ['home','bal','add','ana']){
      a.click('tab',{t:k});
      assert.doesNotMatch(a.els['#app'].innerHTML,/class="page-back"/);
    }
  }
  assert.equal(a.run('JSON.stringify(D)'),before);
});
test('Navigation: direct shortcuts return to their source screen',()=>{
  const a=boot();
  a.click('tab',{t:'goals'});assert.match(a.els['#app'].innerHTML,/class="page-back" data-a="tab" data-t="home"/);
  a.click('tab',{t:'ana'});a.click('tab',{t:'tbl'});assert.match(a.els['#app'].innerHTML,/class="page-back" data-a="tab" data-t="ana"/);
  a.click('tab',{t:'bal'});a.click('hist',{id:String(a.run('D.act'))});assert.match(a.els['#app'].innerHTML,/class="page-back" data-a="tab" data-t="bal"/);
});
test('Navigation: More no longer draws a forward chevron',()=>{
  const css=fs.readFileSync(path.join(__dirname,'style.css'),'utf8');
  assert.doesNotMatch(css,/\.more-item::after/);
  assert.match(css,/\.page-back\{[^}]*min-height:44px/);
});

function gesture(a,{dx=-100,dy=0,x=180,excluded=false,scrolling=false,button=false,multi=false,cancel=false,verticalFirst=false,jitter=false}={}){
  const pt=(x,y)=>({identifier:1,clientX:x,clientY:y});
  const target={closest:s=>s==='#app'?{}:s==='.tw,.bw,.hs2'?(scrolling?{scrollWidth:300,clientWidth:100}:null):excluded?{}:button&&s.includes('button')?{}:null};
  let prevented=0;
  const fire=(type,touches,changedTouches=[])=>a.handlers[type]({target,touches,changedTouches,cancelable:true,preventDefault(){prevented++}});
  fire('touchstart',multi?[pt(x,200),{identifier:2,clientX:200,clientY:200}]:[pt(x,200)]);
  if(verticalFirst)fire('touchmove',[pt(x+1,225)]);
  if(jitter)fire('touchmove',[pt(x+3,210)]);
  fire('touchmove',[pt(x+dx/2,200+dy/2)]);
  if(cancel)fire('touchcancel',[]);
  fire('touchend',[],[pt(x+dx,200+dy)]);
  return prevented;
}
test('Swipe: primary screens in both directions, no wrap or Add action, stored data unchanged',()=>{
  const a=boot(),before=a.run('JSON.stringify(D)');
  gesture(a,{dx:100});assert.equal(a.run('tab'),'home');
  for(const k of ['bal','ana','more']){assert.ok(gesture(a)>0);assert.equal(a.run('tab'),k)}
  gesture(a);assert.equal(a.run('tab'),'more');
  for(const k of ['ana','bal','home']){gesture(a,{dx:100});assert.equal(a.run('tab'),k)}
  assert.equal(a.run('JSON.stringify(D)'),before);
});
test('Swipe: right returns from every More subpage to More, left does not navigate',()=>{
  const a=boot();
  for(const k of ['set','budgets','goals','recurring','tbl']){
    a.click('tab',{t:'more'});a.click('tab',{t:k});
    gesture(a);assert.equal(a.run('tab'),k);
    assert.ok(gesture(a,{dx:110})>0);assert.equal(a.run('tab'),'more');
  }
  a.click('tab',{t:'home'});a.click('tab',{t:'goals'});gesture(a,{dx:100});assert.equal(a.run('tab'),'home');
});
test('Swipe: protects vertical scrolling, short and diagonal motions, interactive areas, system edge, multitouch and cancelled gestures',()=>{
  const a=boot();
  for(const o of [{dx:10},{dx:25,dy:110},{dx:100,dy:100},{excluded:true},{x:3},{scrolling:true},{multi:true},{cancel:true},{verticalFirst:true}]){
    assert.equal(gesture(a,o),o.cancel?1:0);assert.equal(a.run('tab'),'home');
  }
});
test('Swipe: does not leave transaction entry, edit forms, modals, import or recovery',()=>{
  const a=boot();
  for(const [setup,tab] of [
    ["tab='add';draft.amt='123'","add"],
    ["tab='goals';goalEdit=1","goals"],
    ["tab='budgets';goalEdit=0;budgetEdit=1","budgets"],
    ["tab='recurring';budgetEdit=0;recEdit=1","recurring"],
    ["tab='home';recEdit=0;M={k:'bal'}","home"],
    ["tab='set';M=null;imp={err:'Format'}","set"],
    ["tab='home';imp=null;LOCK='corrupt'","home"]
  ]){a.run(setup);gesture(a,{dx:100});gesture(a);assert.equal(a.run('tab'),tab)}
  assert.equal(a.run('draft.amt'),'123');
});
test('Swipe: shorter gestures, finger jitter and starts on ordinary buttons',()=>{
  const a=boot();
  assert.ok(gesture(a,{dx:-56,dy:12,button:true,jitter:true})>0);
  assert.equal(a.run('tab'),'bal');
  assert.ok(gesture(a,{dx:-70,dy:34})>0);
  assert.equal(a.run('tab'),'ana');
  a.click('tab',{t:'more'});a.click('tab',{t:'set'});
  assert.ok(gesture(a,{dx:56,dy:10,button:true})>0);
  assert.equal(a.run('tab'),'more');
});
test('Swipe: CSS preserves vertical scroll, pinch zoom and native scroller gestures',()=>{
  const css=fs.readFileSync(path.join(__dirname,'style.css'),'utf8');
  assert.match(css,/#app\{touch-action:pan-y pinch-zoom\}/);
  assert.match(css,/\.tw,\.bw,\.hs2\{touch-action:pan-x pan-y pinch-zoom\}/);
});
test('Store release: privacy and support page reachable from settings in all locales',()=>{
  const a=boot(),before=a.run('JSON.stringify(D)');
  for(const [lang,label] of [['uk','Конфіденційність і підтримка'],['en','Privacy and support'],['pl','Prywatność i pomoc']]){
    a.click('lang',{v:lang});a.click('tab',{t:'set'});
    const html=a.els['#app'].innerHTML;
    assert.ok(html.includes('href="privacy.html#'+lang+'"'));
    assert.ok(html.includes(label));
    assert.ok(html.includes('2.4.1'));
  }
  assert.equal(a.run('D.v'),8);assert.equal(a.run('JSON.stringify(D)'),before);
  const privacy=fs.readFileSync(path.join(__dirname,'privacy.html'),'utf8');
  for(const l of ['uk','en','pl'])assert.ok(privacy.includes('id="'+l+'" lang="'+l+'"'));
  assert.doesNotMatch(privacy,/<script\b/i);
  assert.match(privacy,/https:\/\/github.com\/murzick99\/budget-\/issues/);
});
test('Brand: R Budget displayed consistently, PWA identity retained',()=>{
  const a=boot(),before=a.run('JSON.stringify(D)');
  for(const lang of ['uk','en','pl']){
    a.click('lang',{v:lang});assert.match(a.els['#nav'].innerHTML,/<b>R Budget<\/b>/);
  }
  assert.equal(a.run('JSON.stringify(D)'),before);
  const manifest=JSON.parse(fs.readFileSync(path.join(__dirname,'manifest.webmanifest'),'utf8'));
  assert.equal(manifest.name,'R Budget');assert.equal(manifest.short_name,'R Budget');
  assert.equal(manifest.id,'./');assert.equal(manifest.scope,'./');assert.equal(manifest.start_url,'./');
  const html=fs.readFileSync(path.join(__dirname,'index.html'),'utf8');
  assert.match(html,/<title>R Budget<\/title>/);
  assert.match(html,/name="apple-mobile-web-app-title" content="R Budget"/);
});

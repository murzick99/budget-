"""Local integration tests. Run: python tests/test_browser.py (Python + playwright + Chromium).
No actual user data or network requests to exchange-rate providers are used.
"""
import functools, json, os, shutil, threading, unittest
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT=Path(__file__).resolve().parent
if not (ROOT / "app.js").exists(): ROOT=ROOT.parent
class Quiet(SimpleHTTPRequestHandler):
    def log_message(self,*a): pass

class BudgetTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.server=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(ROOT.parent)))
        cls.thread=threading.Thread(target=cls.server.serve_forever,daemon=True);cls.thread.start()
        cls.url=f'http://127.0.0.1:{cls.server.server_port}/{ROOT.name}/'
        cls.pw=sync_playwright().start()
        exe=os.getenv('CHROMIUM_PATH') or shutil.which('chromium') or shutil.which('google-chrome')
        cls.browser=cls.pw.chromium.launch(executable_path=exe,headless=True,args=['--no-sandbox'])
    @classmethod
    def tearDownClass(cls):
        cls.browser.close();cls.pw.stop();cls.server.shutdown();cls.server.server_close()
    def setUp(self):
        self.ctx=self.browser.new_context(viewport={'width':1366,'height':768},accept_downloads=True)
        self.ctx.route('https://open.er-api.com/**',lambda r:r.fulfill(status=200,content_type='application/json',headers={'Access-Control-Allow-Origin':'*'},body=json.dumps({'rates':{'USD':1/40,'EUR':1/50,'PLN':1/10,'GBP':1/60},'time_last_update_unix':1797000000})))
        self.ctx.route('https://bank.gov.ua/**',lambda r:r.abort())
        self.page=self.ctx.new_page();self.errors=[];self.page.on('pageerror',lambda e:self.errors.append(str(e)))
        self.page.set_default_timeout(5000)
    def tearDown(self):
        self.ctx.close();self.assertEqual(self.errors,[])
    def boot(self,raw=None,fail_key=None):
        if raw is not None:
            val=json.dumps(raw) if not isinstance(raw,str) else raw
            self.ctx.add_init_script("""(()=>{if(!sessionStorage.getItem('seeded')){localStorage.setItem('budget-v1',%s);sessionStorage.setItem('seeded','1')}})()"""%json.dumps(val))
        if fail_key:
            self.ctx.add_init_script("""(()=>{const orig=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){if(k.startsWith(%s))throw new DOMException('test quota','QuotaExceededError');return orig.call(this,k,v)}})()"""%json.dumps(fail_key))
        self.page.goto(self.url)
        self.page.wait_for_function("typeof D!=='undefined' && !!document.querySelector('#app').textContent")
        self.page.wait_for_function("!busy")
    def ev(self,code,arg=None): return self.page.evaluate(code,arg)
    def click(self,selector): self.page.locator(selector).first.click()
    def nav(self,name):
        target=self.page.locator(f'#nav [data-t="{name}"]')
        if target.count() and target.first.is_visible(): target.first.click()
        else:
            self.click('#nav [data-t="more"]')
            self.click(f'#app [data-t="{name}"]')
    def account(self,name='PLN test',currency='PLN',initial='1000'):
        self.nav('bal');self.click('[data-a="new"]');self.page.fill('#mn',name);self.page.select_option('#mc',currency);self.page.fill('#mi',initial);self.click('[data-a="msave"]');return self.ev('D.act')
    def transaction(self,typ,amount,date=None,currency=None,rate=None,note=''):
        self.nav('add');self.click(f'[data-a="type"][data-v="{typ}"]')
        if currency:self.click(f'[data-a="pcur"][data-v="{currency}"]')
        self.page.fill('#amt',str(amount));self.page.fill('#nt',note)
        if date:self.page.fill('#dt',date)
        if rate is not None:self.page.fill('#rt',str(rate))
        self.click('[data-a="add"]')
    def test_month_rollover_and_percent(self):
        self.boot();a=self.account();self.transaction('in',3000,'2026-11-02','PLN');self.transaction('out',2000,'2026-11-03','PLN')
        nov=self.ev(f"calc(D.bals.find(b=>b.id==={a}),'2026-11','PLN').H")
        dec=self.ev(f"calc(D.bals.find(b=>b.id==={a}),'2026-12','PLN').H")
        self.assertEqual((nov['open'],nov['inc'],nov['out'],nov['close']), (100000,300000,200000,200000));self.assertEqual((dec['open'],dec['inc'],dec['out'],dec['close']), (200000,0,0,200000));self.assertAlmostEqual(nov['out']/nov['inc']*100,66.6667,places=3)
        self.transaction('out',1500,'2026-12-01','PLN');self.transaction('in',1000,'2026-12-02','PLN');self.nav('ana');self.click('[data-t="overview"]');self.assertIn('150',self.page.locator('.kpis').inner_text());self.assertNotIn('Infinity',self.page.locator('#app').inner_text());self.assertEqual(self.ev('D.tx.length'),4)
    def test_rates_history_rounding_and_reload(self):
        self.boot();a=self.account();self.transaction('in','10.01','2026-11-03','USD','4.1')
        before=self.ev(f"CK.map(c=>calc(D.bals.find(b=>b.id==={a}),'2026-11',c).H.inc)")
        self.assertEqual(self.ev('D.tx[0].eq'),4104)
        self.ev("()=>{D.rates={USD:60,EUR:90,PLN:12,GBP:100};saveD();render()}")
        self.assertEqual(before,self.ev(f"CK.map(c=>calc(D.bals.find(b=>b.id==={a}),'2026-11',c).H.inc)"))
        self.page.reload();self.page.wait_for_function('!busy');self.assertEqual(before,self.ev(f"CK.map(c=>calc(D.bals.find(b=>b.id==={a}),'2026-11',c).H.inc)"))
        self.assertEqual(self.ev("[parseMoney('0.01',false),parseMoney('-2.50',true),parseMoney('1.001',false),conv(1,0.5),conv(-1,0.5),validDate('2026-02-29')]"),[1,-250,None,1,-1,False])
    def test_transfer_edit_delete_and_fee(self):
        self.boot();a=self.account('A','PLN','1000');b=self.account('B','PLN','100');self.nav('add');self.click('[data-a="type"][data-v="tr"]');self.click(f'[data-a="tfrom"][data-id="{a}"]');self.click(f'[data-a="tto"][data-id="{b}"]');self.page.fill('#amt','500');self.page.fill('#fee','10');self.click('[data-a="add"]')
        self.assertEqual(self.ev('D.tx.length'),3);self.assertEqual(self.ev('new Set(D.tx.map(x=>x.gid)).size'),1)
        self.assertEqual(self.ev(f"[valN(natMap(tod()).get({a}),'PLN'),valN(natMap(tod()).get({b}),'PLN'),flow(range(),new Set(D.bals.map(b=>b.id)),'PLN',new Map(D.bals.map(b=>[b.id,b]))).out]"),[49000,60000,1000])
        self.click('[data-a="txd"]');self.click('[data-a="tredit"]');self.page.fill('#amt','400');self.click('[data-a="add"]');self.assertEqual(self.ev('D.tx.length'),3);self.assertEqual(self.ev(f"valN(natMap(tod()).get({a}),'PLN')"),59000)
        self.click('[data-a="txd"]');self.click('[data-a="trdel"]');self.click('[data-a="trdel"]');self.assertEqual(self.ev('D.tx.length'),0)
        self.assertEqual(self.ev(f"valN(natMap(tod()).get({a}),'PLN')"),100000)
    def test_cross_currency_transfer(self):
        self.boot();a=self.account('A','PLN','1000');b=self.account('B','EUR','0');self.nav('add');self.click('[data-a="type"][data-v="tr"]');self.click(f'[data-a="tfrom"][data-id="{a}"]');self.click(f'[data-a="tto"][data-id="{b}"]');self.page.fill('#amt','500');self.page.fill('#rv','100');self.page.fill('#fee','5');self.click('[data-a="add"]')
        self.assertEqual(self.ev(f"[valN(natMap(tod()).get({a}),'PLN'),valN(natMap(tod()).get({b}),'EUR')]"),[49500,10000]);self.assertEqual(self.ev("D.tx.find(x=>x.type==='tin').trate"),.2)
        self.click('[data-a="txd"]');self.click('[data-a="tredit"]');self.click('[data-a="add"]');self.assertEqual(self.ev("D.tx.find(x=>x.type==='tin').a"),10000)
    def test_backup_import_csv_and_recovery(self):
        self.boot();self.account();self.transaction('out',12,None,'PLN',note='=HYPERLINK("bad")')
        backup=self.ev('makeBackup()');self.assertTrue(self.ev('(x)=>parseBackup(x).ok',backup));obj=json.loads(backup);obj['data']['tx'][0]['a']=99;self.assertEqual(self.ev('(x)=>parseBackup(x).err',json.dumps(obj)),'Sum');self.assertEqual(self.ev("parseBackup('{bad').err"),'Json')
        self.assertIn("'=HYPERLINK",self.ev('csvText(D.tx)'))
        self.nav('set');self.page.fill('#rs',backup);self.click('[data-a="imcheck"]');self.click('[data-a="imapply"]');self.click('[data-a="imapply"]');self.assertEqual(self.ev('D.tx.length'),1)
        with self.page.expect_download() as di:self.click('[data-a="bkpfile"]')
        self.assertTrue(di.value.suggested_filename.endswith('.json'));self.assertTrue(self.ev("!!localStorage.getItem(K+'-pre-restore')"))
        self.page.reload();self.page.wait_for_function('!busy');self.assertEqual(self.ev('D.tx.length'),1)
    def test_migration_legacy_data(self):
        raw={'v':3,'bals':[{'id':11,'name':'A','cur':'PLN','init':100000}],'tx':[{'id':12,'bid':11,'type':'in','cur':'USD','a':10000,'eq':40000,'rate':4,'date':'2026-10-01','cat':'salary'}],'rates':{'USD':40,'EUR':50,'GBP':60,'PLN':10},'act':11}
        self.boot(raw);self.assertEqual(self.ev('D.v'),5);self.assertEqual(self.ev('D.tx[0].eq'),40000);self.assertTrue(self.ev('D.tx[0].fxApprox'));self.assertEqual(json.loads(self.ev("localStorage.getItem(K+'-premig-v3')")),raw)
    def test_migration_failed_backup_preserves_raw(self):
        raw={'v':3,'bals':[{'id':11,'name':'A','cur':'PLN','init':100000}],'tx':[],'act':11}
        self.boot(raw,'budget-v1-premig');self.assertEqual(self.ev('LOCK'),'corrupt');self.assertEqual(json.loads(self.ev('localStorage.getItem(K)')),raw)
    def test_corrupt_storage_preserved(self):
        self.boot('{broken');self.assertEqual(self.ev('LOCK'),'corrupt');self.assertEqual(self.ev('localStorage.getItem(K)'),'{broken')
    def test_newer_schema_preserved(self):
        raw={'v':99,'bals':[],'tx':[]};self.boot(raw);self.assertEqual(self.ev('LOCK'),'newer');self.assertEqual(json.loads(self.ev('localStorage.getItem(K)')),raw)
    def test_xss_and_other_account_transaction_modal(self):
        self.boot();a=self.account('A','PLN','100');self.transaction('in','10',None,'USD','4',note='<img src=x onerror=alert(1)>');self.account('B','EUR','0');self.nav('home');self.click('[data-a="txd"]');self.assertIn('zł',self.page.locator('#modal').inner_text());self.assertEqual(self.page.locator('#modal img').count(),0);self.click('[data-a="txedit"]');self.page.fill('#amt','20');self.click('[data-a="add"]');self.assertEqual(self.ev('D.tx[0].a'),2000);self.assertEqual(self.ev('D.tx[0].bid'),a)
    def test_layout_themes_languages_offline(self):
        self.boot();self.account();self.transaction('in',100,None,'PLN');self.transaction('out',150,None,'PLN')
        for width in (320,393,768,1366,2560):
            self.page.set_viewport_size({'width':width,'height':800})
            for name in ('home','bal','add','ana','set','goals','budgets','recurring','tbl','allops'):
                self.nav(name);self.assertLessEqual(self.ev('document.documentElement.scrollWidth'),width+1,f'{name} at {width}px')
        for lang in ('pl','en','uk'):
            self.nav('set');self.click(f'[data-a="lang"][data-v="{lang}"]');self.assertEqual(self.ev('document.documentElement.lang'),lang)
        for theme in ('light','dark','auto'):
            self.click(f'#app [data-a="theme"][data-v="{theme}"]');self.assertEqual(self.ev('ST.theme'),theme)
        self.page.evaluate('navigator.serviceWorker.ready');self.page.wait_for_function('!!navigator.serviceWorker.controller')
        self.ctx.set_offline(True);self.page.reload();self.page.wait_for_function('!busy');self.assertEqual(self.ev('D.tx.length'),2);self.transaction('out',1,None,'PLN');self.assertEqual(self.ev('D.tx.length'),3);self.page.reload();self.page.wait_for_function('!busy');self.assertEqual(self.ev('D.tx.length'),3)
    def test_compact_home_back_and_accessibility(self):
        self.boot();self.account('Cash','PLN','1000');self.nav('home')
        self.assertEqual(self.page.locator('.kpis').count(),0)
        self.assertEqual(self.page.locator('#home-currencies').count(),0)
        self.click('[data-a="fxToggle"]');self.assertEqual(self.page.locator('.home-fx-row').count(),4)
        self.click('[data-a="fxToggle"]');self.assertEqual(self.page.locator('#home-currencies').count(),0)
        self.page.set_viewport_size({'width':393,'height':852})
        self.nav('set');self.click('[data-a="pref"][data-v="highContrast"]');self.click('[data-a="textSize"][data-v="xlarge"]')
        self.assertEqual(self.ev('document.documentElement.dataset.textSize'),'xlarge')
        self.click('[data-a="pref"][data-v="reduceMotion"]')
        self.click('[data-a="back"]');self.assertEqual(self.ev('tab'),'more')
        for name in ('budgets','goals','recurring','set','allops'):
            self.click(f'#app [data-t="{name}"]');self.assertLessEqual(self.ev('document.documentElement.scrollWidth'),394)
            self.click('[data-a="back"]');self.assertEqual(self.ev('tab'),'more')
        self.nav('bal');self.click('[data-a="new"]');self.assertTrue(self.ev('document.querySelector("#app").inert'));self.page.keyboard.press('Escape');self.assertFalse(self.ev('document.querySelector("#app").inert'))
    def test_manifest_and_icons(self):
        self.boot();m=self.ev("async()=>await (await fetch('manifest.webmanifest')).json()")
        for icon in m['icons']:
            n=int(icon['sizes'].split('x')[0]);self.assertEqual(self.ev("async u=>{const i=new Image();i.src=u;await i.decode();return [i.naturalWidth,i.naturalHeight]}",icon['src']),[n,n])
        self.page.evaluate('navigator.serviceWorker.ready');self.assertTrue(self.ev("async()=>{const c=await caches.open('rb-2.3.2-rc.1');return (await c.keys()).length===9}"))

if __name__=='__main__':unittest.main(verbosity=2)

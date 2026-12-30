const {test}=require('node:test'),assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..'),helpers=fs.readFileSync(path.join(root,'integrations/ui-performance.js'),'utf8'),source=fs.readFileSync(path.join(root,'beta/Niro Direct.js'),'utf8');
function context(globals={}){const c=vm.createContext(globals);vm.runInContext(helpers+'\nglobalThis.UI=NiroUI;',c);return c;}
function deferred(){let resolve;const promise=new Promise(r=>resolve=r);return {promise,resolve};}
const tick=()=>new Promise(r=>setImmediate(r));
function appHarness(cached,network){
 const frames=[],notes=[],timers=[],tableDone=deferred(),calls=[];let sent=0;
 const values={user:'Owner@Example.test',pass:'private',sid:'session',vehicle:'vehicle-A',name:'My Niro'};
 class Table{constructor(){global.table=this;}present(){calls.push('present');return tableDone.promise;}}
 const c=context({UITable:Table,Timer:{schedule:(_ms,_repeat,fn)=>timers.push(fn)},IS_LIGHT:false,col:x=>x,
  regionalSetupRoute:async()=>false,KK:{user:'user',pass:'pass',sid:'sid',vin:'vehicle'},KEY_NAME:'name',
  kget:k=>values[k]||'',kcGet:k=>values[k]||'',savedStatus:()=>cached,localAuto:()=>({}),
  loadDirect:async()=>{calls.push('network');return network();},START_TAB:'home',
  applyPendingRegionalSwitch:()=>false,num:x=>x==null?null:Number(x),
  Alert:class{addAction(){}async presentAlert(){notes.push(this.title);return 0;}},
  askPack:async()=>{},quietCheck(){},fetchCar(){},loadEvents(){},
  sent:()=>sent++});
 c.appImageCache=()=>({get:()=> 'image',clear:()=>{}});
 const start=source.indexOf('async function tableApp()'),end=source.indexOf('  let asking = false;',start);
 const init=source.slice(start,end),guard=source.split('\n').find(l=>l.trim().startsWith('const guard ='));
 const footerStart=source.indexOf('  if (tab === "sched") loadEvents();\n  build();',start),footerEnd=source.indexOf('\n\n\n\n// ---------- Warnings',footerStart);
 const footer=source.slice(footerStart,footerEnd);
 c.recordFrame=(state)=>frames.push(state);
 const replacement="\nlet working=0;\n"+guard+"\nglobalThis.action=guard(async()=>sent());\nfunction build(){recordFrame({cached:!!d.fromCache,busy,status,pending:startupPending});}\n";
 vm.runInContext(init+replacement+footer,c);
 return {c,frames,notes,calls,timers,close:()=>tableDone.resolve(),sent:()=>sent};
}
const saved={soc:64,updated:'2026-12-29T12:00:00Z',fetchedAt:1,cacheScope:{owner:'owner@example.test',vehicle:'vehicle-A'},auto:{}};
test('trusted saved status presents before a pending network request; actions wait for its success',async()=>{
 const gate=deferred(),h=appHarness(saved,()=>gate.promise),done=h.c.tableApp();await tick();
 assert(h.calls.includes('present'));assert(h.frames[0].cached);assert(h.frames[0].status.includes('saved data'));assert.equal(h.frames[0].pending,true);
 await h.c.action();assert.equal(h.sent(),0);assert(h.notes.includes('Refresh needed'));
 gate.resolve({soc:65,offline:false});await tick();await h.c.action();assert.equal(h.sent(),1);assert.equal(h.frames.at(-1).pending,false);
 h.close();await done;
});
test('untrusted or legacy caches never paint another vehicle or owner before a new read',async()=>{
 for(const cached of [{...saved,cacheScope:{owner:'other',vehicle:'vehicle-A'}},{...saved,cacheScope:{owner:'owner@example.test',vehicle:'other'}},{...saved,cacheScope:undefined}]){
  const gate=deferred(),h=appHarness(cached,()=>gate.promise),done=h.c.tableApp();await tick();assert(!h.calls.includes('present'));assert.equal(h.frames.length,0);
  gate.resolve({soc:20,offline:false});await tick();assert(h.calls.includes('present'));assert(!h.frames[0].cached);h.close();await done;
 }
});
test('failed startup refresh keeps cached actions gated; late completion cannot redraw a closed app',async()=>{
 const gate=deferred(),h=appHarness(saved,()=>gate.promise),done=h.c.tableApp();await tick();gate.resolve({...saved,offline:true});await tick();await h.c.action();assert.equal(h.sent(),0);h.close();await done;
 const late=deferred(),x=appHarness(saved,()=>late.promise),other=x.c.tableApp();await tick();x.close();await other;const count=x.frames.length;
 late.resolve({soc:99,offline:false});await tick();assert.equal(x.frames.length,count);
});
test('settings are read once per render, invalidated on writes, and read fresh outside a render',()=>{
 const map=new Map([['settings',JSON.stringify({price:.2})]]);let reads=0;
 const c=context({KEY_SET:'settings',DEFAULTS:{price:0},Keychain:{contains:k=>map.has(k),get:k=>{reads++;return map.get(k);},set:(k,v)=>map.set(k,v)}});
 vm.runInContext(source.slice(source.indexOf('function getSet()'),source.indexOf('// Temperatures are saved')),c);
 c.UI.frame(()=>{for(let i=0;i<20;i++)assert.equal(c.getSet().price,.2);assert.equal(reads,1);c.putSet({price:.3});assert.equal(c.getSet().price,.3);assert.equal(reads,2);});
 assert.equal(c.getSet().price,.3);assert.equal(reads,3);
 c.UI.frame(()=>c.getSet());assert.equal(reads,4);
});
test('history file reads are shared only within a frame, and writes/vehicle paths invalidate correctly',()=>{
 const files=new Map([['charges-A',JSON.stringify({last:null,list:[{id:'A'}]})],['charges-B',JSON.stringify({last:null,list:[{id:'B'}]})]]);let reads=0;
 const c=context({CHARGE_LOG:'charges-A',chargeLogPath:()=>c.CHARGE_LOG,FileManager:{local:()=>({readString:p=>{reads++;return files.get(p);},writeString:(p,v)=>files.set(p,v)})}});
 vm.runInContext(source.slice(source.indexOf('function readCharges()'),source.indexOf('// Adds one reading.')),c);
 c.UI.frame(()=>{assert.equal(c.readCharges().list[0].id,'A');assert.equal(c.readCharges().list[0].id,'A');assert.equal(reads,1);c.writeCharges({last:null,list:[{id:'new'}]});assert.equal(c.readCharges().list[0].id,'new');assert.equal(reads,2);c.CHARGE_LOG='charges-B';assert.equal(c.readCharges().list[0].id,'B');});
 c.readCharges();assert.equal(reads,4);
});
test('render cache is released even when a screen builder throws',()=>{
 const c=context();let reads=0;const load=()=>++reads;
 assert.throws(()=>c.UI.frame(()=>{c.UI.read('x',load);throw Error('render');}));c.UI.frame(()=>c.UI.read('x',load));assert.equal(reads,2);
});
test('header bitmaps reuse identical pixels, invalidate on data/context changes, and stay bounded',()=>{
 const c=context();let draws=0,identity='owner-A';const cache=c.UI.images({header:(data)=>({draw:++draws,data})},()=>identity,2);
 const a=cache.get('header',[{soc:64}]);assert.equal(cache.get('header',[{soc:64}]),a);assert.equal(draws,1);
 cache.get('header',[{soc:65}]);identity='owner-B';cache.get('header',[{soc:64}]);assert.equal(draws,3);
 identity='owner-A';cache.get('header',[{soc:64}]);assert.equal(draws,4);cache.clear();cache.get('header',[{soc:64}]);assert.equal(draws,5);
});
test('chart bitmaps reuse a stable minute only while samples match',()=>{
 const c=context();let draws=0;const cache=c.UI.images({percentChart:(...args)=>({draw:++draws,args})}),points=[[100,64],[200,65]];
 const first=cache.get('percentChart',[points,0,120010,'cyan']);assert.equal(cache.get('percentChart',[points,5,120020,'cyan']),first);assert.equal(draws,1);
 cache.get('percentChart',[[...points,[300,66]],5,120020,'cyan']);cache.get('percentChart',[points,60000,180020,'cyan']);assert.equal(draws,3);
});
test('status redraw bursts coalesce, navigation cancels stale work, and closing prevents late draws',()=>{
 const c=context(),queue=[];let draws=0;const scheduler=c.UI.scheduler(()=>draws++,fn=>queue.push(fn));
 for(let i=0;i<10;i++)scheduler.request();assert.equal(queue.length,1);queue.shift()();assert.equal(draws,1);
 scheduler.request();scheduler.cancel();queue.shift()();assert.equal(draws,1);
 scheduler.request();scheduler.close();queue.shift()();scheduler.request();assert.equal(draws,1);assert.equal(queue.length,0);
});
test('fresh status cache is stamped only for its originating owner and vehicle key',async()=>{
 const gate=deferred(),values={user:'Owner',vehicle:'vehicle-A'},writes=[],logs=[];
 const c=context({KK:{user:'user',vin:'vehicle'},SLOT:1,KIA_CACHE:'status',kget:k=>values[k]||'',
  FileManager:{local:()=>({documentsDirectory:()=>'',joinPath:(_a,b)=>b,writeString:(p,v)=>writes.push(JSON.parse(v)),fileExists:()=>false})},
  kiaStatus:()=>gate.promise,localAuto:()=>({}),logCharge:()=>logs.push('charge'),logBattery:()=>logs.push('battery'),chargeNotice:async()=>{}});
 vm.runInContext(source.slice(source.indexOf('function savedStatus()'),source.indexOf('function kiaClimateBody(')),c);
 const fresh=c.loadDirect();gate.resolve({soc:64,updated:'2026-12-29T12:00:00Z'});const data=await fresh;
 assert.equal(data.cacheScope.owner,'owner');assert.equal(data.cacheScope.vehicle,'vehicle-A');assert.equal(writes.length,1);assert.equal(logs.length,2);
});
test('owner change during a fresh read cannot stamp or write old data into the new account',async()=>{
 const gate=deferred(),values={user:'ownerA',vehicle:'vehicle-A'};let writes=0;
 const c=context({KK:{user:'user',vin:'vehicle'},SLOT:1,KIA_CACHE:'status',kget:k=>values[k]||'',
  FileManager:{local:()=>({documentsDirectory:()=>'',joinPath:(_a,b)=>b,writeString:()=>writes++,fileExists:()=>true,readString:()=>JSON.stringify(saved)})},
  kiaStatus:()=>gate.promise,localAuto:()=>({}),logCharge(){assert.fail('Wrong-owner charge log');},logBattery(){assert.fail('Wrong-owner battery log');},chargeNotice:async()=>{}});
 vm.runInContext(source.slice(source.indexOf('function savedStatus()'),source.indexOf('function kiaClimateBody(')),c);
 const fresh=c.loadDirect();values.user='ownerB';gate.resolve({soc:99});const data=await fresh;
 assert.equal(data.empty,true);assert.equal(writes,0);
});
test('failed network read cannot fall back to a cache tagged for another owner or vehicle',async()=>{
 for(const stored of [{...saved,cacheScope:{owner:'other',vehicle:'vehicle-A'}},{...saved,cacheScope:{owner:'owner',vehicle:'other'}}]){
  const values={user:'owner',vehicle:'vehicle-A'};
  const c=context({KK:{user:'user',vin:'vehicle'},SLOT:1,KIA_CACHE:'status',KEY_OWNER:'owner-key',kget:k=>values[k]||'',
   FileManager:{local:()=>({documentsDirectory:()=>'',joinPath:(_a,b)=>b,fileExists:()=>true,readString:()=>JSON.stringify(stored)})},
   kiaStatus:async()=>{throw Error('Offline');},localAuto:()=>({})});
  vm.runInContext(source.slice(source.indexOf('function savedStatus()'),source.indexOf('function kiaClimateBody(')),c);
  const result=await c.loadDirect();assert.equal(result.empty,true);assert.equal(result.soc,undefined);
 }
});

const {test}=require('node:test'),assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..'),routing=fs.readFileSync(path.join(root,'integrations/regional-setup.js'),'utf8');
const source=fs.readFileSync(path.join(root,'beta/Niro Direct.js'),'utf8');
const provider='niro-direct.account-provider.v1',pending='niro-direct.pending-account-provider.v1';
function setup({stored={},choices=[],results=[],credentials=false,config={runsInApp:true}}={}){
 const map=new Map(Object.entries(stored)),calls=[],prompts=[];
 class Alert{addAction(){}addCancelAction(){}async presentSheet(){prompts.push(this.title);assert(choices.length,'Unexpected region prompt');return choices.shift();}}
 const c=vm.createContext({Alert,config,Keychain:{contains:k=>map.has(k),get:k=>map.get(k),set:(k,v)=>map.set(k,v),remove:k=>map.delete(k)},
  KK:{user:'kia_user',pass:'kia_pass'},kget:()=>credentials?'saved-legacy-credential':'',
  pleosMain:async options=>{calls.push(options);return results.shift();},
  Script:{setShortcutOutput:x=>calls.push(x),setWidget:x=>calls.push(x)},
  ListWidget:class{addText(){return {};}addSpacer(){}},col:x=>x,P:{bg1:'bg',text:'text',dim:'dim'},Font:{semiboldSystemFont(){},systemFont(){}},URLScheme:{forRunningScript:()=> 'scriptable:///run'},
  replaceOld:async()=>false,tableApp:async()=>calls.push('app')});
 c.pleosLiveWidget=async()=>({url:'scriptable:///run'});
 vm.runInContext(routing,c);return {c,map,calls,prompts};
}
test('fresh setup offers existing connection, UK/EU test, or cancellation',async()=>{
 const old=setup({choices:[0]});assert.equal(await old.c.regionalSetupRoute(),false);assert.equal(old.map.get(provider),'existing');assert.equal(old.calls.length,0);
 const eu=setup({choices:[1]});assert.equal(await eu.c.regionalSetupRoute(),true);assert.equal(eu.map.get(provider),'pleos');assert.equal(eu.calls[0].startConnect,true);assert.equal(eu.calls[0].embedded,true);
 assert.equal(eu.calls[0].dashboard,true);
 const cancel=setup({choices:[-1]});assert.equal(await cancel.c.regionalSetupRoute(),true);assert.equal(cancel.map.size,0);
});
test('working existing installs skip the picker; stored UK/EU always takes precedence',async()=>{
 const old=setup({credentials:true});assert.equal(await old.c.regionalSetupRoute(),false);assert.equal(old.prompts.length,0);
 const eu=setup({credentials:true,stored:{[provider]:'pleos'}});assert.equal(await eu.c.regionalSetupRoute(),true);assert.equal(eu.calls.length,1);
 assert.equal(eu.calls[0].dashboard,true);assert.equal(eu.calls[0].startConnect,true);
});
test('returning from tester without connecting cannot fall through to existing sign-in',async()=>{
 const h=setup({choices:[1],results:[undefined]});assert.equal(await h.c.regionalSetupRoute(),true);assert.equal(h.map.get(provider),'pleos');
});
test('changing from UK/EU to existing connection preserves both account stores and history',async()=>{
 const stored={[provider]:'pleos',kia_user:'owner',kia_pass:'private','niro-direct.pleos-kia-europe.tester.v1':'owner-key',history:'sessions'};
 const h=setup({stored,choices:[0],results:['switch-region'],credentials:true});
 assert.equal(await h.c.regionalSetupRoute(),false);assert.equal(h.map.get(provider),'existing');
 for(const [key,value]of Object.entries(stored))if(key!==provider)assert.equal(h.map.get(key),value);
});
test('More queues provider changes until the existing table has closed',async()=>{
 const h=setup({choices:[1],stored:{kia_user:'owner'}});assert.equal(await h.c.queueRegionalSwitch(),true);
 assert.equal(h.c.regionalProvider(),null);assert.equal(h.map.get(pending),'pleos');assert.equal(h.map.get('kia_user'),'owner');
 assert.equal(h.c.applyPendingRegionalSwitch(),true);assert.equal(h.c.regionalProvider(),'pleos');assert(!h.map.has(pending));
 assert.equal(h.c.applyPendingRegionalSwitch(),false);
 assert(source.includes('try { await table.present(false); } finally { appClosed = true; redraw.close(); drawingCache.clear(); }\n  if (applyPendingRegionalSwitch()) await tableApp();'));
});
test('cancel, same provider and invalid pending selection cannot change the active connection',async()=>{
 for(const choice of [-1,0]){const h=setup({choices:[choice]});assert.equal(await h.c.queueRegionalSwitch(),false);assert.equal(h.map.size,0);}
 const h=setup({stored:{[provider]:'pleos',[pending]:'invalid'}});assert.equal(h.c.applyPendingRegionalSwitch(),false);assert.equal(h.c.regionalProvider(),'pleos');
 assert.throws(()=>h.c.setRegionalProvider('invalid'),/Unknown/);
});
test('UK/EU widget displays a read-only placeholder and commands return a clear result',async()=>{
 const widget=setup({stored:{[provider]:'pleos'},config:{runsInWidget:true}});assert.equal(await widget.c.regionalEntryRoute('',''),true);assert.equal(widget.calls.length,1);assert.equal(widget.calls[0].url,'scriptable:///run');
 for(const [raw,input,config]of [['lock','lock',{runsInApp:true}],['refresh','',{runsInApp:true}],['','trip text',{runsInApp:true}],['','',{runsInApp:false}]]){
  const h=setup({stored:{[provider]:'pleos'},config});assert.equal(await h.c.regionalEntryRoute(raw,input),true);assert.match(h.calls[0],/read-only/);assert.equal(h.calls.length,1);
 }
});
test('UK/EU normal entry avoids legacy car selection and network on all entry routes',async()=>{
 const entry=source.slice(source.indexOf('const ACTIONS ='),source.lastIndexOf('Script.complete();'));
 for(const args of [{queryParameters:{}},{queryParameters:{action:'lock',car:'missing'}},{queryParameters:{action:'refresh'}},{shortcutParameter:'trip text'}]){
  const h=setup({stored:{[provider]:'pleos'},credentials:true});h.c.args=args;
  // All functions of the old entry are intentionally absent: touching any fails.
  await vm.runInContext('(async()=>{'+entry+'})()',h.c);assert.equal(h.calls.length,1);
 }
 const old=setup({credentials:true});assert.equal(await old.c.regionalEntryRoute('lock','lock'),false);assert.equal(old.calls.length,0);
});
test('central legacy transport blocks before constructing a request in UK/EU mode',async()=>{
 const c=vm.createContext({regionalProvider:()=> 'pleos',Request:class{constructor(){assert.fail('Legacy request constructed');}}});
 vm.runInContext(source.slice(source.indexOf('async function kiaRaw('),source.indexOf('const kiaOk =')),c);
 await assert.rejects(c.kiaRaw('command','POST',{}),/read-only/);
});
test('embedded setup has no standalone auto-run, retains import metadata, and builds idempotently',()=>{
 const metadata=JSON.parse(fs.readFileSync(path.join(root,'beta/Niro Direct.scriptable'),'utf8'));
 assert.equal(metadata.script,source);assert.equal(metadata.name,'Niro Direct');
 new (Object.getPrototypeOf(async function(){}).constructor)(source);
 const bundle=source.slice(source.indexOf('// ---------- Bundled UK/EU'),source.indexOf('// ---------- End bundled UK/EU'));
 assert(!bundle.includes("if(typeof config!=="));assert(!bundle.includes('module.exports='));assert(bundle.includes('async function pleosMain(options={})'));
 require('node:child_process').execFileSync(process.execPath,[path.join(root,'scripts/embed-pleos-in-app.cjs')]);
 assert.equal(fs.readFileSync(path.join(root,'beta/Niro Direct.js'),'utf8'),source);
});
test('embedded UI goes straight to owner key entry and offers a region return',async()=>{
 const steps=[{choice:-1},{choice:10}],titles=[];
 class Alert{
  addAction(){}addDestructiveAction(){}addCancelAction(){}addTextField(){}addSecureTextField(){}
  async presentAlert(){titles.push(this.title);return steps.shift().choice;}
  async presentSheet(){titles.push(this.title);return steps.shift().choice;}
 }
 const c=vm.createContext({Alert,Keychain:{contains:()=>false},PleosReadOnly:{Client:class{clear(){}}}});
 const ui=fs.readFileSync(path.join(root,'testers/pleos-ui.js'),'utf8').split("if(typeof config!=='undefined')")[0];
 vm.runInContext(ui,c);
 assert.equal(await c.pleosMain({embedded:true,startConnect:true,allowRegionSwitch:true}),'switch-region');
 assert.equal(titles[0],'Pleos owner API key');assert.match(titles[1],/Niro Direct · UK\/Europe/);assert.equal(steps.length,0);
});

const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const source=fs.readFileSync(require('node:path').join(__dirname,'../beta/Niro Direct.js'),'utf8');
const helper=source.slice(source.indexOf('async function readKiaTripsPage()'),source.indexOf('const isTripText ='));
function pageHarness({fail=false,host='owners.kia.com',protocol='https:',text='trip text'}={}) {
  const events=[];let close,resolveLoad;
  const dismissed=new Promise(resolve=>{close=resolve;});
  const loading=new Promise(resolve=>{resolveLoad=resolve;});
  class WebView {
    async loadHTML(html){assert(html.includes('tap here to open Kia'));events.push('placeholder');}
    loadRequest(request){events.push('load');assert.equal(request.timeoutInterval,25);return fail?Promise.reject(Error('network')):loading;}
    async present(fullscreen){assert.equal(fullscreen,true);events.push('present');await dismissed;events.push('closed');}
    async evaluateJavaScript(code){events.push('read');return vm.runInNewContext(code,{location:{hostname:host,protocol},document:{body:{innerText:text}}});}
  }
  class Request {constructor(url){this.url=url;}}
  const ctx=vm.createContext({WebView,Request});vm.runInContext(helper,ctx);
  return {events,close,resolveLoad,run:()=>ctx.readKiaTripsPage()};
}
test('browser presents while initial Kia navigation is still unresolved, and reads only after close',async()=>{
  const h=pageHarness();const result=h.run();await new Promise(resolve=>setImmediate(resolve));
  assert.deepEqual(h.events,['placeholder','load','present']);h.close();
  const page=await result;assert.equal(page.text,'trip text');assert.equal(page.loadFailed,false);
  assert.deepEqual(h.events,['placeholder','load','present','closed','read']);
  h.resolveLoad();
});
test('failed initial navigation still presents browser and reports failure on return',async()=>{
  const h=pageHarness({fail:true,text:''});const result=h.run();await new Promise(resolve=>setImmediate(resolve));
  assert(h.events.includes('present'));h.close();assert.equal((await result).loadFailed,true);
});
test('closing before navigation completes returns without awaiting the hanging network',async()=>{
  const h=pageHarness({host:'',protocol:'about:'});h.close();
  const result=await h.run();assert.equal(result.text,'');h.resolveLoad();
});
test('page extraction refuses non-Kia hosts, lookalikes and insecure pages',async()=>{
  for(const options of [{host:'kiaXcom'},{host:'evil-kia.com'},{host:'owners.kia.com.evil.test'},{host:'owners.kia.com',protocol:'http:'}]){
    const h=pageHarness(options);h.close();assert.equal((await h.run()).text,'');h.resolveLoad();
  }
});
function actionHarness({confirm=true,page={text:'AVG SPEED Electricity Used',loadFailed:false},error=false}={}) {
  const notes=[],statuses=[],imports=[];let calls=0,finish;
  let read=async()=>{calls++;if(error)throw Error('private details');return page;};
  const ctx=vm.createContext({
    working:0,SLOT:1,multiCars:()=>false,confirm:async()=>confirm,
    readKiaTripsPage:()=>read(),setStatus:v=>statuses.push(v),
    isTripText:t=>/AVG SPEED/.test(t)&&/Electricity Used/.test(t),
    importTrips:t=>{imports.push(t);return '✓ Imported 1 new trip.';},
    note:async(t,m)=>notes.push({t,m})
  });
  vm.runInContext(source.slice(source.indexOf('  let tripsOpening = false;'),source.indexOf('  let tripRange = null;'))+'\nglobalThis.getTrips=getTrips;',ctx);
  return {ctx,notes,statuses,imports,calls:()=>calls,setRead:fn=>{read=fn;}};
}
test('Get trips cancellation opens nothing and releases the command guard',async()=>{
  const h=actionHarness({confirm:false});await h.ctx.getTrips();assert.equal(h.calls(),0);assert.equal(h.ctx.working,0);
});
test('Get trips imports returned text and resets guard after completion',async()=>{
  const h=actionHarness();await h.ctx.getTrips();assert.equal(h.imports.length,1);assert.equal(h.notes[0].t,'Trips imported');assert.equal(h.ctx.working,0);
  await h.ctx.getTrips();assert.equal(h.calls(),2);
});
test('repeated taps cannot present overlapping windows',async()=>{
  const h=actionHarness();let close;h.setRead(()=>new Promise(resolve=>{close=resolve;}));
  const first=h.ctx.getTrips();await new Promise(resolve=>setImmediate(resolve));
  await h.ctx.getTrips();assert.equal(h.ctx.working,1);close({text:'',loadFailed:false});await first;assert.equal(h.ctx.working,0);
});
test('a car change prevents import',async()=>{
  const h=actionHarness();h.setRead(async()=>{h.ctx.SLOT=2;return {text:'AVG SPEED Electricity Used'};});await h.ctx.getTrips();assert.equal(h.imports.length,0);assert.match(h.notes[0].m,/car changed/);
});
test('load failure or presentation error provides visible fallback instructions',async()=>{
  for(const options of [{page:{text:'',loadFailed:true}},{error:true}]){
    const h=actionHarness(options);await h.ctx.getTrips();assert.equal(h.imports.length,0);assert.match(h.notes[0].m,/Safari/);assert(!h.notes[0].m.includes('private details'));assert.equal(h.ctx.working,0);
  }
});
test('a recovered page can be imported after an initial navigation failure',async()=>{
  const h=actionHarness({page:{text:'AVG SPEED Electricity Used',loadFailed:true}});await h.ctx.getTrips();assert.equal(h.imports.length,1);
});

const {test}=require('node:test'),assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..'),adapter=fs.readFileSync(path.join(root,'integrations/pleos-readonly.js'),'utf8'),extras=fs.readFileSync(path.join(root,'integrations/pleos-extras.js'),'utf8'),dashboard=fs.readFileSync(path.join(root,'integrations/pleos-dashboard.js'),'utf8');
const API=require('../integrations/pleos-readonly.js'),vin='KNAC381JGL5000001',vin2='KNAC381JGL5000002',keyName='saved-key',widgetKey='niro-direct.pleos.widgets.v1';
const now=Date.now(),at=new Date(now-1200000).toISOString(),ok=data=>({status:200,body:{data,meta:{success:true,code:200}}});
const vehicles=(id=vin)=>ok({vehicles:[{vin:id,nickname:'UK Niro',sellname:'Niro EV'}]});
const sample={fetchedAt:new Date(now).toISOString(),sections:{batteries:{available:true,value:{observed:{at},soc:64,plug:'connected',charging:false,targetAC:80,targetDC:90}},powertrains:{available:true,value:{observed:{at},range:{km:100}}},locations:{available:true,value:{latitude:51.5,longitude:-.1}},token:'private-token'}};
function setup(replies=[]){
 const map=new Map([[keyName,JSON.stringify({clientId:'ownerA',clientSecret:'private-secret'})]]),calls=[],notes=[];
 class Widget{constructor(){this.lines=[];}addText(value){this.lines.push(value);return {};}addSpacer(){}}
 class Alert{addAction(){}addDestructiveAction(){}addCancelAction(){}async presentAlert(){return 0;}}
 const c=vm.createContext({Keychain:{contains:k=>map.has(k),get:k=>map.get(k),set:(k,v)=>map.set(k,v),remove:k=>map.delete(k)},PLEOS_TEST_KEY:keyName,ListWidget:Widget,Alert,
  Font:{systemFont(){}},P:{bg1:'black',text:'white',dim:'gray',cyan:'cyan',amber:'amber'},col:x=>x,config:{widgetFamily:'medium'},regionalProvider:()=> 'pleos',URLScheme:{forRunningScript:()=> 'scriptable:///run'},
  pleosNote:async(...args)=>notes.push(args),pleosTransport:async input=>{calls.push(input);assert(replies.length,'Unexpected request');const r=replies.shift();return typeof r==='function'?r():r;}});
 vm.runInContext(adapter+'\n'+dashboard+'\n'+extras,c);
 const client={ownerId:'ownerA',selected:vin,vehicles:[{vin,label:'UK Niro'}]};
 return {c,map,calls,notes,client,replies};
}
async function enabled(h,snapshot=sample){await h.c.pleosConfigureWidgets(h.client,snapshot,false);return JSON.parse(h.map.get(widgetKey));}
test('live widgets require explicit enable and remembered credentials; caches omit GPS and secrets',async()=>{
 const h=setup();const first=await h.c.pleosLiveWidget();assert.equal(h.calls.length,0);assert(first.lines.some(s=>s.includes('enable')));
 h.map.delete(keyName);await h.c.pleosConfigureWidgets(h.client,sample,false);assert(!h.map.has(widgetKey));assert.equal(h.notes[0][0],'Remember your key first');
 h.map.set(keyName,JSON.stringify({clientId:'ownerA',clientSecret:'private-secret'}));const state=await enabled(h);
 assert.equal(state.vin,vin);assert.equal(state.ownerId,'ownerA');assert.equal(state.snapshot.sections.locations,undefined);
 for(const privateValue of ['51.5','private-secret','private-token'])assert(!h.map.get(widgetKey).includes(privateValue));
});
test('cached widget is labelled with vehicle-source time and does not request data before its interval',async()=>{
 const h=setup();await enabled(h);const widget=await h.c.pleosLiveWidget();assert.equal(h.calls.length,0);
 assert(widget.lines.includes('64%'));assert(widget.lines.some(s=>s.includes('stale')));assert(widget.refreshAfterDate.getTime()>now);assert.equal(widget.url,'scriptable:///run');
});
test('widget refresh authenticates with the saved owner key and makes only allowed status reads',async()=>{
 const h=setup([ok({accessToken:'private-token'}),vehicles(),vehicles(),ok({timestamp:at,charge:{stateOfCharge:0,charging:false}}),ok({timestamp:at,distanceToEmpties:[{type:'EV',value:0,unit:'km'}]})]);
 const state=await enabled(h);state.nextAt=0;h.map.set(widgetKey,JSON.stringify(state));
 const widget=await h.c.pleosLiveWidget();assert(widget.lines.includes('0%'));assert(widget.lines.includes('0.0 km'));
 assert.equal(h.calls.length,5);assert.equal(h.calls.filter(r=>r.method==='POST').length,1);assert(h.calls.filter(r=>r.method==='POST').every(r=>r.url.endsWith('/auth/personal-token')));
 assert(!h.calls.some(r=>r.url.endsWith('/locations')));
 assert(h.calls.every(r=>r.timeoutSeconds>0&&r.timeoutSeconds<=5));
 await h.c.pleosLiveWidget();assert.equal(h.calls.length,5);
 assert(!h.map.get(widgetKey).includes('private-token'));
});
test('different saved owner never sees the previous vehicle cache or causes background requests',async()=>{
 const h=setup();await enabled(h);h.map.set(keyName,JSON.stringify({clientId:'ownerB',clientSecret:'other-secret'}));
 const widget=await h.c.pleosLiveWidget();assert.equal(h.calls.length,0);assert(!widget.lines.includes('64%'));assert(!widget.lines.includes('UK Niro'));
});
test('auth failure or removed vehicle clears widget cache and disables further reads',async()=>{
 for(const replies of [[{status:401,body:{}}],[ok({accessToken:'token'}),ok({vehicles:[]})]]){
  const h=setup(replies),state=await enabled(h);state.nextAt=0;h.map.set(widgetKey,JSON.stringify(state));
  const widget=await h.c.pleosLiveWidget();assert(!widget.lines.includes('64%'));const stored=JSON.parse(h.map.get(widgetKey));assert.equal(stored.snapshot,null);assert.equal(stored.enabled,false);
  const count=h.calls.length;await h.c.pleosLiveWidget();assert.equal(h.calls.length,count);
 }
});
test('offline refresh retains and labels saved readings instead of presenting them as fresh',async()=>{
 const h=setup([()=>{throw Error('private-response');}]),state=await enabled(h);state.nextAt=0;h.map.set(widgetKey,JSON.stringify(state));
 const widget=await h.c.pleosLiveWidget();assert(widget.lines.includes('64%'));assert(widget.lines.some(s=>s.includes('Refresh failed')));assert(widget.lines.some(s=>s.includes('stale')));assert(!widget.lines.some(s=>s.includes('private-response')));
});
test('forget during a pending widget request prevents follow-up reads and late cache restoration',async()=>{
 let release;const pending=new Promise(resolve=>release=resolve),h=setup([()=>pending]),state=await enabled(h);state.nextAt=0;h.map.set(widgetKey,JSON.stringify(state));
 const running=h.c.pleosLiveWidget();assert.equal(h.calls.length,1);h.c.pleosForgetWidgets();release(ok({accessToken:'private-token'}));
 const widget=await running;assert.equal(h.calls.length,1);assert(!h.map.has(widgetKey));assert(!widget.lines.includes('64%'));
});
test('trip date windows reject invalid dates and more than seven inclusive days',()=>{
 assert(API.tripRange('20260201','20260207'));assert.equal(API.tripRange('20260201','20260208'),null);assert.equal(API.tripRange('20260230','20260301'),null);assert.equal(API.tripRange('20260202','20260201'),null);
});
test('trip parser treats tripLength as milliseconds and odometer arrays as sampled kilometres',()=>{
 const result=API.normalizeTrips({trips:[{triggerStartTime:at,tripLength:10000,odometer:{value:[10,11,12]}},{triggerStartTime:at,tripLength:10000},{triggerStartTime:'bad'}]});
 assert.equal(result.trips.length,1);assert.equal(result.trips[0].durationMs,10000);assert.equal(Date.parse(result.trips[0].end)-Date.parse(at),10000);assert.equal(result.trips[0].sampledKm,2);assert.equal(result.skipped,2);
 for(const values of [[12,11],[null,1],[10],['10',11],[-1,1]])assert.equal(API.normalizeTrips({trips:[{triggerStartTime:at,tripLength:0,odometer:{value:values}}]}).trips[0].sampledKm,null);
 assert.equal(API.normalizeTrips({trips:[{triggerStartTime:at,tripLength:0,odometer:{value:[0,0]}}]}).trips[0].sampledKm,0);
});
test('trip GET uses the documented query after consent recheck; bad routes and repeat imports are blocked',async()=>{
 const calls=[],responses=[vehicles(),ok({trips:[{triggerStartTime:'2026-12-29T12:00:00Z',tripLength:10000,odometer:{value:[0,2]}},{triggerStartTime:'2026-12-28T12:00:00Z',tripLength:10000}]})];
 const client=new API.Client(async r=>{calls.push(r);return responses.shift();});client.token='token';client.ownerId='ownerA';client.vehicles=[{vin}];client.select(vin);
 const result=await client.fetchTrips('20261229','20261229');assert.equal(result.trips.length,1);assert(calls[1].url.endsWith('/driving/data?startDate=20261229&endDate=20261229&zoneId=UTC'));
 await assert.rejects(client.fetchTrips('20261229','20261229'),/Wait one minute/);assert.equal(calls.length,2);
 for(const suffix of ['?startDate=20260230&endDate=20260301&zoneId=UTC','?startDate=20260201&endDate=20260210&zoneId=UTC','?startDate=20260201&endDate=20260202&zoneId=Europe/London'])await assert.rejects(client.request('GET','/v1/vehicles/'+vin+'/driving/data'+suffix),/only supports/);
});
test('consent removal stops trip import before history endpoint; stored summaries are scoped and deduplicated',async()=>{
 const calls=[],client=new API.Client(async r=>{calls.push(r);return ok({vehicles:[]});});client.token='token';client.vehicles=[{vin}];client.select(vin);
 await assert.rejects(client.fetchTrips('20261229','20261229'),/Vehicle selection changed/);assert.equal(calls.length,1);
 const h=setup(),t=API.normalizeTrips({trips:[{triggerStartTime:at,tripLength:10000,odometer:{value:[1,2]}}]}).trips;
 assert.equal(h.c.pleosSaveTrips(h.client,t).length,1);assert.equal(h.c.pleosSaveTrips(h.client,t).length,1);
 assert.equal(h.c.pleosReadTrips({...h.client,selected:vin2}).length,0);assert.equal(h.c.pleosReadTrips({...h.client,ownerId:'ownerB'}).length,0);assert.equal(h.c.pleosReadTrips({ownerId:null,selected:null}).length,0);
});

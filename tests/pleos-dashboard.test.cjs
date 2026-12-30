const {test}=require('node:test'),assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..'),adapter=fs.readFileSync(path.join(root,'integrations/pleos-readonly.js'),'utf8'),source=fs.readFileSync(path.join(root,'integrations/pleos-dashboard.js'),'utf8');
const {normalize}=require('../integrations/pleos-readonly.js');
const vin='KNAC381JGL5000001',other='KNAC381JGL5000002',now=Date.now(),at=new Date(now-60000).toISOString();
const ok=data=>({status:200,body:{data,meta:{success:true,code:200}}});
const vehicle={vin,nickname:'UK Niro',sellname:'Niro EV',type:'EV'};
const data={batteries:{timestamp:at,charge:{stateOfCharge:64,charging:true,status:'fastCharging',plugin:'connected',targetStateOfCharge:{standard:80,quick:90},remainTime:12}},
 powertrains:{timestamp:at,distanceToEmpties:[{type:'EV',value:160.9344,unit:'km'}]},driving:{timestamp:at,odometer:{value:10000,unit:'mile'},ignition:{status:'off'},transmission:{parkingPosition:true}},
 locations:{timestamp:at,location:{type:0,latitude:51.5,longitude:-.1}},status:{timestamp:at,doors:[{left:'locked',right:'closed'},{left:'invalid',right:'open'}],hood:'closed',trunk:'closed',climateControl:{status:'off',temperature:{value:68,unit:'F'}},outsideTemperature:{value:0,unit:'C'}}};
const snapshot=(overrides={})=>({fetchedAt:new Date(now).toISOString(),sections:Object.fromEntries(Object.keys(data).map(k=>[k,{available:true,value:normalize(k,data[k],now)}])),...overrides});
const parts=['batteries','powertrains','locations','driving','status'];
const tick=()=>new Promise(resolve=>setImmediate(resolve));
function harness(replies=[ok({vehicles:[vehicle]}),...parts.map(k=>ok(data[k]))]){
 const calls=[],tables=[],alerts=[],copies=[];let clock=now;
 class Cell{constructor(title,sub){Object.assign(this,{title,sub});}rightAligned(){}leftAligned(){}centerAligned(){}}
 class Row{constructor(){this.cells=[];}addText(title,sub){const c=new Cell(title,sub);this.cells.push(c);return c;}addImage(){return new Cell();}}
 class Table{
  constructor(){this.rows=[];tables.push(this);this.done=new Promise(resolve=>this.finish=resolve);}
  addRow(r){this.rows.push(r);}removeAllRows(){this.rows=[];}reload(){assert(!this.closed,'Closed table redrawn');}
  present(){this.presented=true;return this.done;}close(){this.closed=true;this.finish();}
 }
 class Alert{addAction(){}addDestructiveAction(){}addCancelAction(){}async presentAlert(){return -1;}}
 const c=vm.createContext({UITable:Table,UITableRow:Row,Alert,IS_LIGHT:false,APP_VERSION:'2.0-beta.3',verText:v=>v,
  P:{text:'white',dim:'gray',cyan:'cyan',green:'green',amber:'amber',red:'red'},Font:{systemFont(){},semiboldSystemFont(){},boldSystemFont(){}},col:(v)=>v,socColor:()=> 'green',
  Image:{fromData:x=>x},Data:{fromBase64String:x=>x},CAR_B64S:{white:'image'},LOGO_B64:'logo',
  DrawContext:class{setFillColor(){}fillRect(){}getImage(){return 'bar';}},Size:class{},Rect:class{},
  pleosNote:async(...a)=>alerts.push(a),Pasteboard:{copy:s=>copies.push(s)},
  Keychain:new Proxy({},{get(){assert.fail('Dashboard touched saved account data');}}),FileManager:new Proxy({},{get(){assert.fail('Dashboard touched legacy files');}}),
  kget(){assert.fail('Legacy credentials read');},loadDirect(){assert.fail('Legacy API called');},
  transport:async input=>{calls.push(input);assert(replies.length,'Unexpected request');const response=replies.shift();return typeof response==='function'?response():response;}
 });
 vm.runInContext(fs.readFileSync(path.join(root,'integrations/ui-performance.js'),'utf8')+'\n'+adapter+'\n'+source,c);
 const client=vm.runInContext('new PleosReadOnly.Client(transport)',c);client.now=()=>clock;client.token='private-token';client.vehicles=[{vin,label:'UK Niro',model:'Niro EV'}];client.select(vin);
 return {c,client,calls,tables,alerts,copies,replies,advance:()=>clock+=61000};
}
const row=(t,title)=>t.rows.find(r=>r.cells[0]?.title===title);
async function click(t,title){const r=row(t,title);assert(r,'Missing row: '+title);await r.onSelect();if(r.dismissOnSelect)t.close();await tick();}
test('dashboard model preserves zero/false values, native units and per-section timestamps',()=>{
 const h=harness(),s=snapshot();s.sections.batteries.value.soc=0;s.sections.batteries.value.charging=false;s.sections.batteries.value.targetDC=0;
 const m=h.c.pleosDashboardModel(s,{label:'Kia'},true,now);
 assert.equal(m.soc,0);assert.equal(m.home.find(r=>r[0]==='Charging')[1],'Not charging');assert.equal(m.home.find(r=>r[0]==='EV range')[1],'100.0 mi');
 assert.equal(m.home.find(r=>r[0]==='Outside')[1],'0 °C');assert.equal(m.charge.find(r=>r[0]==='DC charge limit')[1],'0%');
 assert.match(m.observed('batteries'),/recent/);assert.equal(m.status.find(r=>r[0]==='Front right door')[1],'closed');assert.equal(m.status.find(r=>r[0]==='Rear left door')[1],'Not supplied');
});
test('unknown and unavailable values stay unknown; fetch time never substitutes for source time',()=>{
 const h=harness(),m=h.c.pleosDashboardModel({fetchedAt:at,sections:{batteries:{available:true,value:normalize('batteries',{},now)},status:{available:false,error:{kind:'denied'}}}},{label:'Kia'},false,now);
 assert.equal(m.soc,null);assert.equal(m.charging,null);assert.equal(m.charge.find(r=>r[0]==='Charging')[1],'Not supplied');assert.equal(m.observed('batteries'),'Vehicle timestamp not supplied');assert.equal(m.observed('status'),'Unavailable · denied');assert.equal(m.location,null);
 assert(m.status.every(r=>r[1]==='Not supplied'));
});
test('source age is recomputed, with stale/future states shown separately for each section',()=>{
 const h=harness(),s=snapshot();s.sections.batteries.value.observed.at=new Date(now-20*60000).toISOString();s.sections.status.value.observed.at=new Date(now+5*60000).toISOString();
 const m=h.c.pleosDashboardModel(s,{},false,now);assert.match(m.observed('batteries'),/stale/);assert.match(m.observed('status'),/future/);assert.match(m.observed('driving'),/recent/);
});
test('actual dashboard presents promptly, displays readings and navigates without legacy access',async()=>{
 const h=harness(),done=h.c.pleosDashboard(h.client);assert(h.tables[0].presented);await tick();const t=h.tables[0];
 assert(row(t,'UK Niro'));assert(row(t,'64%'));assert.equal(row(t,'EV range').cells[1].title,'160.9 km');
 assert.equal(h.calls.length,6);assert(h.calls.every(r=>r.method==='GET'&&r.url.startsWith('https://api.pleos.ai/v1/vehicles/')));
 await click(t,'Charge');assert.equal(row(t,'AC charge limit').cells[1].title,'80%');assert.equal(row(t,'DC charge limit').cells[1].title,'90%');assert(row(t,'Charging controls unavailable'));
 assert(!row(t,'Stop charging'));assert(!row(t,'Save limits'));assert(!row(t,'Batteries and efficiency'));
 await click(t,'‹ Back');await click(t,'Climate');assert.equal(t.rows.find(r=>r.cells[0]?.title==='Climate'&&r.cells.length===2).cells[1].title,'off');assert(row(t,'Climate controls unavailable'));
 await click(t,'‹ Back');await click(t,'Vehicle status');assert.equal(row(t,'Front right door').cells[1].title,'closed');assert(row(t,'Door controls unavailable'));
 assert.equal(h.alerts.length,0);await click(t,'Show last reported position');assert(h.alerts[0][1].includes('51.5, -0.1'));
 await click(t,'‹ Back');await click(t,'More');await click(t,'Distance units: km');await click(t,'‹ Back');assert.equal(row(t,'EV range').cells[1].title,'100.0 mi');
 t.close();await done;assert.equal(h.client.token,null);
});
test('partial refresh removes previously reported fields that are now unavailable',async()=>{
 const h=harness(),done=h.c.pleosDashboard(h.client);await tick();h.advance();
 h.replies.push(ok({vehicles:[vehicle]}),{status:403,body:{}},...parts.slice(1).map(k=>ok(data[k])));
 await click(h.tables[0],'Refresh');assert(!row(h.tables[0],'64%'));assert(row(h.tables[0],'—'));assert.match(row(h.tables[0],'Battery data').cells[0].sub,/Unavailable/);
 h.tables[0].close();await done;
});
test('failed refresh labels retained readings; authentication failure clears them and offers reconnect',async()=>{
 const h=harness(),done=h.c.pleosDashboard(h.client);await tick();const t=h.tables[0];h.advance();
 h.replies.push(()=>{throw Error('private-server-message');});await click(t,'Refresh');assert(row(t,'64%'));assert(t.rows.some(r=>r.cells[0]?.title.includes('previous readings')));assert(!t.rows.some(r=>r.cells[0]?.title.includes('private-server-message')));
 h.advance();h.replies.push({status:401,body:{}});await click(t,'Refresh');assert(!row(t,'64%'));assert(row(t,'—'));assert(t.rows.some(r=>r.cells[0]?.title.includes('Reconnect through More')));
 t.close();await done;
});
test('closing during a pending read prevents further requests and late redraws',async()=>{
 let release;const gate=new Promise(resolve=>release=resolve),h=harness([()=>gate]);const done=h.c.pleosDashboard(h.client),t=h.tables[0];
 assert.equal(h.calls.length,1);await click(t,'Refreshing…');assert.equal(h.calls.length,1);t.close();await done;
 release(ok({vehicles:[vehicle]}));await tick();assert.equal(h.calls.length,1);assert.equal(h.client.token,null);
});
test('region switching and connection tools close the table and clear the active token first',async()=>{
 for(const [title,result]of [['Change account region','switch-region'],['Connection tools','account']]){
  const h=harness(),done=h.c.pleosDashboard(h.client);await tick();await click(h.tables[0],'More');await click(h.tables[0],title);
  assert.equal(await done,result);assert.equal(h.client.token,null);
 }
});
test('copied dashboard diagnostics omit location, identity and authentication details',async()=>{
 const h=harness(),done=h.c.pleosDashboard(h.client);await tick();await click(h.tables[0],'More');await click(h.tables[0],'Copy redacted test summary');
 assert.equal(h.copies.length,1);for(const forbidden of [vin,'UK Niro','51.5','private-token'])assert(!h.copies[0].includes(forbidden));
 h.tables[0].close();await done;
});
test('in-app key flow enters the dashboard directly and keeps standalone behavior separate',async()=>{
 const h=harness();let picked=null;
 Object.assign(h.c,{Keychain:{contains:()=>true,get:()=>JSON.stringify({clientId:'owner',clientSecret:'secret'})},
  pleosTransport:async input=>input.method==='POST'?ok({accessToken:'token'}):ok({vehicles:[vehicle]}),
  pleosDashboard:async(client)=>{picked=client.selected;client.clear();return 'switch-region';}});
 h.c.Keychain.set=()=>{};
 const ui=fs.readFileSync(path.join(root,'testers/pleos-ui.js'),'utf8').split("if(typeof config!=='undefined')")[0];
 vm.runInContext(ui,h.c);
 // UI declares its own transport; replace it after loading to avoid real requests.
 h.c.pleosTransport=async input=>input.method==='POST'?ok({accessToken:'token'}):ok({vehicles:[vehicle]});
 assert.equal(await h.c.pleosMain({embedded:true,startConnect:true,dashboard:true,allowRegionSwitch:true}),'switch-region');assert.equal(picked,vin);
});
test('dashboard checks beta updates and uses the existing verified installer only after confirmation',async()=>{
 const h=harness(),requests=[],installed=[];
 h.c.findUpdates=async withBeta=>{requests.push(withBeta);return [{v:'2.0-beta.4',dir:'beta/',text:'Next update'}];};
 h.c.installUpdate=async next=>installed.push(next);
 h.c.Alert=class{addAction(){}addCancelAction(){}async presentAlert(){return 0;}};
 const done=h.c.pleosDashboard(h.client);await tick();await click(h.tables[0],'More');await click(h.tables[0],'Check for updates');
 assert.deepEqual(requests,[true]);assert.equal(installed[0].v,'2.0-beta.4');assert(h.alerts.some(a=>a[0]==='Update installed'));
 h.tables[0].close();await done;
});
test('Driving imports reported trip summaries into separate storage and retains them on repeat import',async()=>{
 const h=harness(),stored=new Map();
 h.c.PLEOS_TEST_KEY='saved-key';h.c.Keychain={contains:k=>stored.has(k),get:k=>stored.get(k),set:(k,v)=>stored.set(k,v),remove:k=>stored.delete(k)};
 vm.runInContext(fs.readFileSync(path.join(root,'integrations/pleos-extras.js'),'utf8'),h.c);h.client.ownerId='ownerA';
 h.c.Alert=class{addAction(){}addCancelAction(){}async presentSheet(){return 0;}};
 const done=h.c.pleosDashboard(h.client);await tick();const t=h.tables[0];await click(t,'Driving');assert(row(t,'Get trips'));
 for(let i=0;i<2;i++){
  h.advance();h.replies.push(ok({vehicles:[vehicle]}),ok({trips:[{triggerStartTime:at,tripLength:10000,odometer:{value:[10,12]}}]}));
  await click(t,'Get trips');assert(row(t,at));assert.match(row(t,at).cells[0].sub,/2.0 km sampled odometer change · 10 s reported/);
 }
 const key=[...stored.keys()].find(k=>k.startsWith('niro-direct.pleos.trips.v1.'));assert(key);assert.equal(JSON.parse(stored.get(key)).length,1);assert(!stored.has('niro_trips.json'));
 h.advance();h.replies.push({status:401,body:{}});await click(t,'Refresh');assert(!row(t,at));
 t.close();await done;
});

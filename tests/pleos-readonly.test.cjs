const {test}=require('node:test'),assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
const {Client,normalize,freshness,distance,redactedSummary}=require('../integrations/pleos-readonly.js');
const now=Date.parse('2026-12-29T12:00:00Z'),at=new Date(now-60000).toISOString(),vin='KNAC381JGL5000001',other='KNAC381JGL5000002';
const ok=data=>({status:200,body:{data,meta:{code:200,success:true,timestamp:'2099-01-01T00:00:00Z'}}});
const vehicles=(id=vin)=>({vehicles:[{vin:id,nickname:'Private name',type:'EV',sellname:'Niro'}]});
function harness(replies,clock=()=>now){
 const calls=[],client=new Client(async input=>{calls.push(input);if(!replies.length)throw Error('Unexpected call');const r=replies.shift();if(r instanceof Error)throw r;return r;},clock);
 return {client,calls};
}
function connected(replies,clock){const h=harness(replies,clock);h.client.token='fixture-token';h.client.vehicles=[{vin,label:'Kia'}];h.client.select(vin);return h;}
const battery={timestamp:at,charge:{stateOfCharge:64,plugin:'connected',charging:true,status:'charging',targetStateOfCharge:{standard:80,quick:90},remainTime:30,batteryCapacity:273960}};
test('owner token and consent routes use documented Kia contract; credentials are never bearer headers',async()=>{
 const h=harness([ok({accessToken:'fixture-token'}),ok(vehicles())]);
 await h.client.connect('private-id','private-secret');
 assert.equal(h.calls[0].url,'https://api.pleos.ai/v1/auth/personal-token');assert.equal(h.calls[0].method,'POST');
 assert.deepEqual(h.calls[0].body,{clientId:'private-id',clientSecret:'private-secret'});
 assert.equal(h.calls[0].headers.Brand,'kia');assert.equal(h.calls[0].headers.Authorization,undefined);
 assert.equal(h.calls[1].headers.Authorization,'Bearer fixture-token');
 assert.equal(h.client.vehicles[0].vin,vin);assert(!JSON.stringify(h.client).includes('private-secret'));
});
test('changing key resets old vehicle selection even if the new login fails',async()=>{
 const h=connected([{status:401,body:{error:{message:'secret-id'}}}]);
 await assert.rejects(h.client.connect('new-id','new-secret'),e=>!e.message.includes('secret-id'));
 assert.equal(h.client.token,null);assert.equal(h.client.vehicles.length,0);assert.equal(h.client.selected,null);
});
test('a successful different-account login also starts with no old vehicle or selection',async()=>{
 const h=connected([ok({accessToken:'new-token'}),ok(vehicles(other))]);await h.client.connect('other-id','other-secret');
 assert.equal(h.client.selected,null);assert.equal(h.client.vehicles.length,1);assert.equal(h.client.vehicles[0].vin,other);
 assert.throws(()=>h.client.select(vin),/returned/);
});
test('only fixed documented read endpoints and the personal-token POST can be sent',async()=>{
 const h=harness([]);
 for(const [method,route]of [['GET','https://evil.test'],['GET','/v1/vehicles/consent?forward=evil'],['POST','/v1/vehicles/'+vin+'/batteries'],['POST','/v1/vehicles/'+vin+'/charge'],['GET','/v1/vehicles/../../secret/status']])
  await assert.rejects(h.client.request(method,route),/only supports/);
 assert.equal(h.calls.length,0);
});
test('missing token, unusable token and failed API envelopes cannot authenticate',async()=>{
 for(const response of [ok({}),ok({accessToken:'bad\r\ntoken'}),{status:200,body:{data:{accessToken:'x'},meta:{code:200,success:false}}},{status:200,body:{error:{code:'40101',message:'private-secret'}}}]){
  const h=harness([response]);await assert.rejects(h.client.connect('id','secret'));assert.equal(h.client.token,null);
 }
});
test('boolean and string success envelopes work, but plain HTTP 200 is insufficient',async()=>{
 const response=ok({accessToken:'x'});response.body.meta.success='true';response.body.meta.code='200';
 const h=harness([response,ok(vehicles())]);await h.client.connect('id','secret');assert.equal(h.client.vehicles.length,1);
 const bad=harness([{status:200,body:{data:{accessToken:'x'}}}]);await assert.rejects(bad.client.connect('id','secret'));
});
test('invalid and duplicate VINs cannot produce unsafe request paths',async()=>{
 const h=connected([ok({vehicles:[...vehicles().vehicles,...vehicles().vehicles,{vin:'../../secret'},{vin:'TOOSHORT'},null]})]);
 await h.client.listVehicles();assert.equal(h.client.vehicles.length,1);
 assert.throws(()=>h.client.select(other),/returned/);assert.throws(()=>h.client.select('../'));
});
test('refresh rechecks consent membership before any vehicle reads',async()=>{
 const h=connected([ok(vehicles(other))]);await assert.rejects(h.client.refresh(),/no longer/);
 assert.equal(h.calls.length,1);assert.equal(h.client.selected,null);
});
test('full snapshot reads five sections and uses source time rather than response time',async()=>{
 const h=connected([ok(vehicles()),ok(battery),ok({timestamp:at,distanceToEmpties:[{type:'EV',value:'106',unit:'km'}]}),
  ok({timestamp:at,location:{latitude:51.5,longitude:-.1,type:0}}),ok({timestamp:at,odometer:{value:1234,unit:'km'}}),ok({timestamp:at,climateControl:{status:'off'}})]);
 const s=await h.client.refresh();assert.equal(h.calls.length,6);assert(h.calls.every(c=>c.method==='GET'));
 assert.equal(s.sections.batteries.value.observed.at,at);assert.equal(s.sections.batteries.value.observed.state,'recent');
 assert.equal(s.sections.batteries.value.soc,64);assert.equal(s.sections.locations.value.latitude,51.5);
 assert(!JSON.stringify(s).includes(vin));assert(!JSON.stringify(s).includes('fixture-token'));
});
test('unavailable individual reads do not erase a successful battery response',async()=>{
 const h=connected([ok(vehicles()),ok(battery),{status:404},{status:403},ok({timestamp:at}),ok({timestamp:at})]);
 const s=await h.client.refresh();assert.equal(s.sections.batteries.available,true);
 assert.equal(s.sections.powertrains.error.kind,'missing');assert.equal(s.sections.locations.error.kind,'denied');
 assert.equal(h.client.token,'fixture-token');
});
test('401 stops immediately and discards authenticated state',async()=>{
 const h=connected([ok(vehicles()),{status:401}]);await assert.rejects(h.client.refresh(),/rejected/);
 assert.equal(h.calls.length,2);assert.equal(h.client.token,null);assert.equal(h.client.selected,null);
});
test('429 stops subsequent reads and does not retry',async()=>{
 const h=connected([ok(vehicles()),ok(battery),{status:429}]);const s=await h.client.refresh();
 assert.equal(h.calls.length,3);assert.equal(s.sections.powertrains.error.kind,'rate');assert.equal(s.sections.status.error.kind,'not-requested');
 await assert.rejects(h.client.refresh(),/Wait one minute/);assert.equal(h.calls.length,3);
});
test('local refresh cooldown prevents double taps and allows a later manual refresh',async()=>{
 let clock=now;const h=connected([ok(vehicles()),...Array.from({length:5},()=>ok({timestamp:at})),ok(vehicles()),...Array.from({length:5},()=>ok({timestamp:at}))],()=>clock);
 await h.client.refresh();await assert.rejects(h.client.refresh(),/Wait/);assert.equal(h.calls.length,6);
 clock+=60001;await h.client.refresh();assert.equal(h.calls.length,12);
});
test('network failures never reveal transport error details',async()=>{
 const h=harness([Error('private-secret with https://url?token=secret')]);await assert.rejects(h.client.connect('id','secret'),e=>!e.message.includes('private-secret')&&!e.message.includes('?token'));
});
test('zero/false stay valid; absent and malformed values stay unknown',()=>{
 const s=normalize('batteries',{charge:{stateOfCharge:0,charging:false,remainTime:0,targetStateOfCharge:{standard:0,quick:100}}},now);
 assert.equal(s.soc,0);assert.equal(s.charging,false);assert.equal(s.remainingMinutes,0);assert.equal(s.targetAC,0);
 assert.equal(s.observed.state,'unknown');
 const n=normalize('batteries',{charge:{stateOfCharge:null,charging:'false',remainTime:'12junk',targetStateOfCharge:{standard:101}}},now);
 assert.equal(n.soc,null);assert.equal(n.charging,null);assert.equal(n.remainingMinutes,null);assert.equal(n.targetAC,null);
 assert.equal('batteryCapacity' in s,false);
});
test('vehicle timestamps require an explicit timezone and retain stale/future states',()=>{
 assert.equal(normalize('batteries',{timestamp:'2026-12-29T12:00:00'},now).observed.state,'unknown');
 assert.equal(normalize('batteries',{timestamp:'2026-12-29T11:30:00Z'},now).observed.state,'stale');
 assert.equal(normalize('batteries',{timestamp:'2026-12-29T12:03:00Z'},now).observed.state,'future');
 assert.equal(freshness(at,now).ageMinutes,1);
});
test('distance conversion respects native units; unknown units do not get relabeled',()=>{
 assert.equal(distance({value:1,unit:'mile'}).km,1.609344);assert.equal(distance({value:1000,unit:'meter'}).km,1);
 assert(Math.abs(distance({value:1000,unit:'feet'}).km-.3048)<1e-12);assert.equal(distance({value:0,unit:'km'}).km,0);
 assert.equal(distance({value:10,unit:'invalid'}).km,null);assert.equal(distance({value:'oops',unit:'km'}).km,null);
 assert.equal(normalize('driving',{odometer:{value:16777215,unit:'km'}},now).odometer.km,null);
});
test('location requires WGS84 and valid coordinates; unknown datum is not silently transformed',()=>{
 for(const type of [1,2,undefined]){
  const l=normalize('locations',{location:{latitude:51.5,longitude:-.1,type}},now);assert.equal(l.wgs84,false);assert.equal(l.latitude,null);
 }
 const l=normalize('locations',{location:{latitude:0,longitude:0,type:0}},now);assert.equal(l.wgs84,true);
 assert.equal(normalize('locations',{location:{latitude:91,longitude:0,type:0}},now).latitude,null);
});
test('temperatures convert to C while invalid door and temperature states stay unknown',()=>{
 const s=normalize('status',{doors:[{left:'locked',right:'invalid'}],climateControl:{status:'off',temperature:{value:68,unit:'F'}},outsideTemperature:{value:null,unit:'C'}},now);
 assert.equal(s.cabin.celsius,20);assert.equal(s.outside.celsius,null);assert.equal(s.doors[0].left,'locked');assert.equal(s.doors[0].right,null);
});
test('redacted report excludes names, VINs, coordinates, credentials and raw error messages',()=>{
 const value=normalize('locations',{timestamp:at,location:{latitude:51.12345,longitude:-.98765,type:0}},now);
 const s={fetchedAt:at,sections:{locations:{available:true,value},batteries:{available:true,value:normalize('batteries',battery,now)},status:{available:false,error:{kind:'denied',status:403,code:null}}},vin,clientId:'private-id',token:'private-token',label:'Private name'};
 const text=redactedSummary(s);
 for(const forbidden of [vin,'51.12345','98765','private-id','private-token','Private name'])assert(!text.includes(forbidden));
 assert(text.includes('"soc": 64'));assert(text.includes('"state": "recent"'));
});
test('built Scriptable import is standalone, matching and syntactically valid',()=>{
 const root=path.resolve(__dirname,'..'),js=fs.readFileSync(path.join(root,'testers/Niro Direct UK-EU Test.js'),'utf8');
 const o=JSON.parse(fs.readFileSync(path.join(root,'testers/Niro Direct UK-EU Test.scriptable'),'utf8'));
 assert.equal(o.script,js);assert.equal(o.name,'Niro Direct UK-EU Test');assert.equal(o.always_run_in_app,true);
 new (Object.getPrototypeOf(async function(){}).constructor)(js);
});
test('Scriptable transport refuses redirects and does not forward raw non-JSON responses',async()=>{
 const ui=fs.readFileSync(path.resolve(__dirname,'../testers/pleos-ui.js'),'utf8').split("if(typeof config!=='undefined')")[0];
 class Request{constructor(url){this.url=url;}async loadString(){assert.equal(this.onRedirect({url:'https://evil.test'}),null);assert.equal(this.timeoutInterval,30);this.response={statusCode:403};return 'private-html';}}
 const AsyncFunction=Object.getPrototypeOf(async function(){}).constructor;
 const transport=await new AsyncFunction('Request',ui+'\nreturn pleosTransport;')(Request);
 const r=await transport({url:'https://api.pleos.ai/v1/auth/personal-token',method:'POST',headers:{Brand:'kia'},body:{clientId:'test'}});
 assert.equal(r.status,403);assert.equal(r.body,null);
});
test('actual UI connects once, selects and refreshes without storing credentials',async()=>{
 const steps=[{choice:0},{choice:0,values:['owner-key','owner-secret']},{choice:0},{choice:3},{choice:0},{choice:-1}],saved=[],copies=[],messages=[];
 class Alert{
  addAction(){}addDestructiveAction(){}addCancelAction(){}addTextField(){}addSecureTextField(){}
  async next(){messages.push(this.message);const s=steps.shift();assert(s,'Unexpected prompt');this.values=s.values||[];return s.choice;}
  presentSheet(){return this.next();}presentAlert(){return this.next();}textFieldValue(i){return this.values[i];}
 }
 const replies=[ok({accessToken:'fixture-token'}),ok(vehicles()),ok(vehicles()),ok(battery),...Array.from({length:4},()=>ok({timestamp:at}))],calls=[];
 class Request{
  constructor(url){this.url=url;}
  async loadString(){calls.push({url:this.url,method:this.method});const r=replies.shift();assert(r);this.response={statusCode:r.status};return JSON.stringify(r.body);}
 }
 const ctx=vm.createContext({Alert,Request,Keychain:{contains:()=>false,set:(k,v)=>saved.push({k,v}),remove(){}},Pasteboard:{copy:s=>copies.push(s)},Safari:{open(){throw Error('No browser required');}},Date});
 const adapter=fs.readFileSync(path.resolve(__dirname,'../integrations/pleos-readonly.js'),'utf8'),ui=fs.readFileSync(path.resolve(__dirname,'../testers/pleos-ui.js'),'utf8').split("if(typeof config!=='undefined')")[0];
 await vm.runInContext('(async()=>{'+adapter+'\n'+ui+'\nawait pleosMain();})()',ctx);
 assert.equal(saved.length,0);assert.equal(copies.length,0);assert.equal(calls.filter(c=>c.method==='POST').length,1);
 assert(messages.some(s=>typeof s==='string'&&s.includes('Battery: 64%')));
 assert(messages.every(s=>typeof s!=='string'||!s.includes('fixture-token')));
});
test('remember and forget in the actual UI touch only the separate tester Keychain entry',async()=>{
 const steps=[{choice:0},{choice:1,values:['owner-id','owner-secret']},{choice:0},{choice:9},{choice:0},{choice:-1}];
 const map=new Map([['kia_email','existing-main-account']]),writes=[],removed=[],read=[];
 class Alert{
  addAction(){}addDestructiveAction(){}addCancelAction(){}addTextField(){}addSecureTextField(){}
  async next(){const s=steps.shift();assert(s);this.values=s.values||[];return s.choice;}
  presentSheet(){return this.next();}presentAlert(){return this.next();}textFieldValue(i){return this.values[i];}
 }
 const responses=[ok({accessToken:'fixture-token'}),ok(vehicles())];
 class Request{async loadString(){this.response={statusCode:200};return JSON.stringify(responses.shift().body);}}
 const ctx=vm.createContext({Alert,Request,Date,Keychain:{
  contains:k=>{read.push(k);return map.has(k);},get:k=>{read.push(k);return map.get(k);},
  set:(k,v)=>{writes.push({k,v});map.set(k,v);},remove:k=>{removed.push(k);map.delete(k);}
 }});
 const adapter=fs.readFileSync(path.resolve(__dirname,'../integrations/pleos-readonly.js'),'utf8'),ui=fs.readFileSync(path.resolve(__dirname,'../testers/pleos-ui.js'),'utf8').split("if(typeof config!=='undefined')")[0];
 await vm.runInContext('(async()=>{'+adapter+'\n'+ui+'\nawait pleosMain();})()',ctx);
 assert.equal(writes.length,1);assert.equal(writes[0].k,'niro-direct.pleos-kia-europe.tester.v1');
 assert(!writes[0].v.includes('fixture-token'));assert(removed.length>0);
 assert([...read,...removed].every(k=>k==='niro-direct.pleos-kia-europe.tester.v1'));
 assert.equal(map.get('kia_email'),'existing-main-account');assert.equal(map.size,1);
});

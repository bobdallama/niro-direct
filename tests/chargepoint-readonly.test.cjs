const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const {Client,normalize,endpoint}=require('../integrations/chargepoint-readonly.js');
const now=Date.parse('2026-12-29T00:00:00Z');
const ends={sso_endpoint:'https://sso.chargepoint.com',accounts_endpoint:'https://account.chargepoint.com/account',mapcache_endpoint:'https://mc.chargepoint.com/map-prod',internal_api_gateway_endpoint:'https://internal.chargepoint.com'};
const state=()=>({version:1,accountId:'123',token:'test-token',region:'US',ends:{...ends},expiresAt:now+3600000,known:[]});
function fake(responses) {
  const calls=[];const transport=async input=>{calls.push(input);if(!responses.length)throw Error('unexpected call');return {status:200,cookies:[],...responses.shift()};};
  return {calls,client:new Client(transport,null,()=>now)};
}
function loginResponses(accountId=123){return [{body:{region:'US',endPoints:Object.fromEntries(Object.entries(ends).map(([k,v])=>[k,{value:v}]))}},{cookies:[{name:'coulomb_sess',value:'test%2Btoken',domain:'.chargepoint.com',path:'/'}]},{body:{user:{userId:accountId}}}];}
test('discovery, password login and profile verification with credentials limited to auth call',async()=>{
 const {client,calls}=fake(loginResponses());await client.login('test@example.com','local-password');
 assert.equal(client.state.accountId,'123');assert.equal(client.state.token,'test+token');
 assert.equal(calls.length,3);assert.equal(calls[0].headers.Cookie,undefined);
 assert.equal(calls[2].headers['cp-session-token'],'test+token');
 assert.equal(JSON.stringify(client.state).includes('local-password'),false);
 assert.equal(client.state.expiresAt,now+3600000);
});
test('rejects untrusted discovery before sending password',async()=>{
 const {client,calls}=fake([{body:{region:'US',endPoints:{...ends,sso_endpoint:'https://evil.test'}}}]);
 await assert.rejects(client.login('email','secret'),/endpoint/);assert.equal(calls.length,1);
});
test('endpoint validator rejects credentials, redirects, non-TLS and lookalike domains',()=>{
 for(const url of ['http://sso.chargepoint.com','https://chargepoint.com.evil.test','https://user@chargepoint.com','https://chargepoint.com:80','https://chargepoint.com/a?b=c','https://chargepoint.com/../x','https://chargepoint.com/#x','https://chargepoint.com/\\evil'])assert.throws(()=>endpoint(url));
 assert.equal(endpoint({value:'https://account.chargepoint.com/account/'}),ends.accounts_endpoint);
});
test('rejects cookies from unrelated domains and guest profiles',async()=>{
 let r=loginResponses();r[1].cookies[0].domain='evil.test';let f=fake(r);await assert.rejects(f.client.login('u','p'),/usable session/);assert.equal(f.calls.length,2);
 r=loginResponses(0);f=fake(r);await assert.rejects(f.client.login('u','p'),/verified/);assert.equal(f.client.state,null);
});
test('active discovery and session request use upstream read-only payloads',async()=>{
 const f=fake([{body:{user_status:{charging:{sessionId:42,state:'in_use'}}}},{body:{charging_status:{energy_kwh:5,power_kw:7,total_amount:1,currency_iso_code:'USD'}}}]);f.client.state=state();
 assert.equal((await f.client.refresh()).activeId,'42');const result=await f.client.session('42');
 assert.deepEqual(f.calls[0].body,{user_status:{mfhs:{}}});assert.deepEqual(f.calls[1].body,{charging_status:{session_id:42,mfhs:[]}});
 assert.equal(result.energyKWh,5);assert.equal(result.finalTotal,null);
 assert(f.calls.every(c=>!/(startsession|stopSession|payment)/.test(c.url)));
});
test('no active session preserves previous discovery and unknown shapes fail visibly',async()=>{
 const f=fake([{body:{user_status:null}},{body:{}}]);f.client.state=state();f.client.state.known=['42'];
 assert.deepEqual((await f.client.refresh()).known,['42']);await assert.rejects(f.client.refresh(),/Unexpected/);
});
test('does not enumerate arbitrary session IDs',async()=>{
 const f=fake([]);f.client.state=state();await assert.rejects(f.client.session('999'),/discovered/);assert.equal(f.calls.length,0);
});
test('expired token does not make network requests; same-account relogin preserves known sessions',async()=>{
 const f=fake(loginResponses());f.client.state=state();f.client.state.expiresAt=now;f.client.state.known=['42'];
 await assert.rejects(f.client.refresh(),/Sign in/);assert.equal(f.calls.length,0);assert.equal(f.client.state.token,'');
 await f.client.login('u','p');assert.deepEqual(f.client.state.known,['42']);
});
test('different account cannot inherit discovered sessions',async()=>{
 const f=fake(loginResponses(456));f.client.state=state();f.client.state.known=['42'];await f.client.login('u','p');assert.deepEqual(f.client.state.known,[]);
});
test('401 removes token; 403 and rate limits stop without retries or raw response disclosure',async()=>{
 for(const status of [401,403,429]){const f=fake([{status,body:{url:'secret',token:'secret'}}]);f.client.state=state();await assert.rejects(f.client.refresh(),e=>!e.message.includes('secret'));assert.equal(f.calls.length,1);if(status===401)assert.equal(f.client.state.token,'');}
});
test('malicious saved endpoint cannot receive credentials',async()=>{
 const f=fake([]);f.client.state=state();f.client.state.ends.mapcache_endpoint='https://evil.test';await assert.rejects(f.client.refresh(),/endpoint/);assert.equal(f.calls.length,0);
});
test('normalization preserves zero, unknown currency, missing fields and milliseconds',()=>{
 const s=normalize('42',{charging_status:{start_time:now,last_update_data_timestamp:now,energy_kwh:0,power_kw:null,total_amount:0,currency_iso_code:1,payment_completed:true,has_charging_receipt:true,lat:30,lon:70}});
 assert.equal(s.energyKWh,0);assert.equal(s.powerKW,null);assert.equal(s.reportedCost,0);assert.equal(s.currency,null);assert.equal(s.startedAt,'2026-12-29T00:00:00.000Z');
 assert.equal(s.receiptAvailable,true);assert.equal(s.finalTotal,null);assert.equal('lat' in s,false);
});
test('graphs contain only valid reported samples, sorted and deduplicated',()=>{
 const s=normalize('42',{charging_status:{update_data:[null,{timestamp:now+1000,power_kw:8},{timestamp:now,power_kw:7},{timestamp:now,power_kw:0},{timestamp:now/1000,power_kw:99},{timestamp:now+2000,power_kw:-1,energy_kwh:''}]}});
 assert.equal(s.samples.length,3);assert.equal(s.samples[0].powerKW,0);assert.equal(s.samples[1].powerKW,8);assert.equal(s.samples[2].powerKW,null);assert.equal(s.samples[2].energyKWh,null);
});
test('session errors and wrong identity are not empty successful records',()=>{
 for(const payload of [{},{charging_status:{error:'denied'}},{charging_status:{session_id:99}}])assert.throws(()=>normalize('42',payload));
});
test('generated standalone tester parses, matches import file and rejects redirects',()=>{
 const js=fs.readFileSync(require.resolve('../testers/ChargePoint Session Test.js'),'utf8');const bundle=JSON.parse(fs.readFileSync(require.resolve('../testers/ChargePoint Session Test.scriptable'),'utf8'));assert.equal(bundle.script,js);
 new (Object.getPrototypeOf(async function(){}).constructor)(js);
 assert(js.includes('r.onRedirect=()=>null'));assert(js.includes('Copyright (c) 2022 Marc Billow'));
 vm.runInNewContext(js.split('// Bundled after')[0],{});
});
test('Scriptable transport refuses redirects and exposes HTTP failures to adapter',async()=>{
 const js=fs.readFileSync(require.resolve('../testers/ChargePoint Session Test.js'),'utf8');
 const requests=[];
 class RequestMock {
   constructor(url){this.url=url;requests.push(this);}
   async loadString(){assert.equal(this.onRedirect({url:'https://evil.test'}),null);this.response={statusCode:403,cookies:[]};return '<html>verification</html>';}
 }
 const AsyncFunction=Object.getPrototypeOf(async function(){}).constructor;
 const transport=await new AsyncFunction('Request',js+'\nreturn cpTransport;')(RequestMock);
 const r=await transport({url:ends.sso_endpoint+'/v1/user/login',method:'POST',headers:{Accept:'application/json'},body:{username:'fixture'}});
 assert.equal(r.status,403);assert.equal(r.body,null);assert.equal(requests[0].timeoutInterval,30);assert.equal(requests[0].body,'{"username":"fixture"}');
});

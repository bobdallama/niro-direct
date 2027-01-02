const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const {Client}=require('../integrations/chargepoint-readonly.js');
const now=Date.parse('2026-12-29T12:00:00Z'), device='12345678-1234-4123-8123-123456789abc';
const ends={sso_endpoint:'https://sso.chargepoint.com',accounts_endpoint:'https://account.chargepoint.com/account',mapcache_endpoint:'https://mc.chargepoint.com/map-prod',internal_api_gateway_endpoint:'https://internal.chargepoint.com',portal_domain_endpoint:'https://driver.chargepoint.com'};
function replies(region='RNA-US',account=123){return [
 {body:{region,endPoints:Object.fromEntries(Object.entries(ends).map(([k,v])=>[k,{value:v}]))}},
 {status:202,body:{sessionId:'challenge-secret'}},
 {cookies:[{name:'auth-session',value:'web-cookie-secret',domain:'.chargepoint.com',path:'/'}]},
 {body:{userID:String(account)},cookies:[{name:'coulomb_sess',value:'charger%2Btoken',domain:'.chargepoint.com',path:'/'}]},
 {body:{user:{userId:account}}}
];}
function harness(responses=replies()){
 const calls=[];const client=new Client(async input=>{calls.push(input);if(!responses.length)throw Error('Unexpected call');return {status:200,cookies:[],...responses.shift()};},null,()=>now);
 return {client,calls};
}
test('email-code send accepts 202; verify, session exchange and profile match complete sign-in',async()=>{
 const {client,calls}=harness();await client.beginEmail('driver@example.test',device);
 assert.equal(client.state,null);assert.equal(client.challenge.sessionId,'challenge-secret');
 assert.deepEqual(calls[1].body,{channel:'EMAIL',destination:'driver@example.test',role:'driver'});
 assert.equal(calls[1].url,'https://auth.chargepoint.com/api/v1/auth/signin/otp/send?tenant=nos');
 await client.finishEmail('123456');
 assert.equal(calls[2].body.sessionId,'challenge-secret');assert.equal(calls[2].body.code,'123456');
 assert.equal(calls[2].body.deviceData.udid,device);
 assert.equal(calls[3].headers.Cookie,'auth-session=web-cookie-secret');
 assert.equal(calls[4].headers['cp-session-token'],'charger+token');
 assert.equal(client.state.accountId,'123');assert.equal(client.challenge,null);
 assert.equal(client.state.expiresAt,now+3600000);
 const saved=JSON.stringify(client.state);
 for(const secret of ['123456','challenge-secret','web-cookie-secret','driver@example.test'])assert(!saved.includes(secret));
});
test('Canadian and European discovery select their actual auth hosts',async()=>{
 for(const [region,host]of [['RNA-CA','auth-ca.chargepoint.com'],['EU','auth-eu.chargepoint.com'],['EU-GB','auth-eu.chargepoint.com']]){
  const h=harness(replies(region));await h.client.beginEmail('driver@example.test',device);assert(h.calls[1].url.startsWith('https://'+host+'/'));h.client.cancelEmail();
 }
});
test('invalid email, device ID and unsupported region do not send an OTP',async()=>{
 let h=harness();await assert.rejects(h.client.beginEmail('not-email',device),/email/);assert.equal(h.calls.length,0);
 h=harness();await assert.rejects(h.client.beginEmail('driver@example.test','bad'),/device/);assert.equal(h.calls.length,0);
 h=harness(replies('APAC'));await assert.rejects(h.client.beginEmail('driver@example.test',device),/region/);assert.equal(h.calls.length,1);
});
test('untrusted portal endpoint is rejected before any code is sent',async()=>{
 const r=replies();r[0].body.endPoints.portal_domain_endpoint.value='https://evil.test';const h=harness(r);
 await assert.rejects(h.client.beginEmail('driver@example.test',device),/endpoint/);assert.equal(h.calls.length,1);
});
test('missing challenge response fails; cancelling clears challenge without a verify request',async()=>{
 let r=replies();r[1].body={};let h=harness(r);await assert.rejects(h.client.beginEmail('driver@example.test',device),/challenge/);
 h=harness();await h.client.beginEmail('driver@example.test',device);h.client.cancelEmail();await assert.rejects(h.client.finishEmail('123456'),/Request/);assert.equal(h.calls.length,2);
});
test('wrong code, denial, and rate limits stop without retries or secret disclosure',async()=>{
 for(const status of [400,401,403,429]){
  const r=replies();r[2]={status,body:{code:'secret-code',url:'secret-url'}};const h=harness(r);
  await h.client.beginEmail('driver@example.test',device);await assert.rejects(h.client.finishEmail('123456'),e=>!e.message.includes('secret'));
  assert.equal(h.client.challenge,null);assert.equal(h.calls.length,3);assert.equal(h.client.state,null);
 }
});
test('cookie domain/path/header restrictions prevent forwarding an auth credential',async()=>{
 for(const cookie of [
  {domain:'.evil.test',path:'/',value:'token'},
  {domain:'auth.chargepoint.com',path:'/',value:'token'},
  {domain:'.chargepoint.com',path:'/auth',value:'token'},
  {domain:'.chargepoint.com',path:'/',value:'token;\r\nother=value'}
 ]){
  const r=replies();r[2].cookies=[{name:'auth-session',...cookie}];const h=harness(r);
  await h.client.beginEmail('driver@example.test',device);await assert.rejects(h.client.finishEmail('123456'),/usable web/);assert.equal(h.calls.length,3);
 }
});
test('guest exchange and mismatched verified profile cannot become authenticated state',async()=>{
 for(const mismatch of ['guest','profile']){
  const r=replies();if(mismatch==='guest')r[3].body.userID='0';else r[4].body.user.userId=456;
  const h=harness(r);await h.client.beginEmail('driver@example.test',device);await assert.rejects(h.client.finishEmail('123456'));assert.equal(h.client.state,null);
 }
});
test('known sessions follow verified account identity across email sign-ins',async()=>{
 for(const account of [123,456]){
  const h=harness(replies('US',account));h.client.state={accountId:'123',known:['42'],token:'old',expiresAt:now};
  await h.client.beginEmail('driver@example.test',device);await h.client.finishEmail('123456');
  assert.deepEqual(h.client.state.known,account===123?['42']:[]);
 }
});
test('UI offers email login first, saves only verified state, and cancels without verification',async()=>{
 for(const cancel of [false,true]){
  const steps=[{choice:0},{choice:0,values:['driver@example.test']},{choice:cancel?-1:0,values:['123456']},...(!cancel?[{choice:0}]:[]),{choice:-1}];
  const actions=[],saved=[],calls=[];
  class Alert {
   constructor(){this.actions=[];}
   addAction(s){this.actions.push(s);}addDestructiveAction(s){this.actions.push(s);}addCancelAction(){}addTextField(){}addSecureTextField(){}
   async next(){const step=steps.shift();assert(step,'unexpected UI');this.values=step.values||[];actions.push(this.actions);return step.choice;}
   presentSheet(){return this.next();}presentAlert(){return this.next();}textFieldValue(i){return this.values[i];}
  }
  class ClientMock{
   constructor(){this.state=null;}
   async beginEmail(email,id){calls.push('send');assert.equal(email,'driver@example.test');assert.equal(id,device);}
   async finishEmail(code){calls.push('verify');assert.equal(code,'123456');this.state={token:'verified',accountId:'123'};}
   cancelEmail(){calls.push('cancel');}
  }
  const ctx=vm.createContext({Alert,UUID:{string:()=>device},ChargePointReadOnly:{Client:ClientMock},Keychain:{contains:()=>false,set:(_,s)=>saved.push(s),remove(){}},Request:class {},Date,Script:{complete(){}}});
  const ui=fs.readFileSync(require('node:path').join(__dirname,'../testers/chargepoint-ui.js'),'utf8').split("if(typeof config!=='undefined')")[0];
  await vm.runInContext('(async()=>{'+ui+'\nawait cpMain();})()',ctx);
  assert.equal(actions[0][0],'Sign in with email code');
  assert.deepEqual(calls,cancel?['send','cancel']:['send','verify']);
  assert.equal(saved.length,cancel?0:1);assert(saved.every(s=>!s.includes('123456')&&!s.includes('driver@example.test')));
 }
});

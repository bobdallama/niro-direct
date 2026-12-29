const {test}=require('node:test');
const assert=require('node:assert/strict');
const vm=require('node:vm');
const fs=require('node:fs');
const script=fs.readFileSync(require('node:path').join(__dirname,'../testers/ChargePoint Test Launcher.js'),'utf8');
test('launcher runs fetched tester without writing files',async()=>{
  const ctx={launched:false,alerts:[]};
  ctx.Request=class {constructor(url){assert(url.includes('/e24e3e1243197a881babb371fa2076dd9d5408da/'));}async loadString(){assert.equal(this.onRedirect({}),null);assert.equal(this.timeoutInterval,30);this.response={statusCode:200};return 'const ChargePointReadOnly = {}; async function cpMain(){globalThis.launched=true;} await cpMain();';}};
  await vm.runInNewContext('(async()=>{'+script+'})()',ctx);assert.equal(ctx.launched,true);
});
test('launcher displays an error for missing or non-tester downloads',async()=>{
 for(const [status,body]of [[404,'not found'],[200,'<html>error</html>']]){
  const alerts=[];const ctx={Request:class {async loadString(){this.response={statusCode:status};return body;}},Alert:class {addAction(){}async presentAlert(){alerts.push(this.message);}}};
  await vm.runInNewContext('(async()=>{'+script+'})()',ctx);assert.equal(alerts.length,1);assert.match(alerts[0],/Could not load/);
 }
});

const {test}=require('node:test'),assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const root=path.resolve(__dirname,'..'),stable=fs.readFileSync(path.join(root,'Niro Direct.js'),'utf8'),beta=fs.readFileSync(path.join(root,'beta/Niro Direct.js'),'utf8');
const readme=dir=>fs.readFileSync(path.join(root,dir+'README.md'),'utf8');
function updater(source,current){
 const ctx=vm.createContext({APP_VERSION:current,updateGet:async file=>file==='README.md'?readme(''):file==='beta/README.md'?readme('beta/'):Promise.reject(Error('Unexpected download'))});
 vm.runInContext(source.slice(source.indexOf('function newerVersion('),source.indexOf('async function updateGet('))+
  source.slice(source.indexOf('async function listVersions('),source.indexOf('async function installUpdate(')),ctx);return ctx;
}
test('stable and beta versions stay separate, with regional setup only in beta',()=>{
 assert.match(stable,/^const APP_VERSION = "1\.8\.1"/m);assert.match(beta,/^const APP_VERSION = "2\.0-beta\.4"/m);
 assert(!stable.includes('async function regionalSetupRoute('));assert(beta.includes('async function regionalSetupRoute('));
});
test('both import packages match their scripts and retain the canonical name and run settings',()=>{
 for(const [dir,script]of [['',stable],['beta/',beta]]){
  const pkg=JSON.parse(fs.readFileSync(path.join(root,dir+'Niro Direct.scriptable'),'utf8'));
  assert.equal(pkg.script,script);assert.equal(pkg.name,'Niro Direct');assert.equal(pkg.always_run_in_app,false);
  new (Object.getPrototypeOf(async function(){}).constructor)(script);assert.match(script,/Script\.complete\(\);\s*$/);
 }
});
test('actual README version discovery offers stable 1.8.1 or beta 2.0-beta.4 for older installs',async()=>{
 for(const code of [stable,beta])for(const current of ['1.6','1.8-beta.14','1.8-beta.15','1.8']){
  const u=updater(code,current);
  assert.equal((await u.findUpdates(false))[0].v,'1.8.1');
  assert.equal((await u.findUpdates(true))[0].v,'2.0-beta.4');
 }
 const u=updater(stable,'1.8.1');assert.equal((await u.findUpdates(false)).length,0);assert.equal((await u.findUpdates(true))[0].v,'2.0-beta.4');
 const b=updater(beta,'2.0-beta.4');assert.equal((await b.findUpdates(true)).length,0);assert.equal((await b.listVersions(''))[0].v,'1.8.1');
 assert.equal((await updater(beta,'2.0-beta.1').findUpdates(true))[0].v,'2.0-beta.4');
});
test('stable and beta installs use their correct files, including explicit rollback to stable',async()=>{
 for(const [code,dir,version]of [[stable,'beta/','2.0-beta.4'],[beta,'','1.8.1']]){
  const pathname='/scripts/Niro Direct.js',files=new Map([[pathname,code]]),downloads=[];
  const fm={readString:p=>files.get(p),writeString:(p,s)=>files.set(p,s),isFileStoredIniCloud:()=>false};
  const ctx=vm.createContext({module:{filename:pathname},verText:v=>v.replace('-beta.',' beta '),FileManager:{local:()=>fm},updateGet:async file=>{downloads.push(file);return dir?beta:stable;}});
  vm.runInContext(code.slice(code.indexOf('async function installUpdate('),code.indexOf('// Importing the script again')),ctx);
  await ctx.installUpdate({v:version,dir});assert.equal(downloads[0],dir+'Niro Direct.js');assert.equal(files.get(pathname),dir?beta:stable);
  await assert.rejects(ctx.installUpdate({v:'9.9',dir}),/not ready/);assert.equal(files.get(pathname),dir?beta:stable);
 }
});

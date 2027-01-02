const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const source=fs.readFileSync(path.join(__dirname,'../integrations/api-explorer-readonly.js'),'utf8');
const c=vm.createContext({module:{exports:{}},require,console});
vm.runInContext(source,c);
const x=c.module.exports;

test('redacts identifiers, auth material and coordinates recursively',()=>{
 const raw={vin:'KNDCE3LG2N5130882',email:'owner@example.com',nested:{access_token:'secret',lat:34.1,lon:-84.2,ok:64},rows:[{vehicleKey:'abc',batteryStatus:70}]};
 const safe=x.apiExplorerRedact(raw,'');
 assert.equal(safe.vin,'<redacted>');
 assert.equal(safe.email,'<redacted>');
 assert.equal(safe.nested.access_token,'<redacted>');
 assert.equal(safe.nested.lat,'<redacted>');
 assert.equal(safe.nested.lon,'<redacted>');
 assert.equal(safe.nested.ok,64);
 assert.equal(safe.rows[0].vehicleKey,'<redacted>');
 assert.equal(safe.rows[0].batteryStatus,70);
});

test('redacts VIN-like values even under unknown keys',()=>{
 const safe=x.apiExplorerRedact({mystery:'KNDCE3LG2N5130882'},'');
 assert.equal(safe.mystery,'<redacted-vin>');
});

test('field inventory preserves zero false and null',()=>{
 const rows=x.apiExplorerFlatten({a:0,b:false,c:null,d:{e:'x'}},'',[]);
 assert.deepEqual(JSON.parse(JSON.stringify(rows)),[
  {path:'a',type:'number',value:0},
  {path:'b',type:'boolean',value:false},
  {path:'c',type:'null',value:null},
  {path:'d.e',type:'string',value:'x'}
 ]);
});

test('summary separates currently-known and unexplained paths',()=>{
 const scan={reads:[{name:'status',ok:true,body:{payload:{batteryStatus:50,mysteryFlag:7}}},{name:'other',ok:false,error:'no'}]};
 const s=x.apiExplorerSummary(scan);
 assert.equal(s.endpoints,2);assert.equal(s.successful,1);assert.equal(s.failed,1);
 assert.equal(s.fields,2);assert.equal(s.known,1);assert.equal(s.unknown,1);
 assert.equal(s.unknownPaths[0],'status.payload.mysteryFlag');
});

test('export never contains sample secrets',()=>{
 const text=x.apiExplorerExportText({vin:'KNDCE3LG2N5130882',authorization:'Bearer abc',location:{latitude:1,longitude:2},value:3});
 assert(!text.includes('KNDCE3LG2N5130882'));assert(!text.includes('Bearer abc'));assert(!text.includes('"latitude": 1'));assert(text.includes('"value": 3'));
});

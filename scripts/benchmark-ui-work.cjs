// Deterministic operation counts, not device timing or a claimed speedup.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..'),source=fs.readFileSync(path.join(root,'beta/Niro Direct.js'),'utf8');
let settingsReads=0,fileReads=0,draws=0;
class Draw{constructor(){draws++;return new Proxy(this,{get:(o,k)=>k in o?o[k]:()=>{}});}getImage(){return {};}}
const c=vm.createContext({KEY_SET:'settings',DEFAULTS:{price:0},CHARGE_LOG:'charges',chargeLogPath:()=> 'charges',
 Keychain:{contains:()=>true,get:()=>{settingsReads++;return '{"price":0.2}';}},FileManager:{local:()=>({readString:()=>{fileReads++;return '{"last":null,"list":[]}';}})},
 num:v=>v==null?null:Number(v),DrawContext:Draw,Size:class{},Rect:class{},Point:class{},Path:class{},SIDE_ASPECT:2,IS_LIGHT:false,
 P:{cyan:'cyan',text:'text',dim:'dim',green:'green'},V12_RED:15,V12_AMBER:40,QUIET:.2,Font:{boldSystemFont(){},mediumSystemFont(){},systemFont(){}},Color:class{},col(){},socColor(){},
 sideImg(){throw Error('Compact header should not read a car image');},carModelId:()=> '2019',isNiro:()=>true,chargingText:()=>'',timeLeft:()=>null});
vm.runInContext(fs.readFileSync(path.join(root,'integrations/ui-performance.js'),'utf8')+'\nglobalThis.UI=NiroUI;',c);
vm.runInContext(source.slice(source.indexOf('function getSet()'),source.indexOf('// Temperatures are saved')),c);
vm.runInContext(source.slice(source.indexOf('function readCharges()'),source.indexOf('// Adds one reading.')),c);
vm.runInContext(source.slice(source.indexOf('function stageImage('),source.indexOf('// Solid battery bar like the app')),c);
for(let i=0;i<20;i++)c.getSet();for(let i=0;i<2;i++)c.readCharges();
const args=[{soc:64,charging:'on'},360,86,{bare:true,summaryOnly:true,soc:54}];
for(let i=0;i<10;i++)c.stageImage(...args);
const before={settingsReads,fileReads,headerDraws:draws,statusRedraws:10};settingsReads=0;fileReads=0;draws=0;
c.UI.frame(()=>{for(let i=0;i<20;i++)c.getSet();for(let i=0;i<2;i++)c.readCharges();});
const cache=c.UI.images({header:c.stageImage});for(let i=0;i<10;i++)cache.get('header',args);
const pending=[];let paints=0;const schedule=c.UI.scheduler(()=>paints++,fn=>pending.push(fn));for(let i=0;i<10;i++)schedule.request();pending.forEach(fn=>fn());
const after={settingsReads,fileReads,headerDraws:draws,statusRedraws:paints};
console.log(JSON.stringify({fixture:'20 settings reads, 2 history reads, 10 identical compact headers and 10 queued status changes',before,after,note:'Controlled repeat-work counts only. Network and iPhone launch/render timings are unmeasured.'},null,2));

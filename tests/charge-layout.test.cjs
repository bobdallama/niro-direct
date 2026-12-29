const {test}=require('node:test'),assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const source=fs.readFileSync(path.join(__dirname,'../beta/Niro Direct.js'),'utf8');
const time=Date.parse('2026-12-29T12:00:00Z'),home={lat:33.75,lon:-84.39,radius:100,enabled:true};
function core(s={price:.2,homeCharger:home}) {
 const ctx=vm.createContext({num:v=>v===null||v===undefined?null:Number(v),packKwh:()=>64,getSet:()=>s,
  lowShare:()=>s.lowOn?.5:0,fastNow:d=>d.fast===true&&d.charging==='on',FAST_KW:12,CHARGE_LOSS:1.12,limitNow:d=>d.limit??null,carMins:()=>null});
 vm.runInContext(source.slice(source.indexOf('function addReading('),source.indexOf('// ---------- Charging notification')),ctx);
 vm.runInContext(source.slice(source.indexOf('const money ='),source.indexOf('// ---------- Battery log')),ctx);
 return ctx;
}
function reading(minute=0,fields={}){return {updated:new Date(time+minute*60000).toISOString(),locAt:new Date(time+minute*60000).toISOString(),lat:home.lat,lon:home.lon,soc:30,odo:123,charging:'on',plug:'on',limit:80,limitDc:90,...fields};}
function ui(on=false,s={price:.2,homeCharger:home}){
 const ctx=core(s),rows=[],sent=[],log={last:null,list:[]};
 class Row {addImage(){return {centerAligned(){}};}}
 class Draw {set size(v){}addPath(){}setFillColor(){}fillPath(){}setLineWidth(){}setStrokeColor(){}strokePath(){}getImage(){return 'image';}}
 class Shape {addRoundedRect(){}move(){}addLine(){}}
 Object.assign(ctx,{d:reading(0,{charging:on?'on':'off',plug:on?'on':'off'}),tab:'charge',pendLim:null,P:{cyan:'cyan',amber:'amber',text:'text',dim:'dim'},FGH:'white',TBG:'dark',
  UITableRow:Row,DrawContext:Draw,Size:class {},Path:Shape,Rect:class {},Point:class {},Color:class {},col:x=>x,add:r=>rows.push({type:'image',r}),
  readCharges:()=>log,homeBtn(){},refresh(){},COMMANDS:{chargeStop:{label:'Stop charging'},chargeStart:{label:'Start charging'}},
  doCmd:k=>sent.push(k),level1Mins:()=>null,hm:()=>'',chargeText:()=>'',findCharger(){},openCharge:c=>sent.push(c.id),
  btn:(title,sub,color,onTap)=>rows.push({type:'button',title,sub,color,onTap}),
  act:(kind,color,filled,title,sub,onTap)=>rows.push({type:'action',title,sub,color,onTap}),
  setting:(title,sub,color,onTap)=>rows.push({type:'setting',title,sub,color,onTap}),
  kv:(title,value)=>rows.push({type:'kv',title,value}),section:title=>rows.push({type:'section',title}),
  stepper:(title,value,unit,step,lo,hi,onTap,sub)=>rows.push({type:'stepper',title,value,onTap,sub}),
  chargeRecordRow:c=>rows.push({type:'session',id:c.id}),build(){},
  centsText:v=>v*100+'¢',minClock:()=>'',homeChargerSettings(){},findPlan(){},
  priceRow:(key,title)=>rows.push({type:'price',key,title}),
  runKia:async(_,__,send)=>send(()=>{}),kiaAction:async(...a)=>sent.push(a)
 });
 vm.runInContext(source.slice(source.indexOf('  const openChargePage ='),source.indexOf('  // Time to reach the home limit'))+
 '\nglobalThis.ui={chargeTab,chargeLimitsRows,chargingSettingsTab,chargingPricesTab};',ctx);
 return {ctx,rows,sent,log};
}
test('idle keeps original editable AC/DC limits before search and only two recent sessions',()=>{
 const u=ui();u.log.list=[1,2,3].map(n=>({id:String(n),t1:time+n,fast:false,kwh:1}));
 u.ctx.ui.chargeTab();
 assert.equal(u.rows.filter(r=>r.type==='stepper').length,2);
 assert(u.rows.findIndex(r=>r.title==='Fast charger (DC)')<u.rows.findIndex(r=>r.title==='Find a charger'));
 assert.deepEqual(u.rows.filter(r=>r.type==='session').map(r=>r.id),['3','2']);
 assert(!u.rows.some(r=>r.title==='Start charging'));assert(u.rows.some(r=>r.value==='Plug in to charge'));
 const battery=u.rows.find(r=>r.title==='Batteries and efficiency');
 assert(battery);assert(u.rows.indexOf(battery)<u.rows.findIndex(r=>r.title==='Charging settings'));
 battery.onTap();assert.equal(u.ctx.tab,'batteryeff');
 u.rows.find(r=>r.title==='Charging settings').onTap();assert.equal(u.ctx.tab,'chargesettings');
});
test('plugged idle retains start control; editing limits retains exact save command',async()=>{
 const u=ui();u.ctx.d.plug='on';u.ctx.ui.chargeTab();u.rows.find(r=>r.title==='Start charging').onTap();assert.equal(u.sent[0],'chargeStart');
 u.rows.find(r=>r.title==='Home charger (AC)').onTap(81);assert.equal(u.ctx.pendLim.ac,90);
 u.rows.length=0;u.ctx.ui.chargeLimitsRows();
 await u.rows.find(r=>r.title==='Save limits: AC 90% · DC 90%').onTap();
 const body=u.sent[1][2];assert.equal(body.targetSOClist[0].targetSOClevel,90);assert.equal(body.targetSOClist[1].targetSOClevel,90);assert.equal(u.ctx.pendLim,null);
});
test('active GPS Home charging automatically displays its home cost and preserves manual priority',()=>{
 const u=ui(true);u.ctx.addReading(u.log,reading(),u.ctx.getSet());u.ctx.d=reading(60,{soc:40});u.ctx.addReading(u.log,u.ctx.d,u.ctx.getSet());
 const c=u.log.list[0];u.ctx.ui.chargeTab();
 const cost=u.rows.find(r=>r.title?.startsWith('Estimated cost so far'));assert(cost);assert.match(cost.sub,/Home GPS/);
 assert.equal(cost.title,'Estimated cost so far: $1.43');assert(!u.rows.some(r=>r.type==='stepper'));
 assert.equal(u.rows.find(r=>r.title==='Reported charging power').value,'Not reported');
 assert.equal(u.rows.filter(r=>r.type==='session').length,0);
 u.rows.find(r=>r.title==='Stop charging').onTap();assert.equal(u.sent[0],'chargeStop');
 u.rows.find(r=>r.title==='Charge limits').onTap();assert.equal(u.ctx.tab,'chargelimits');
 u.rows.find(r=>r.title==='Batteries and efficiency').onTap();assert.equal(u.ctx.tab,'batteryeff');
 c.pricing={unit:'kwh',rate:.5,fee:1};u.rows.length=0;u.ctx.ui.chargeTab();
 assert(u.rows.some(r=>r.title==='Estimated cost so far: $4.20'));
 c.paid=2;u.rows.length=0;u.ctx.ui.chargeTab();assert(u.rows.some(r=>r.title==='Receipt total: $2.00'));
});
test('unpriced GPS Home session opens home prices, while a public session opens session details',()=>{
 const s={price:0,homeCharger:home},u=ui(true,s);u.ctx.addReading(u.log,u.ctx.d,s);u.ctx.ui.chargeTab();
 u.rows.find(r=>r.title==='Set home electricity price').onTap();assert.equal(u.ctx.tab,'chargeprices');
 u.log.list[0].brand='chargepoint';u.log.list[0].brandSource='manual';u.rows.length=0;u.ctx.ui.chargeTab();
 u.rows.find(r=>r.title==='Enter charging price').onTap();assert.equal(u.sent[0],u.log.list[0].id);
});
test('active state without recorded session offers refresh and stop without inventing a price',()=>{
 const u=ui(true);u.ctx.ui.chargeTab();assert(u.rows.some(r=>r.title==='Session not recorded yet'));assert(u.rows.some(r=>r.title==='Stop charging'));assert(!u.rows.some(r=>/Estimated cost/.test(r.title)));
});
test('settings retain home GPS, prices and low-rate hours with battery logs on Charge',()=>{
 const u=ui();u.ctx.ui.chargingSettingsTab();
 assert.deepEqual(u.rows.map(r=>r.title),['Home charger location','Electricity plan & prices','Low-rate hours']);
 for(const [title,tab]of [['Electricity plan & prices','chargeprices'],['Low-rate hours','chargelow']]){u.rows.find(r=>r.title===title).onTap();assert.equal(u.ctx.tab,tab);}
});
test('nested Back returns to charging settings or the session source',()=>{
 const c=vm.createContext({});vm.runInContext(source.slice(source.indexOf('function chargeBackTab('),source.indexOf('// Estimated from the battery level')),c);
 for(const tab of ['chargeprices','chargelow'])assert.equal(c.chargeBackTab(tab),'chargesettings');
 for(const tab of ['chargesettings','chargelimits','charges','batteryeff'])assert.equal(c.chargeBackTab(tab),'charge');
 assert.equal(c.chargeBackTab('session','charges'),'charges');assert.equal(c.chargeBackTab('session','charge'),'charge');assert.equal(c.chargeBackTab('home'),null);
});
test('GPS Home pricing snapshots low-hour rates and does not rewrite completed sessions',()=>{
 const s={price:.2,lowOn:true,lowPrice:.1,homeCharger:home},c=core(s),l={last:null,list:[]};
 c.addReading(l,reading(),s);c.addReading(l,reading(60,{soc:40}),s);const session=l.list[0];
 assert(Math.abs(c.sessionCost(session,.9)-1.0752)<1e-9);
 s.price=.9;s.lowPrice=.8;assert(Math.abs(c.sessionCost(session,.9)-1.0752)<1e-9);
 c.addReading(l,reading(61,{soc:40,charging:'off',plug:'off'}),s);const before=JSON.stringify(session);
 c.addReading(l,reading(62,{soc:40}),s);assert.equal(JSON.stringify(session),before);
});
test('price entered during GPS Home charging is snapshotted only after a fresh matching reading',()=>{
 const s={price:0,homeCharger:home},c=core(s),l={last:null,list:[]};c.addReading(l,reading(),s);s.price=.2;
 c.addReading(l,reading(30,{soc:31,locAt:new Date(time).toISOString()}),s);assert.equal(l.list[0].homeRate,undefined);
 c.addReading(l,reading(60,{soc:32}),s);assert.equal(l.list[0].homeRate,.2);s.price=.9;
 c.addReading(l,reading(120,{soc:33}),s);assert.equal(l.list[0].homeRate,.2);
});
test('manual commercial labels and late fast classification cannot use Home GPS pricing',()=>{
 const s={price:.2,homeCharger:home},c=core(s),l={last:null,list:[]};
 c.addReading(l,reading(),s);const session=l.list[0];session.brand='chargepoint';session.brandSource='manual';
 c.addReading(l,reading(60,{soc:40}),s);assert.equal(c.sessionCost(session,.2),null);
 delete session.brand;delete session.brandSource;c.addReading(l,reading(120,{soc:50}),s);assert.equal(session.brand,'home');
 c.addReading(l,reading(121,{soc:50,fast:true}),s);assert.equal(session.brand,undefined);assert.equal(c.sessionCost(session,.2),null);
});
test('palette, car assets, idle hero, steppers and original notched limit controls match beta 13 exactly',()=>{
 const parts=[
 ['const P = {','// Follow the iPhone','f9371f587a11a248f299d764f135e020f659bdad4fb11e8f4cf6794f1bda99fc'],
 ['  const stepper =','  const act =','0fc767fd1e96b2fdc88f05e6909822059ccda8619b8f402bfc4e16766024159d'],
 ['    const limRow =','    if (pendLim.ac !== curAC','b7c621d308dbb71069edb3d09282778a60f9794289cd24d04942fff78289c84c'],
 ['    const hr = new UITableRow(); hr.height = 180;','  const statusRow =','9e5eeef2f55a683a05be09afaf55886b6dd2046e207d6f79f859055404e1eb87']
 ];
 for(const [a,b,hash]of parts)assert.equal(crypto.createHash('sha256').update(source.slice(source.indexOf(a),source.indexOf(b))).digest('hex'),hash,a);
 const start=source.indexOf('const CAR_B64S = {'),end=source.indexOf('\n};',start)+3;
 assert.equal(crypto.createHash('sha256').update(source.slice(start,end)).digest('hex'),'3dffdce29a8b4f5894a06591c08deabe1b330cbfae558f9fb93580f5dbc6f99a');
});
test('compact active header reuses battery typography without loading or drawing car artwork',()=>{
 let carReads=0,draws=0;const text=[];
 class Draw {constructor(){return new Proxy(this,{get:(o,k)=>k in o?o[k]:()=>{}});}drawImageInRect(){draws++;}drawTextInRect(s){text.push(s);}getImage(){return 'header';}}
 const ctx=vm.createContext({num:v=>v==null?null:Number(v),DrawContext:Draw,Size:class{},Rect:class{},Point:class{},Path:class{},
  SIDE_ASPECT:2,IS_LIGHT:false,P:{cyan:'cyan',text:'text',dim:'dim',green:'green'},V12_RED:15,V12_AMBER:40,QUIET:.2,
  Font:{boldSystemFont:()=>{},mediumSystemFont:()=>{},systemFont:()=>{}},Color:class{},col:()=>{},socColor:()=>{},
  sideImg:()=>{carReads++;return 'original-car';},carModelId:()=> '2019',isNiro:()=>true,chargingText:()=>'',timeLeft:()=>null});
 vm.runInContext(source.slice(source.indexOf('function stageImage('),source.indexOf('// Solid battery bar like the app')),ctx);
 assert.equal(ctx.stageImage({soc:64,charging:'on'},360,86,{bare:true,summaryOnly:true,soc:54}),'header');assert.equal(carReads,0);assert.equal(draws,0);assert(text.includes('64'));
 ctx.stageImage({soc:64,charging:'off'},360,176,{title:'My Niro',pills:false});assert.equal(carReads,1);assert.equal(draws,1);
});

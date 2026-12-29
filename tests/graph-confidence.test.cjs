const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const source=fs.readFileSync(path.join(__dirname,'../beta/Niro Direct.js'),'utf8');
const t=Date.parse('2026-12-29T12:00:00Z');
function setup(){
 const pictures=[];
 class Point {constructor(x,y){Object.assign(this,{x,y});}}
 class Rect {constructor(x,y,width,height){Object.assign(this,{x,y,width,height});}}
 class Path {constructor(){this.points=[];}move(p){this.points.push(p);}addLine(p){this.points.push(p);}}
 class Draw {
  constructor(){this.strokes=[];this.filled=[];this.hollow=[];pictures.push(this);}
  setFont(){}setTextColor(){}setTextAlignedRight(){}setTextAlignedLeft(){}drawTextInRect(){}
  addPath(p){this.path=p;}setLineWidth(w){this.width=w;}setStrokeColor(){}setFillColor(){}
  strokePath(){this.strokes.push({path:this.path,width:this.width});}
  fillEllipse(r){this.filled.push(r);}strokeEllipse(r){this.hollow.push(r);}
  getImage(){return this;}
 }
 const c=vm.createContext({DrawContext:Draw,Point,Rect,Path,Size:class{},Color:class{},Font:{systemFont(){}},
  FGH:'white',P:{dim:'dim',cyan:'cyan',green:'green'},col:x=>x});
 vm.runInContext(source.slice(source.indexOf('function sessionSeries('),source.indexOf('function fastGoalCost(')),c);
 return {c,pictures};
}
function record(extra={}){return {id:'one',t0:t,t1:t+20*60000,from:40,to:60,kwh:12.8,pack:64,odo:123,samples:[[t,40,null],[t+10*60000,50,30],[t+20*60000,60,20]],...extra};}
test('calculated energy uses saved session pack and actual timestamps without changing history',()=>{
 const {c}=setup(),s=record(),before=JSON.stringify(s),r=c.sessionSeries(s,[]);
 assert.equal(r.energy.map(p=>p[1]).join(','),'0,6.4,12.8');
 assert.equal(r.energy.map(p=>p[0]).join(','),s.samples.map(p=>p[0]).join(','));
 assert.equal(r.power.map(p=>p[1]).join(','),'30,20');assert.equal(JSON.stringify(s),before);
});
test('old records without valid saved battery size do not acquire a calculated graph',()=>{
 const {c}=setup();
 for(const pack of [undefined,null,0,-1,Infinity,'64']){
  const r=c.sessionSeries(record({pack}),[]);assert.equal(r.energy.length,0);assert.equal(r.soc.length,3);
 }
 assert.equal(c.sessionSeries(record({from:undefined}),[]).energy.length,0);
});
test('no initial sample is invented when retained readings start after the session start',()=>{
 const {c}=setup(),s=record({samples:[[t+10*60000,50,null],[t+20*60000,60,null]]});
 const r=c.sessionSeries(s,[]);assert.equal(r.energy.length,2);assert.equal(r.energy[0][0],t+10*60000);assert.equal(r.energy[0][1],6.4);assert.equal(r.power.length,0);
});
test('reported graph uses solid connectors and larger filled markers',()=>{
 const {c,pictures}=setup();c.sessionChart([[t,40],[t+10*60000,50]],record(),'%','cyan',false);
 const p=pictures[0];assert.equal(p.strokes.filter(s=>s.width===3).length,1);
 assert.equal(p.filled.length,2);assert(p.filled.every(r=>r.width===18&&r.height===18));assert.equal(p.hollow.length,0);
});
test('calculated graph uses small round line dots and hollow markers, never a solid connector',()=>{
 const {c,pictures}=setup();c.sessionChart([[t,0],[t+10*60000,6.4]],record(),'kWh','green',true);
 const p=pictures[0];assert.equal(p.strokes.filter(s=>s.width===3).length,0);assert.equal(p.hollow.length,2);
 assert(p.hollow.every(r=>r.width===16));assert(p.filled.length>0);assert(p.filled.every(r=>r.width===4));
});
test('long gaps contain no solid or dotted connectors in either series',()=>{
 for(const calculated of [false,true]){
  const {c,pictures}=setup(),s=record({t1:t+40*60000});
  c.sessionChart([[t,40],[s.t1,60]],s,calculated?'kWh':'%','cyan',calculated);
  const p=pictures[0];assert.equal(p.strokes.filter(s=>s.width===3).length,0);
  assert.equal(p.filled.filter(r=>r.width===4).length,0);
 }
});
test('a single saved reading remains visible as a dot with no inferred line',()=>{
 const {c,pictures}=setup();c.sessionChart([[t,40]],record(),'%','cyan',false);
 assert.equal(pictures[0].filled.length,1);assert.equal(pictures[0].strokes.filter(s=>s.width===3).length,0);
});
function ui(s){
 const {c}=setup(),rows=[],notes=[],charts=[];
 Object.assign(c,{readCharges:()=>({list:s?[s]:[]}),readBattery:()=>[],chargeKey:s=>s.id,chargeBrand:()=> 'Home',
  section:(title,sub)=>rows.push({title,sub}),kv:(title,value)=>rows.push({title,value}),
  setting:(title,sub,color,onTap)=>rows.push({title,sub,onTap}),note:async(title,message)=>notes.push({title,message}),
  sessionChart:(points,session,unit,color,calculated)=>{charts.push({points,unit,calculated});return {};},
  UITableRow:class{addImage(){return {centerAligned(){}};}},add(){},tab:'session',build(){}});
 vm.runInContext('let selectedCharge="one";\n'+source.slice(source.indexOf('  const chargeGraphsTab ='),source.indexOf('  const chargeRecordRow ='))+'\nglobalThis.graphs=chargeGraphsTab;',c);
 return {c,rows,notes,charts};
}
test('graph page has one help row; explanatory legend appears only on tapping the popup',async()=>{
 const u=ui(record());u.c.graphs();assert.equal(u.notes.length,0);
 const help=u.rows.filter(r=>r.title==='How to read these graphs');assert.equal(help.length,1);assert.equal(help[0].sub,'');
 assert(!u.rows.some(r=>r.sub?.includes('Hollow dots')||r.value?.includes?.('independently')));
 await help[0].onTap();assert.equal(u.notes.length,1);assert.equal(u.notes[0].title,'How to read these graphs');
 for(const word of ['Large filled dots','Solid lines','Hollow dots','20 minutes','not independently verified'])assert(u.notes[0].message.includes(word));
 assert.deepEqual(u.charts.map(g=>g.calculated),[false,true,false]);
});
test('missing power and unknown battery size stay unavailable without fake graph data',()=>{
 const u=ui(record({pack:undefined,samples:[[t,40,0],[t+10*60000,50,null]]}));u.c.graphs();
 assert.equal(u.charts.length,1);
 for(const title of ['Energy added','Reported charging power'])assert.equal(u.rows.find(r=>r.title===title).value,'Not available');
});
test('graph screen returns to its session and safely handles a deleted session',()=>{
 const u=ui(null);u.c.graphs();assert.equal(u.rows[0].title,'Session unavailable');assert.equal(u.charts.length,0);
 const c=vm.createContext({});vm.runInContext(source.slice(source.indexOf('function chargeBackTab('),source.indexOf('// Estimated from the battery level')),c);
 assert.equal(c.chargeBackTab('chargegraphs','charges'),'session');
});

// Separate owner/vehicle storage. Never shares existing Kia account logs.
const PLEOS_WIDGET_KEY='niro-direct.pleos.widgets.v1';
const PLEOS_WIDGET_INTERVAL=15*60000;
function pleosStored(key,fallback=null){try{return Keychain.contains(key)?JSON.parse(Keychain.get(key)):fallback;}catch(_){return fallback;}}
function pleosSavedOwner(){
  const key=pleosStored(PLEOS_TEST_KEY);
  return typeof key?.clientId==='string'&&typeof key?.clientSecret==='string'&&key.clientId&&key.clientSecret?key:null;
}
function pleosForgetWidgets(){try{if(Keychain.contains(PLEOS_WIDGET_KEY))Keychain.remove(PLEOS_WIDGET_KEY);}catch(_){}}
function pleosWidgetSnapshot(snapshot){
  // Explicit allowlist: no GPS, tokens, keys, raw responses or door/location traces.
  const s=snapshot.sections||{},out={fetchedAt:snapshot.fetchedAt,sections:{}};
  for(const name of ['batteries','powertrains'])if(s[name]?.available){
    const v=s[name].value;
    out.sections[name]={available:true,value:name==='batteries'?{
      observed:v.observed,soc:v.soc,plug:v.plug,charging:v.charging,chargingState:v.chargingState,
      targetAC:v.targetAC,targetDC:v.targetDC,remainingMinutes:v.remainingMinutes
    }:{observed:v.observed,range:v.range}};
  }else if(s[name])out.sections[name]={available:false,error:{kind:s[name].error?.kind||'unknown'}};
  return out;
}
function pleosWidgetOwner(state){
  const key=pleosSavedOwner();
  return state?.enabled===true&&/^[A-Z0-9]{17}$/.test(state.vin)&&key?.clientId===state.ownerId?key:null;
}
function pleosUpdateWidgetCache(client,snapshot,miles=false){
  try{
    const s=pleosStored(PLEOS_WIDGET_KEY);
    if(s?.ownerId!==client.ownerId||s?.vin!==client.selected||!pleosWidgetOwner(s))return;
    s.snapshot=pleosWidgetSnapshot(snapshot);s.miles=miles;s.error=null;
    s.nextAt=Math.max(s.nextAt||0,Date.now()+PLEOS_WIDGET_INTERVAL);Keychain.set(PLEOS_WIDGET_KEY,JSON.stringify(s));
  }catch(_){} // A widget-storage failure must not fail an in-app status read.
}
async function pleosConfigureWidgets(client,snapshot,miles){
  const saved=pleosSavedOwner();
  if(!saved||saved.clientId!==client.ownerId){await pleosNote('Remember your key first','Use Connection tools → Connect & remember with this account before enabling background widget reads.');return;}
  const existing=pleosStored(PLEOS_WIDGET_KEY),a=new Alert();a.title='UK/Europe widgets';
  a.message='Widgets can use this remembered Pleos key to read this vehicle in the background. Requests are spaced at least 15 minutes apart per configuration, and never wake the car. iOS decides when to refresh. Vehicle-source timestamps remain visible; this is not a live stream.';
  a.addAction('Enable for this vehicle');if(existing?.enabled)a.addDestructiveAction('Disable and remove widget data');a.addCancelAction('Cancel');
  const i=await a.presentAlert();if(i<0)return;
  if(i===1){pleosForgetWidgets();return;}
  const vehicle=client.vehicles.find(v=>v.vin===client.selected);
  if(!vehicle||!client.ownerId){await pleosNote('Reconnect first','Select a vehicle for this account.');return;}
  const now=Date.now();
  Keychain.set(PLEOS_WIDGET_KEY,JSON.stringify({enabled:true,ownerId:client.ownerId,vin:client.selected,label:vehicle.label,miles:miles===true,
    revision:String(now)+'-'+Math.random(),nextAt:snapshot?now+PLEOS_WIDGET_INTERVAL:0,snapshot:snapshot?pleosWidgetSnapshot(snapshot):null,error:null}));
  await pleosNote('Widgets enabled','Choose Niro Direct in the Scriptable widget. It shows the configured vehicle name and source timestamps. Tapping opens the app; it sends no vehicle command.');
}
async function pleosLiveWidget(){
  let state=pleosStored(PLEOS_WIDGET_KEY),key=pleosWidgetOwner(state);
  const same=()=>{
    const current=pleosStored(PLEOS_WIDGET_KEY);
    return regionalProvider()==='pleos'&&current?.revision===state?.revision&&!!pleosWidgetOwner(current);
  };
  if(key&&Date.now()>=(state.nextAt||0)){
    const revision=state.revision;state.nextAt=Date.now()+PLEOS_WIDGET_INTERVAL;
    Keychain.set(PLEOS_WIDGET_KEY,JSON.stringify(state));
    const deadline=Date.now()+15000;
    const client=new PleosReadOnly.Client(async input=>{
      if(!same()||Date.now()>=deadline)throw Error('Widget configuration changed or refresh timed out.');
      return pleosTransport({...input,timeoutSeconds:Math.max(1,Math.min(5,(deadline-Date.now())/1000))});
    });
    try{
      const vehicles=await client.connect(key.clientId,key.clientSecret);
      if(!vehicles.some(v=>v.vin===state.vin)){const e=new Error('Vehicle no longer available.');e.kind='auth';throw e;}
      client.select(state.vin);const snapshot=await client.refresh('widget');
      if(same()){state.snapshot=pleosWidgetSnapshot(snapshot);state.error=null;Keychain.set(PLEOS_WIDGET_KEY,JSON.stringify(state));}
    }catch(e){
      if(same()){
        state.error=e.kind==='auth'||e.kind==='denied'?'Reconnect in the app':'Refresh failed · saved readings';
        if(e.kind==='auth'||e.kind==='denied'){state.snapshot=null;state.enabled=false;}
        Keychain.set(PLEOS_WIDGET_KEY,JSON.stringify(state));
      }
    }finally{client.clear();}
    const current=pleosStored(PLEOS_WIDGET_KEY);if(current?.revision!==revision){state=null;key=null;}else{state=current;key=pleosWidgetOwner(state);}
  }
  // Check saved identity again after all awaits; never expose another account's cache.
  if(!key||regionalProvider()!=='pleos')state=null;
  const widget=new ListWidget();widget.backgroundColor=col(P.bg1);widget.url=URLScheme.forRunningScript();
  const compact=String(config.widgetFamily||'').startsWith('accessory'),model=state?.snapshot?pleosDashboardModel(state.snapshot,{label:state.label},state.miles):null;
  const put=(value,size,color)=>{const t=widget.addText(value);t.font=Font.systemFont(size);t.textColor=col(color);return t;};
  if(config.widgetFamily==='accessoryInline'){
    put(model?(model.soc===null?'Battery unknown':model.soc+'%')+' · '+model.observed('batteries'):'Open Niro Direct for UK/Europe widgets',12,P.text);
    widget.refreshAfterDate=new Date(Math.max(Date.now()+60000,state?.nextAt||Date.now()+PLEOS_WIDGET_INTERVAL));return widget;
  }
  put(state?.label||'UK/Europe · read-only',compact?11:14,P.text);
  if(model){
    put(model.soc===null?'Battery not supplied':model.soc+'%',compact?20:34,model.charging===true?P.cyan:P.text);
    if(!compact){put(model.home.find(r=>r[0]==='EV range')[1],16,P.text);put(model.home.find(r=>r[0]==='Charging')[1],12,P.dim);}
    put(model.observed('batteries'),compact?8:10,P.dim);
    if(!compact)put('Range: '+model.observed('powertrains'),9,P.dim);
    if(state.error)put(state.error,10,P.amber);
  }else put('Open app to enable or reconnect widgets',compact?9:12,P.dim);
  widget.refreshAfterDate=new Date(Math.max(Date.now()+60000,state?.nextAt||Date.now()+PLEOS_WIDGET_INTERVAL));
  return widget;
}
function pleosTripKey(client){
  if(!client.ownerId||!client.selected)throw Error('Reconnect and select a vehicle first.');
  return 'niro-direct.pleos.trips.v1.'+JSON.stringify([client.ownerId,client.selected]);
}
function pleosReadTrips(client){if(!client.ownerId||!client.selected)return [];const list=pleosStored(pleosTripKey(client),[]);return Array.isArray(list)?list:[];}
function pleosSaveTrips(client,trips){
  const list=pleosReadTrips(client),byStart=new Map(list.map(t=>[t.start,t]));
  for(const t of trips)byStart.set(t.start,t);
  const next=[...byStart.values()].sort((a,b)=>b.start.localeCompare(a.start)).slice(0,500);
  Keychain.set(pleosTripKey(client),JSON.stringify(next));return next;
}
function pleosRecentTripRange(now=Date.now()){
  const end=new Date(now).toISOString().slice(0,10).replace(/-/g,''),start=new Date(now-6*86400000).toISOString().slice(0,10).replace(/-/g,'');
  return {start,end};
}

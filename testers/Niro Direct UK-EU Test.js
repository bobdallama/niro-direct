// Original read-only Kia Europe adapter for the documented Pleos owner API.
// Contract reviewed 2026-12-29: document.pleos.ai/en/api-reference/vehicle-data-api
const PleosReadOnly = (() => {
  const ORIGIN='https://api.pleos.ai', SECTIONS=['batteries','powertrains','locations','driving','status'];
  const object=v=>v!==null&&typeof v==='object'&&!Array.isArray(v);
  const numeric=(v,min=0,max=Infinity)=>{
    if(typeof v!=='number' && !(typeof v==='string'&&/^-?\d+(?:\.\d+)?$/.test(v)))return null;
    const n=Number(v);return Number.isFinite(n)&&n>=min&&n<=max?n:null;
  };
  const percent=v=>numeric(v,0,100), bool=v=>typeof v==='boolean'?v:null;
  const oneOf=(v,values)=>values.includes(v)?v:null;
  function timestamp(v){
    if(typeof v!=='string'||!/(Z|[+-]\d{2}:\d{2})$/i.test(v))return null;
    const n=Date.parse(v);
    return Number.isFinite(n)&&n>=946684800000?new Date(n).toISOString():null;
  }
  function freshness(at,now){
    if(!at)return {at:null,ageMinutes:null,state:'unknown'};
    const age=(now-Date.parse(at))/60000;
    return {at,ageMinutes:Math.round(age),state:age < -2?'future':age>10?'stale':'recent'};
  }
  function distance(raw,max=Infinity){
    const value=numeric(raw?.value,0,max),unit=oneOf(raw?.unit,['km','mile','miles','meter','feet']);
    const factor={km:1,mile:1.609344,miles:1.609344,meter:.001,feet:.0003048}[unit];
    return {value,unit,km:value!==null&&factor?value*factor:null};
  }
  function temperature(raw){
    const value=numeric(raw?.value,-100,100),unit=oneOf(raw?.unit,['C','F']);
    return value!==null&&unit?{celsius:unit==='C'?value:(value-32)*5/9,sourceValue:value,sourceUnit:unit}:{celsius:null,sourceValue:null,sourceUnit:null};
  }
  function normalize(section,data,now=Date.now()){
    if(!object(data))throw failure('shape','Unexpected Pleos response.');
    const observed=freshness(timestamp(data.timestamp),now);
    if(section==='batteries'){
      const charge=object(data.charge)?data.charge:{},target=charge.targetStateOfCharge||{};
      return {observed,soc:percent(charge.stateOfCharge),plug:oneOf(charge.plugin,['connected','disconnected','invalid']),
        charging:bool(charge.charging),chargingState:oneOf(charge.status,['notCharging','charging','fastCharging','v2lOperating','v2lStop','v2xOperating','reservedCharging','wirelessCharging']),
        targetAC:percent(target.standard),targetDC:percent(target.quick),remainingMinutes:numeric(charge.remainTime,0,65535)};
      // batteryCapacity is intentionally unused: the reviewed contract gives no unit.
    }
    if(section==='powertrains'){
      const rows=Array.isArray(data.distanceToEmpties)?data.distanceToEmpties:[];
      const range=rows.find(r=>object(r)&&r.type==='EV');
      return {observed,range:distance(range,4095)};
    }
    if(section==='locations'){
      const l=object(data.location)?data.location:{},type=numeric(l.type,0,2);
      const lat=numeric(l.latitude,-90,90),lon=numeric(l.longitude,-180,180);
      const usable=type===0&&lat!==null&&lon!==null;
      return {observed,coordinateType:type,latitude:usable?lat:null,longitude:usable?lon:null,wgs84:usable};
    }
    if(section==='driving'){
      return {observed,odometer:distance(data.odometer,16777214),ignition:oneOf(data.ignition?.status,['on','off']),
        parked:bool(data.transmission?.parkingPosition)};
    }
    if(section==='status'){
      const doors=Array.isArray(data.doors)?data.doors.slice(0,2):[];
      return {observed,doors:doors.map(row=>({left:oneOf(row?.left,['open','closed','locked']),right:oneOf(row?.right,['open','closed','locked'])})),
        hood:oneOf(data.hood,['open','closed']),trunk:oneOf(data.trunk,['open','closed']),
        climate:oneOf(data.climateControl?.status,['on','off']),cabin:temperature(data.climateControl?.temperature),
        outside:temperature(data.outsideTemperature)};
    }
    throw failure('route','This read is not supported.');
  }
  function failure(kind,message,status=null,code=null){
    const e=new Error(message);e.kind=kind;e.status=status;e.code=code;return e;
  }
  function safeError(e){
    return {kind:['auth','denied','rate','missing','network','shape','api','http','route','wait'].includes(e?.kind)?e.kind:'unknown',
      status:typeof e?.status==='number'?e.status:null,code:typeof e?.code==='string'&&/^\d{3,6}$/.test(e.code)?e.code:null};
  }
  function allowed(method,path){
    const history=path.match(/^\/v1\/vehicles\/[A-Z0-9]{17}\/driving\/data\?startDate=(\d{8})&endDate=(\d{8})&zoneId=UTC$/);
    if(method==='GET'&&history)return !!tripRange(history[1],history[2]);
    return method==='POST'&&path==='/v1/auth/personal-token' ||
      method==='GET'&&(path==='/v1/vehicles/consent'||/^\/v1\/vehicles\/[A-Z0-9]{17}\/(batteries|powertrains|locations|driving|status)$/.test(path));
  }
  function tripRange(start,end){
    const date=s=>{
      if(typeof s!=='string'||!/^\d{8}$/.test(s))return null;
      const iso=s.slice(0,4)+'-'+s.slice(4,6)+'-'+s.slice(6,8),n=Date.parse(iso+'T00:00:00Z');
      return Number.isFinite(n)&&new Date(n).toISOString().slice(0,10)===iso?n:null;
    };
    const a=date(start),b=date(end);return a!==null&&b!==null&&a<=b&&b-a<=6*86400000?{start,end}:null;
  }
  function normalizeTrips(data){
    if(!object(data)||!Array.isArray(data.trips)||data.trips.length>2000)throw failure('shape','Unexpected trip-data response.');
    const trips=[],seen=new Set();let skipped=0;
    for(const raw of data.trips){
      const start=timestamp(raw?.triggerStartTime);if(!start||seen.has(start)){skipped++;continue;}seen.add(start);
      const durationMs=numeric(raw.tripLength,0,7*86400000),all=raw.odometer?.value;
      let sampledKm=null,firstKm=null,lastKm=null;
      if(Array.isArray(all)&&all.length>=2&&all.length<=100000&&all.every(v=>typeof v==='number'&&Number.isFinite(v)&&v>=0&&v<=1677721.4)&&all.every((v,i)=>!i||v>=all[i-1])){
        firstKm=all[0];lastKm=all[all.length-1];sampledKm=lastKm-firstKm;
      }
      trips.push({start,durationMs,end:durationMs===null?null:new Date(Date.parse(start)+durationMs).toISOString(),firstKm,lastKm,sampledKm});
    }
    return {trips:trips.sort((a,b)=>a.start.localeCompare(b.start)),skipped};
  }
  class Client{
    constructor(transport,now=()=>Date.now()){
      this.transport=transport;this.now=now;this.clear();
    }
    clear(){this.token=null;this.ownerId=null;this.vehicles=[];this.selected=null;this.nextRefreshAt=0;this.nextTripAt=0;}
    async request(method,path,body){
      if(!allowed(method,path))throw failure('route','This tester only supports documented status reads.');
      const headers={'Accept':'application/json','Content-Type':'application/json','Brand':'kia'};
      if(path!=='/v1/auth/personal-token'){
        if(!this.token)throw failure('auth','Connect with your Pleos key first.');
        headers.Authorization='Bearer '+this.token;
      }
      let r;
      try{r=await this.transport({url:ORIGIN+path,method,headers,body});}
      catch(_){throw failure('network','Could not reach Pleos. Check your connection and try later.');}
      const code=String(r.body?.error?.code??r.body?.meta?.code??'');
      const safeCode=/^\d{3,6}$/.test(code)?code:null;
      if(r.status===401){this.clear();throw failure('auth','Pleos rejected this key or token. Reconnect or check key expiry/revocation.',401,safeCode);}
      if(r.status===403)throw failure('denied','Pleos denied access to this read. Check account permissions.',403,safeCode);
      if(r.status===429){this.nextRefreshAt=Math.max(this.nextRefreshAt,this.now()+60000);throw failure('rate','Pleos rate limited this request. Wait and try later.',429,safeCode);}
      if(r.status===404)throw failure('missing','This read is not available for this vehicle.',404,safeCode);
      if(r.status!==200)throw failure('http','Pleos returned HTTP '+Number(r.status)+'.',r.status,safeCode);
      const b=r.body,success=b?.meta?.success;
      if(!object(b)||b.error||!(success===true||success==='true')||Number(b.meta.code)!==200||!object(b.data))
        throw failure('api','Pleos did not return a successful data response.',r.status,safeCode);
      return b.data;
    }
    async connect(clientId,clientSecret){
      this.clear();
      if(typeof clientId!=='string'||!clientId.trim()||clientId.length>512||typeof clientSecret!=='string'||!clientSecret.trim()||clientSecret.length>4096)
        throw failure('auth','Enter your Pleos My Vehicle Client ID and Client Secret.');
      try{
        const data=await this.request('POST','/v1/auth/personal-token',{clientId:clientId.trim(),clientSecret:clientSecret.trim()});
        if(typeof data.accessToken!=='string'||!data.accessToken||/[\r\n]/.test(data.accessToken))
          throw failure('auth','Pleos returned no usable access token.');
        this.token=data.accessToken;
        await this.listVehicles();
        this.ownerId=clientId.trim();
        return this.vehicles;
      }catch(e){this.clear();throw e;}
    }
    async listVehicles(){
      const data=await this.request('GET','/v1/vehicles/consent');
      if(!Array.isArray(data.vehicles))throw failure('shape','Pleos returned an unexpected vehicle list.');
      const seen=new Set(),vehicles=[];
      for(const v of data.vehicles){
        if(!object(v)||typeof v.vin!=='string'||!/^[A-Z0-9]{17}$/.test(v.vin)||seen.has(v.vin))continue;
        seen.add(v.vin);
        const label=typeof v.nickname==='string'&&v.nickname.trim()?v.nickname:typeof v.sellname==='string'?v.sellname:'Kia';
        vehicles.push({vin:v.vin,label:label.slice(0,100),model:typeof v.sellname==='string'?v.sellname.slice(0,100):'',type:typeof v.type==='string'?v.type:'UNKNOWN'});
      }
      this.vehicles=vehicles;
      if(this.selected&&!vehicles.some(v=>v.vin===this.selected))this.selected=null;
      return vehicles;
    }
    select(vin){
      if(!this.vehicles.some(v=>v.vin===vin))throw failure('auth','Select a vehicle returned by this Pleos account.');
      this.selected=vin;
    }
    async fetchTrips(start,end){
      if(!tripRange(start,end))throw failure('route','Choose at most seven UTC calendar days.');
      if(!this.selected||!this.token)throw failure('auth','Connect and select a vehicle first.');
      if(this.now()<this.nextTripAt)throw failure('wait','Wait one minute between trip imports.');
      const vin=this.selected;this.nextTripAt=this.now()+60000;
      await this.listVehicles();
      if(this.selected!==vin||!this.token)throw failure('auth','Vehicle selection changed. Reconnect first.');
      const data=await this.request('GET','/v1/vehicles/'+vin+'/driving/data?startDate='+start+'&endDate='+end+'&zoneId=UTC');
      if(this.selected!==vin||!this.token)throw failure('auth','Vehicle selection changed. Nothing was imported.');
      const result=normalizeTrips(data),inRange=t=>{const day=t.start.slice(0,10).replace(/-/g,'');return day>=start&&day<=end;};
      const trips=result.trips.filter(inRange);return {trips,skipped:result.skipped+result.trips.length-trips.length};
    }
    async refresh(mode='status'){
      if(!this.selected||!this.token)throw failure('auth','Connect and select a vehicle first.');
      if(this.now()<this.nextRefreshAt)throw failure('wait','Wait one minute between tester refreshes.');
      const vin=this.selected;
      // A local anti-double-tap interval, not a claim about Pleos's quota.
      this.nextRefreshAt=this.now()+60000;
      await this.listVehicles();
      if(!this.vehicles.some(v=>v.vin===vin))throw failure('auth','The selected vehicle is no longer in this account.');
      const snapshot={provider:'pleos-kia-europe',version:'0.1.0',fetchedAt:new Date(this.now()).toISOString(),sections:{}};
      const reads=mode==='widget'?['batteries','powertrains']:SECTIONS;
      for(let i=0;i<reads.length;i++){
        const section=reads[i];
        try{snapshot.sections[section]={available:true,value:normalize(section,await this.request('GET','/v1/vehicles/'+vin+'/'+section),this.now())};}
        catch(e){
          if(e.kind==='auth')throw e;
          snapshot.sections[section]={available:false,error:safeError(e)};
          if(e.kind==='rate'){
            for(const rest of reads.slice(i+1))snapshot.sections[rest]={available:false,error:{kind:'not-requested',status:null,code:null}};
            break;
          }
        }
      }
      return snapshot;
    }
  }
  function redactedSummary(snapshot){
    // Explicit allowlist: no VIN, name, key, token, GPS coordinates or raw bodies.
    if(!snapshot)return 'No result yet.';
    const sections={};
    for(const key of SECTIONS){
      const s=snapshot.sections[key];
      sections[key]=s?.available?{available:true,observed:s.value.observed}:{available:false,error:s?.error||null};
    }
    return JSON.stringify({tester:'Niro Direct UK/EU 0.1.0',provider:'pleos-kia-europe',fetchedAt:snapshot.fetchedAt,
      sections,charging:snapshot.sections.batteries?.available?{
        soc:snapshot.sections.batteries.value.soc,charging:snapshot.sections.batteries.value.charging,
        targetAC:snapshot.sections.batteries.value.targetAC,targetDC:snapshot.sections.batteries.value.targetDC}:null},null,2);
  }
  return {Client,normalize,freshness,distance,redactedSummary,safeError,tripRange,normalizeTrips};
})();
if(typeof module!=='undefined'&&typeof require==='function')module.exports=PleosReadOnly;

// Separate UK/EU tester: does not use or change Niro Direct's account/history.
const PLEOS_TEST_KEY='niro-direct.pleos-kia-europe.tester.v1';
async function pleosTransport(input){
  const r=new Request(input.url);r.method=input.method;r.headers=input.headers;r.timeoutInterval=typeof input.timeoutSeconds==='number'&&Number.isFinite(input.timeoutSeconds)?Math.max(1,Math.min(30,input.timeoutSeconds)):30;r.onRedirect=()=>null;
  if(input.body!==undefined)r.body=JSON.stringify(input.body);
  const text=await r.loadString();let body;try{body=JSON.parse(text);}catch(_){body=null;}
  return {status:r.response.statusCode,body};
}
async function pleosNote(title,message){const a=new Alert();a.title=title;a.message=message;a.addAction('OK');await a.presentAlert();}
const pleosValue=(v,suffix='')=>v===null||v===undefined?'Not supplied':String(v)+suffix;
function pleosObserved(s){
  if(!s?.available)return 'Unavailable ('+(s?.error?.kind||'unknown')+')';
  const o=s.value.observed;
  return o.at?o.at+' · '+o.state+(o.ageMinutes!==null?' · '+Math.abs(o.ageMinutes)+(o.ageMinutes<0?' min ahead':' min old'):''):'Vehicle timestamp not supplied';
}
async function pleosShow(snapshot,miles){
  const s=snapshot.sections,b=s.batteries?.value;
  const distance=d=>d?.km===null||d?.km===undefined?'Not supplied':(miles?d.km/1.609344:d.km).toFixed(1)+(miles?' mi':' km');
  const lines=['Read-only · fetched '+snapshot.fetchedAt];
  if(b)lines.push('Battery: '+pleosValue(b.soc,'%'),'Plug: '+pleosValue(b.plug),'Charging: '+pleosValue(b.charging),
    'State: '+pleosValue(b.chargingState),'AC target: '+pleosValue(b.targetAC,'%'),'DC target: '+pleosValue(b.targetDC,'%'),
    'Reported time remaining: '+pleosValue(b.remainingMinutes,' min'));
  else lines.push('Charging: '+pleosObserved(s.batteries));
  lines.push('Battery data: '+pleosObserved(s.batteries));
  lines.push('EV range: '+distance(s.powertrains?.value?.range),'Range data: '+pleosObserved(s.powertrains),
    'Odometer: '+distance(s.driving?.value?.odometer),'Ignition: '+pleosValue(s.driving?.value?.ignition),'Parked: '+pleosValue(s.driving?.value?.parked),'Driving data: '+pleosObserved(s.driving),
    'Location: '+(s.locations?.value?.wgs84?'Available (WGS84)':s.locations?.available?'No usable WGS84 position':pleosObserved(s.locations)),
    'Location data: '+pleosObserved(s.locations));
  const status=s.status?.value;
  if(status){
    const doors=status.doors.flatMap((row,i)=>[(i?'Rear':'Front')+' left: '+pleosValue(row.left),(i?'Rear':'Front')+' right: '+pleosValue(row.right)]);
    lines.push(...doors,'Hood: '+pleosValue(status.hood),'Trunk: '+pleosValue(status.trunk),'Climate: '+pleosValue(status.climate),'Outside: '+pleosValue(status.outside.celsius===null?null:Math.round(status.outside.celsius*10)/10,' °C'));
  }
  lines.push('Status data: '+pleosObserved(s.status));
  await pleosNote('UK/EU vehicle reading',lines.join('\n'));
}
async function pleosMain(options={}){
  const client=new PleosReadOnly.Client(pleosTransport);let last=null,miles=false;
  let saved=null;
  if(Keychain.contains(PLEOS_TEST_KEY)){
    try{const data=JSON.parse(Keychain.get(PLEOS_TEST_KEY));if(typeof data.clientId==='string'&&typeof data.clientSecret==='string')saved=data;else Keychain.remove(PLEOS_TEST_KEY);}
    catch(_){Keychain.remove(PLEOS_TEST_KEY);}
  }
  let startConnect=options.startConnect===true;
  while(true){
    const a=new Alert();a.title=options.embedded?'Niro Direct · UK/Europe (read-only test)':'Niro Direct UK/EU Test 0.1.0';
    a.message=options.dashboard?'Official Pleos owner-key API · read-only. Connect to open the dashboard. Driving tests trip-summary imports; More has optional live-data widgets. Vehicle controls remain unavailable.':'Official Pleos owner-key API · read-only. Status is the latest data Kia supplied, not a request to wake the car. No controls, costs or history imports. Manual refresh only.';
    a.addAction(saved?'Connect with saved Pleos key':'Connect with Pleos key');
    a.addAction('Use a different Pleos key');a.addAction('Select vehicle');a.addAction('Refresh status');
    a.addAction('View last result');a.addAction('Show last reported location');a.addAction('Copy redacted test summary');
    a.addAction('Distance units: '+(miles?'miles':'km'));a.addAction('How to get a Pleos key');
    a.addDestructiveAction('Forget tester credentials');
    if(options.allowRegionSwitch)a.addAction('Change account region');
    a.addCancelAction('Done');
    const choice=startConnect?(startConnect=false,0):await a.presentSheet();if(choice<0)break;
    try{
      if(choice===0||choice===1){
        let credentials=choice===0?saved:null,remember=!!credentials;
        if(!credentials){
          const key=new Alert();key.title='Pleos owner API key';
          key.message='Use the Kia Client ID and Client Secret from Pleos → My Vehicle Data API. Do not enter your Kia password. Enter these only on your phone, not in chat.';
          key.addTextField('Client ID');key.addSecureTextField('Client Secret');
          key.addAction('Connect once');key.addAction('Connect & remember');key.addCancelAction('Cancel');
          const answer=await key.presentAlert();if(answer<0)continue;
          credentials={clientId:key.textFieldValue(0).trim(),clientSecret:key.textFieldValue(1).trim()};remember=answer===1;
        }
        // A changed key removes the old selection/result and remembered key.
        // Retain the same saved key across a temporary connection failure.
        const sameSaved=choice===0&&credentials===saved;
        client.clear();last=null;
        if(!sameSaved){saved=null;if(typeof pleosForgetWidgets==='function')pleosForgetWidgets();if(Keychain.contains(PLEOS_TEST_KEY))Keychain.remove(PLEOS_TEST_KEY);}
        const vehicles=await client.connect(credentials.clientId,credentials.clientSecret);
        if(remember){Keychain.set(PLEOS_TEST_KEY,JSON.stringify(credentials));saved=credentials;}
        if(!vehicles.length){await pleosNote('No vehicles returned','Confirm the vehicle was linked to the Kia account when this Pleos key was issued. A later-added vehicle can require reissuing the key.');continue;}
        const pick=new Alert();pick.title='Select Kia';
        for(const v of vehicles)pick.addAction(v.label+' · …'+v.vin.slice(-4));pick.addCancelAction('Cancel');
        const i=options.dashboard&&vehicles.length===1?0:await pick.presentSheet();
        if(i>=0){
          client.select(vehicles[i].vin);
          if(options.dashboard){
            const result=await pleosDashboard(client,{miles});
            if(result==='account')continue;
            return result;
          }
        }
      }else if(choice===2){
        const vehicles=await client.listVehicles(),pick=new Alert();pick.title='Select Kia';
        if(!vehicles.length){await pleosNote('No vehicles','No vehicles returned by this key.');continue;}
        for(const v of vehicles)pick.addAction(v.label+' · …'+v.vin.slice(-4));pick.addCancelAction('Cancel');
        const i=await pick.presentSheet();if(i>=0){
          client.select(vehicles[i].vin);last=null;
          if(options.dashboard){const result=await pleosDashboard(client,{miles});if(result==='account')continue;return result;}
        }
      }else if(choice===3){last=await client.refresh();await pleosShow(last,miles);
      }else if(choice===4){if(last)await pleosShow(last,miles);else await pleosNote('No result','Connect, select a vehicle and refresh first.');
      }else if(choice===5){
        const l=last?.sections.locations;
        if(!l?.available||!l.value.wgs84){await pleosNote('Location unavailable','No usable WGS84 position in the last result.');continue;}
        await pleosNote('Last reported location',l.value.latitude+', '+l.value.longitude+'\n'+pleosObserved(l)+'\nThis is the last vehicle report, not your phone location.');
      }else if(choice===6){
        if(!last){await pleosNote('No result','Refresh first.');continue;}
        Pasteboard.copy(PleosReadOnly.redactedSummary(last));await pleosNote('Copied','The test summary excludes API keys, tokens, VIN, vehicle name and GPS coordinates. Review it before sharing.');
      }else if(choice===7){miles=!miles;
      }else if(choice===8){
        const help=new Alert();help.title='Get your Kia owner key';
        help.message='Eligible UK/European owners: sign in to Pleos Playground → Workspace → My Vehicle Data API → Kia. Issue your own key using the manufacturer sign-in there. This tester needs that key, not your Kia password. No signup is done automatically.';
        help.addAction('Open official instructions');help.addCancelAction('Close');
        if(await help.presentAlert()===0)Safari.open('https://document.pleos.ai/en/api-reference/vehicle-data-api/getting-started/for-private-users/request-my-vehicle-api-key');
      }else if(choice===9){
        if(typeof pleosForgetWidgets==='function')pleosForgetWidgets();
        client.clear();last=null;saved=null;if(Keychain.contains(PLEOS_TEST_KEY))Keychain.remove(PLEOS_TEST_KEY);
        await pleosNote('Forgot tester credentials','Local tester credentials removed. To revoke the key itself, use Pleos. Niro Direct settings and history are unchanged.');
      }else if(choice===10&&options.allowRegionSwitch){
        client.clear();last=null;return 'switch-region';
      }
    }catch(e){await pleosNote('UK/EU tester',e.message||'Test failed.');}
  }
}
if(typeof config!=='undefined'){await pleosMain();Script.complete();}

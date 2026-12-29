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
    return method==='POST'&&path==='/v1/auth/personal-token' ||
      method==='GET'&&(path==='/v1/vehicles/consent'||/^\/v1\/vehicles\/[A-Z0-9]{17}\/(batteries|powertrains|locations|driving|status)$/.test(path));
  }
  class Client{
    constructor(transport,now=()=>Date.now()){
      this.transport=transport;this.now=now;this.clear();
    }
    clear(){this.token=null;this.vehicles=[];this.selected=null;this.nextRefreshAt=0;}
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
    async refresh(){
      if(!this.selected||!this.token)throw failure('auth','Connect and select a vehicle first.');
      if(this.now()<this.nextRefreshAt)throw failure('wait','Wait one minute between tester refreshes.');
      const vin=this.selected;
      // A local anti-double-tap interval, not a claim about Pleos's quota.
      this.nextRefreshAt=this.now()+60000;
      await this.listVehicles();
      if(!this.vehicles.some(v=>v.vin===vin))throw failure('auth','The selected vehicle is no longer in this account.');
      const snapshot={provider:'pleos-kia-europe',version:'0.1.0',fetchedAt:new Date(this.now()).toISOString(),sections:{}};
      for(let i=0;i<SECTIONS.length;i++){
        const section=SECTIONS[i];
        try{snapshot.sections[section]={available:true,value:normalize(section,await this.request('GET','/v1/vehicles/'+vin+'/'+section),this.now())};}
        catch(e){
          if(e.kind==='auth')throw e;
          snapshot.sections[section]={available:false,error:safeError(e)};
          if(e.kind==='rate'){
            for(const rest of SECTIONS.slice(i+1))snapshot.sections[rest]={available:false,error:{kind:'not-requested',status:null,code:null}};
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
  return {Client,normalize,freshness,distance,redactedSummary,safeError};
})();
if(typeof module!=='undefined'&&typeof require==='function')module.exports=PleosReadOnly;

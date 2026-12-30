// UK/EU presentation uses only this run's Pleos snapshot. No legacy account,
// cache, battery/trip log, weather lookup or command helper is read or written.
function pleosDashboardModel(snapshot,vehicle,miles=false,now=Date.now()){
  const sections=snapshot?.sections||{};
  const get=k=>sections[k]?.available?sections[k].value:null;
  const b=get('batteries'),p=get('powertrains'),d=get('driving'),s=get('status'),l=get('locations');
  const value=(v,unit='')=>v===null||v===undefined?'Not supplied':String(v)+unit;
  const distance=v=>v?.km===null||v?.km===undefined?'Not supplied':(miles?v.km/1.609344:v.km).toFixed(1)+(miles?' mi':' km');
  const temp=v=>v?.celsius===null||v?.celsius===undefined?'Not supplied':Number(v.celsius.toFixed(1))+' °C';
  const observed=k=>{
    const part=sections[k];
    if(!part)return 'No reading yet';
    if(!part.available)return 'Unavailable · '+(part.error?.kind||'unknown');
    const f=PleosReadOnly.freshness(part.value.observed?.at,now);
    return f.at?f.at+' · '+f.state:'Vehicle timestamp not supplied';
  };
  const charge=b?.charging===true?'Charging':b?.charging===false?'Not charging':'Not supplied';
  const plug=b?.plug==='connected'?'Plugged in':b?.plug==='disconnected'?'Unplugged':'Not supplied';
  const doors=(s?.doors||[]).flatMap((r,i)=>[[(i?'Rear':'Front')+' left door',value(r.left)],[(i?'Rear':'Front')+' right door',value(r.right)]]);
  return {name:vehicle?.label||'My Kia',model:vehicle?.model||'',soc:b?.soc??null,charging:b?.charging??null,
    fetchedAt:snapshot?.fetchedAt||null,hasSnapshot:!!snapshot,
    home:[['Battery',value(b?.soc,'%')],['EV range',distance(p?.range)],['Charging',charge],['Plug',plug],['Odometer',distance(d?.odometer)],['Outside',temp(s?.outside)]],
    charge:[['Charging',charge],['Plug',plug],['Reported state',value(b?.chargingState)],['AC charge limit',value(b?.targetAC,'%')],['DC charge limit',value(b?.targetDC,'%')],['Reported time remaining',value(b?.remainingMinutes,' min')]],
    climate:[['Climate',value(s?.climate)],['Reported cabin target',temp(s?.cabin)],['Outside',temp(s?.outside)]],
    status:[...doors,['Hood',value(s?.hood)],['Trunk',value(s?.trunk)],['Ignition',value(d?.ignition)],['Parked',value(d?.parked)],['Odometer',distance(d?.odometer)]],
    location:l?.wgs84?{latitude:l.latitude,longitude:l.longitude}:null,
    locationText:l?.wgs84?'Last reported position available':l?'No usable WGS84 position':'Not supplied',observed};
}

async function pleosDashboard(client,options={}){
  const table=new UITable();table.showSeparators=false;
  const vehicle=client.vehicles.find(v=>v.vin===client.selected);
  let snapshot=null,tab='home',busy=false,closed=false,message='',exit=null,miles=options.miles===true,tripPage=0;
  const drawers={car:niro=>Image.fromData(Data.fromBase64String(niro?CAR_B64S.white:LOGO_B64)),bar:(soc,charging)=>{
    const dc=new DrawContext();dc.size=new Size(340,9);dc.opaque=false;dc.respectScreenScale=true;
    dc.setFillColor(col(P.dim,.25));dc.fillRect(new Rect(0,0,340,9));
    dc.setFillColor(socColor(soc,{charging:charging===true?'on':'off'}));dc.fillRect(new Rect(0,0,340*soc/100,9));return dc.getImage();
  }};
  const imageCache=typeof NiroUI!=='undefined'?NiroUI.images(drawers,()=>[client.ownerId,client.selected,IS_LIGHT,P],3):{get:(name,args)=>drawers[name](...args),clear(){}};
  const add=row=>{row.dismissOnSelect=false;row.backgroundColor=col(IS_LIGHT?'#f2f2f7':'#1c1c1e');table.addRow(row);return row;};
  const text=(title,sub='',size=15,color=P.text)=>{
    const row=new UITableRow();row.height=sub?64:44;
    const cell=row.addText(String(title),String(sub));cell.titleFont=Font.systemFont(size);cell.titleColor=col(color);
    cell.subtitleFont=Font.systemFont(12);cell.subtitleColor=col(P.dim);add(row);return row;
  };
  const heading=(title,sub='')=>{const row=text(title,sub,21);return row;};
  const action=(title,sub,fn,dismiss=false)=>{
    const row=text(title,sub,16,P.cyan);row.dismissOnSelect=dismiss;
    row.onSelect=async()=>{if(closed||busy)return;try{await fn();}catch(_){if(!closed)await pleosNote('Niro Direct','The action could not be completed. Try again.');}};return row;
  };
  const kv=(label,val)=>{
    const row=new UITableRow();row.height=44;
    const a=row.addText(label);a.titleFont=Font.systemFont(15);a.titleColor=col(P.dim);a.widthWeight=48;
    const b=row.addText(val);b.titleFont=Font.semiboldSystemFont(15);b.titleColor=col(P.text);b.rightAligned();b.widthWeight=52;add(row);
  };
  const source=(label,id,m)=>text(label,m.observed(id),12,P.dim);
  const open=name=>{tab=name;build();};
  const refresh=async()=>{
    if(busy||closed)return;busy=true;message='Getting Kia’s reported data…';build();
    try{const result=await client.refresh();if(!closed){snapshot=result;message='';if(typeof pleosUpdateWidgetCache==='function')pleosUpdateWidgetCache(client,result,miles);}}
    catch(e){if(!closed){if(e.kind==='auth')snapshot=null;message=(e.kind==='auth'?'Reconnect through More → Connection tools. ':snapshot?'Refresh failed; previous readings remain below. ':'')+(e.message||'Refresh failed.');}}
    finally{busy=false;if(!closed)build();}
  };
  const update=async()=>{
    busy=true;build();
    try{
      const versions=await findUpdates(true);if(closed)return;
      if(!versions.length){await pleosNote('Up to date','Niro Direct '+verText(APP_VERSION)+' is the latest available version.');return;}
      const next=versions[0],a=new Alert();a.title='Install '+verText(next.v)+'?';a.message=next.text+'\nYour saved account key stays.';
      a.addAction('Install');a.addCancelAction('Cancel');
      if(await a.presentAlert()===0&&!closed){await installUpdate(next);if(!closed)await pleosNote('Update installed','Close and reopen Niro Direct to use the new version.');}
    }catch(_){if(!closed)await pleosNote('Update unavailable','Could not check or install the update. Try again later.');}
    finally{busy=false;if(!closed)build();}
  };
  const importHistory=async()=>{
    const pick=new Alert();pick.title='Import Pleos trips';pick.message='Import up to seven UTC calendar days. Saves trip summaries for this account and vehicle on this phone. Odometer spans are sampled changes, not guaranteed full-trip distance. No energy or efficiency is inferred.';
    pick.addAction('Last seven days');pick.addAction('Previous seven days');pick.addAction('Choose dates');pick.addCancelAction('Cancel');
    const choice=await pick.presentSheet();if(choice<0||closed)return;
    let range=pleosRecentTripRange(Date.now()-(choice===1?7*86400000:0));
    if(choice===2){
      const a=new Alert();a.title='UTC date range';a.message='Use YYYYMMDD. At most seven calendar days including both dates.';
      a.addTextField('Start',range.start);a.addTextField('End',range.end);a.addAction('Import');a.addCancelAction('Cancel');
      if(await a.presentAlert()<0||closed)return;range={start:a.textFieldValue(0).trim(),end:a.textFieldValue(1).trim()};
    }
    if(!PleosReadOnly.tripRange(range.start,range.end)){await pleosNote('Invalid dates','Choose at most seven UTC calendar days in YYYYMMDD format.');return;}
    busy=true;message='Importing Pleos operation data…';build();
    try{
      const result=await client.fetchTrips(range.start,range.end);if(closed)return;
      const saved=pleosSaveTrips(client,result.trips);tripPage=0;
      message=result.trips.length?'Imported '+result.trips.length+' trip summaries · '+saved.length+' saved'+(result.skipped?' · '+result.skipped+' skipped':''): 'No trip data returned for those dates. Saved trips remain.';
    }catch(e){if(!closed)message=e.code==='4045'?'No trip data available. Check connected-service/ePrivacy settings and try another date range. Saved trips remain.':'Trip import failed. Saved trips remain. '+(e.message||'Try again later.');}
    finally{busy=false;if(!closed)build();}
  };
  const build=()=>{
    if(closed)return;table.removeAllRows();const m=pleosDashboardModel(snapshot,vehicle,miles);
    if(tab!=='home')action('‹ Back','',()=>open('home'));
    heading(tab==='home'?m.name:{charge:'Charge',climate:'Climate',status:'Vehicle status',driving:'Driving',more:'More'}[tab], 'UK/Europe · read-only');
    if(message)text(message,'',13,P.amber);
    if(tab==='home'||tab==='charge'){
      if(tab==='home'||m.charging!==true){
        try{
          const niro=/niro/i.test(m.model),row=new UITableRow();row.height=niro?150:85;
          row.addImage(imageCache.get('car',[niro])).centerAligned();add(row);
          if(niro)text('Niro illustration','',11,P.dim);
        }catch(_){} // Missing artwork must not hide readings.
      }
      const row=new UITableRow();row.height=76;
      const cell=row.addText(m.soc===null?'—':m.soc+'%');cell.titleFont=Font.boldSystemFont(54);
      cell.titleColor=socColor(m.soc,{charging:m.charging===true?'on':'off'});add(row);
      if(m.soc!==null){
        const bar=new UITableRow();bar.height=24;bar.addImage(imageCache.get('bar',[m.soc,m.charging])).centerAligned();add(bar);
      }
      source('Battery data','batteries',m);
    }
    if(tab==='home'){
      for(const pair of m.home.slice(1))kv(...pair);
      source('Range data','powertrains',m);source('Driving data','driving',m);source('Status data','status',m);
      action('Charge','Battery, reported limits and charging status',()=>open('charge'));
      action('Climate','Reported state and temperatures',()=>open('climate'));
      action('Vehicle status','Doors, ignition, odometer and last position',()=>open('status'));
      action('Driving','Import trip summaries from Pleos',()=>open('driving'));
      action('More','Connection, units, data sources and updates',()=>open('more'));
    }else if(tab==='charge'){
      for(const pair of m.charge)kv(...pair);
      text('Charging controls unavailable','This owner-data connection cannot start/stop charging or change limits.',13,P.dim);
      text('Session history and efficiency unavailable','No imported sessions, costs, power or battery logs are supplied by this dashboard.',13,P.dim);
    }else if(tab==='climate'){
      for(const pair of m.climate)kv(...pair);source('Status data','status',m);
      text('Climate controls unavailable','Reported values only. This connection cannot start or stop climate.',13,P.dim);
    }else if(tab==='status'){
      for(const pair of m.status)kv(...pair);source('Status data','status',m);source('Driving data','driving',m);
      text('Door controls unavailable','A closed door is not proof that it is locked.',13,P.dim);
      kv('Location',m.locationText);source('Location data','locations',m);
      if(m.location)action('Show last reported position','Coordinates stay on your phone; no map opens.',()=>pleosNote('Last reported position',m.location.latitude+', '+m.location.longitude+'\n'+m.observed('locations')));
    }else if(tab==='driving'){
      action('Get trips','Choose up to seven UTC calendar days',importHistory);
      const trips=pleosReadTrips(client),from=tripPage*25;
      text('Saved trip summaries',trips.length+' retained for this account and vehicle · latest 500 maximum',13,P.dim);
      for(const t of trips.slice(from,from+25)){
        const km=t.sampledKm,dist=km===null||km===undefined?'Sampled distance unavailable':(miles?km/1.609344:km).toFixed(1)+(miles?' mi':' km')+' sampled odometer change';
        const duration=t.durationMs===null?'Duration not supplied':t.durationMs<60000?Math.round(t.durationMs/1000)+' s reported':Math.round(t.durationMs/60000)+' min reported';
        text(t.start,dist+' · '+duration,15);
      }
      if(from+25<trips.length)action('Older trips','',()=>{tripPage++;build();});
      if(tripPage)action('Newer trips','',()=>{tripPage--;build();});
      text('About these trips','Distance is the first-to-last reported odometer span. Missing or decreasing samples stay unknown. Energy, efficiency and routes are not supplied.',12,P.dim);
      if(trips.length)action('Clear imported trips','Only removes this account/vehicle’s Pleos summaries',async()=>{
        const a=new Alert();a.title='Clear these trips?';a.message='This cannot be undone.';a.addDestructiveAction('Clear');a.addCancelAction('Cancel');
        if(await a.presentAlert()===0&&!closed){Keychain.set(pleosTripKey(client),'[]');tripPage=0;build();}
      });
    }else{
      text('Niro Direct '+verText(APP_VERSION),'Official Pleos owner-data connection · no vehicle wake requests',15);
      action('Distance units: '+(miles?'miles':'km'),'Changes display only',()=>{miles=!miles;build();});
      action('Connection tools','Reconnect, select a vehicle, manage or forget the Pleos key',()=>{exit='account';},true);
      action('Live widgets','Enable or disable background status reads for this vehicle',()=>pleosConfigureWidgets(client,snapshot,miles));
      action('Change account region','Existing account settings and history stay saved',()=>{exit='switch-region';},true);
      action('Check for updates','Includes new beta versions',update);
      if(snapshot)action('Copy redacted test summary','Excludes names, VIN, GPS, credentials and raw responses',async()=>{Pasteboard.copy(PleosReadOnly.redactedSummary(snapshot));await pleosNote('Copied','Review the redacted summary before sharing.');});
      for(const [id,label]of [['batteries','Battery'],['powertrains','Range'],['driving','Driving'],['status','Status'],['locations','Location']])source(label+' data',id,m);
    }
    action(busy?'Refreshing…':'Refresh','Reads reported status without waking the car. At least one minute between reads.',refresh);
    if(m.fetchedAt)text('Last fetched',m.fetchedAt+' · each section has its own vehicle timestamp',12,P.dim);
    table.reload();
  };
  // One initial status read after explicit connection; no timer/background polling.
  const initial=refresh();
  try{await table.present(false);}finally{closed=true;imageCache.clear();client.clear();}
  // refresh catches its own errors; a late response cannot redraw a closed table.
  void initial;
  return exit;
}

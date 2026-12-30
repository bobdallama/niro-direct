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

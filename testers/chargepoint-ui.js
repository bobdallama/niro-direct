// Bundled after integrations/chargepoint-readonly.js; never asks for Kia credentials.
const CP_KEY='niro-direct.chargepoint-tester.v1';
const CP_TEST_VERSION='0.2.0';
async function cpTransport(input) {
  const r=new Request(input.url);
  r.method=input.method; r.headers=input.headers; r.timeoutInterval=30;
  r.onRedirect=()=>null;
  if (input.body!==undefined) r.body=JSON.stringify(input.body);
  const text=await r.loadString();
  let body; try {body=JSON.parse(text);} catch(_) {body=null;}
  return {status:r.response.statusCode,body,cookies:r.response.cookies||[]};
}
async function cpAlert(title,message) {
  const a=new Alert(); a.title=title; a.message=message; a.addAction('OK'); await a.presentAlert();
}
function cpSave(client) {
  if(client.state) Keychain.set(CP_KEY,JSON.stringify(client.state));
  else if(Keychain.contains(CP_KEY)) Keychain.remove(CP_KEY);
}
async function cpMain() {
  let saved=null;
  if(Keychain.contains(CP_KEY)) {try {saved=JSON.parse(Keychain.get(CP_KEY));} catch(_) {Keychain.remove(CP_KEY);}}
  if(saved && !(saved.expiresAt>Date.now())) {saved.token='';Keychain.set(CP_KEY,JSON.stringify(saved));}
  const client=new ChargePointReadOnly.Client(cpTransport,saved);
  let last=null;
  while(true) {
    const a=new Alert(); a.title='ChargePoint Session Test';
    a.message='Tester '+CP_TEST_VERSION+' · Experimental read-only. Choose email code if you normally use Google login. Refresh manually while Scriptable is open. A saved session is usable for up to one hour; codes and passwords are never saved. Does not import into Niro Direct.';
    a.addAction('Sign in with email code'); a.addAction('Sign in with password'); a.addAction('Refresh sessions');
    a.addAction('View last result'); a.addDestructiveAction('Forget ChargePoint sign-in'); a.addCancelAction('Done');
    const choice=await a.presentSheet();
    if(choice<0) break;
    try {
      if(choice===0) {
        const email=new Alert(); email.title='ChargePoint email code';
        email.message='Use the email shown in your ChargePoint account, including for a Google-linked account. ChargePoint must allow email-code sign-in for that account. Do not enter your Google password.';
        email.addTextField('ChargePoint email'); email.addAction('Send code'); email.addCancelAction('Cancel');
        if(await email.presentAlert()<0) continue;
        await client.beginEmail(email.textFieldValue(0).trim(),UUID.string());
        const otp=new Alert();otp.title='Enter ChargePoint code';
        otp.message='Check the inbox for your ChargePoint account. Enter the code only here on your phone, not in chat. Cancel to request a new code; the code is not saved.';
        otp.addSecureTextField('Email code');otp.addAction('Verify');otp.addCancelAction('Cancel');
        if(await otp.presentAlert()<0){client.cancelEmail();continue;}
        last=null;
        await client.finishEmail(otp.textFieldValue(0));
        cpSave(client);await cpAlert('Connected','Refresh during an active ChargePoint session to discover it. Refresh it again after charging ends.');
      } else if(choice===1) {
        const login=new Alert(); login.title='ChargePoint account';
        login.message='Enter your ChargePoint credentials on this phone. This uses the unofficial open-source account route. No charging or payment commands are sent.';
        login.addTextField('Email / username'); login.addSecureTextField('Password'); login.addAction('Sign in'); login.addCancelAction('Cancel');
        if(await login.presentAlert()<0) continue;
        // Clear prior account state before a different login is attempted.
        if(Keychain.contains(CP_KEY)) Keychain.remove(CP_KEY); last=null;
        await client.login(login.textFieldValue(0).trim(),login.textFieldValue(1));
        cpSave(client); await cpAlert('Connected','Refresh during an active ChargePoint session to discover it. Refresh it again after charging ends.');
      } else if(choice===2) {
        const status=await client.refresh(); cpSave(client);
        if(!status.known.length) {await cpAlert('No discovered session','No active session was reported. Try again during charging initiated through your ChargePoint account. Historical sessions are not automatically listed.');continue;}
        const pick=new Alert();pick.title='Discovered sessions';
        for(const id of status.known) pick.addAction((id===status.activeId?'Current: ':'Previously seen: ')+id);
        pick.addCancelAction('Cancel');const i=await pick.presentSheet();if(i<0) continue;
        last={...await client.session(status.known[i]),observedAt:status.observedAt};cpSave(client);
        await cpShow(last);
      } else if(choice===3) {
        if(last) await cpShow(last); else await cpAlert('No result','Refresh a discovered session first.');
      } else if(choice===4) {
        client.state=null;client.cancelEmail();cpSave(client);last=null;
        await cpAlert('Forgot sign-in','Local credentials and discovered session IDs removed. This does not revoke the server session; manage account access in ChargePoint if needed.');
      }
    } catch(e) {client.cancelEmail();cpSave(client);await cpAlert('ChargePoint tester',e.message || 'Test failed.');}
  }
}
async function cpShow(s) {
  const value=(v,unit)=>v===null?'Not supplied':v+' '+unit;
  const lines=[s.station||'Station not supplied','State: '+s.state,
    'Energy: '+value(s.energyKWh,'kWh'),'Power: '+value(s.powerKW,'kW'),
    'Reported cost: '+value(s.reportedCost,s.currency||'(currency not supplied)'),
    'Receipt flag: '+s.receiptAvailable,'Payment completed: '+s.paymentCompleted,
    'Start: '+(s.startedAt||'Not supplied'),'Data updated: '+(s.updatedAt||'Not supplied'),
    'Fetched: '+s.observedAt,'Graph samples: '+s.samples.length,
    'Reported cost is not a verified final receipt. Taxes and fees are not itemized by this tester.'];
  await cpAlert('Session '+s.sessionId,lines.join('\n'));
  if(s.samples.length) {
    // Plain numerical sample table; missing values remain blank, no interpolation.
    const rows=s.samples.map(p=>[p.at,p.powerKW??'',p.energyKWh??''].join('\t'));
    await QuickLook.present('Timestamp (UTC)\tkW\tkWh\n'+rows.join('\n'));
  }
}
if(typeof config!=='undefined') {await cpMain();Script.complete();}

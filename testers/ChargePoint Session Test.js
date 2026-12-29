/*
 * Read-only adapter based on mbillow/python-chargepoint (MIT).
 * Upstream client.py 32ef7c4e07ac7416e1b8a15bb2dd3c62c476f82f
 * Upstream session.py bdcd885db153609e7f812f8745e96a1fe79ba8a5
 * Copyright (c) 2022 Marc Billow
 *
 * Permission is hereby granted, free of charge, to any person obtaining
 * a copy of this software and associated documentation files (the
 * "Software"), to deal in the Software without restriction, including
 * without limitation the rights to use, copy, modify, merge, publish,
 * distribute, sublicense, and/or sell copies of the Software, and to
 * permit persons to whom the Software is furnished to do so, subject to
 * the following conditions:
 *
 * The above copyright notice and this permission notice shall be
 * included in all copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
 * EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
 * MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
 * NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE
 * LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION
 * OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION
 * WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
 */
const ChargePointReadOnly = (() => {
  const discovery = 'https://discovery.chargepoint.com/discovery/v3/globalconfig';
  function endpoint(value) {
    value = typeof value === 'object' && value ? value.value : value;
    // Scriptable has no browser URL class. Accept only an HTTPS origin/base path.
    if (typeof value !== 'string' || !/^https:\/\/(?:[a-z0-9-]+\.)*chargepoint\.com(?::443)?(?:\/[a-zA-Z0-9_/-]*)?$/.test(value) || value.includes('..'))
      throw new Error('Unexpected ChargePoint endpoint.');
    return value.replace(/\/$/, '');
  }
  function number(value) {
    if (typeof value !== 'number' && !(typeof value === 'string' && value.trim())) return null;
    const n = Number(value);
    return Number.isFinite(n) && n >= 0 ? n : null;
  }
  function id(value) {
    const s = String(value == null ? '' : value);
    return /^[1-9][0-9]{0,15}$/.test(s) && Number.isSafeInteger(Number(s)) ? s : null;
  }
  function timestamp(value) {
    const n = number(value);
    return n !== null && n >= 946684800000 && n <= 8640000000000000 ? new Date(n).toISOString() : null;
  }
  function normalize(sessionId, body) {
    const s = body && body.charging_status;
    if (!s || typeof s !== 'object' || Array.isArray(s) || 'error' in s || 'error_message' in s) throw new Error('Session details unavailable.');
    if (s.session_id != null && id(s.session_id) !== sessionId) throw new Error('Unexpected session identity.');
    const points = new Map();
    for (const p of Array.isArray(s.update_data) ? s.update_data : []) {
      if (!p || typeof p !== 'object') continue;
      const at = timestamp(p.timestamp);
      if (at) points.set(at, {at, energyKWh:number(p.energy_kwh), powerKW:number(p.power_kw)});
    }
    return {
      source:'chargepoint-unofficial', sessionId,
      station:typeof s.device_name === 'string' ? s.device_name.slice(0,200) : '',
      state:typeof s.current_charging === 'string' ? s.current_charging.slice(0,80) : 'unknown',
      startedAt:timestamp(s.start_time), updatedAt:timestamp(s.last_update_data_timestamp),
      energyKWh:number(s.energy_kwh), powerKW:number(s.power_kw), reportedCost:number(s.total_amount),
      currency:typeof s.currency_iso_code === 'string' && /^[A-Z]{3}$/.test(s.currency_iso_code) ? s.currency_iso_code : null,
      receiptAvailable:s.has_charging_receipt === true, paymentCompleted:s.payment_completed === true,
      // Never infer final price or itemized tax from these summary fields.
      finalTotal:null, samples:[...points.values()].sort((a,b)=>a.at.localeCompare(b.at)).slice(-2000)
    };
  }
  class Client {
    constructor(transport, state=null, now=()=>Date.now()) {
      this.transport=transport; this.now=now; this.state=state;
    }
    async request(url, method, body, auth=false) {
      const headers={'Accept':'application/json','Content-Type':'application/json'};
      if (auth) {
        const s=this.state;
        if (!s || !(s.expiresAt > this.now()) || typeof s.token !== 'string' || !s.token || /[\r\n;]/.test(s.token)) {if(s) s.token='';throw new Error('Sign in to ChargePoint again.');}
        headers['cp-session-type']='CP_SESSION_TOKEN'; headers['cp-session-token']=s.token;
        headers['cp-region']=s.region; headers.Cookie='coulomb_sess='+encodeURIComponent(s.token);
      }
      let r;
      try {r=await this.transport({url,method,body,headers});}
      catch (_) {throw new Error('ChargePoint request failed. Check connection and try later.');}
      if (r.status===401) {if(this.state) this.state.token='';throw new Error('ChargePoint sign-in expired. Sign in again.');}
      if (r.status===403) throw new Error('ChargePoint denied access or requires verification. Open ChargePoint; this tester cannot complete that verification.');
      if (r.status===429) throw new Error('ChargePoint rate limited this request. Try later.');
      if (r.status!==200) throw new Error('ChargePoint request returned HTTP '+Number(r.status)+'.');
      return r;
    }
    async login(username,password) {
      const previous=this.state;
      this.state=null;
      const config=(await this.request(discovery,'POST',{username})).body;
      if (!config || typeof config.region!=='string' || !/^[a-zA-Z0-9_-]{1,24}$/.test(config.region)) throw new Error('Invalid account region.');
      const ends={};
      for (const key of ['sso_endpoint','accounts_endpoint','mapcache_endpoint','internal_api_gateway_endpoint']) ends[key]=endpoint(config.endPoints && config.endPoints[key]);
      const loginURL=ends.sso_endpoint+'/v1/user/login';
      const login=await this.request(loginURL,'POST',{username,password});
      const host=loginURL.split('/')[2].replace(':443','');
      const cookie=(login.cookies||[]).find(c=>{
        const domain=String(c.domain||'').replace(/^\./,'');
        return c.name==='coulomb_sess' && domain && (domain==='chargepoint.com'||domain.endsWith('.chargepoint.com')) && (host===domain || host.endsWith('.'+domain)) && c.value && (c.path||'/')==='/';
      });
      if (!cookie) throw new Error('ChargePoint returned no usable session.');
      let token;
      try {token=decodeURIComponent(cookie.value);} catch (_) {throw new Error('Invalid ChargePoint session.');}
      this.state={version:1,token,region:config.region,ends,expiresAt:this.now()+60*60*1000,accountId:null,known:[]};
      try {
        const profile=(await this.request(ends.accounts_endpoint+'/v1/driver/profile/user','GET',undefined,true)).body;
        const accountId=id(profile && profile.user && profile.user.userId);
        if (!accountId) throw new Error('ChargePoint account could not be verified.');
        this.state.accountId=accountId;
        if(previous && previous.accountId===accountId) this.state.known=(previous.known||[]).filter(v=>id(v)).slice(0,10);
      } catch(e) {this.state=null;throw e;}
    }
    async refresh() {
      if (!this.state || !id(this.state.accountId)) throw new Error('Sign in to ChargePoint first.');
      const s=this.state;
      // Validate saved endpoints again before attaching credentials.
      for(const value of Object.values(s.ends)) endpoint(value);
      const raw=(await this.request(s.ends.mapcache_endpoint+'/v2','POST',{user_status:{mfhs:{}}},true)).body;
      if (!raw || !Object.prototype.hasOwnProperty.call(raw,'user_status')) throw new Error('Unexpected charging status response.');
      const status=raw.user_status;
      const charging=status && (status.charging || status);
      const activeId=id(charging && charging.sessionId);
      if (activeId) s.known=[activeId,...(s.known||[]).filter(v=>v!==activeId)].slice(0,10);
      return {activeId,known:s.known||[],observedAt:new Date(this.now()).toISOString()};
    }
    async session(sessionId) {
      sessionId=id(sessionId);
      if (!this.state || !sessionId || !(this.state.known||[]).includes(sessionId)) throw new Error('Only sessions discovered in this account can be read.');
      const base=endpoint(this.state.ends.internal_api_gateway_endpoint);
      const r=await this.request(base+'/driver-bff/v1/sessions/'+sessionId,'POST',{charging_status:{session_id:Number(sessionId),mfhs:[]}},true);
      return normalize(sessionId,r.body);
    }
  }
  return {Client,normalize,endpoint};
})();
if (typeof module!=='undefined' && typeof require==='function') module.exports=ChargePointReadOnly;

// Bundled after integrations/chargepoint-readonly.js; never asks for Kia credentials.
const CP_KEY='niro-direct.chargepoint-tester.v1';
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
    a.message='Experimental read-only tester. Refresh manually while Scriptable is open. Does not import into Niro Direct. A saved session is usable for up to one hour; your password is never saved.';
    a.addAction('Sign in to ChargePoint'); a.addAction('Refresh sessions');
    a.addAction('View last result'); a.addDestructiveAction('Forget ChargePoint sign-in'); a.addCancelAction('Done');
    const choice=await a.presentSheet();
    if(choice<0) break;
    try {
      if(choice===0) {
        const login=new Alert(); login.title='ChargePoint account';
        login.message='Enter your ChargePoint credentials on this phone. This uses the unofficial open-source account route. No charging or payment commands are sent.';
        login.addTextField('Email / username'); login.addSecureTextField('Password'); login.addAction('Sign in'); login.addCancelAction('Cancel');
        if(await login.presentAlert()<0) continue;
        // Clear prior account state before a different login is attempted.
        if(Keychain.contains(CP_KEY)) Keychain.remove(CP_KEY); last=null;
        await client.login(login.textFieldValue(0).trim(),login.textFieldValue(1));
        cpSave(client); await cpAlert('Connected','Refresh during an active ChargePoint session to discover it. Refresh it again after charging ends.');
      } else if(choice===1) {
        const status=await client.refresh(); cpSave(client);
        if(!status.known.length) {await cpAlert('No discovered session','No active session was reported. Try again during charging initiated through your ChargePoint account. Historical sessions are not automatically listed.');continue;}
        const pick=new Alert();pick.title='Discovered sessions';
        for(const id of status.known) pick.addAction((id===status.activeId?'Current: ':'Previously seen: ')+id);
        pick.addCancelAction('Cancel');const i=await pick.presentSheet();if(i<0) continue;
        last={...await client.session(status.known[i]),observedAt:status.observedAt};cpSave(client);
        await cpShow(last);
      } else if(choice===2) {
        if(last) await cpShow(last); else await cpAlert('No result','Refresh a discovered session first.');
      } else if(choice===3) {
        client.state=null; cpSave(client);last=null;
        await cpAlert('Forgot sign-in','Local credentials and discovered session IDs removed. This does not revoke the server session; manage account access in ChargePoint if needed.');
      }
    } catch(e) {cpSave(client);await cpAlert('ChargePoint tester',e.message || 'Test failed.');}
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

// Provider choice belongs to the account connection, not current phone GPS.
const KEY_ACCOUNT_PROVIDER='niro-direct.account-provider.v1';
const KEY_PENDING_PROVIDER='niro-direct.pending-account-provider.v1';
function regionalProvider(){
  try{const p=Keychain.contains(KEY_ACCOUNT_PROVIDER)?Keychain.get(KEY_ACCOUNT_PROVIDER):'';return p==='pleos'||p==='existing'?p:null;}catch(_){return null;}
}
function setRegionalProvider(value){
  if(value!=='pleos'&&value!=='existing')throw new Error('Unknown account connection.');
  Keychain.set(KEY_ACCOUNT_PROVIDER,value);
}
async function chooseRegionalProvider(){
  const a=new Alert();a.title='Connect your Kia';
  a.message='Choose the service for your Kia account, not your phone’s location. The UK/Europe test reads vehicle status using a Pleos owner key. It cannot operate locks, climate, charging or charge limits.';
  a.addAction('Kia Access / existing setup');a.addAction('UK/Europe — read-only test');a.addCancelAction('Cancel');
  const i=await a.presentSheet();return i===0?'existing':i===1?'pleos':null;
}
// True means setup/app was handled by the read-only path (or cancelled).
async function regionalSetupRoute(){
  const p=regionalProvider();
  const existing=!!(kget(KK.user)&&kget(KK.pass));
  if(p!=='pleos'&&existing)return false; // do not interrupt working installs
  if(p==='pleos'){
    if(await pleosMain({embedded:true,startConnect:true,allowRegionSwitch:true,dashboard:true})!=='switch-region')return true;
  }
  while(true){
    const selected=await chooseRegionalProvider();if(!selected)return true;
    setRegionalProvider(selected);
    if(selected==='existing')return false;
    if(await pleosMain({embedded:true,startConnect:true,allowRegionSwitch:true,dashboard:true})!=='switch-region')return true;
  }
}
// A live legacy table is closed before changing its active provider. This keeps
// its existing rows from acting on a different connection after the switch.
async function queueRegionalSwitch(){
  const selected=await chooseRegionalProvider();if(!selected)return false;
  if(selected===(regionalProvider()||'existing'))return false;
  Keychain.set(KEY_PENDING_PROVIDER,selected);return true;
}
function applyPendingRegionalSwitch(){
  if(!Keychain.contains(KEY_PENDING_PROVIDER))return false;
  const pending=Keychain.get(KEY_PENDING_PROVIDER);Keychain.remove(KEY_PENDING_PROVIDER);
  if(pending!=='existing'&&pending!=='pleos')return false;
  setRegionalProvider(pending);return true;
}
async function regionalEntryRoute(rawAction,input){
  if(regionalProvider()!=='pleos')return false;
  if(config.runsInWidget){
    const widget=new ListWidget();widget.backgroundColor=col(P.bg1);
    const title=widget.addText('UK/Europe · read-only');title.font=Font.semiboldSystemFont(15);title.textColor=col(P.text);
    widget.addSpacer(8);
    const sub=widget.addText('Open Niro Direct to connect and refresh status.');sub.font=Font.systemFont(12);sub.textColor=col(P.dim);
    widget.url=URLScheme.forRunningScript();Script.setWidget(widget);return true;
  }
  if(config.runsInApp===false||rawAction||input){
    Script.setShortcutOutput('UK/Europe is a read-only test. Open Niro Direct for status. Vehicle controls, trip imports and Shortcut actions are not enabled for this connection.');return true;
  }
  // Handle the app before the old provider selects a car or processes an import.
  if(!(await replaceOld()))await tableApp();
  return true;
}

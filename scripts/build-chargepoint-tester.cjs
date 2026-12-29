const fs=require('node:fs');
const path=require('node:path');
const root=path.resolve(__dirname,'..');
const script=['integrations/chargepoint-readonly.js','testers/chargepoint-ui.js'].map(p=>fs.readFileSync(path.join(root,p),'utf8')).join('\n');
fs.writeFileSync(path.join(root,'testers/ChargePoint Session Test.js'),script);
fs.writeFileSync(path.join(root,'testers/ChargePoint Session Test.scriptable'),JSON.stringify({always_run_in_app:true,icon:{color:'green',glyph:'bolt'},name:'ChargePoint Session Test',script,share_sheet_inputs:[]},null,2)+'\n');

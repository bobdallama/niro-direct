const fs=require('node:fs'),path=require('node:path'),root=path.resolve(__dirname,'..');
const script=['integrations/pleos-readonly.js','testers/pleos-ui.js'].map(p=>fs.readFileSync(path.join(root,p),'utf8')).join('\n');
fs.writeFileSync(path.join(root,'testers/Niro Direct UK-EU Test.js'),script);
fs.writeFileSync(path.join(root,'testers/Niro Direct UK-EU Test.scriptable'),JSON.stringify({
 always_run_in_app:true,icon:{color:'deep-gray',glyph:'car'},name:'Niro Direct UK-EU Test',script,share_sheet_inputs:[]
},null,2)+'\n');

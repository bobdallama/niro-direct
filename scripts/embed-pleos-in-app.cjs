const fs=require('node:fs'),path=require('node:path'),root=path.resolve(__dirname,'..');
const file=path.join(root,'beta/Niro Direct.js'),start='// ---------- Bundled UK/EU read-only setup ----------',end='// ---------- End bundled UK/EU setup ----------';
let source=fs.readFileSync(file,'utf8');
const perfStart='// ---------- UI performance helpers ----------',perfEnd='// ---------- End UI performance helpers ----------';
const perf=perfStart+'\n'+fs.readFileSync(path.join(root,'integrations/ui-performance.js'),'utf8')+'\n'+perfEnd+'\n';
if(source.includes(perfStart)){
 const a=source.indexOf(perfStart),b=source.indexOf(perfEnd,a);if(b<0)throw Error('Broken UI performance block');
 source=source.slice(0,a)+perf+source.slice(b+perfEnd.length).replace(/^\n/,'');
}else{
 const marker='// ---------- Settings kept on this iPhone ----------';if(!source.includes(marker))throw Error('Settings marker missing');source=source.replace(marker,perf+'\n'+marker);
}
const adapter=fs.readFileSync(path.join(root,'integrations/pleos-readonly.js'),'utf8').replace(/^if\(typeof module.*module\.exports=PleosReadOnly;\s*$/m,'');
const ui=fs.readFileSync(path.join(root,'testers/pleos-ui.js'),'utf8').replace(/^if\(typeof config.*await pleosMain\(\);Script\.complete\(\);\}\s*$/m,'');
const routing=fs.readFileSync(path.join(root,'integrations/regional-setup.js'),'utf8');
const dashboard=fs.readFileSync(path.join(root,'integrations/pleos-dashboard.js'),'utf8');
const extras=fs.readFileSync(path.join(root,'integrations/pleos-extras.js'),'utf8');
if(ui.includes("if(typeof config!=="))throw Error('Standalone auto-run must not be bundled');
const bundle=start+'\n'+adapter+'\n'+ui+'\n'+dashboard+'\n'+extras+'\n'+routing+'\n'+end+'\n';
if(source.includes(start)){
 const a=source.indexOf(start),b=source.indexOf(end,a);if(b<0)throw Error('Broken embedded region block');
 source=source.slice(0,a)+bundle+source.slice(b+end.length).replace(/^\n/,'');
}else{
 const entry='// ---------- Entry point ----------';if(!source.includes(entry))throw Error('Entry marker missing');source=source.replace(entry,bundle+'\n'+entry);
}
fs.writeFileSync(file,source);
const packageFile=path.join(root,'beta/Niro Direct.scriptable'),metadata=JSON.parse(fs.readFileSync(packageFile,'utf8'));metadata.script=source;
fs.writeFileSync(packageFile,JSON.stringify(metadata,null,2)+'\n');

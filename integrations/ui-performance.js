// Performance helpers change work scheduling, not the screen's drawing code.
const NiroUI=(()=>{
  let current=null;
  function frame(draw){
    if(current)return draw();
    current=new Map();try{return draw();}finally{current=null;}
  }
  function read(key,load){
    if(!current)return load();
    if(!current.has(key))current.set(key,load());
    return current.get(key);
  }
  function invalidate(key){if(current)current.delete(key);}
  function images(drawers,context=()=>'',limit=6){
    const cache=new Map();
    return {get(name,args){
      // Keep graph pixels from the first drawing within a minute when samples
      // are identical; a new sample or minute always changes the key.
      const keyArgs=name==='percentChart'?[args[0],Math.floor(args[1]/60000),Math.floor(args[2]/60000),args[3]]:args;
      const key=JSON.stringify([context(),name,keyArgs]);
      if(cache.has(key)){const image=cache.get(key);cache.delete(key);cache.set(key,image);return image;}
      const image=drawers[name](...args);cache.set(key,image);
      while(cache.size>limit)cache.delete(cache.keys().next().value);
      return image;
    },clear(){cache.clear();}};
  }
  function scheduler(draw,schedule){
    let queued=false,generation=0,closed=false;
    const cancel=()=>{queued=false;generation++;};
    return {request(){
      if(closed||queued)return;queued=true;const mine=++generation;
      schedule(()=>{if(closed||!queued||mine!==generation)return;queued=false;draw();});
    },cancel,close(){closed=true;cancel();}};
  }
  function cachedStatus(data,owner,vehicle){
    if(!owner||!vehicle||!data||data.empty||data.cacheScope?.owner!==owner||data.cacheScope?.vehicle!==vehicle||!Number.isFinite(Date.parse(data.updated)))return null;
    return Object.assign({},data,{offline:false,fromCache:true});
  }
  return {frame,read,invalidate,images,scheduler,cachedStatus};
})();
function appCachedStatus(){
  const data=NiroUI.cachedStatus(savedStatus(),String(kget(KK.user)).toLowerCase(),kget(KK.vin));
  if(data)data.auto=localAuto();return data;
}
function appImageCache(){
  return NiroUI.images({stageImage,solidBar,percentChart,sessionChart},()=>NiroUI.read('drawing-context',()=>[
    String(kget(KK.user)).toLowerCase(),kget(KK.vin),SLOT,carModelId(),carColorId(),packKwh(),NAME,IS_LIGHT,P
  ]));
}

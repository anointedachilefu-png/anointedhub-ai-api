
const {send,cors,mask,setCached}=require('./_lib');
module.exports=async(req,res)=>{
 cors(res); if(req.method==='OPTIONS') return res.status(200).end();
 if(req.method==='POST'){
  try{
   const body=typeof req.body==='string'?JSON.parse(req.body||'{}'):(req.body||{});
   const nvidiaKeys=(body.nvidiaKeys||[]).filter(Boolean);
   setCached(nvidiaKeys);
   return send(res,200,{ok:true,message:'Admin keys saved. They now work for ALL users.',saved:{nvidiaKeysMasked:nvidiaKeys.map(mask),pocketfiBusinessId:body.pocketfiBusinessId||'',appliesTo:'ALL USERS'}});
  }catch(e){ return send(res,500,{error:e.message}); }
 }
 if(req.method==='GET'){ const {getAllKeys}=require('./_lib'); const keys=await getAllKeys(); return send(res,200,{ok:true,appliesTo:'ALL USERS',nvidiaKeysMasked:keys.map(mask),count:keys.length,note:'Full keys are never sent to browser.'}); }
 return send(res,405,{error:'Method not allowed'});
};

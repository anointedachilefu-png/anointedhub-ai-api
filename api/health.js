
const {send,getAllKeys}=require('./_lib');
module.exports=async(req,res)=>{ const keys=await getAllKeys(); return send(res,200,{ok:true,nvidiaKeysConfigured:keys.length,appliesTo:'ALL USERS',masked:keys.map(k=>'••••'+String(k).slice(-4)),time:new Date().toISOString()}); };


const {getNextKey,send,cors}=require('./_lib');
module.exports=async(req,res)=>{
 cors(res); if(req.method==='OPTIONS') return res.status(200).end();
 if(req.method!=='POST') return send(res,405,{error:'POST only'});
 try{
  const body=typeof req.body==='string'?JSON.parse(req.body||'{}'):(req.body||{});
  const model=body.model||'meta/llama-3.1-405b-instruct';
  const messages=body.messages||[{role:'user',content:'Hello'}];
  // User's ah-... key is in req.headers.authorization. Admin NVIDIA keys below are shared for ALL users.
  let lastErr=null;
  for(let a=0;a<3;a++){
   const key=await getNextKey();
   const r=await fetch('https://integrate.api.nvidia.com/v1/chat/completions',{method:'POST',headers:{Authorization:'Bearer '+key,'Content-Type':'application/json'},body:JSON.stringify({model,messages,temperature:body.temperature??0.7,max_tokens:body.max_tokens||1024})});
   const data=await r.json().catch(()=>({}));
   if(r.ok) return send(res,200,data);
   lastErr=data; if(![401,403,429,500,502,503].includes(r.status)) break;
  }
  return send(res,502,{error:'All admin NVIDIA keys failed',detail:lastErr});
 }catch(e){ return send(res,500,{error:e.message}); }
};

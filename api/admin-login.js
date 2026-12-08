
const {send,cors}=require('./_lib'); const crypto=require('crypto');
module.exports=async(req,res)=>{
 cors(res); if(req.method==='OPTIONS') return res.status(200).end();
 if(req.method!=='POST') return send(res,405,{error:'POST only'});
 const body=typeof req.body==='string'?JSON.parse(req.body||'{}'):(req.body||{});
 const {email,password}=body;
 const ADMIN_EMAIL=process.env.ADMIN_EMAIL, ADMIN_PASSWORD=process.env.ADMIN_PASSWORD, JWT_SECRET=process.env.JWT_SECRET||'change-this-secret';
 if(!ADMIN_EMAIL||!ADMIN_PASSWORD) return send(res,500,{error:'Admin login not configured. Set ADMIN_EMAIL and ADMIN_PASSWORD in Vercel > Settings > Environment Variables, then redeploy. Until then admin is locked.'});
 if(email!==ADMIN_EMAIL||password!==ADMIN_PASSWORD) return send(res,401,{error:'Wrong admin email or password.'});
 const exp=Date.now()+12*60*60*1000; const payload='admin.'+exp; const sig=crypto.createHmac('sha256',JWT_SECRET).update(payload).digest('hex').slice(0,32);
 return send(res,200,{ok:true,token:payload+'.'+sig,expires:exp});
};

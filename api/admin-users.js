
const {send,cors}=require('./_lib'); const crypto=require('crypto');
let USERS=[
 {id:'u1',email:'demo@user.com',plan:'Pro',requests:1240,limit:5000,status:'active',created:'2026-12-01'},
 {id:'u2',email:'test@user.com',plan:'Free',requests:42,limit:100,status:'active',created:'2026-12-05'},
 {id:'u3',email:'team@company.com',plan:'Business',requests:12000,limit:100000,status:'active',created:'2026-11-28'},
];
function checkAdmin(req){
 const token=(req.headers.authorization||'').replace('Bearer ',''); const secret=process.env.JWT_SECRET||'change-this-secret';
 if(!token) return false; const parts=token.split('.'); if(parts.length!==3) return false;
 const payload=parts[0]+'.'+parts[1]; const sig=crypto.createHmac('sha256',secret).update(payload).digest('hex').slice(0,32);
 if(sig!==parts[2]) return false; if(Date.now()>Number(parts[1])) return false; return true;
}
module.exports=async(req,res)=>{
 cors(res); if(req.method==='OPTIONS') return res.status(200).end();
 if(!checkAdmin(req)) return send(res,401,{error:'Admin login required.'});
 if(req.method==='GET') return send(res,200,{ok:true,users:USERS});
 if(req.method==='POST'){
  const body=typeof req.body==='string'?JSON.parse(req.body||'{}'):(req.body||{});
  const u=USERS.find(x=>x.id===body.id); if(!u) return send(res,404,{error:'User not found'});
  if(body.action==='suspend') u.status='suspended'; if(body.action==='activate') u.status='active';
  if(body.action==='delete') USERS=USERS.filter(x=>x.id!==body.id);
  if(body.action==='changePlan'&&body.plan){u.plan=body.plan; u.limit=body.plan==='Business'?100000:body.plan==='Pro'?5000:100;}
  if(body.action==='resetUsage') u.requests=0;
  return send(res,200,{ok:true,users:USERS});
 }
 return send(res,405,{error:'Method not allowed'});
};

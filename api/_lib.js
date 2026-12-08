
// Shared Admin Keys for ALL users - server only, Vercel version
let cached=null, idx=0;
function envKeys(){ return [process.env.NVIDIA_API_KEY_1, process.env.NVIDIA_API_KEY_2, process.env.NVIDIA_API_KEY_3].filter(Boolean); }
async function getAllKeys(){ if(cached&&cached.length) return cached; return envKeys(); }
async function getNextKey(){ const keys=await getAllKeys(); if(!keys.length) throw new Error('No NVIDIA keys configured. Admin must add keys in Admin > API Keys, or set NVIDIA_API_KEY_1/2/3 in Vercel Env Vars.'); const k=keys[idx%keys.length]; idx++; return k; }
function mask(k){ return '••••'+String(k).slice(-4); }
function cors(res){ res.setHeader('Access-Control-Allow-Origin','*'); res.setHeader('Access-Control-Allow-Methods','GET,POST,OPTIONS'); res.setHeader('Access-Control-Allow-Headers','Content-Type,Authorization'); }
function send(res,status,obj){ cors(res); res.status(status).json(obj); }
function setCached(keys){ cached=keys.filter(Boolean); }
module.exports={getAllKeys,getNextKey,mask,cors,send,setCached,envKeys};

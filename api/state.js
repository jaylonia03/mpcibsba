module.exports=async(req,res)=>{
 const e=process.env,pick=n=>e[n]||e[Object.keys(e).find(k=>k.endsWith('_'+n))];
 const url=pick('KV_REST_API_URL')||pick('UPSTASH_REDIS_REST_URL'),token=pick('KV_REST_API_TOKEN')||pick('UPSTASH_REDIS_REST_TOKEN');
 res.setHeader('Cache-Control','no-store');
 const redis=async cmd=>{const r=await fetch(url,{method:'POST',headers:{Authorization:'Bearer '+token},body:JSON.stringify(cmd)});const j=await r.json();if(j.error)throw new Error(j.error);return j.result};
 const ok=k=>/^(state|i\w+)$/.test(k);
 try{
  if(req.method==='POST'){
   const b=req.body||{};
   if(!e.ADMIN_PASSWORD||b.pw!==e.ADMIN_PASSWORD)return res.status(401).json({});
   if(b.login)return res.json({ok:1});
   if(!url)return res.status(503).json({});
   if(!ok(b.key))return res.status(400).json({});
   await redis(['SET','pg:'+b.key,b.value]);return res.json({ok:1})}
  if(!url)return res.status(503).json({});
  const id=req.query.img;if(id&&!ok(id))return res.status(400).json({});
  const v=await redis(['GET','pg:'+(id||'state')]);
  res.json(id?v||'':JSON.parse(v||'null'));
 }catch(err){res.status(500).json({error:err.message})}
};

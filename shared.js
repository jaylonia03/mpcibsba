const LOCAL_PASSWORD='admin123'; // gamit lang kapag offline (binuksan ang file sa laptop)
const DEF={title:'Mr. & Ms. Campus 2027',sub:'Grand Coronation Night',segment:'Evening Gown',theme:'royal',bg:'',bgImg:'',schoolLogo:'',collegeLogo:'',
judges:[1,2,3,4,5].map(n=>({id:'j'+n,name:'Judge '+n,img:''})),
cands:[{id:'c1',num:'1',name:'Candidate Name',year:'1st Year',cat:'Women',img:''}],scores:{},crowns:[{type:'female',img:''},{type:'male',img:''}],topN:5,ratio:'auto',cw:16,ch:9,zs:100,showSeg:'yes',cats:['Women','Men'],rankMode:'segment',zc:100,zd:100,zt:100,zl:100,zb:100,y:0,view:'main',cur:'c1',rankCat:'Women'};
const cache={};
const ready=(async()=>{if(location.protocol==='file:')return true;try{const r=await fetch('/api/state');return r.status==503||r.status==404}catch(e){return false}})();
const api=b=>fetch('/api/state',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(b)});
async function load(){
 if(await ready)return {...structuredClone(DEF),...JSON.parse(localStorage.getItem('pg'))};
 const r=await fetch('/api/state',{cache:'no-store'});if(!r.ok)throw 0;return {...structuredClone(DEF),...await r.json()}}
async function write(key,value,pw){
 if(await ready)return localStorage.setItem(key=='state'?'pg':key,value);
 if(!(await api({pw,key,value})).ok)throw 0}
async function getImg(id){
 if(!id)return'';if(cache[id])return cache[id];
 let d;if(await ready)d=localStorage.getItem(id);else{const r=await fetch('/api/state?img='+id);d=r.ok&&await r.json()}
 return d?cache[id]=d:''}
async function login(pw){
 if(location.protocol==='file:')return pw===LOCAL_PASSWORD;
 const r=await api({pw,login:1});return r.status==404?pw===LOCAL_PASSWORD:r.ok}
const hydrate=()=>document.querySelectorAll('img[data-id]').forEach(async e=>{const d=await getImg(e.dataset.id);d?e.src=d:e.removeAttribute('src')});
const esc=t=>String(t??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function overall(s,id){const v=[...new Set(Object.keys(s.scores).map(k=>k.split('|')[0]))].map(g=>avg({...s,segment:g},id)).filter(x=>x!=null);return v.length?v.reduce((a,b)=>a+b)/v.length:null}
function avg(s,id){const o=s.scores[s.segment+'|'+id]||{},v=s.judges.map(j=>o[j.id]).filter(x=>x!=null);return v.length?v.reduce((a,b)=>a+b,0)/v.length:null}

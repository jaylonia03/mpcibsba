const LOCAL_PASSWORD='admin123'; // gamit lang kapag offline (binuksan ang file sa laptop)
const DEF={title:'Mr. & Ms. Campus 2027',sub:'Grand Coronation Night',segment:'Evening Gown',theme:'royal',bg:'',bgImg:'',schoolLogo:'',collegeLogo:'',
judges:[1,2,3,4,5].map(n=>({id:'j'+n,name:'Judge '+n,img:''})),
cands:[{id:'c1',num:'1',name:'Candidate Name',year:'1st Year',cat:'Women',img:''}],scores:{},crowns:[{type:'female',img:''},{type:'male',img:''}],topN:5,nr:2,cards:[],gtitle:'',party:false,awards:[{t:'Best in Evening Gown',c:''},{t:"People's Choice",c:''}],awardI:0,reveal:[],place:0,pcat:'Women',picks:{},tsec:30,timer:0,sponsors:[],showSponsors:'yes',brk:"We'll be right back",sound:'no',music:'',low:'no',tallyCat:'all',tallySort:'rank',tallyN:0,tallyOff:[],formula:'weighted',trim:'no',segments:[{n:'Evening Gown',p:50},{n:'Question and Answer',p:50}],ratio:'auto',cw:16,ch:9,zs:100,showSeg:'yes',cats:['Women','Men'],rankMode:'segment',zc:100,zd:100,zt:100,zl:100,zb:100,y:0,view:'main',cur:'c1',rankCat:'Women'};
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
function avg(s,id){const o=s.scores[s.segment+'|'+id]||{};let v=s.judges.map(j=>o[j.id]).filter(x=>x!=null);if(s.trim=='yes'&&v.length>2)v=v.sort((a,b)=>a-b).slice(1,-1);return v.length?v.reduce((a,b)=>a+b,0)/v.length:null}
function overall(s,id){const me=s.cands.find(c=>c.id===id);let t=0,w=0,has=false;for(const g of s.segments){const p=s.formula=='simple'?1:+g.p||0,c={...s,segment:g.n};if(!s.cands.some(x=>x.cat===me.cat&&avg(c,x.id)!=null))continue;const a=avg(c,id);if(a!=null)has=true;t+=p*(a||0);w+=p}return has&&w?t/w:null}
const abbr=g=>{const w=g.n.trim().split(/\s+/);return g.a||(w.length>1?w.map(x=>/^(and|&)$/i.test(x)?'&':x[0].toUpperCase()).join(''):g.n)};
function tally(s){const segs=s.segments.filter(g=>!s.tallyOff.includes(g.n)),o={...s,segments:segs};
 let rows=s.cands.filter(c=>s.tallyCat=='all'||c.cat===s.tallyCat).map(c=>({c,v:segs.map(g=>avg({...s,segment:g.n},c.id)),t:overall(o,c.id)})).sort((a,b)=>(b.t??-1)-(a.t??-1));
 rows.forEach((x,i)=>x.rank=x.t==null?'–':i&&rows[i-1].t?.toFixed(4)==x.t.toFixed(4)?rows[i-1].rank:i+1);
 if(+s.tallyN>0)rows=rows.slice(0,+s.tallyN);
 if(s.tallySort=='num')rows.sort((a,b)=>a.c.cat.localeCompare(b.c.cat)||a.c.num-b.c.num);
 return{segs,rows}}
function tallyHTML(s){const{segs,rows}=tally(s),f=v=>v==null?'–':v.toFixed(2);return`<table class="tb"><tr><th>Rank</th><th>No.</th><th>Candidate</th>${segs.map(g=>`<th>${esc(abbr(g))}</th>`).join('')}<th>Overall</th></tr>${rows.map(x=>`<tr><td>${x.rank}</td><td>${esc(x.c.num)}</td><td>${esc(x.c.name)}${s.tallyCat=='all'?` <small>${esc(x.c.cat)}</small>`:''}</td>${x.v.map(v=>`<td>${f(v)}</td>`).join('')}<td><b>${f(x.t)}</b></td></tr>`).join('')}</table>`}

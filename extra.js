// screen: winners, awards, timer, intermission, sponsors, sound, low mode
document.head.insertAdjacentHTML('beforeend',`<style>
body[data-view=award] #hero,body[data-view=timer] #hero,body[data-view=break] #hero,body[data-view=place] #hero{opacity:0}
#strip{position:fixed;left:0;right:0;bottom:0;height:9cqh;background:#000b;border-top:2px solid var(--c);overflow:hidden;display:none}
#track{display:flex;width:max-content;height:100%;align-items:center;animation:mq 30s linear infinite}#track span{display:flex;align-items:center;gap:1cqw;margin-right:5cqw;font-size:3.5cqh;white-space:nowrap}#track img{height:6.5cqh}
body.strip #strip{display:block}body.strip #hero{bottom:9cqh}@keyframes mq{to{translate:-50% 0}}
.late>*{animation:in .8s 1.6s both}.grp{display:grid;gap:2cqh 3cqw;justify-content:center}.grp div{display:flex;flex-direction:column;align-items:center;width:var(--w)}.grp img{width:var(--w);height:calc(var(--w)*1.3);object-fit:cover;border:3px solid var(--c);border-radius:1cqw;background:#0007}.grp b{color:var(--c);font:700 calc(var(--w)*.13) 'Cinzel',serif}.grp span{font-size:calc(var(--w)*.11)}
.clock{font:900 40cqh 'Cinzel',serif;color:var(--c);text-shadow:0 0 5cqh var(--c)}#snd{position:fixed;right:1cqw;top:20cqh;z-index:9;display:none;padding:1cqh 2cqw;border-radius:9px}
body.low #fx,body.low .beam,body.low .boom{display:none}body.low .tw,body.low .flow,body.low .rib,body.low .sway,body.low h1,body.low #bg img{animation:none}body.low svg{filter:none!important}
</style>`);
let AC,exKey=null,exHtml='',tmId=0,tmEnd=0,lastR,song,later,sndOn;
const ac=()=>AC||(AC=new AudioContext());
function tone(f,t,d,type='sawtooth',v=.1){const a=ac(),o=a.createOscillator(),g=a.createGain(),T=a.currentTime+t;o.type=type;o.frequency.value=f;g.gain.setValueAtTime(.001,T);g.gain.linearRampToValueAtTime(v,T+.03);g.gain.exponentialRampToValueAtTime(.001,T+d);o.connect(g).connect(a.destination);o.start(T);o.stop(T+d)}
function noise(t,d,v,f){const a=ac(),b=a.createBuffer(1,a.sampleRate*d,a.sampleRate),x=b.getChannelData(0);for(let i=0;i<x.length;i++)x[i]=Math.random()*2-1;const n=a.createBufferSource(),g=a.createGain(),q=a.createBiquadFilter(),T=a.currentTime+t;n.buffer=b;q.type='bandpass';q.frequency.value=f;g.gain.setValueAtTime(v,T);g.gain.exponentialRampToValueAtTime(.001,T+d);n.connect(q).connect(g).connect(a.destination);n.start(T)}
const drum=()=>{for(let i=0;i<32;i++)noise(i*.05,.06,.1+i*.012,180)};
const fanfare=t=>[[523,0],[523,.18],[523,.36],[659,.54],[784,.9],[1047,1.3]].forEach(([f,d])=>{tone(f,t+d,d>1?1.8:.35);tone(f/2,t+d,.4,'triangle')});
const applause=t=>{for(let i=0;i<220;i++)noise(t+Math.random()*3.5,.04,.15,1500+Math.random()*1500)};
setInterval(()=>{const el=document.getElementById('clk');if(!el||!tmEnd)return;const r=Math.max(0,Math.ceil((tmEnd-Date.now())/1000));el.textContent=r||"TIME'S UP";el.style.fontSize=r?'':'15cqh';if(r!==lastR){lastR=r;if(AC){if(!r){tone(220,0,.5,'square',.25);tone(220,.65,.5,'square',.25);tone(180,1.3,1.5,'square',.25)}else if(sndOn&&r<=5)tone(880,0,.15,'square')}}},100);
function extra(s){
 const E=i=>document.getElementById(i),low=s.low=='yes';
 if(!E('ov2')){document.body.insertAdjacentHTML('beforeend','<div id="ov2"></div><div id="strip"><div id="track"></div></div><button id="snd">🔊 Tap para sa sound</button>');E('snd').onclick=()=>ac().resume().then(()=>{E('snd').style.display='none';tone(880,0,.2)});document.addEventListener('click',()=>ac().resume().then(()=>E('snd').style.display='none'))}
 document.body.classList.toggle('low',low);document.querySelectorAll('#scene,#hero .gem').forEach(v=>low?v.pauseAnimations():v.unpauseAnimations());
 document.body.classList.toggle('strip',s.showSponsors=='yes'&&s.sponsors.length>0&&['main','break'].includes(s.view));
 const sp=JSON.stringify(s.sponsors);if(E('track').dataset.k!==sp){E('track').dataset.k=sp;const half=s.sponsors.map(x=>`<span>${x.img?`<img data-id="${x.img}" alt="">`:''}${esc(x.name)}</span>`).join('').repeat(Math.ceil(8/(s.sponsors.length||1)));E('track').innerHTML=half+half}
 const who=id=>s.cands.find(c=>c.id===id),T=['Winner','1st Runner-up','2nd Runner-up'],face=c=>`<div class="ph"><img data-id="${c.img}" alt=""></div><h2>${esc(c.name)}</h2><p>No. ${esc(c.num)}, ${esc(c.year)}</p>`;
 let h='',key=s.view,party=false;
 if(s.view=='break')h=`<div class="big in"><h2>${esc(s.brk)}</h2></div>`;
 if(s.view=='award'){const a=s.awards[s.awardI],c=who(s.reveal[0]);key+=s.awardI+'|'+s.reveal;if(a&&c){h=`<div class="big late"><h3>${esc(a.t)}</h3>${face(c)}</div>`;party=true}}
 if(s.view=='place'){const list=s.cards.map(k=>[who(k.id),k.t]).filter(x=>x[0]),n=list.length;key+=s.gtitle+JSON.stringify(s.cards);party=s.party;
  const rows=n<=4?1:n<=12?2:3,cols=Math.ceil(n/rows)||1;
  if(n==1)h=`<div class="big late"><h3>${esc(s.gtitle)}</h3>${face(list[0][0])}</div>`;
  else if(n)h=`<div class="big in"><h2>${esc(s.gtitle)}</h2><div class="grp" style="--w:min(${80/cols}cqw,${38/rows}cqh);grid-template-columns:repeat(${cols},auto)">${list.map(([c,l])=>`<div><img data-id="${c.img}" alt=""><b>${esc(l)}</b><span>${esc(c.name)}</span></div>`).join('')}</div></div>`}
 if(s.view=='timer')h=`<div class="big in"><div class="clock" id="clk">${esc(s.tsec)}</div></div>`;
 if(party&&!low)for(let i=0;i<90;i++)h+=`<i class="f" style="left:${i*37%100}%;background:hsl(${i%2?45:i*29},90%,65%);animation-duration:${3+i%5}s;animation-delay:-${i%7}s"></i>`;
 if(s.timer!==tmId){tmId=s.timer;tmEnd=s.timer?Date.now()+s.tsec*1000:0;exHtml=''}
 if(h!==exHtml){exHtml=h;E('ov2').innerHTML=h;hydrate()}
 sndOn=s.sound=='yes';E('snd').style.display=(sndOn||s.view=='timer')&&AC?.state!='running'?'block':'none';
 if(key!==exKey){const first=exKey===null;exKey=key;clearTimeout(later);song?.pause();
  if(!first&&sndOn&&AC&&h&&(s.view=='place'||s.view=='award')){drum();applause(1.7);if(s.music&&party){song=new Audio(s.music);later=setTimeout(()=>song.play().catch(()=>{}),1600)}else fanfare(1.6)}}}

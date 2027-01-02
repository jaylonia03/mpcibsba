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
 document.body.classList.toggle('strip',s.showSponsors=='yes'&&s.sponsors.length>0&&['main','break','intro'].includes(s.view));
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
// background music (loop)
const bgm=new Audio();bgm.loop=true;let bgName='',bgOn=false;
function bgPlay(){const b=document.getElementById('snd');if(bgOn)bgm.play().then(()=>{if(AC?.state=='running')b.style.display='none'}).catch(()=>b.style.display='block')}
document.addEventListener('click',bgPlay);
const baseExtra=extra;
extra=s=>{baseExtra(s);
 if((s.bgm||'')!==bgName){bgName=s.bgm||'';bgm.src=bgName}
 const reveal=s.sound=='yes'?0:1,duck={place:reveal,award:reveal,timer:0,score:.35,card:.35}[s.view]??1;
 bgm.volume=(s.bgmVol??50)/100*duck;bgOn=s.bgmOn=='yes'&&!!bgName;
 if(!bgOn)bgm.pause();else if(bgm.paused)bgPlay()};
// styles, ranking options, opening intro
const many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const silh="url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 120' fill='%23f3cf72' opacity='.55'%3E%3Ccircle cx='50' cy='45' r='24'/%3E%3Cpath d='M8 120c0-55 84-55 84 0z'/%3E%3C/svg%3E\")";
document.head.insertAdjacentHTML('beforeend',`<style>
.pic img:not([src]),.ph img:not([src]),.grp img:not([src]),.row img:not([src]){background:#0006 ${silh} center bottom/80% no-repeat}
body.noscore .row h2:last-child,body.noscore .tb tr>*:nth-child(n+4){display:none}body.shuffle .row h2:first-child,body.shuffle .tb tr>*:first-child{display:none}body.shuffle[data-view=rank] .big>p::after{content:", in no particular order"}
#alt,#alt *{position:absolute}#alt{inset:0;overflow:hidden}#alt i{display:block;border-radius:50%}
.galaxy{background:radial-gradient(ellipse at 50% 60%,#1b1460,#020213 75%)}.aur{width:80cqw;height:45cqh;background:radial-gradient(closest-side,var(--k),#0000);animation:drift 9s ease-in-out infinite alternate}
.star{background:#fff;width:.35cqmin;height:.35cqmin;animation:tw 2.5s ease-in-out infinite}.shoot{width:14cqw;height:2px;background:linear-gradient(90deg,#0000,#fff);rotate:25deg;opacity:0;animation:shoot 5s linear infinite}
.deco{background:#0b0805}.sun{left:50%;top:50%;width:160cqmax;height:160cqmax;translate:-50% -50%;background:repeating-conic-gradient(#c9992e55 0 3deg,#0000 3deg 12deg);animation:spin 90s linear infinite}
.ring{left:50%;top:45%;translate:-50% -50%;border:2px solid #f3cf72;animation:ripple 8s linear infinite;opacity:0}
.curtain{background:radial-gradient(ellipse at 50% 70%,#5a2408,#120303 70%)}.drape{top:0;bottom:0;width:22cqw;background:repeating-linear-gradient(90deg,#3d0208,#a3101f 3cqw,#3d0208 6cqw);box-shadow:0 0 6cqw #000;transform-origin:top;animation:wave 5s ease-in-out infinite alternate}
.val{left:0;right:0;top:0;height:9cqh;background:repeating-radial-gradient(circle at 50% 0,#a3101f 0 3cqw,#4a030a 5cqw);border-bottom:3px solid #f3cf72}.spot{width:34cqw;height:34cqw;top:30cqh;background:radial-gradient(closest-side,#fff3c455,#0000);animation:pan 7s ease-in-out infinite alternate}
@keyframes drift{to{translate:25cqw 12cqh}}@keyframes shoot{0%{translate:0 0;opacity:0}5%{opacity:1}25%,100%{translate:40cqw 30cqh;opacity:0}}@keyframes ripple{0%{width:10cqmin;height:10cqmin;opacity:.9}100%{width:150cqmin;height:150cqmin;opacity:0}}@keyframes wave{to{scale:1.08 1}}@keyframes pan{to{translate:40cqw 0}}
body.low #alt *{animation:none}#alt .drape,#alt .val{border-radius:0}
#intro{position:fixed;inset:0;z-index:20;background:radial-gradient(#3a0d0d,#000 75%);overflow:hidden}#intro video{width:100%;height:100%;object-fit:cover}
.sc{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3cqh;opacity:0;animation:scn 3.4s both}.sc .crw{display:flex;gap:5cqw}.sc .crw>*{height:24cqh}.sc .crw svg{width:auto}
.sc .lg{height:26cqh;margin:0 3cqw}.sc .lg:not([src]){display:none}.sc .par{display:flex;gap:1.5cqw}.sc .par img{width:11cqw;height:16cqw;object-fit:cover;border:2px solid var(--c);border-radius:1cqw;animation:in .6s both}
.sc .gem{height:45cqh;width:auto}.sc h2{font:900 7cqh 'Cinzel',serif;color:var(--c)}.sc.end{animation:fin 1.5s both}
@keyframes scn{0%{opacity:0;scale:.75}18%,85%{opacity:1}100%{opacity:0;scale:1.2}}@keyframes fin{from{opacity:0;scale:1.5}to{opacity:1}}@keyframes bye{to{opacity:0;visibility:hidden}}
</style>`);
const STYLES={galaxy:()=>['#7b2ff788','#00c2ff66','#ff4fa355'].map((k,i)=>`<i class="aur" style="--k:${k};left:${i*25-15}cqw;top:${i*22}cqh;animation-delay:-${i*3}s"></i>`).join('')+many(140,i=>`<i class="star" style="left:${i*47%100}%;top:${i*i*7%100}%;animation-delay:-${i%25/10}s"></i>`)+many(3,i=>`<i class="shoot" style="left:${10+i*30}%;top:${8+i*11}%;animation-delay:-${i*1.7}s"></i>`),
deco:()=>'<i class="sun"></i>'+many(4,i=>`<i class="ring" style="animation-delay:-${i*2}s"></i>`),
curtain:()=>'<i class="spot" style="left:8cqw"></i><i class="spot" style="right:8cqw;animation-direction:alternate-reverse"></i><i class="drape" style="left:-5cqw"></i><i class="drape" style="right:-5cqw;animation-delay:-2s"></i><i class="val"></i>'};
let introId=null,styleNow;
const prevExtra=extra;
extra=s=>{prevExtra(s);
 const $id=i=>document.getElementById(i),st=STYLES[s.style]?s.style:'wings';
 if(!$id('alt'))$id('scene').insertAdjacentHTML('afterend','<div id="alt"></div>');
 if(st!==styleNow){styleNow=st;$id('alt').className=st;$id('alt').innerHTML=STYLES[st]?.()||''}
 const custom=s.bg||s.bgImg;$id('alt').style.display=st=='wings'||custom?'none':'';$id('scene').style.visibility=st=='wings'&&!custom?'':'hidden';
 document.body.classList.toggle('noscore',s.hideScore=='yes');document.body.classList.toggle('shuffle',s.shuffle=='yes');
 const hs=t=>[...t+s.seed].reduce((a,c)=>(a*33^c.charCodeAt(0))>>>0,5381);
 for(const items of [[...document.querySelectorAll('.list .row')],[...document.querySelectorAll('#ov .tb tr')].slice(1)]){if(!items.length)continue;
  items.forEach((e,i)=>e.dataset.o??=i);const name=e=>(e.cells?e.cells[2]:e.querySelector('b')).textContent,box=items[0].parentNode;
  items.sort((a,b)=>s.shuffle=='yes'?hs(name(a))-hs(name(b)):a.dataset.o-b.dataset.o).forEach(e=>box.appendChild(e))}
 const first=introId===null,id=s.intro||0;
 if(s.view!='intro')$id('intro')?.remove();
 else if(!first&&id!==introId){$id('intro')?.remove();playIntro(s)}
 introId=id};
// international look, cinematic intro, dagdag na themes
const globe=()=>`<svg class="globe" viewBox="-105 -105 210 210" fill="none" stroke="#f3cf72" stroke-width=".7"><circle r="100"/>${many(4,i=>`<ellipse rx="100" ry="100"><animate attributeName="rx" values="100;0;100" dur="10s" begin="-${i*2.5}s" repeatCount="indefinite"/></ellipse>`)}${[-60,-30,0,30,60].map(y=>{const x=Math.sqrt(1e4-y*y);return`<path d="M${-x} ${y}H${x}"/>`}).join('')}</svg>`;
function playIntro(s){
 const o=document.createElement('div');o.id='intro';document.body.appendChild(o);
 if(s.introVid){const v=document.createElement('video');v.src=s.introVid;v.autoplay=v.playsInline=true;o.appendChild(v);v.onended=v.onerror=()=>o.remove();v.play().catch(()=>{v.muted=true;v.play().catch(()=>o.remove())});return}
 const sc=(d,h,c='',len=3.8)=>`<div class="sc ${c}" style="animation-delay:${d}s;animation-duration:${c?1.4:len}s">${h}</div>`,img=i=>`<img class="lg" data-id="${i}" alt="">`;
 o.innerHTML=many(2,i=>`<i class="beam2" style="left:${i?70:10}%;animation-delay:-${i*3}s"></i>`)+many(60,i=>`<i class="dust" style="left:${i*37%100}%;animation-duration:${5+i%6}s;animation-delay:-${i%9}s"></i>`)
 +sc(0,`<div>${img(s.schoolLogo)}${img(s.collegeLogo)}</div><i class="streak"></i><h4>${esc(s.presents??'PROUDLY PRESENTS')}</h4>`)
 +sc(3.5,`${globe()}<div class="words">${[s.w1??'Beauty',s.w2??'Intelligence',s.w3??'Confidence'].map((w,i)=>`<h2 style="animation-delay:${3.9+i*.8}s">${esc(w)}</h2>`).join('')}</div>`)
 +sc(7.2,`<i class="rays2"></i><div class="crw">${document.getElementById('crowns').innerHTML}</div><h2>${esc(s.crownText??'THE CROWN AWAITS')}</h2>`)
 +sc(10.8,`${many(70,i=>`<i class="bst" style="--a:${i*5.15}deg;--d:${25+i*13%35}cqmax"></i>`)}${document.querySelector('#hero .gem').outerHTML}<h1 class="lts">${[...s.title].map((ch,i)=>`<span style="animation-delay:${11.2+i*.05}s">${esc(ch)}</span>`).join('')}</h1><h4>${esc(s.sub)}</h4>`,'end')
 +'<i class="flash"></i><i class="cine"></i><i class="cine b"></i>';
 o.style.animation='bye 1.2s 15.6s forwards';hydrate();setTimeout(()=>o.remove(),17000);
 if(s.sound=='yes'&&AC){[0,3.5,7.2,10.8].forEach(t=>tone(55,t,1.8,'sine',.5));fanfare(10.9);applause(11.6);setTimeout(()=>o.isConnected&&drum(),9200)}}
document.head.insertAdjacentHTML('beforeend',`<link href="https://fonts.googleapis.com/css2?family=Bodoni+Moda:wght@700;900&family=Jost:wght@500;700&display=swap" rel="stylesheet"><style>
body{font-family:'Jost',sans-serif;font-weight:500}h2,h3,.seg,.nm b,.av strong,.js strong,.tb th,.grp b,.clock{font-family:'Bodoni Moda',serif!important}
h1{font-family:'Bodoni Moda',serif;text-transform:uppercase;letter-spacing:.05em;font-size:calc(min(4.6cqw,8cqh)*var(--zt,1))}
#sub{font:500 calc(2.6cqh*var(--zt,1)) 'Jost',sans-serif;letter-spacing:.5em;text-transform:uppercase}
#mainseg{border-width:1px 0;border-radius:0;background:linear-gradient(90deg,#0000,#000b,#0000);letter-spacing:.3em;text-transform:uppercase}
body::after{content:"";position:fixed;inset:1.3cqmin;border:1px solid #f3cf7266;pointer-events:none;z-index:8}
.seg{display:inline-block;padding:.5cqh 5cqw;background:linear-gradient(90deg,#0000,#000d 20% 80%,#0000);letter-spacing:.35em;text-transform:uppercase;font-size:1.4cqw}
.bar{background:linear-gradient(#07070fec,#17172cec) padding-box,linear-gradient(110deg,#8a5a12,#fff1b8,#b8862a,#fff1b8,#8a5a12) border-box}
.nm{border-bottom:1px solid #f3cf7255;padding-bottom:.4cqh}.nm b{letter-spacing:.07em}.nm span{color:#f6d57e;letter-spacing:.2em;text-transform:uppercase;font-size:1cqw}
.js>div+div{border-left:1px solid #f3cf7233}.av{background:linear-gradient(150deg,#fff3bd,#d9a93c 55%,#a8741c);color:#1c1002;letter-spacing:.2em;text-transform:uppercase}.av strong{color:#1c1002;letter-spacing:0}
.wrap.in .js>div{animation:in .5s both}${many(12,i=>`.wrap.in .js>div:nth-child(${i+1}){animation-delay:${.3+i*.09}s}`)}
.big h2,.big h3{text-transform:uppercase;letter-spacing:.08em}.big h3{font-size:min(6cqh,4.5cqw)}.big h3::after{content:"";display:block;height:2px;margin-top:1cqh;background:linear-gradient(90deg,#0000,var(--c),#0000)}
.big .ph{box-shadow:0 0 0 .5cqh #07070f,0 0 0 .8cqh var(--c),0 0 10cqh var(--c)}.row{background:linear-gradient(90deg,#07070fee,#17172caa)}
.sc h4{font:500 3cqh 'Jost',sans-serif;letter-spacing:.6em;color:#ffeab0;margin:0}.words{position:absolute;display:flex;gap:4cqw}.words h2{animation:in .8s both}.sc .globe{height:80cqh;opacity:.35}
.sc .crw>*{animation:drop 1.4s 7.4s cubic-bezier(.2,1.4,.4,1) both}.rays2{position:absolute;width:150cqmax;height:150cqmax;background:repeating-conic-gradient(#f3cf7222 0 3deg,#0000 3deg 15deg);-webkit-mask:radial-gradient(#000,#0000 60%);animation:spin 30s linear infinite}
.streak{width:60cqw;height:2px;background:linear-gradient(90deg,#0000,#fff,#0000);animation:grow 1.5s .5s both}
.lts{background:none!important;animation:none!important;color:#f6d57e}.lts span{display:inline-block;white-space:pre;animation:in .6s both}
.bst{position:absolute;left:50%;top:38%;width:1cqmin;height:1cqmin;border-radius:50%;background:#ffe9a8;box-shadow:0 0 1.5cqmin #ffd35a;opacity:0;animation:burst 2.6s 11s ease-out}
.flash{position:absolute;inset:0;background:#fff;opacity:0;animation:flash .9s 10.6s}.cine{position:absolute;left:0;right:0;top:0;height:9cqh;background:#000;animation:open 1s 10.8s forwards}.cine.b{top:auto;bottom:0}
.beam2{position:absolute;top:-10%;width:18cqw;height:120%;background:linear-gradient(#fff3c433,#0000);clip-path:polygon(45% 0,55% 0,100% 100%,0 100%);transform-origin:top;animation:beam 5s ease-in-out infinite alternate}
.dust{position:absolute;bottom:-2%;width:.5cqmin;height:.5cqmin;border-radius:50%;background:#f3cf72;animation:up linear infinite}
@keyframes drop{from{translate:0 -60cqh;opacity:0}}@keyframes grow{from{scale:0 1}}@keyframes burst{0%{opacity:1;transform:rotate(var(--a)) translateX(0)}100%{opacity:0;transform:rotate(var(--a)) translateX(var(--d))}}@keyframes flash{40%{opacity:.9}}@keyframes open{to{height:0}}
#alt.world{background:radial-gradient(#0c2a66,#020617 75%)}.world .globe{left:50%;top:45%;height:105cqh;translate:-50% -50%;opacity:.3}.world .globe *{position:static}
#alt.runway{background:radial-gradient(ellipse at 50% 35%,#3b1d5c,#050208 70%)}.floor{left:10%;right:10%;bottom:0;height:60cqh;background:linear-gradient(#0000 80%,#f3cf72aa 80% 86%,#0000 86%) 0 0/100% 12cqh,#1a1024;clip-path:polygon(38% 0,62% 0,100% 100%,0 100%);animation:run 1.6s linear infinite}
.bulb{width:1.4cqmin;height:1.4cqmin;background:#fff3c4;box-shadow:0 0 2cqmin #ffd35a;animation:tw 1.6s infinite}
#alt.petals{background:radial-gradient(ellipse at 50% 40%,#a23b6b,#2a0716 75%)}#alt .petal{top:-6cqh;width:2.2cqmin;height:1.4cqmin;background:#ffc1d6;border-radius:80% 0;animation:fall linear infinite}
#alt.aurora{background:linear-gradient(#020b1c,#04232a)}.band{top:-15%;width:28cqw;height:95%;background:radial-gradient(closest-side,var(--k),#0000);animation:sway2 7s ease-in-out infinite alternate}
@keyframes run{to{background-position:0 12cqh}}@keyframes sway2{from{transform:skewX(-22deg)}to{transform:skewX(22deg) translateX(10cqw)}}
</style>`);
STYLES.world=()=>globe()+many(90,i=>`<i class="star" style="left:${i*47%100}%;top:${i*i*7%100}%;animation-delay:-${i%25/10}s"></i>`);
STYLES.runway=()=>'<i class="floor" style="border-radius:0"></i>'+many(20,i=>{const n=i%10;return`<i class="bulb" style="${i<10?'left':'right'}:${40-n*4}%;bottom:${56-n*6}cqh;animation-delay:-${n*.16}s"></i>`});
STYLES.petals=()=>many(45,i=>`<i class="petal" style="left:${i*41%100}%;animation-duration:${6+i%7}s;animation-delay:-${i%13}s"></i>`);
STYLES.aurora=()=>['#2bffb077','#00b3ff66','#9b5cff66','#2bffd555','#ff6ad544'].map((k,i)=>`<i class="band" style="--k:${k};left:${i*19-5}cqw;animation-delay:-${i*2}s"></i>`).join('');
// pagpili ng font bawat parte
const FONTS={fTitle:'Cinzel Decorative',fSub:'Jost',fSeg:'Bodoni Moda',fHead:'Bodoni Moda',fNum:'Bodoni Moda',fBody:'Jost',fIntro:'Bodoni Moda'};
document.head.insertAdjacentHTML('beforeend',`<link href="https://fonts.googleapis.com/css2?family=Cinzel+Decorative:wght@700;900&family=Cinzel:wght@700;900&family=Playfair+Display:wght@700;900&family=Cormorant+Garamond:wght@700&family=Marcellus&family=Great+Vibes&family=Montserrat:wght@500;800&family=Poppins:wght@500;700&display=swap" rel="stylesheet"><style>
h1{font-family:var(--fTitle)!important;text-transform:none;letter-spacing:0;font-size:calc(min(5.4cqw,9cqh)*var(--zt,1));line-height:1.25;max-width:94cqw}
#sub{font-family:var(--fSub)!important;text-shadow:0 0 .6cqh #000,0 .2cqh 1cqh #000,0 0 3cqh #000}#mainseg,.seg{font-family:var(--fSeg)!important}h2,h3,.nm b,.grp b,.tb th{font-family:var(--fHead)!important}
.js strong,.av strong,.clock,.row h2,.tb td{font-family:var(--fNum)!important}body{font-family:var(--fBody)!important}#intro h2,#intro h4{font-family:var(--fIntro)!important}
.words{flex-wrap:wrap;justify-content:center;width:92cqw}h1.lts{max-width:94cqw}
</style>`);
const fontExtra=extra;
extra=s=>{for(const k in FONTS)document.body.style.setProperty('--'+k,`'${s[k]||FONTS[k]}'`);fontExtra(s)};
// full screen button at mas magaan na sponsor strip
document.head.insertAdjacentHTML('beforeend',`<style>
#fsb{position:fixed;right:2cqw;top:2cqh;z-index:30;padding:10px 18px;border:0;border-radius:10px;background:#f6d27a;color:#1c1002;font:700 16px system-ui,sans-serif;cursor:pointer;transition:opacity .4s}
#fsb.off{opacity:0;pointer-events:none}html.idle,html.idle *{cursor:none}
#strip{transform:translateZ(0);contain:strict}#scene{will-change:transform}#scene circle.tw:nth-of-type(2n){animation:none}
#track{will-change:transform;animation-name:mq3}@keyframes mq3{from{transform:translate3d(0,0,0)}to{transform:translate3d(-50%,0,0)}}
</style>`);
const fsb=document.createElement('button');fsb.id='fsb';fsb.textContent='⛶ Full screen';document.body.appendChild(fsb);
fsb.onclick=()=>document.documentElement.requestFullscreen?.().catch(()=>{});
let idleT;const wake=()=>{document.documentElement.classList.remove('idle');fsb.classList.toggle('off',!!document.fullscreenElement);clearTimeout(idleT);idleT=setTimeout(()=>{fsb.classList.add('off');document.documentElement.classList.add('idle')},3000)};
['mousemove','pointerdown','fullscreenchange'].forEach(e=>document.addEventListener(e,wake));wake();
let spKey='';const stripExtra=extra;
extra=s=>{stripExtra(s);const k=JSON.stringify(s.sponsors);
 if(k!==spKey&&document.body.classList.contains('strip')){spKey=k;setTimeout(()=>{const t=document.getElementById('track');t.style.animationDuration=Math.max(15,t.scrollWidth/2/(innerWidth*.05))+'s'},700)}};
// color sa lahat ng style ('auto' = original na kulay ng style)
const T='body:not([data-theme=auto])',mix=(c,p,w='transparent')=>`color-mix(in srgb,var(${c}) ${p}%,${w})`;
document.head.insertAdjacentHTML('beforeend',`<style>
${T} #alt:is(.galaxy,.world,.runway,.petals,.aurora,.curtain){background:radial-gradient(ellipse at 50% 45%,var(--b),var(--a) 75%)}
${T} .aur,${T} .band{--k:${mix('--b',80)}!important}${T} .aur:nth-of-type(2),${T} .band:nth-of-type(even){--k:${mix('--c',40)}!important}
${T} #alt .petal{background:${mix('--b',35,'white')}}
${T} #alt .drape{background:repeating-linear-gradient(90deg,var(--a),var(--b) 3cqw,var(--a) 6cqw)}${T} #alt .val{background:repeating-radial-gradient(circle at 50% 0,var(--b) 0 3cqw,var(--a) 5cqw);border-color:var(--c)}
${T} #alt.deco{background:var(--a)}${T} .sun{background:repeating-conic-gradient(${mix('--b',80)} 0 3deg,#0000 3deg 12deg)}${T} .ring{border-color:var(--c)}
${T} .floor{background-color:var(--a)}
${T} #intro{background:radial-gradient(var(--b),var(--a) 45%,#000)}
</style>`);

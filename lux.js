// Luxury background, diamond, crowns at resize
document.head.insertAdjacentHTML('beforeend',`<style>
body{--a:#160303;--b:#7d120c;--c:#f3cf72;font-family:'Cormorant Garamond',serif;font-weight:700}
body[data-theme=royal]{--a:#160303;--b:#7d120c}body[data-theme=ruby]{--a:#1c0210;--b:#8f0f4a}
#rays{display:none}#scene{position:fixed;inset:0;width:100%;height:100%}#bg img{animation:zoom 18s ease-in-out infinite alternate}
h1{font-family:'Cinzel Decorative',serif;font-size:calc(min(5.4cqw,9cqh)*var(--zt,1));background:linear-gradient(100deg,#a8741c 20%,#fff6c9 40%,#d9a83c 55%,#fff0b0 75%,#a8741c);background-size:200%;-webkit-background-clip:text;background-clip:text;color:transparent;text-shadow:none;filter:drop-shadow(0 .4cqh .6cqh #000);animation:shine 5s linear infinite}
#sub{font:400 calc(5cqh*var(--zt,1)) 'Great Vibes',cursive;color:#ffeab0;text-shadow:0 0 2cqh #000}
#hero{padding-top:var(--y,0)}#hero svg{width:auto;filter:drop-shadow(0 0 2cqh var(--c))}
#hero .gem{height:calc(38cqh*var(--zd,1))}#crowns{display:flex;gap:4cqw;align-items:flex-end;justify-content:center}
#crowns>*{height:calc(13cqh*var(--zc,1));animation:float 3s ease-in-out infinite alternate}#hero #crowns svg{filter:drop-shadow(0 .6cqh .6cqh #000) drop-shadow(0 0 1.5cqh #f3cf72aa)}
body[data-view=score] #hero{translate:0 -15cqh;scale:.68}.logo{height:calc(15cqh*var(--zl,1))}
.wrap{scale:var(--zb,1);transform-origin:50% 100%}.seg,.big h2,.big h3,.nm b,.av strong,.js strong{font-family:'Cinzel',serif}
.bar{border:2px solid transparent;border-radius:1.2cqw;background:linear-gradient(#1b0c0cee,#3a1c14ee) padding-box,linear-gradient(110deg,#8a5a12,#fff1b8,#b8862a,#fff1b8,#8a5a12) border-box;box-shadow:0 1cqh 4cqh #000c,0 0 3cqh #f3cf7255}
.pic,.big .ph,.av{border-radius:.9cqw}.js img{border-radius:50%;border:1px solid var(--c)}.row{border-radius:.9cqw;width:auto;gap:1.2cqw}.big{padding:0 4cqw}
.list{display:grid;gap:1cqh 1cqw;grid-auto-flow:column;width:92cqw}.row img{width:calc(var(--h)*.8);height:calc(var(--h)*.8)}.row{height:var(--h);font-size:calc(var(--h)*.25)}.row h2{font-size:calc(var(--h)*.4)}
.tw{animation:tw 2.5s ease-in-out infinite}.flow{stroke-dasharray:40 14;animation:flow 2s linear infinite}.sway{transform-origin:600px 470px;animation:sway 6s ease-in-out infinite alternate}
@keyframes tw{50%{opacity:.1}}@keyframes flow{to{stroke-dashoffset:-54}}@keyframes sway{from{transform:scaleY(.96)}to{transform:scaleY(1.04)}}@keyframes shine{to{background-position:200%}}@keyframes zoom{to{scale:1.08}}
html{height:100%;display:grid;place-items:center;background:#000;overflow:hidden}body{position:relative;container-type:size;contain:layout paint;width:100vw;height:100vh}
#mainseg{margin-top:1.5cqh;padding:.6cqh 3cqw;border:2px solid var(--c);border-radius:1cqh;background:#0008;color:#ffeab0;font:700 calc(3.6cqh*var(--zt,1)) 'Cinzel',serif}body[data-view=score] #mainseg{display:none!important}
.rib{stroke-dasharray:200 30;animation:rib 4s linear infinite}.beam{animation:beam ease-in-out infinite alternate}.boom{opacity:0;animation:boom 4.2s ease-out infinite}.gem{overflow:visible}
@keyframes rib{to{stroke-dashoffset:-230}}@keyframes beam{from{rotate:-20deg}to{rotate:20deg}}@keyframes boom{0%{scale:.1;opacity:0}15%{opacity:1}70%,100%{scale:1.5;opacity:0}}
body[data-view=tally] #hero{opacity:0}.tb{width:94cqw;border-collapse:collapse;background:#0009;border:2px solid var(--c)}.tb td,.tb th{padding:.3em .6em;border-bottom:1px solid #f3cf7255}.tb th{color:var(--c);font-family:'Cinzel',serif}
</style>`);
const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const grad=(id,c)=>`<linearGradient id="${id}" x2="1" y2="1">${c.map((x,i)=>`<stop offset="${i/(c.length-1)}" stop-color="${x}"/>`).join('')}</linearGradient>`;
const wing=`<g class="sway"><path fill="url(#gold)" opacity=".75" d="M0 30C90 310 230 420 440 468L0 590Z"/>${seq(14,i=>`<path class="rib" fill="none" stroke="#fff3c4" stroke-width="1.6" d="M0 ${40+i*37}C${70+i*9} ${260+i*22} ${220+i*5} ${420+i*6} 440 468"/>`)}</g>`;
document.getElementById('bg').insertAdjacentHTML('afterend',`<svg id="scene" viewBox="0 0 1200 600" preserveAspectRatio="none"><defs>${grad('gold',['#fff4bd','#c8912c','#7a4c0c','#f6d372','#8a5a12'])}${grad('plat',['#fff','#8d97a8','#f4f7ff','#5d6678','#e8ecf5'])}
<radialGradient id="glow"><stop stop-color="#fff"/><stop offset=".25" stop-color="#ffd35a" stop-opacity=".85"/><stop offset="1" stop-color="#ff9a00" stop-opacity="0"/></radialGradient><filter id="soft"><feGaussianBlur stdDeviation="16"/></filter></defs>
<g opacity=".3" fill="none" style="stroke:var(--b)" stroke-width="55"><path class="sway" d="M700 330C900 260 800 60 1150 20"/><path class="sway" style="animation-delay:-3s" d="M180 40C420 90 250 250 480 330"/></g>
${seq(46,i=>`<path class="flow" stroke="url(#gold)" stroke-width="2" fill="none" d="M600 460L${-500+i*49} 620"/>`)}
${wing}<g transform="matrix(-1 0 0 1 1200 0)">${wing}</g>
<ellipse class="tw" cx="600" cy="462" rx="330" ry="75" fill="url(#glow)"/><ellipse class="tw" cx="690" cy="160" rx="150" ry="5" fill="url(#glow)"/>
${seq(170,i=>`<circle class="tw" cx="${(i*197)%1200}" cy="${(i*i*13)%(i%3?150:470)}" r="${1+i%3*.8}" fill="#ffdf85" style="animation-delay:-${i%25/10}s"/>`)}</svg>`);
// diamond spire na may dalawang singsing
const face=(d,i)=>`<path d="${d}" fill="url(#plat)" stroke="#fff" stroke-width=".6"><animate attributeName="opacity" values="1;.45;1" dur="3s" begin="-${i*.5}s" repeatCount="indefinite"/></path>`;
const ring=(r,col)=>`<g transform="rotate(${r} 100 140)"><ellipse cx="100" cy="140" rx="88" ry="20" fill="none" stroke="url(#${col})" stroke-width="5"/><ellipse class="flow" cx="100" cy="140" rx="88" ry="20" fill="none" stroke="#fff" stroke-width="2" style="stroke-dasharray:14 40"/></g>`;
document.querySelector('#hero svg').outerHTML=`<div id="crowns"></div><svg class="gem" viewBox="0 0 200 250">${ring(14,'gold')}
${['M100 0L96 92 72 134 100 120Z','M100 0L104 92 128 134 100 120Z','M72 134L100 120 100 172Z','M128 134L100 120 100 172Z','M72 134L55 140 100 172Z','M128 134L145 140 100 172Z','M55 140L100 172 100 248Z','M145 140L100 172 100 248Z'].map(face).join('')}
${ring(-14,'plat')}<path class="tw" fill="#fff" d="M100 104l4 12 12 4-12 4-4 12-4-12-12-4 12-4Z"/></svg>`;
document.getElementById('scene').insertAdjacentHTML('beforeend',`<linearGradient id="beam" x2="0" y2="1"><stop stop-color="#fff3c4" stop-opacity=".4"/><stop offset="1" stop-color="#fff3c4" stop-opacity="0"/></linearGradient>${[80,330,870,1120].map((x,i)=>`<path class="beam" fill="url(#beam)" style="transform-origin:${x}px -20px;animation-duration:${5+i}s;animation-delay:-${i*2}s" d="M${x} -20L${x-80} 560H${x+80}Z"/>`).join('')}${[[170,130],[1040,110],[340,70],[880,210],[240,270],[970,300]].map(([x,y],i)=>`<g class="boom" style="transform-origin:${x}px ${y}px;animation-delay:-${i*.7}s" stroke="#ffe28a" stroke-width="2.5" stroke-linecap="round">${seq(16,j=>`<path d="M${x} ${y-28}v-20" transform="rotate(${j*22.5} ${x} ${y})"/>`)}</g>`).join('')}`);
const gem=document.querySelector('#hero .gem');
gem.insertAdjacentHTML('afterbegin',`<g stroke="#ffe9a8" opacity=".3">${seq(24,i=>`<path d="M100 ${i%2?40:5}V90" transform="rotate(${i*15} 100 140)"/>`)}<animateTransform attributeName="transform" type="rotate" from="0 100 140" to="360 100 140" dur="40s" repeatCount="indefinite"/></g>`);
gem.insertAdjacentHTML('beforeend',[14,-14].map((r,i)=>`<g transform="rotate(${r} 100 140)"><circle r="4" fill="#fff"><animateMotion dur="${4+i*2}s" repeatCount="indefinite" path="M12 140a88 20 0 1 0 176 0a88 20 0 1 0-176 0"/></circle></g>`).join(''));
// korona
const jewel=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="#fff3c4" stroke-width="2"/><circle class="tw" cx="${x-r/3}" cy="${y-r/3}" r="${r/3}" fill="#fff"/>`;
const band=m=>`<path fill="url(#${m})" stroke="#fff3c4" d="M24 112Q100 132 176 112L172 138Q100 158 28 138Z"/>`;
const CROWN={
female:`${band('plat')}<path fill="url(#plat)" stroke="#fff" fill-rule="evenodd" d="M24 114Q28 70 40 58Q50 92 66 86Q74 40 100 10Q126 40 134 86Q150 92 160 58Q172 70 176 114Q100 134 24 114ZM100 40Q80 75 100 108Q120 75 100 40ZM50 82Q40 100 55 111Q66 100 50 82ZM150 82Q160 100 145 111Q134 100 150 82Z"/>${jewel(100,12,8,'#fff')}${jewel(40,58,6,'#fff')}${jewel(160,58,6,'#fff')}${jewel(100,75,11,'#e8488a')}${seq(9,i=>jewel(40+i*15,127+Math.sin(i/8*Math.PI)*10,5,i%2?'#fff':'#e8488a'))}`,
male:`<path fill="#7d0b22" d="M45 115C30 45 80 30 100 45C120 30 170 45 155 115Z"/><path fill="none" stroke="url(#gold)" stroke-width="10" d="M40 115C12 35 85 25 100 45C115 25 188 35 160 115M100 45V115"/><path fill="url(#gold)" stroke="#fff3c4" d="M28 116L40 80 66 104 100 66 134 104 160 80 172 116Q100 136 28 116Z"/>${band('gold')}${jewel(100,28,13,'#f3c34a')}<path fill="url(#gold)" d="M97 0h6v18h-6zM90 5h20v6h-20z"/>${jewel(100,96,10,'#1846b8')}${seq(7,i=>jewel(46+i*18,128+Math.sin(i/6*Math.PI)*10,6,i%2?'#1846b8':'#c4102f'))}`,
lgbt:`<path fill="url(#gold)" stroke="#fff3c4" d="M28 116L18 42 60 82 68 24 100 70 132 24 140 82 182 42 172 116Q100 136 28 116Z"/>${band('gold')}${[[18,42],[68,24],[100,70],[132,24],[182,42]].map((p,i)=>jewel(...p,9,['#e4032e','#ff8c00','#ffed00','#00a33b','#2468d8'][i])).join('')}${seq(6,i=>jewel(50+i*20,128+Math.sin(i/5*Math.PI)*10,7,['#e4032e','#ff8c00','#ffed00','#00a33b','#2468d8','#8a2bc2'][i]))}`};
let crownKey;
function lux(s){
 let seg=document.getElementById('mainseg');if(!seg){document.getElementById('sub').insertAdjacentHTML('afterend','<p id="mainseg"></p>');seg=document.getElementById('mainseg')}
 seg.textContent=s.segment;seg.style.display=s.showSeg=='no'||!s.segment?'none':'';
 const z=(s.zs||100)/100,[w,h]=s.ratio=='custom'?[+s.cw||16,+s.ch||9]:String(s.ratio).split('/').map(Number),r=w/h;
 document.body.style.width=r?`calc(min(100vw, 100vh * ${r}) * ${z})`:100*z+'vw';
 document.body.style.height=r?`calc(min(100vw / ${r}, 100vh) * ${z})`:100*z+'vh';
 for(const k of ['zc','zd','zt','zl','zb'])document.body.style.setProperty('--'+k,(s[k]||100)/100);
 document.body.style.setProperty('--y',(s.y||0)+'cqh');
 document.getElementById('scene').style.visibility=s.bg||s.bgImg?'hidden':'';
 const k=JSON.stringify(s.crowns);if(k!==crownKey){crownKey=k;document.getElementById('crowns').innerHTML=s.crowns.map(c=>c.img?`<img data-id="${c.img}" alt="">`:`<svg viewBox="0 -2 200 162">${CROWN[c.type]}</svg>`).join('');hydrate()}}

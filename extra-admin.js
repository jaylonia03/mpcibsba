Object.assign(names,{award:'Special award',timer:'Timer',break:'Intermission',place:'Winner / Runner-up'});
const pcat=()=>s.cats.includes(s.pcat)?s.pcat:s.cats[0];
const ord=i=>i+(i%100>10&&i%100<14?'th':['th','st','nd','rd'][i%10]||'th'),PT=i=>i?ord(i)+' Runner-up':'Winner';
const ranked=cat=>tally({...s,tallyCat:cat,tallyN:0,tallyOff:[],tallySort:'rank'}).rows.filter(x=>x.t!=null);
const topIds=cat=>{const m=(s.picks[cat]||[]).slice(0,s.nr+1),r=ranked(cat).map(x=>x.c.id).filter(id=>!m.includes(id));return Array.from({length:s.nr+1},(_,i)=>m[i]||r.shift()||'')};
const tied=cat=>{const t=ranked(cat).map(x=>x.t.toFixed(2));return t.slice(0,s.nr+1).some((v,i)=>v===t[i+1])};
const person=c=>[c.id,`#${c.num} ${c.name} (${c.cat})`];
function winnerOf(a){if(!a.c.startsWith('auto|'))return a.c;const[,g,cat]=a.c.split('|'),l=s.cands.filter(c=>c.cat===cat).map(c=>[c.id,avg({...s,segment:g},c.id)]).filter(x=>x[1]!=null).sort((x,y)=>y[1]-x[1]);return l[1]&&l[0][1].toFixed(2)===l[1][1].toFixed(2)?'':l[0]?.[0]}
pages.Show=()=>{const cat=pcat(),ids=topIds(cat),list=s.cands.filter(c=>c.cat===cat),ties=s.cats.filter(tied),awards=[['','Pumili ng winner'],...s.segments.flatMap(g=>s.cats.map(c=>[`auto|${g.n}|${c}`,`Auto: highest sa ${g.n} (${c})`])),...s.cands.map(person)];
return card('Winner at runner-up',field('Category',sel('data-k="pcat"',s.cats,cat))+(ties.length?`<p>⚠ May tabla sa: ${esc(ties.join(', '))}. Piliin manually ayon sa tie-breaker.</p>`:'')+ids.map((id,i)=>{const m=s.picks[cat]?.[i],a=list.find(c=>c.id===id);return `<hr>${field(PT(i),sel(`data-x="pick" data-i="${i}"`,[['',`Auto: ${!m&&a?a.name:'ayon sa overall'}`],...list.map(person)],m||''))}<div class="row">${btn(`data-x="place" data-m="one" data-i="${i}"`,'▶ '+esc(cat))}${btn(`data-x="place" data-m="cats" data-i="${i}"`,'▶ Lahat ng category')}${i?btn(`data-x="delru" data-i="${i}"`,'✕'):''}</div>`}).join('')+`<hr><div class="grid">${btn('data-x="addru"','+ Add runner-up')}${btn('data-x="place" data-m="runners"','▶ Lahat ng runner-up')}${btn('data-x="place" data-m="all"','▶ Lahat ng placements')}</div>`)
+card('Special awards',s.awards.map((a,i)=>`<div data-list="awards" data-i="${i}">${inp('data-f="t"',a.t,'Award name')}<div class="row">${sel('data-f="c"',awards,a.c)}${btn('data-do="del"','✕')}</div>${btn(`data-x="award" data-i="${i}"`,'▶ Ipakita')}<hr></div>`).join('')+btn('data-x="addaw"','+ Add award'))
+card('Q&A countdown',field('Seconds',inp('data-k="tsec" type="number" min="5"',s.tsec))+`<p><small>Para tumunog, i-tap nang isang beses ang big screen.</small></p><div class="grid">${btn('data-x="tshow"','Ipakita ang timer')}${btn('data-x="tstart"','▶ Start',1)}${btn('data-x="treset"','Reset')}</div>`)
+card('Intermission',field('Text',inp('data-k="brk"',s.brk))+`<p>${btn('data-view="break"','▶ Ipakita')}</p>`)};
pages.Extras=()=>card('Sponsors (strip sa main screen)',field('Strip',sel('data-k="showSponsors"',[['yes','Show'],['no','Hide']],s.showSponsors))+s.sponsors.map((x,i)=>`<div class="row" data-list="sponsors" data-i="${i}">${thumb(x.img)}${inp('data-f="name"',x.name,'Name')}${file('data-f="img"')}${btn('data-do="del"','✕')}</div>`).join('')+btn('data-x="addsp"','+ Add sponsor'))
+card('Sound',field('Music at sound effects',sel('data-k="sound"',[['no','Off'],['yes','On']],s.sound))+field('Sariling winner music (pangalan ng file)',inp('data-k="music"',s.music,'winner.mp3'))+'<p><small>Pag On, i-tap ang sound button sa big screen nang isang beses.</small></p>')
+card('Performance',field('Low performance mode',sel('data-k="low"',[['no','Off'],['yes','On (para sa mabagal na laptop)']],s.low)));
$('app').addEventListener('click',e=>{const b=e.target.closest('button[data-x]');if(!b)return;const{x,p,i}=b.dataset;
 if((x=='place'||x=='award')&&!b.dataset.ok){b.dataset.ok=1;b.textContent='Sigurado? Tap ulit';return}
 if(x=='place'){const cat=pcat(),m=b.dataset.m,n=+i;let cards,title;
  if(m=='one'){title=`${cat} ${PT(n)}`;cards=[{id:topIds(cat)[n],t:PT(n)}]}
  else if(m=='cats'){title=n?`${ord(n)} Runners-up`:'Our Winners';cards=s.cats.map(c=>({id:topIds(c)[n],t:c}))}
  else{title=`${cat} ${m=='runners'?'Runners-up':'Winners'}`;cards=topIds(cat).map((id,j)=>({id,t:PT(j)})).slice(m=='runners'?1:0)}
  cards=cards.filter(c=>c.id);if(!cards.length)return st('Wala pang score o napili.');Object.assign(s,{cards,gtitle:title,party:m=='all'||(m!='runners'&&n===0),view:'place'})}
 else if(x=='addru')s.nr++;
 else if(x=='delru'){Object.values(s.picks).forEach(a=>a.splice(+i,1));s.nr--}
 else if(x=='award'){const id=winnerOf(s.awards[i]);if(!id)return st('Wala pang winner o may tabla. Pumili manually.');Object.assign(s,{reveal:[id],awardI:+i,view:'award'})}
 else if(x=='addaw')s.awards.push({t:'New award',c:''});
 else if(x=='addsp')s.sponsors.push({name:'Sponsor name',img:''});
 else if(x=='tshow'||x=='tstart'){s.timer=x=='tstart'?Date.now():0;s.view='timer'}
 else if(x=='treset')s.timer=0;
 push();render()});
$('app').addEventListener('change',e=>{const d=e.target.dataset;if(d.x!='pick')return;const c=pcat();(s.picks[c]??=[])[d.i]=e.target.value;push();render()});
const baseExtras=pages.Extras;
pages.Extras=()=>baseExtras()+card('Background music',field('Music',sel('data-k="bgmOn"',[['no','Off'],['yes','On']],s.bgmOn||'no'))+field('Pangalan ng file',inp('data-k="bgm"',s.bgm||'','bgm.mp3'))+field('Lakas',`<input type="range" data-k="bgmVol" min="0" max="100" value="${s.bgmVol??50}">`)+'<p><small>Pag On, i-tap nang isang beses ang big screen.</small></p>');
// bagong options at mas madaling UI
names.intro='Opening intro';
document.head.insertAdjacentHTML('beforeend',`<style>
body{background:radial-gradient(circle at top,#2b1657,#0e0820 60%) fixed}header{background:#160d30f2;border-radius:0 0 16px 16px;padding:10px;box-shadow:0 8px 20px #0008}
.card{box-shadow:0 6px 18px #0006;border-color:#4b3a75}button{transition:transform .1s}button:active{transform:scale(.96)}input:focus,select:focus{outline:3px solid #f6d27a}
#ctx{font-weight:700;margin:4px 0}#st{display:inline-block;padding:2px 10px;border-radius:20px;background:#14532d;color:#fff}#st.bad{background:#b91c1c;font-size:16px}.th:not([src]){background:#0006 radial-gradient(circle at 50% 35%,#f6d27a 22%,#0000 23%)}
</style>`);
$('st').insertAdjacentHTML('beforebegin','<div id="ctx"></div>');
new MutationObserver(()=>$('st').classList.toggle('bad',/HINDI|failed|Hindi/.test($('st').textContent))).observe($('st'),{childList:true});
const ctx=()=>{const c=s.cands.find(x=>x.id===s.cur),n=s.cands.filter(x=>Object.keys(s.scores[s.segment+'|'+x.id]||{}).length).length;$('ctx').textContent=`${c?`#${c.num} ${c.name}`:''} | ${s.segment} | ${n}/${s.cands.length} may score`};
const baseRender=render;render=()=>{baseRender();ctx();document.querySelectorAll('[data-sc]').forEach(e=>e.enterKeyHint='next')};
const nextBox=el=>{const a=[...document.querySelectorAll('[data-sc]')],n=a[a.indexOf(el)+1];n?(n.focus(),n.select()):el.blur()};
$('app').addEventListener('input',e=>{if(!e.target.dataset.sc)return;ctx();if(e.inputType=='insertText'&&/^(\d\.\d|10)$/.test(e.target.value))nextBox(e.target)});
$('app').addEventListener('keydown',e=>{if(e.key=='Enter'&&e.target.dataset.sc)nextBox(e.target)});
const yn=(k,n)=>field(n,sel(`data-k="${k}"`,[['no','Hindi'],['yes','Oo']],s[k]||'no'));
const baseDesign=pages.Design,baseResults=pages.Results,baseShow=pages.Show;
pages.Design=()=>card('Style ng main screen',field('Style',sel('data-k="style"',[['wings','Golden Wings'],['galaxy','Galaxy Night'],['deco','Art Deco Gold'],['curtain','Grand Curtain'],['world','World Stage'],['runway','Royal Runway'],['petals','Rose Petals'],['aurora','Aurora']],s.style||'wings')))+baseDesign();
pages.Results=()=>card('Itsura ng ranking sa screen',`<div class="grid">${yn('hideScore','Itago ang score at average')}${yn('shuffle','In no particular order')}</div>`)+baseResults();
pages.Show=()=>card('Opening intro',`<button class="on go" data-x="intro">▶ Ipakita ang intro</button>`+field('Sariling video (optional, pangalan ng file)',inp('data-k="introVid"',s.introVid||'','intro.mp4')))+baseShow();
$('app').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const{x,view}=b.dataset;
 if(view=='rank'||view=='tally'){s.seed=Date.now();push()}
 if(x=='intro'){const id=Date.now();Object.assign(s,{view:'intro',intro:id});push();render();if(!s.introVid)setTimeout(()=>{if(s.view=='intro'&&s.intro===id){s.view='main';push();render()}},17500)}});
if(s)render();
// international na itsura ng admin
document.head.insertAdjacentHTML('beforeend',`<link href="https://fonts.googleapis.com/css2?family=Bodoni+Moda:wght@700&family=Jost:wght@400;600&display=swap" rel="stylesheet"><style>
body{font-family:'Jost',sans-serif;background:radial-gradient(circle at 50% -10%,#1d2250,#06070f 55%) fixed;padding-bottom:160px}
header{background:#0a0c1cf5;border-bottom:1px solid #d9a93c66}header::before{content:"◆ PAGEANT CONTROL ROOM";display:block;text-align:center;font:700 13px 'Bodoni Moda',serif;letter-spacing:.3em;color:#f6d57e;margin-bottom:6px}
nav{position:fixed;left:0;right:0;bottom:0;background:#0a0c1c;border-top:1px solid #d9a93c66;padding:8px;z-index:5;justify-content:center}nav button{flex:1;max-width:185px;padding:12px 4px}footer{bottom:64px;background:none;padding:6px 10px}
.card{background:linear-gradient(160deg,#151936,#0d0f22);border:1px solid #d9a93c3d;border-radius:16px}
h3{font-family:'Bodoni Moda',serif;letter-spacing:.06em;text-transform:uppercase;font-size:13px;border-bottom:1px solid #d9a93c3d;padding-bottom:8px}
button,input,select{background:#1b1f40;border-color:#3a3f70;border-radius:12px}
button.on{background:linear-gradient(135deg,#fff0b5,#d9a93c 60%,#b07c1f);color:#1c1002;border:0;box-shadow:0 4px 14px #d9a93c55}
.sc{font:700 30px 'Bodoni Moda',serif;color:#f6d57e}.go{text-transform:uppercase;letter-spacing:.12em}
#gate{min-height:80vh;display:flex;align-items:center;justify-content:center}#gate[hidden]{display:none}#gate .card{width:320px;text-align:center}
</style>`);
// intro text at fonts
const FLIST=['Cinzel Decorative','Cinzel','Bodoni Moda','Playfair Display','Cormorant Garamond','Marcellus','Great Vibes','Montserrat','Poppins','Jost'];
document.head.insertAdjacentHTML('beforeend',`<link href="https://fonts.googleapis.com/css2?family=Cinzel+Decorative:wght@700&family=Cinzel:wght@700&family=Playfair+Display:wght@700&family=Cormorant+Garamond:wght@700&family=Marcellus&family=Great+Vibes&family=Montserrat:wght@500&family=Poppins:wght@500&display=swap" rel="stylesheet">`);
const fontRow=([k,n,d])=>field(n,sel(`data-k="${k}"`,FLIST,s[k]||d))+`<div style="font:22px '${s[k]||d}';margin:2px 0 10px">${esc(s.title)} 9.50</div>`;
const adminFont=()=>{document.body.style.fontFamily=`'${s?.fAdmin||'Jost'}'`};
const showBase=pages.Show,designBase=pages.Design;
pages.Show=()=>{const t=showBase(),i=t.indexOf('<div class="card"',5);return t.slice(0,i)+card('Text sa intro',[['presents','Unang text','PROUDLY PRESENTS'],['w1','Salita 1','Beauty'],['w2','Salita 2','Intelligence'],['w3','Salita 3','Confidence'],['crownText','Text sa crown','THE CROWN AWAITS']].map(([k,n,d])=>field(n,inp(`data-k="${k}"`,s[k]??d))).join('')+'<p><small>Iwanang blangko kung ayaw ipakita.</small></p>')+t.slice(i)};
pages.Design=()=>card('Fonts',[['fTitle','Title ng pageant','Cinzel Decorative'],['fSub','Subtitle','Jost'],['fSeg','Segment','Bodoni Moda'],['fHead','Pangalan at heading','Bodoni Moda'],['fNum','Scores','Bodoni Moda'],['fBody','Iba pang text','Jost'],['fIntro','Text sa intro','Bodoni Moda'],['fAdmin','Admin panel','Jost']].map(fontRow).join('')+btn('data-x="fontreset"','Ibalik sa default'))+designBase();
$('app').addEventListener('change',e=>{if(e.target.dataset.k?.startsWith('f')&&tab=='Design'){adminFont();const y=scrollY;render();scrollTo(0,y)}});
$('app').addEventListener('click',e=>{if(e.target.closest('[data-x="fontreset"]')){for(const k of ['fTitle','fSub','fSeg','fHead','fNum','fBody','fIntro','fAdmin'])delete s[k];adminFont();push();render()}});
const fontRender=render;render=()=>{fontRender();adminFont()};
if(s)render();
const colorBase=pages.Design;
pages.Design=()=>colorBase().replace('<option value="royal"',`<option value="auto" ${s.theme=='auto'?'selected':''}>Original ng style</option><option value="royal"`);

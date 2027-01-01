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

uiIT['Share of hero wins with this item']='Presenza nelle vittorie dell’eroe, tutti i ruoli';
Object.assign(uiIT,{"D5 is the difficulty. Each build has a role and example wins. Item percentages refer to all wins for this hero across roles.": "D5 indica la difficoltà. Ogni build ha un ruolo ed esempi di vittorie. Le percentuali degli oggetti si riferiscono a tutte le vittorie di questo eroe, per tutti i ruoli.", "Crumpy shows pick rate when offered. The list shows seven opening choices. WR means win rate. Click a souvenir for all its recorded scrolls. A scroll shows picks per offer and WR. Ability upgrades below work independently.": "Crumpy mostra le scelte sulle offerte. La lista mostra sette scelte iniziali. WR indica le vittorie. Clicca un souvenir per tutte le pergamene registrate. Ogni pergamena mostra scelte sulle offerte e WR. Gli augment delle abilit\u00e0 sotto sono indipendenti.", "D5 ranking by hero = 60% win rate + 40% pick rate (usage for skills). Below 30 scroll picks or skill games, the score is multiplied by count / 30. Crumpy counts are unavailable. No role bonuses. These weights are set by the guide.": "Classifica D5 per eroe = 60% vittorie + 40% scelte (utilizzo per le abilità). Sotto 30 scelte della pergamena o partite con l’abilità, il punteggio viene moltiplicato per il numero di osservazioni diviso 30. Per Crumpy mancano i conteggi. Nessun bonus di ruolo. I pesi sono scelti dalla guida.", "Share of winning runs per item": "Presenza di ogni oggetto nelle vittorie", "D5 \u00b7 Individual items across winning runs": "D5 \u00b7 Singoli oggetti nelle vittorie", "Skill augments \u00b7 usage / WR": "Augment abilit\u00e0 \u00b7 uso / WR", "Scroll \u00b7 pick / WR": "Pergamena \u00b7 scelta / WR", "v42 \u00b7 Unofficial guide \u00b7 26 Dec 2026": "v42 \u00b7 Guida non ufficiale \u00b7 26 dic 2026", "D5 items, souvenirs and scrolls \u00b7 26 Dec 2026 \u00b7 Skills and Shard \u00b7 24 Dec": "Oggetti D5, souvenir e pergamene \u00b7 26 dic 2026 \u00b7 Abilit\u00e0 e Shard \u00b7 24 dic"});
const midwayHasOwn=(obj,key)=>Object.prototype.hasOwnProperty.call(obj,key);

window.__midwayDebug("Main script executing");

window.__midwayDebug("Main datasets initialized");
const names=Object.keys(H),paths=['Power','Resources','Attack','Spells','Survival','Shop','Discounts','Fortune'];
let hero='Axe',only=false,levels=[],budget=40;
const pic=x=>'<img alt="" src="'+I[x]+'">', plus=' <span class=plus>+</span> ';
const sub={'Vambrace':'2 Bracer','Vampire Fangs':'Morbid Mask + Voodoo Mask','Enchanted Quiver':'Broadsword + Staff of Wizardry','Quickening Charm':'Perseverance',"Fairy's Trinket":'Fluffy Hat + Mantle of Intelligence','Keen Optic':'Sage’s Mask + Mantle of Intelligence','Broom Handle':'Ring of Protection + Quelling Blade','Pelt of the Old Wolf':'Wind Lace + Ring of Protection + Talisman of Evasion'};

const bubble=document.getElementById('souTip');
let focusSou=null, showAlternatives=false;
const souMode=document.getElementById('souMode');
function hideSou(){bubble.hidden=true}
addEventListener('keydown',e=>{if(e.key==='Escape')hideSou()});addEventListener('resize',hideSou);addEventListener('scroll',hideSou);document.addEventListener('pointerdown',e=>{if(!e.target.closest('.pick'))hideSou()});
const augEl=id=>document.getElementById(id);
Object.assign(uiIT,{'Souvenir augments':'Augment dei souvenir','Only with this souvenir':'Solo con quel souvenir','Independent skills · usage / WR':'Abilità indipendenti · uso / WR','D5 · Individual items across winning runs':'D5 · Singoli oggetti nelle vittorie'});
const d5=()=>liveD5[H[hero][0]];
const tr42=(a,b)=>document.documentElement.lang==='it'?b:a;
const pct42=x=>x+'%';
const score42=(p,w,n)=>(0.6*w+0.4*p)*(n==null?1:Math.min(1,n/30));
function role42(){return W[hero][active][0]}
function ranked42(start){
 let z=d5().sou;
 function score(x){let v=z[x];return start?score42(v.cp,v.cw):score42(v.p,v.w,v.n)}
 return Object.keys(z).filter(x=>!start||Number.isFinite(z[x].cp)&&Number.isFinite(z[x].cw)).sort((a,b)=>score(b)-score(a))
}
function upgrades42(x){return [...d5().sou[x].a].sort((a,b)=>score42(b[3],b[4],b[2])-score42(a[3],a[4],a[2]))}
function visibleSouGroups(){return [ranked42(true).slice(0,7)]}
function desc42(x){let v=d5().sou[x];return (tr42(descriptions[x],descriptionsIT[x])||v.desc||descriptions[x]||x)+'\n\n'+(v.cp!=null?'Crumpy · '+v.cp+'% · '+v.cw+'% WR\n':'')+tr42('End of run','Fine partita')+' · '+v.p+'% · '+v.w+'% WR · '+v.n+' '+tr42('games','partite')+'\n'+upgrades42(x).map(([l,o,t,p,w],i)=>'#'+(i+1)+' '+l+' · '+t+'/'+o+' ('+p+'%) · '+w+'% WR').join('\n')}
function statText(x){return ''}
function recipes(){
 let groups=visibleSouGroups();souvenirs.replaceChildren();
 groups.forEach((g,j)=>{
 let box=document.createElement('div');box.className='group';souvenirs.append(box);
 let head=document.createElement('strong');head.className='pairHead';const labels=tr42('<abbr title="How often players chose it when offered">Pick Rate</abbr><abbr title="Games won after choosing it">Win Rate</abbr>','<abbr title="Quante volte è stato scelto quando offerto">Scelte</abbr><abbr title="Percentuale di partite vinte dopo la scelta">Vittorie</abbr>');head.innerHTML='<span>Souvenir</span>'+labels+'<span>Augment</span>'+labels;box.append(head);
 for(let [i,x] of g.entries()){
 let v=d5().sou[x],a=upgrades42(x)[0],el=document.createElement('div');el.className='pick';el.tabIndex=0;el.setAttribute('role','button');
 el.innerHTML='<span class=num></span>'+(I[x]?pic(x):'<span class=fallback></span>')+'<span class=souName></span><span class=souArrow></span><span class=souUpgrade></span>';
 el.firstChild.textContent=i+1;if(!I[x]){el.children[1].hidden=true;el.classList.add('noIcon42')}
 function label(node,title,nums){node.textContent=title;let b=document.createElement('small');b.textContent=nums;node.append(b)}
 el.children[2].textContent=x;for(let value of [v.cp,v.cw]){let cell=document.createElement('small');cell.textContent=value+'%';el.insertBefore(cell,el.lastChild)}
 el.children[3].textContent=a?'→':'';
 const linked=el.lastChild;
 if(!a)linked.textContent=tr42('No recorded scroll','Nessuna pergamena registrata');
 for(const [idx,[l,o,t,p,w]] of upgrades42(x).entries()){
 const line=document.createElement('span');line.className='affix42';
 const rank=document.createElement('i');rank.textContent='#'+(idx+1);
 const name=document.createElement('span');name.textContent=l[0].toUpperCase()+l.slice(1);
 const nums=document.createElement('small');nums.textContent=p+'%';const win=document.createElement('small');win.textContent=w+'%';
 line.append(rank,name,nums,win);linked.append(line)
 }
 el.onmouseenter=el.onfocus=()=>{bubble.firstChild.textContent=x;bubble.lastChild.textContent=desc42(x);bubble.hidden=false;let r=el.getBoundingClientRect();bubble.style.left=Math.max(4,Math.min(innerWidth-bubble.offsetWidth-5,r.left))+'px';bubble.style.top=Math.max(4,Math.min(innerHeight-bubble.offsetHeight-5,r.bottom+4))+'px'};
 el.onmouseleave=el.onblur=hideSou;el.onclick=()=>{hideSou();focusSou=x;showAugs();augBox.showModal();augBox.scrollTop=0};el.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();el.click()}};box.append(el)
 }
 });paintAug()
}
function skill42(){
 let [s,t]=augData[H[hero][0]]['5'],all=[...s,...t].filter(a=>a[0]!=='Other');
 function score([name,l,n,p,w]){return score42(p,w,n)}
 return all.sort((a,b)=>score(b)-score(a))
}
function showAugs(allSou=false){
 const body=augBody;body.replaceChildren();augTitle.textContent=hero+' · '+tr42('Details','Dettagli');
 function add(tag,msg){let el=document.createElement(tag);el.textContent=msg;body.append(el);return el}
 function detail(x){
 add('h3',x).insertAdjacentHTML('afterbegin',pic(x)+' ');add('div',desc42(x)).style.whiteSpace='pre-line';
 if(!upgrades42(x).length)add('small',tr42('No matching scroll in the sample.','Nessuna pergamena associata nel campione.'))
 }
 if(focusSou){detail(focusSou);add('p',tr42('Ranking applies only to this souvenir. Figures show picks / offers and win rate.','Priorità valida solo per questo souvenir. Dati mostrati in scelte / offerte e percentuale di vittorie.'));return}
 add('p',tr42('Only use a linked scroll if you own its souvenir. Pick #1 first within that souvenir. Scroll figures show choices / offers and win rate.','Scegli una pergamena collegata solo se hai il souvenir. Preferisci la #1 di quel souvenir. I dati indicano scelte / offerte e percentuale di vittorie.'));
 if(!allSou){
 add('h3',tr42('Ability upgrades · independent of souvenirs','Abilità · indipendenti dai souvenir'));
 skill42().forEach(([a,l,n,p,w],i)=>add('p','#'+(i+1)+' '+a+' · '+l+' — '+p+'% · '+w+'% WR · '+n));
 }
 add('h3',tr42('All Crumpy choices · pick / WR','Tutte le scelte di Crumpy · scelta / WR'));
 for(let x of ranked42(true)){
 let v=d5().sou[x],r=add('details','');let title=document.createElement('summary');title.textContent=x+' · '+v.cp+'% · '+v.cw+'% WR';title.insertAdjacentHTML("afterbegin",pic(x)+" ");r.append(title);let p=document.createElement('p');p.style.whiteSpace='pre-line';p.textContent=desc42(x);r.append(p)
 }
}
souMode.textContent='All';uiIT['All']='Tutti';souMode.onclick=()=>{focusSou=null;showAugs(true);augBox.showModal();augBox.scrollTop=0};
augEl('augOpen').onclick=()=>{focusSou=null;showAugs();augBox.showModal();augBox.scrollTop=0};

shopping['Ballista']=R.Ballista;shopping['Echo Sabre']=['Ogre Axe','Oblivion Staff'];
function cost(j,l){return T.slice(j*8,j*8+l).reduce((a,t)=>a+t[1],0)}
function total(){return levels.reduce((a,l,j)=>a+cost(j,l),0)}
function suggest(){levels=paths.map(()=>0);let role=role42(), first=[];
const profiles={
'Tank':[[4,3],[1,6],[0,6],[4,6],[3,4],[1,8],[3,6]],
'Spell tank':[[4,3],[3,4],[1,6],[3,6],[4,6],[3,8]],
'Magic':[[3,4],[1,6],[3,6],[0,4],[3,8],[4,3]],
'Support':[[3,4],[1,6],[5,5],[4,3],[3,6],[5,8],[1,8]],
'Control':[[3,4],[4,3],[3,6],[0,5],[1,6],[4,6]],
'Hybrid':[[2,3],[3,4],[0,5],[3,6],[2,6]],
'Hybrid attacks':[[2,3],[3,2],[2,6],[0,5],[3,5],[2,8]]};
let seq=profiles[role]||[[2,3],[0,5],[2,6],[4,3],[2,8],[5,8]];
if(hero==='Axe')seq=[[4,3],[1,6],[3,4],[3,6],[4,6],[3,8]];
for(let [j,v] of [[0,3],[1,4],[5,4],[7,3],...seq])for(let i=0;i<v;i++)first.push(j*8+i);
let order=[...new Set([...first,...H[hero][3]])];
for(let k of order){let j=k>>3;if(levels[j]===k%8&&total()+T[k][1]<=budget)levels[j]++}draw()}
function draw(){tree.innerHTML='';paths.forEach((name,j)=>{let l=levels[j],d=document.createElement('div');d.className='branch';d.innerHTML='<div class=flex><b>'+name+'</b><span>'+cost(j,l)+' pt</span></div><div class=nodebar></div>';for(let i=0;i<8;i++){let [label,c]=T[j*8+i],b=document.createElement('button');b.textContent=c;b.className=i<l?'on':'';b.setAttribute('aria-pressed',i<l);b.title=name+' · '+label+' ('+c+' pt)';b.setAttribute('aria-label',b.title);b.onmouseenter=b.onfocus=()=>tip.textContent=original.get(b)?.title?.en||b.title;b.onclick=()=>{let v=i<l?i:i+1;if(total()-cost(j,l)+cost(j,v)>budget){tip.textContent='Not enough points. Clear nodes or increase your budget.';return}levels[j]=v;draw();tip.textContent=original.get(b)?.title?.en||b.title};d.lastChild.append(b)}tree.append(d)});spent.textContent=total()+' / '+budget+' pt';tip.textContent='Hover over a node to see its bonus.'}
let active=0;

Object.assign(uiIT,{'Recipe':'Ricetta','Buy directly':'Acquisto diretto'});
const withScroll=new Set(["Quickening Charm", "Spell Prism", "Fairy's Trinket", "Timeless Relic", "2\u00d7 Bracer", "Vambrace", "Treads of Ermacor", "Consecrated Wraps", "Pipe of Insight", "Arcanist's Armor", "Falcon Blade", "Prince's Knife", "Devil's Will"]);
const inline50={'Quickening Charm':'Perseverance','Vambrace':'2× Bracer',"Fairy's Trinket":'Fluffy Hat + Mantle of Intelligence',"Specialist's Array":'Blade of Alacrity + Broadsword','Consecrated Wraps':'Vitality Booster + Shawl + Crown','Mage Slayer':'Perseverance + Cloak + Blades of Attack + Orb of Venom','Dagon (Level 5)':'Dagon 1 → 2 → 3 → 4'};
function item50(x){return '<span>'+(I[x]?pic(x):'')+x+'</span>'}
function flow50(x){
 return shopping[x].map(y=>inline50[y]?'<span class="before50">('+inline50[y]+' → </span>'+item50(y)+')':item50(y)).join(' <i> + </i> ')
}
function show50(x){
 const box=document.getElementById('recipe50'),steps=document.getElementById('recipeSteps');
 document.getElementById('recipeName').textContent=x;steps.replaceChildren();
 function expand(y){
  if(!shopping[y])return;
  shopping[y].forEach(expand);
  let row=document.createElement('p');row.innerHTML=shopping[y].map(item50).join(' + ')+(withScroll.has(y)?' + <span>Recipe</span>':'')+' → <b>'+item50(y)+'</b>';steps.append(row)
 }
 expand(x);box.showModal();box.scrollTop=0
}
function use(i){active=i;let [role,build,hint,games]=W[hero][i];H[hero][1]=build;H[hero][2]=build.filter(x=>midwayHasOwn(R,x));
heading.textContent=i?'Alternative build':'Item build';
roles.replaceChildren();W[hero].forEach(([name],idx)=>{let b=document.createElement(W[hero].length>1?'button':'b');b.textContent=name;b.className=i===idx?'chosen':'';if(b.tagName==='BUTTON'){b.onclick=()=>use(idx);b.setAttribute('aria-pressed',idx===i)}roles.append(b)});
items.innerHTML=build.map((x,j)=>'<div class=build>'+pic(x)+'<div>'+(j===1?'<small>First priority after basic boots</small>':'')+x+(midwayHasOwn(R,x)?'<em class="antLabel">Antique</em>':'')+'<div class=steps>'+flow50(x)+'</div></div></div>').join('');

[...items.children].forEach((el,j)=>{el.tabIndex=0;el.setAttribute('role','button');el.onclick=()=>show50(build[j]);el.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();el.click()}};let pct=d5().items[build[j]];if(pct){let z=document.createElement('span');z.className='share42';z.textContent=pct+'%';z.title='Share of hero wins with this item';el.append(z)}});
records.innerHTML='<h3>'+hero+' · '+role+'</h3>'+games.map(([l,m])=>'<div class=record>Level '+l+' · Match '+m+'</div>').join('');recipes();suggest()}
function paintAug(){
 const row=augEl('shardRow'),d='5',offer=shardData[H[hero][0]][d];
 row.hidden=!offer||offer[2]<20;
 row.replaceChildren();
 if(!row.hidden){
 const [offers,taken,rate,wr]=offer,high=rate>=30;
 row.classList.toggle('high',high);row.tabIndex=0;
 row.innerHTML=pic("Aghanim's Shard")+"<b>Aghanim’s Shard</b><span>"+(high?"High · first offer":"Medium · after first core")+"</span>";
 row.title="D"+d+" · Picked in "+rate+"% of offers ("+taken.toLocaleString('en-US')+" of "+offers.toLocaleString('en-US')+"). Win rate with Shard: "+wr.toLocaleString('en-US')+"%.\n"+(high?"Take the first offer you can afford.":"Buy your first core item after boots, then take the next offer.")+"\nPriority is based on pick rate for this hero. DotaTrack does not specify a stage.";
 }

 const flow=document.getElementById('spellFlow');
 flow.replaceChildren();
 spellOrders[H[hero][0]]['5'].forEach(([key,name],i)=>{
 const col=document.createElement('span'),letter=document.createElement('b');
 col.title='Level '+(i+1)+' · '+name;col.setAttribute('aria-label',col.title);
 col.textContent=i+1;letter.dataset.k=key;letter.textContent=key;col.append(letter);flow.append(col)
 });
 const k=H[hero][0],level='5',[skills,other,sou]=augData[k][level],build=W[hero][active][1];
 const wrap=augEl('quickAug'),els=[...items.querySelectorAll('.build')];
 wrap.replaceChildren();
 const core=skill42().slice(0,4),extras=[];focusSou=null;
 const picks=[...core,...extras];
 for(const [ability,label,count,rate,wr,slots] of picks){
 const btn=document.createElement('button'),name=document.createElement('span'),val=document.createElement('b');
 const i=wrap.childElementCount,main=i<core.length;
 const marker=document.createElement('i');
 marker.textContent=main?'#'+(i+1):focusSou?'✦':'↳';
 btn.className=main?'ranked':focusSou?'conditional':'backup';
 name.textContent=main?ability.replace('Whirling Axes (Ranged) + Whirling Axes (Melee)','Whirling Axes'):focusSou?'Only · '+focusSou:ability==='Other'?'Fallback':ability;
 const parts=label.split(' & ');
 val.textContent=label.length>44&&parts.length>1?parts[0]+' …':label;btn.classList.toggle('longName',label.length+name.textContent.length>55);
 let z=document.createElement('small');z.textContent=rate+'% · '+wr+'% WR';val.append(z);btn.append(marker);
 btn.append(name,val);wrap.append(btn);
 const hits=els.filter((e,i)=>slots.includes(build[i]));
 btn.title=rate+'% usage · '+wr+'% wins · '+count+' games'+(hits.length?'\nObserved items — '+build.filter(x=>slots.includes(x)).join(', '):'');
 if(!main&&focusSou)btn.title='Requires '+focusSou+' · '+label+' · '+count+' '+rate+' · '+wr+'% wins';
 else btn.title=ability+' · '+label+'\n'+btn.title;
 btn.onmouseenter=btn.onfocus=()=>hits.forEach(e=>e.classList.add('linked'));
 btn.onmouseleave=btn.onblur=()=>hits.forEach(e=>e.classList.remove('linked'));
 btn.onclick=()=>{btn.onblur();augEl('augOpen').click()};
 }
 els.forEach((e,i)=>{
 const linked=picks.filter(r=>r[5].includes(build[i]));
 e.title='Recipe ↗ · '+build[i]+'\n'+(midwayHasOwn(R,build[i])?('Antique · '+build[i]+statText(build[i])+'\n\n'):'')+linked.map(r=>(r[0]==='Other'?'':r[0]+' · ')+r[1]).join('\n');
 e.onmouseenter=()=>[...wrap.children].forEach((el,j)=>el.classList.toggle('linked',linked.includes(picks[j])));
 e.onmouseleave=()=>[...wrap.children].forEach(el=>el.classList.remove('linked'));
 });
}




const doneKey='midway.completed.v1',markButton=document.getElementById('markDone');
let finished=new Set();
try{finished=new Set(JSON.parse(localStorage.getItem(doneKey)||'[]').filter(n=>names.includes(n)))}catch{}
const ownedKey='midway.owned.v1';
const owned=new Set(['Bex & Bogg','Crystal Maiden','Dark Seer','Gyrocopter','Hoodwink','Kunkka','Legion Commander','Lina','Timbersaw',...finished]);
try{for(const n of JSON.parse(localStorage.getItem(ownedKey)||'[]'))if(names.includes(n))owned.add(n)}catch{}
function saveOwned(){try{localStorage.setItem(ownedKey,JSON.stringify([...owned]))}catch{}}
saveOwned();
function available(n){return owned.has(n)&&!finished.has(n)}
function adjacent(step){
 for(let i=1;i<names.length;i++){
  const n=names[(names.indexOf(hero)+step*i+names.length)%names.length];
  if(available(n))return n;
 }
 return null;
}
function refreshMark(){
 document.getElementById('ownedCount').textContent=names.filter(available).length;
 document.getElementById('lockedCount').textContent=names.filter(n=>!owned.has(n)).length;
 document.getElementById('completedCount').textContent=finished.size;
 const done=finished.has(hero);
 choose.classList.toggle('finished',done);
 markButton.setAttribute('aria-pressed',String(done));
 markButton.firstChild.nodeValue=done?'☑ ':'☐ ';
 markButton.title=done?'Mark as incomplete':'Mark as completed';
 prev.disabled=next.disabled=!adjacent(1);
}
function toggleCompleted(n){
 if(!owned.has(n))return;
 if(finished.has(n))finished.delete(n);else finished.add(n);
 try{localStorage.setItem(doneKey,JSON.stringify([...finished]))}catch{}
 refreshMark();
 if(picker.open)listHeroes();
}
markButton.onclick=()=>toggleCompleted(hero);
function show(n){if(!owned.has(n))return;if(hero!==n){focusSou=null;showAlternatives=false}hero=n;refreshMark();let [slug,build]=H[n];choose.innerHTML=pic(n)+'<span class=heroLabel>'+n+'</span><span aria-hidden=true>▾</span>';use(0);links.innerHTML='<a target=_blank href="https://dotatrack.com/dark-carnival/'+(slug==='bex-bogg'?'bex':slug)+'?d=5">DotaTrack</a> · <a target=_blank href="https://shrinecodex.com/midway-of-madness/heroes/'+(slug==='bex-bogg'?'bex':slug)+'/guide">Core and upgrades</a> · <a target=_blank href="https://dotacounterpick.com/midway-of-madness/'+slug+'">Recipes and souvenirs</a> · Dota 2 icons © Valve / Dota Counter Pick';recipes();suggest()}
function listHeroes(){
 heroes.replaceChildren();
 document.getElementById('ownedCount').textContent=names.filter(available).length;
 document.getElementById('lockedCount').textContent=names.filter(n=>!owned.has(n)).length;
 document.getElementById('completedCount').textContent=finished.size;
 const query=search.value.trim().toLowerCase();
 const found=names.filter(n=>(n+' '+H[n][0]).toLowerCase().includes(query));
 if(!found.length){heroes.textContent='No heroes found';return}
 for(const [index,label] of ['Not completed','Locked','Completed'].entries()){
 const group=found.filter(n=>(finished.has(n)?2:owned.has(n)?0:1)===index);
 if(query&&!group.length)continue;
 const heading=document.createElement('div');heading.className='groupTitle g'+index;
 heading.textContent=label+' · '+group.length;heroes.append(heading);
 for(const n of group){
 const b=document.createElement('button'),locked=!owned.has(n);
 b.dataset.name=n;
 b.className='heroSelect '+(locked?'locked':finished.has(n)?'finished':'');
 b.innerHTML=pic(n)+n+(locked?'<span class="coin">$</span>':'');
 if(locked){b.title='Mark '+n+' as unlocked';b.setAttribute('aria-label',b.title)}
 b.onclick=()=>{if(!owned.has(n)){
 owned.add(n);saveOwned();refreshMark();
 listHeroes();
 return;
 }show(n);picker.close()};
 const cell=document.createElement('div');cell.className='heroEntry'+(!locked?' integrated'+(finished.has(n)?' finishedEntry':''):'');cell.append(b);
 if(!locked){
  const check=document.createElement('button');const done=finished.has(n);check.type='button';check.className='heroComplete';check.dataset.hero=n;check.textContent=done?'☑':'☐';check.title=done?'Mark as incomplete':'Mark as completed';check.setAttribute('aria-label',(done?'Mark as incomplete':'Mark as completed')+': '+n);check.setAttribute('aria-pressed',String(done));check.onclick=()=>{toggleCompleted(n);const target=[...heroes.querySelectorAll('.heroComplete')].find(x=>x.dataset.hero===n);if(target)target.focus({preventScroll:true})};cell.append(check);
 }
 heroes.append(cell)
 }}}
choose.onclick=()=>{search.value='';listHeroes();picker.showModal();search.focus()};search.oninput=listHeroes;search.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();heroes.querySelector('.heroSelect:not(.locked)')?.click()}};prev.onclick=()=>show(adjacent(-1));next.onclick=()=>show(adjacent(1));info.onclick=()=>about.showModal();document.getElementById('guideInfo').onclick=()=>about.showModal();const budgetKey='midway.points.v1';
try{const saved=localStorage.getItem(budgetKey);if(saved!==null&&/^\d+$/.test(saved)&&Number(saved)<=146)budget=Number(saved)}catch{}
points.value=budget;
points.oninput=()=>{if(points.value!==''){budget=Math.min(146,Math.max(0,Math.floor(+points.value)));try{localStorage.setItem(budgetKey,String(budget))}catch{}suggest()}};points.onchange=()=>points.value=budget;window.__midwayDebug("Initial hero render starting");show(available(hero)?hero:names.find(available)||names.find(n=>owned.has(n)));window.__midwayDebug("Initial hero rendered")




const escapeRE=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
function makeLexicon(dict){const keys=Object.keys(dict).sort((a,b)=>b.length-a.length);return new RegExp('(^|[^\\p{L}\\p{N}])('+keys.map(escapeRE).join('|')+')(?=$|[^\\p{L}\\p{N}])','gu')}
officialIT["Aghanim’s Shard"]=officialIT["Aghanim's Shard"]||"Frammento di Aghanim";
window.__midwayDebug("Translation patterns starting");
const namesRE=makeLexicon(officialIT),effectsRE=makeLexicon(effectsIT);
window.__midwayDebug("Translation patterns ready");
function swapNames(str){return str.replace(namesRE,(_,a,b)=>a+officialIT[b])}
function swapEffects(str){return str.replace(effectsRE,(_,a,b)=>a+effectsIT[b])}
function translatedGame(en,node,attr){
 const el=node.nodeType===1?node:node.parentElement;
 if(!el)return translated(en);
 // The shop, souvenir and augment catalogue keys always remain English internally.
 if(el.closest('#souvenirs,#souTip,#augBody'))return en;
 let out=en;
 if(el.closest('#souTip > span')){
  for(const [key,d] of Object.entries(descriptions)){if(en.startsWith(d)){out=descriptionsIT[key]+en.slice(d.length);break}}
  // Only translate augment labels after the stats, not words in the Italian description.
  let a=out.indexOf(' · Augment — ');
  if(a>=0)out=out.slice(0,a)+out.slice(a).replace(' · Augment — ',' · Augment — ').split(', ').map(swapEffects).join(', ');
  return translated(swapNames(out));
 }
 let ui=translated(en);
 if(el.closest('#items,#recipe50,#shardRow,#quickAug,#augBody,#spellFlow,#souvenirs .souUpgrade')){
  // Avoid partial substitution of whole game titles in ordinary prose.
  if(el.closest('#quickAug button b,#souvenirs .souUpgrade')||el.closest('#augBody')||attr==='title')ui=swapEffects(ui);
  // Ability / item names take precedence where the text is itself a game name.
  if(midwayHasOwn(officialIT,en.trim()))return en.replace(en.trim(),officialIT[en.trim()]);
  ui=swapNames(ui);
 }
 if(el.closest('#tree,#tip'))ui=swapEffects(ui);
 if(el.closest('#souvenirs .souUpgrade'))ui=ui.replace(/da attributo primario/g,'da attr. primario');
 if(el.closest('#quickAug button')&&attr==='title')ui=ui+'\nEN: '+en.split('\n')[0];
 return ui;
}

let locale='en';
try{if(localStorage.getItem('midway.lang')==='it')locale='it'}catch{}
const original=new WeakMap();
const progressFile=document.getElementById('progressFile'),progressStatus=document.getElementById('progressStatus');
const progressText=(en,it)=>locale==='it'?it:en;
document.getElementById('exportProgress').onclick=()=>{
 const data={format:'midway-of-madness-progress',version:1,owned:[...owned],completed:[...finished],points:budget,language:locale};
 const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));
 const a=document.createElement('a');a.href=url;a.download='midway-progress.json';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000);
 progressStatus.textContent='Progress exported.';
};
document.getElementById('importProgress').onclick=()=>progressFile.click();
progressFile.onchange=async()=>{
 const file=progressFile.files[0];progressFile.value='';if(!file)return;
 try{
  if(file.size>50000)throw Error('size');
  const data=JSON.parse(await file.text());
  const validHeroes=list=>Array.isArray(list)&&list.every(n=>typeof n==='string'&&names.includes(n));
  if(!data||data.format!=='midway-of-madness-progress'||data.version!==1||!validHeroes(data.owned)||!validHeroes(data.completed)||!Number.isInteger(data.points)||data.points<0||data.points>146||!['en','it'].includes(data.language))throw Error('invalid');
  if(!confirm(progressText('Replace the saved progress in this browser with this backup?','Sostituire i progressi salvati in questo browser con questo backup?')))return;
  localStorage.setItem(ownedKey,JSON.stringify([...new Set([...data.owned,...data.completed])]));
  localStorage.setItem(doneKey,JSON.stringify([...new Set(data.completed)]));
  localStorage.setItem(budgetKey,String(data.points));
  localStorage.setItem('midway.lang',data.language);
  location.reload();
 }catch{progressStatus.textContent='Unable to import this backup. Check the file and browser storage.'}
};
function translated(v){
 const key=v.trim();
 if(key==='Fallback picks')return 'Scelte di riserva';
 if(key.startsWith('Mark as completed: '))return key.replace('Mark as completed: ','Segna come completato: ');
 if(key.startsWith('Mark as incomplete: '))return key.replace('Mark as incomplete: ','Togli la spunta: ');
 if(midwayHasOwn(uiIT,key))return v.replace(key,uiIT[key]);
 if(key.startsWith('DotaTrack · Ability score'))return 'DotaTrack · Punteggio = utilizzo × (percentuale di vittorie + 10) × partite / (partite + 100). I souvenir sono separati perché i campioni differiscono. I dati riguardano il singolo augment. I campioni piccoli sono meno affidabili.';
 return v.replace(/^Not completed · /,'Non completati · ').replace(/^Completed · /,'Completati · ').replace(/^Locked · /,'Da comprare · ').replace(/ Not completed$/,' Non completati').replace(/ completed$/,' completati').replace(/^Only · /,'Solo · ').replace(/^Mark (.*) as unlocked$/,'Segna $1 come acquistato').replace('No recorded augment. Show fallbacks','Nessun dato. Mostra alternative').replace('In this build ·','Nella build ·').replace('Level ','Livello ').replace('Difficulty 5','Difficoltà 5').replace('% wins in ','% vittorie su ').replace('% wins','% vittorie').replace('% usage','% utilizzo').replace(/ games\b/g,' partite').replace(/ picks$/,' scelte').replace('Observed items','Oggetti osservati').replace('Requires ','Richiede ').replace('Picked in ','Scelto nel ').replace('% of offers','% delle offerte').replace('Win rate with Shard','Vittorie con Shard').replace('Take the first offer you can afford.','Prendilo alla prima offerta se hai oro sufficiente.').replace('Buy your first core item after boots, then take the next offer.','Dopo gli stivali acquista il primo oggetto principale, poi prendi lo Shard alla prossima offerta.').replace('Priority is based on pick rate for this hero. DotaTrack does not specify a stage.','Priorità stimata in base alle scelte per eroe. DotaTrack non specifica lo stage.');
}
function translateNode(node){
 if(node.nodeType===1){
 if(node.matches('script,style,#languages'))return;
 for(let a of ['title','placeholder','aria-label'])if(node.hasAttribute(a))convert(node,a);
 for(const child of node.childNodes)translateNode(child);
 }else if(node.nodeType===3&&node.data.trim())convert(node,'');
}
function convert(node,a){
 const val=a?node.getAttribute(a):node.data;
 const cache=original.get(node)||{},old=cache[a];
 const en=old&&old.out===val?old.en:val;
 const out=locale==='en'?en:translatedGame(en,node,a);
 cache[a]={en,out};original.set(node,cache);
 if(out!==val){if(a)node.setAttribute(a,out);else node.data=out}
}
const watch=new MutationObserver(records=>{for(const r of records){if(r.type==='childList')r.addedNodes.forEach(translateNode);else if(r.type==='attributes'){if(r.target.hasAttribute(r.attributeName))convert(r.target,r.attributeName)}else translateNode(r.target)}});
function setLocale(lang){
 locale=lang;document.documentElement.lang=lang;
 document.querySelectorAll('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.lang===lang)));
 recipes();translateNode(document.body);
}
document.querySelectorAll('[data-lang]').forEach(b=>b.onclick=()=>{setLocale(b.dataset.lang);try{localStorage.setItem('midway.lang',locale)}catch{}});
window.__midwayDebug("Initial language rendering starting");
setLocale(locale);
window.__midwayDebug("Initial language rendered");
watch.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['title','aria-label','placeholder']});
window.__midwayReady=true;
const initialStatus=document.getElementById("initialStatus");if(initialStatus)initialStatus.hidden=true;
window.__midwayDebug("Guide initialized successfully");

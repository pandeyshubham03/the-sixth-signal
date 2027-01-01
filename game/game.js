const $=s=>document.getElementById(s), main=$('main'),pop=$('pop'),storeKey='glasswake-2'+suffix,acts=['The double call','The bell market','Beneath the reef','The silent watch','The turning key'],places=['The breakers','Signal deck','Drowned arch','Radio cabin','Open water','Needle rocks','Driftport','Bell market','Coral gate','Crystal caves','Pump hall','Key chamber','Beacon cliffs','Lens room','Lantern fleet','Outer sea']
const endings=land?(typeof saga!=="undefined"?saga.endings:W.slice(22,26)):['The public watch','A constellation of fires','The uncharted passage','The voice beyond the sea']
const finalText=['You return the key. Every watchkeeper must now open the log to the town. In the first quiet hour, Father signs his real name.','The key splits into five bright sparks. One by one the islands answer each other without asking the tower for permission.','Mira removes the lens and fits it to the Aurora. On the blank edge of the chart, Yuna draws a coast that no machine remembers.','You leave a dark tower behind. As the Aurora passes the last buoy, a sixth voice asks Echo to turn north. It knows your mother’s name.']
const loot={5:'Rescue badge',9:'Ferry clue',15:'Compass case',19:'Dive gear',29:'Tidal Key',34:'Keeper’s seal',37:'Father’s letter'}
const kit=["Air tanks","A safety rope","A prism lamp","Waterproof maps"]
function calc(path){
 let trust=3,gear=5,clues=1,bag=['Compass'],log=[],pic=4
 path.forEach((n,i)=>{
 let r=next(path.slice(0,i),{trust,gear,clues,bag}),[label,id]=r[n+3].split('~');pic=Number(id)
 let effect
 if(i===49){effect='Course set'} else if([1,6,7,14].includes(pic)){trust++;effect='Crew trust +1'}
 else if([2,3,8,10,11,13].includes(pic)){clues++;effect='Clue +1'}
 else if(gear){gear--;trust+=2;effect='Supply −1 · Trust +2'}
 else {effect='No spare supplies · Echo finds a detour';clues++}
 if([8,18,28,38].includes(i)){gear+=2;effect+=' · Resupply +2'}
 let item=i===19?kit[n]:loot[i];if(i===1&&path[0]===2)item='Brass key'
 if(item){bag.push(item);effect+=' · '+item}
 const returned=r.memory?.j===n?log[r.memory.origin].label:null
 if(returned)effect+=' · Earlier choice used'
 if(where.includes(i))effect+=' · Signal found'
 log.push({title:r[0],label,effect,pic,returned,method:scored?entry(path.slice(0,i),n).method:''})
 })
 return {trust,gear,clues,bag,log,pic}
}
const hints=['First find the people in danger. Then follow the clue about your father.','Follow the name on the ticket. The clue in the compass case will help you choose your diving gear.','Keep the team together. Remember which file you save.','Warn the boats before you search the tower. Think about who should control the records.','Your final choice decides who will run the tower and where you will sail next.']
const cast=['Mira','Echo','Kael','Nami','Ren','Yuna','Dr Arashi','The Keeper']
const actors=['3243','0212','0325','3501','3240','2024','2042','4201','0215','5241','3515','5045','0203','0425','5243','4205','1314','0215','4120','0245','4151','0105','4020','0214','4101','6514','2450','2041','0412','4027','0217','4215','4251','2245','5023','4201','4250','4504','3011','6561','4521','6240','4511','5212','4351','0321','3545','6041','4253']
function node(p){return p.length?1+4*(p.length-1)+p.at(-1):0}
function next(p,s){
 const i=p.length,[art,title,q,...buttons]=scenes[node(p)],split=q.lastIndexOf('. ')+1
 const r=[title,cast[i?+actors[i-1][p.at(-1)]:4],q.slice(0,split),...buttons.map((b,j)=>b+'~'+storyEffects[i][j])]
 r.ask=q.slice(split).trim()
 if(i===2)r[2]=rescueOutcomes[p[0]][p[1]]+' '+r[2]
 if(i===20)r[2]='You packed '+kit[p[19]].toLowerCase()+'. '+r[2]
 if(i===28&&s.bag.includes('Brass key'))r[2]='The brass key opens a cover beside Kael. '+r[2]
 if(i){const prev=scenes[node(p.slice(0,-1))];r.link='Your move · '+(s.log?.at(-1)?.label||prev[3+p.at(-1)])}
 recall(p,r)
 return r
}
function tile(id){
 if(id<64)return ['act'+(6+Math.floor(id/16)),4,id%16]
 if(id<109)return ['act'+Math.floor((id-64)/9),3,(id-64)%9]
 return [['storm','sea','vault','end'][Math.floor((id-109)/4)],2,(id-109)%4]
}
const families=[
 [3,7,10,30,92,112,101,51,50,41,53,105,37,36],
 [5,9,23,27,29,65,52,68,69,70,109,110,113,114,16,20,21,22,24,25,26,28],
 [11,75,78,79,102,106,42,43,44,94,76,77,41,40,80],
 [13,49,55,73,91,95,115,116,74,72,48,60,61,23,52,54,3],
 [35,36,37,38,39,40,41,42,43,45,46,47,80,82,83,84,85,86,87,88,89,90,111,117,118,119,120,2,6,32,33,34],
 [84,93,97,99,101,105,119,120,121,122,50,94,108,88,92,106,53,7,35,33],
 [103,110,121,123,114,61,62,63,70,72,96,107,104,115,91,52,54]
]
const defaults=[1,3,4,5,6]
const alternates={3:[92,112,51,7],5:[21,20,74,65],7:[110,92,112],10:[30,92,112],11:[75,102,94],13:[74,55,95],23:[48,95,55],27:[111,6,74],35:[84,119,33],37:[51,6,111],39:[47,34,101],44:[87,84,33],49:[116,95,115],55:[95,48,115],73:[91,121,110],75:[11,102,106],80:[83,90,118],84:[32,33,119],91:[72,115,61],92:[112,7,101],93:[99,121,94],97:[122,108,107],101:[50,92,34],106:[94,98,75],119:[84,33,122],120:[105,85,40]}
function artFor(p){
 if(p.length===50)return [56,57,58,59][p[49]]
 const seen=new Set([64]);let id=64
 for(let j=0;j<p.length;j++){
 const four=scenes.slice(1+j*4,5+j*4).map(x=>x[0])
 const avoid=new Set([...seen,...four,56,57,58,59,113])
 const picks=four.map(v=>{
 if(!seen.has(v))return v
 let group=defaults[Math.floor((j+1)/10)]
 const preferred=[...(alternates[v]||[]),...families[group].filter(x=>families.some(f=>f.includes(v)&&f.includes(x))),...families.filter(f=>f.includes(v)).flat(),...families[group],...families.flat()]
 const chosen=preferred.find(x=>!avoid.has(x))
 avoid.add(chosen);return chosen
 })
 id=picks[p[j]];seen.add(id)
 }
 return id
}
function stage(i,n,r){
 const holder=$('scene'),front=tile(playing?artFor(path):113),who=cast.indexOf(r?.[1]||'Ren')
 holder.innerHTML='<div class="vista">'+shot(front,50,1.04)+'</div><div class="actor" role="img" aria-label="'+cast[who]+'" style="background-position:'+who%4*100/3+'% '+(who>3?100:0)+'%"></div>'
}
function shot([file,g,n],anchor=50,zoom=1){
 return '<div class="frame"><div style="background-image:url('+file+'.'+(land||file.startsWith('act')?'webp':'png')+');background-size:'+g*100+'% '+g*100+'%;background-position:'+n%g*100/(g-1)+'% '+Math.floor(n/g)*100/(g-1)+'%;left:'+anchor+'%;transform:translate(-'+anchor+'%,-50%) scale('+zoom+')"></div></div>'
}
const storyEffects=[[0,1,2,3],[0,1,2,3],[1,0,2,3],[0,1,2,3],[3,1,0,2],[0,1,2,3],[1,0,2,3],[0,1,2,3],[3,1,2,0],[7,6,9,12],[6,7,10,3],[7,10,9,6],[8,6,10,3],[3,7,6,9],[7,6,10,9],[7,6,3,10],[3,6,10,7],[3,8,7,9],[8,6,10,3],[8,9,10,11],[8,9,10,11],[11,9,8,10],[9,8,10,11],[10,9,8,11],[8,11,9,10],[3,11,10,8],[11,8,9,10],[8,10,9,11],[10,11,3,9],[12,10,9,11],[1,6,13,3],[6,4,3,12],[3,6,12,13],[9,4,13,12],[13,6,10,7],[13,4,12,6],[0,1,8,3],[4,13,7,3],[6,7,3,10],[12,13,10,3],[3,7,12,13],[4,6,3,10],[12,13,3,11],[7,3,13,4],[7,6,12,3],[6,4,10,13],[3,13,7,6],[12,6,10,11],[14,3,13,6],[13,14,15,4]]
const skills=['Self-awareness','Communication','Critical thinking','Emotional intelligence','Problem solving','Collaboration','Adaptability','Initiative','Analytical skills','Ethical judgement']

const cues=['7541','1540','5721','7182','2314','7541','5671','7542','7158','7512','7582','9340','7542','8758','5642','0315','1507','8297','4652','7642','8672','9246','3543','1504','8584','0958','7824','7545','4287','6412','7582','7818','1528','3587','9501','7565','7588','1920','1594','7641','2858','2514','8913','8195','7511','3546','3959','7503','1243','9560']
let path=session.path,playing=false,saved=true,lock=false,pic=4
function save(){try{localStorage.setItem(pilotKey,JSON.stringify(session));saved=true}catch{saved=false}}
function start(){playing=true;save();pop.close();render();if(path.length===50)panel("Report")}
function reset(){session=newRun();path=session.path;save();playing=false;pop.close();render()}
function pick(k){if(!playing||lock||pop.open||path.length>=50)return;lock=true;path.push(ordered(path.length)[k]);save();render();setTimeout(()=>lock=false,280);if(path.length===50)panel("Report")}
function render(){drawAdventure();if(typeof dressScene==='function')dressScene()}
function drawAdventure(){if(land)return trailRender();
 const s=calc(path),i=path.length,last=s.log.at(-1)
 pic=playing?s.pic:4;stage(i,pic,playing&&i<50?next(path,s):null);window.scrollTo(0,0)
 $('foot').innerHTML=playing?'<span class=tag>◆ '+(i<50?acts[Math.floor(i/10)]:"Glasswake")+'</span><div class=bars><span>⚓ Trust '+s.trust+'</span><span>◇ Supplies '+s.gear+'</span><span>✦ Clues '+s.clues+'</span></div><span>'+(saved?'Saved locally':'Session only')+'</span>':'<span>Chapter I &nbsp; / &nbsp; Aetheria</span><span>50 decisions · 4 endings</span>'
 if(!playing){if(i===50)rememberEnding();main.innerHTML=home(i);return}
 if(i===50){rememberEnding();let k=path[49];main.innerHTML='<div class=end><small>Glasswake · Ending 0'+(k+1)+' / 04</small><h2>'+endings[k]+'</h2>'+(scored?'<button class=gold onclick="panel(\'Report\')">View competency report →</button> <button class="pdfBtn" onclick="downloadVoyage(this)">Download PDF</button>':'')+'<p class=narr>'+finalText[k]+'</p><p>'+(s.trust>=35?'Kael joins you as first mate.':'Kael sails away on his own terms.')+' '+(s.clues>=24?'Echo decodes a coordinate under the ice of Frostline.':'One coordinate in Father’s journal remains unreadable.')+' '+(path[25]===0?'At sunset, you hear his apology again.':'The recording of Father’s apology is lost to the sea.')+'</p>'+epilogue(s)+' <button class=sub onclick="panel(\'Report\')">'+(scored?'Review scores':'Your voyage report')+'</button><button class=sub onclick="panel(\'Log\')">Captain’s log</button><button class=sub onclick="panel(\'Restart\')">Play again</button></div>';return}
 let r=next(path,s),bridge=r.memory?r.memory.note+(scored?'':' Look for the ◆ action.'):r.link||''
 main.innerHTML='<div id=play><div><div class=tag>Act '+(1+Math.floor(i/10))+' · '+acts[Math.floor(i/10)]+'</div><h2>'+r[0]+'</h2>'+(bridge?'<div class=link>'+bridge+'</div>':'')+'<div class=speaker>'+r[1]+'</div><p class=narr>'+r[2]+(r.ask?' <em>'+r.ask+'</em>':'')+'</p>'+(last?'<div class=trail>'+'<b>'+last.effect+'</b></div>':'')+'</div><div><div class=row><small>Make your move</small><small>'+String(i+1).padStart(2,'0')+' / 50</small></div><div class=meter><i style="width:'+(i+1)*2+'%"></i></div>'+actionButtons(i,r)+'</div></div>'
}
function report(s){return '<p>Each action has a story tag. These counts describe how often you used each approach in this voyage. They are not proficiency scores. Review your decisions in the log.</p>'+skills.map((skill,j)=>{let hits=s.log.filter((e,i)=>+cues[i][path[i]]===j);return '<hr><b>'+skill+' · '+hits.length+' choices</b><p class=muted>'+ (hits.map(e=>'◆ '+e.label).join('<br>')||'No primary choices tagged in this run.')+'</p>'}).join('')}
function panel(type){if(land)return trailPanel(type);
 let s=calc(path),i=path.length
 let txt=''
 if(type==='Map')txt=chart(s)
 if(type==='Receiver')txt='<div id=radio>'+tuner()+'</div>'
 if(type==='Echo')txt='<p>'+(!playing?'Listen for two calls. Decide which one to follow.':i===50?'Read the log to see your route.':hints[Math.floor(i/10)])+'</p>'
 if(type==='Log')txt=fragments()+'<small>Inventory</small><p>'+s.bag.join(' · ')+'</p><hr>'+s.log.map((e,k)=>'<div class=journal><b>'+(k+1)+' · '+e.title+'</b><span>'+(typeof decisionCopy==='function'?decisionCopy(path.slice(0,k),false).moves[path[k]].title:e.label)+(e.method?' · '+e.method:'')+'</span>'+e.effect+'</div>').reverse().join('')+(i?'':'Your first entry will appear after you set sail.')
 if(type==='Menu')txt=gallery()+'<p>Choose with A–D, 1–4 or a tap. Escape closes this window. Return on this browser to resume. No time limit.</p><div class=actions><button onclick="playing=false;pop.close();render()">Title screen</button><button onclick="panel(\'Restart\')">Restart</button></div>'
 if(type==='Restart')txt='<p>Erase your progress and results for this adventure and start again?</p><button class=gold onclick="reset()">Start over</button>'
 if(type==='Report')txt=scored?assessmentHTML():report(s)
 pop.innerHTML='<div class=row><h3>'+({Log:'Captain’s log',Echo:'Echo’s hint',Map:'Voyage chart',Receiver:'The sixth signal',Report:scored?'Competency report':'Voyage reflection'}[type]||type)+'</h3><button onclick="pop.close()">Close</button></div>'+txt;if(!pop.open)pop.showModal();pop.scrollTop=0
}
document.onkeydown=e=>{if(e.repeat||e.ctrlKey||e.altKey||e.metaKey||e.ctrlKey||e.altKey)return;let n='abcd1234'.indexOf(e.key.toLowerCase());if(n>=0)pick(n%4)}
const canvas=$('fx'),ctx=canvas.getContext('2d')
function resize(){canvas.width=innerWidth;canvas.height=canvas.offsetHeight;$('scene').refit?.()}
window.onresize=resize;resize()
let pts=Array.from({length:130},()=>[Math.random(),Math.random(),Math.random()])
function animate(t){let w=canvas.width,h=canvas.height,rain=(!land||region===3)&&playing&&(path.length<5||path.length===45||path.length===46),deep=!land&&playing&&path.length>=21&&path.length<=29;ctx.clearRect(0,0,w,h)
for(let [x,y,v] of pts){let a=(x*w+Math.sin(t/2000+x*55)*23+w-(rain?(t*.14)%w:0))%w,b=((y*h+t*(rain?.65:region===4?.042:-.018)*(v+.5))%h+h)%h
ctx.beginPath();if(rain){ctx.strokeStyle='#c8eaff70';ctx.moveTo(a,b);ctx.lineTo(a-5,b+20);ctx.stroke()}else{ctx.fillStyle=region===4?'#ffffffcf':deep?'#b6ffff75':'#ffdc8a91';ctx.arc(a,b,Math.max(.1,1.6+Math.sin(t/700+v*65)*1.4)*v,0,7);ctx.fill()}}
if(rain&&t%8300<105){ctx.fillStyle='#dcefff24';ctx.fillRect(0,0,w,h)}
requestAnimationFrame(animate)}
render();if(!matchMedia('(prefers-reduced-motion: reduce)').matches)requestAnimationFrame(animate)

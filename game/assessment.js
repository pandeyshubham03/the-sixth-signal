const ABC='ABCD',pilotKey='glasswake-'+rubric.version+suffix
function loadRun(key){
 try{return JSON.parse(localStorage.getItem(key))}catch{return null}
}
function valid(p){return Array.isArray(p)&&p.length<=50&&p.every(k=>[0,1,2,3].includes(k))}
function shuffle(){
 let a=[0,1,2,3]
 for(let i=3;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
 return a
}
function newRun(){return {path:[],orders:Array.from({length:50},shuffle)}}
let session=loadRun(pilotKey),legacy=loadRun('glasswake-2'+suffix),scored=true
if(!valid(session?.path)||!Array.isArray(session.orders)||session.orders.length!==50||!session.orders.every(a=>valid(a)&&a.length===4&&new Set(a).size===4))session=newRun()
if(!valid(legacy))legacy=[]
function switchRun(flag){scored=flag;path=flag?session.path:legacy;playing=false;pop.close();render()}
function ordered(i){return scored?session.orders[i]:[0,1,2,3]}
function entry(p,j){if(land)return trailEntry(p,j);
 const id=String(p.length+1).padStart(2,'0')+'-'+(p.length?ABC[p.at(-1)]:'X')+'-'+ABC[j]
 let base=rubric.actions[id],alt=base[0]?id+'@'+ABC[p[base[0]-1]]:''
 let key=rubric.actions[alt]?alt:id
 const [,action,method,pc,pp,pi,sc,sp,si]=rubric.actions[key]
 return {id:key,action,method,pc,pp,pi,sc,sp,si}
}
function assess(p){
 if(p.length!==50||!scored)return null
 const decisions=p.map((j,i)=>({...entry(p.slice(0,i),j),step:i+1,scene:land?trailNode(p.slice(0,i)).name:scenes[node(p.slice(0,i))][1],display:ABC[ordered(i).indexOf(j)]}))
 const ratings=Object.entries(rubric.skills).map(([code,name])=>{
 const evidence=decisions.filter(d=>d.pc===code||d.sc===code).map(d=>({...d,primary:d.pc===code,points:d.pc===code?d.pp:d.sp,indicator:d.pc===code?d.pi:d.si}))
 const group=b=>evidence.filter(d=>d.primary===b)
 if(group(true).length!==5||group(false).length!==5)throw Error('Missing observations')
 const total=b=>group(b).reduce((t,d)=>t+d.points,0)
 return {name,code,evidence,p:total(true),s:total(false),score:3.5*total(true)+1.5*total(false)}
 })
 return {ratings,average:ratings.reduce((t,r)=>t+r.score,0)/10}
}
function actionButtons(i,r){
 return ordered(i).map((j,k)=>{
 const a=r[3+j].split('~')[0],m=scored?entry(path,j).method:''
 return '<button class="opt" data-recall="'+(!scored&&r.memory?.j===j)+'" onclick="pick('+k+')"><span class=num>'+ABC[k]+'</span><span>'+(!scored&&r.memory?.j===j?'◆ ':'')+a+(m?'<span class=method>'+m+'</span>':'')+'</span></button>'
 }).join('')
}
function home(i){
 const label=i===50?(scored?'View my results':'View ending'):i?'Resume · '+i+'/50':scored?'Start scored voyage':'Begin story'
 return `<div id=intro><div class=tag>THE COMPETENCY LAB &nbsp; / &nbsp; CHAPTER I</div><h1>Glasswake</h1><p class=narr>Seventeen years after your father vanished, a sinking ferry sends a distress call in his voice.</p>
 <div class=modes><button aria-pressed="${scored}" onclick="switchRun(true)">Scored pilot</button><button aria-pressed="${!scored}" onclick="switchRun(false)">Story only${legacy.length?' · '+legacy.length+'/50':''}</button></div>
 <p class=brief>${scored?'Choose both the action and how you carry it out. After 50 decisions you’ll get a ten-skill report. These experimental ratings are for reflection only.':'Play without numerical scores. Earlier Glasswake saves continue here.'} Each mode saves separately in this browser.</p>
 <div class=actions><button class=gold onclick="start()">${label} →</button><button onclick="panel('Map')">Explore map</button></div></div>`
}
const practice={
 S:'Before a team decision, name one assumption you might be making. Ask a colleague what you missed.',
 C:'Give a teammate a short brief. Ask them to repeat the next step and deadline in their own words.',
 K:'Before accepting a claim, find one independent source and one fact that could change your view.',
 E:'Ask someone under pressure what kind of help they want. Check back after the task.',
 P:'Define a small test and a fallback before committing resources to a solution.',
 T:'At your next meeting, agree on who owns each task and when the team will regroup.',
 R:'Choose a warning sign that would make you switch plans. Rehearse the switch once.',
 I:'Volunteer for one unassigned task. Set a check-in time and report the outcome.',
 A:'Compare two independent measurements, record the difference and explain what could cause it.',
 J:'Before sharing a file, check permission and remove personal details that the recipient does not need.'
}
function skillPanel(r){
 const focus=[...r.evidence].filter(d=>d.primary).sort((a,b)=>b.points-a.points)
 return `<details class=skill><summary><span>${r.name}</span><b>${r.score.toFixed(1)}</b><span class=bar><i style="width:${r.score}%"></i></span></summary>
 <div class=inside><small>Primary ${r.p}/20 · Secondary ${r.s}/20</small>
 <p><b>From your expedition · ${focus[0].scene}</b><br>${focus[0].method}</p>
 <p><b>Revisit · ${focus.at(-1).scene}</b><br>You chose “${focus.at(-1).action}”. ${land?'What other approach could you try here?':'What else could you do to '+focus.at(-1).indicator.toLowerCase()+'?'}</p>
 <p><b>Try this at work</b><br>${practice[r.code]}</p>
 <details class=evidence><summary>See all 10 choices</summary>${r.evidence.map(d=>`<section><small>${d.step} · ${d.scene} · ${d.primary?'Primary':'Secondary'} · ${d.points}/4</small><br><b>${d.indicator}</b><br>${d.display}. ${d.action} — ${land?d.effect:d.method}</section>`).join('')}</details></div></details>`
}
function assessmentHTML(){
 const a=assess(path);if(!a)return '<p>Complete a scored voyage first.</p>'
 const v=voyageView(a)
 return `<article class=results><small>THE COMPETENCY LAB · ${W[0].toUpperCase()} · ${rubric.version}</small>
 <div class=heroScore><div><small>SIGNATURE PROFILE</small><h2>${v.title}</h2>${endings[typeof saga!=="undefined"&&land?4-choice(path,49):path[49]]} · 50 decisions</div><div class=dial style="--value:${a.average}%"><div>${a.average.toFixed(2)}<small>OUT OF 100</small></div></div></div>
 <p>${v.blurb}</p><button class=pdfBtn onclick="downloadVoyage(this)">Download PDF</button> <button onclick="printResults()">Print</button><p>This pilot describes choices made in one story. It has no pass mark or validated career benchmark. It is not a hiring assessment.</p>
 
 <h3>Explore your decisions</h3><p class=hint>Open a skill for examples and a workplace exercise.</p>
 ${v.ranked.map(skillPanel).join('')}
 ${coaching(v,true)}${coaching(v,false)}<p>${profileRule}</p>
 <h3>How this was calculated</h3><p>Each decision contributes to two skills. Each skill has five primary and five secondary ratings. Its score is 70 × primary total ÷ 20 + 30 × secondary total ÷ 20. The index averages all ten scores.</p>
 <p>The available ratings run from 1 to 4. ${land?'Each rating reflects a choice in this expedition.':'Random choices average 62.5 on this scale.'} A score is neither a percentage correct nor a percentile. Time, hints, story rewards and the puzzle have no effect.</p></article>`
}
function printResults(){
 const page=document.createElement('div')
 page.id='printReport';page.innerHTML=assessmentHTML()
 page.querySelectorAll('details').forEach(d=>d.open=true)
 document.body.append(page);pop.close()
 const cleanup=()=>{page.remove();if(!pop.open)pop.showModal()}
 window.addEventListener('afterprint',cleanup,{once:true})
 try{window.print()}catch{cleanup()}
}

// One remembered action changes an available method, while retaining its destination.
const consequences={
 9:[0,[
 [1,'Nami kept the knot you cut from the rail. The nurse knows who tied it.','Show Nami’s knot at the rescue station'],
 [2,'The fishermen you called have saved a place at the dock.','Meet the fishermen at the dock'],
 [0,'The brass key bears the mark of a lantern maker.','Find the maker at the market'],
 [3,'The girl on the radio left the channel open.','Call her back through the tower']]],
 14:[9,[
 [0,'The lantern seller sends you a bidder’s pass.','Use the pass at the auction'],
 [3,'The nurse saved you a seat above the square.','Join her on the clinic balcony'],
 [1,'The dock guard recognises the warehouse sign.','Follow the guard into the alley'],
 [2,'The radio operator tracks the last call to a shop.','Find the compass seller who called']]],
 21:[19,[
 [1,'The spare air lets you stay under a little longer.','Check the trapped air with your spare tank'],
 [0,'You can still feel the rope pulling towards the road.','Follow your rope to the stone road'],
 [3,'Your lamp reveals a face cut into the stone.','Shine the prism at the statue'],
 [2,'The waterproof map shows a pump behind the wall.','Use the map to reach the pump']]],
 27:[19,[
 [2,'Your spare tank has enough air to move one wheel.','Push the gears back with a burst of air'],
 [1,'Your safety rope reaches a beam above the door.','Tie the beam in place with your rope'],
 [3,'Your prism lights up a release pin beside Kael.','Show Echo the pin with your lamp'],
 [0,'The map marks a safe place to cut.','Cut at the mark on your map']]],
 35:[0,[
 [1,'Nami found the owner of your rescue boat. He offers another trip.','Send the rescue boat back out'],
 [2,'The fishermen still have three flares from the rescue.','Use the flares to light the hill fires'],
 [3,'The brass key opens a box of signal mirrors.','Unlock the mirrors and aim them at sea'],
 [0,'The girl taps out the rhythm of your first radio call.','Flash her code with the tower lamp']]],
 41:[25,[
 [0,'Dad’s old message mentions a beach beyond the tower’s reach.','Ask what we buried on that beach'],
 [1,'You saved the names of two sailors who knew Dad.','Bring both sailors in to identify him'],
 [3,'The door plan shows a way to cut the memory link.','Use the plan to disconnect the wire'],
 [2,'Your map shows two rooms where sound cannot pass.','Test each voice in a separate room']]],
 45:[35,[
 [3,'The lamp can tell each team when its turn starts.','Use the lamp to share power in turns'],
 [1,'The messengers are waiting beside the search boats.','Power the boats and send the messengers'],
 [2,'The hill fires show the tide closing in on the gate.','Use the last line to shut the sea gate'],
 [0,'A mirror flashes a call for help from the clinic.','Send power to the clinic first']]]
}
function recall(p,r){
 const rule=consequences[p.length]
 if(!rule)return
 const [origin,actions]=rule,[j,note,label]=actions[p[origin]]
 r.memory={origin,j,note,label}
 r[3+j]=label+'~'+r[3+j].split('~')[1]
}
const relics=[
 ['The rescue','Rail','Flare','Key','Radio'],
 ['The harbour','Lantern','Clinic','Dock','Tower'],
 ['The dive','Air','Rope','Prism','Map'],
 ['The file','Voice','Names','Door','Route'],
 ['The warning','Lamp','Boat','Fire','Mirror']
]
const where=[0,9,19,25,35]
const signs=['★','◆','☾','▲','✿']
const legend=['Star','Diamond','Moon','Peak','Flower']
const chapterStamps=['Ferry','Market','Reef','Tower','Signal']
const clues=['The first person you helped','The place you chose at dawn','What you took underwater','The file you saved','How you warned the boats']
function token(j){return (path[where[j]]+j)%5}
function seal(j){let v=token(j);return '<span class=rune>'+signs[v]+'</span> '+legend[v]}
function fragments(){
 return '<section class=fragments><small>Signal book · '+where.filter(i=>path.length>i).length+'/5</small>'+where.map((i,j)=>'<div><span>'+relics[j][0]+' · '+(path.length>i?relics[j][path[i]+1]:'Waiting')+'</span><b>'+(path.length>i?seal(j):'—')+'</b></div>').join('')+'</section>'
}
const codesKey='glasswake-endings-v1'
let collection={}
try{collection=JSON.parse(localStorage.getItem(codesKey))||{};if(typeof collection!=='object')collection={}}catch{}
function rememberEnding(){
 if(path.length!==50)return
 collection[path[49]]=true
 try{localStorage.setItem(codesKey,JSON.stringify(collection))}catch{}
}
function gallery(){
 return '<section class=gallery><small>Endings found · '+endings.filter((_,k)=>collection[k]).length+'/4</small>'+endings.map((v,k)=>'<div class="'+(collection[k]?'known':'hiddenEnd')+'"><b>0'+(k+1)+'</b> '+(collection[k]?v:'Undiscovered')+'</div>').join('')+'</section>'
}
function chart(s){
 const current=Math.min(4,Math.floor(path.length/10))
 return '<div class=atlas><img src=map.png alt="Glasswake lies west of the lighthouse."></div><div class=track>'+acts.map((a,i)=>'<button '+(i>current?'disabled':'')+' class="'+(i===current?'active':'')+'" onclick="visit('+i+')" aria-label="'+a+'"><b>'+(path.length>=10*i+10?'✓':'0'+(i+1))+'</b>'+chapterStamps[i]+'</button>').join('')+'</div><div id=leg>'+leg(current,s)+'</div>'+fragments()+gallery()
}
function leg(i,s){
 let start=i*10,end=Math.min(path.length,start+10),now=path.length<50&&end===path.length&&end<start+10
 return '<h3>'+acts[i]+' · '+(end-start)+'/10</h3><ol class=ports start="'+(start+1)+'">'+s.log.slice(start,end).map(e=>'<li>'+e.title+' <span>'+e.label+'</span></li>').join('')+(now?'<li class=here>'+scenes[node(path)][1]+' · You are here</li>':'')+'</ol>'
}
function visit(i){
 $('leg').innerHTML=leg(i,calc(path))
 pop.querySelectorAll('.track button').forEach((b,k)=>b.classList.toggle('active',i===k))
}
let taps=[],errorNote=''
function receiver(){
 if(path.length!==50)return
 taps=[];errorNote='';panel('Receiver')
}
function pressRune(i){
 if(taps.length>=5||path.length!==50)return
 errorNote=''
 if(token(4-taps.length)===i)taps.push(i)
 else errorNote='Static. Try a different symbol. The earlier signals are still locked in.'
 $('radio').innerHTML=tuner()
 if(taps.length===5){collection.signal=true;try{localStorage.setItem(codesKey,JSON.stringify(collection))}catch{}}
}
function tuner(){
 if(taps.length===5)return '<article class=after><small>Private channel · 06</small><h2>North of the ice</h2><p>Echo goes quiet. A woman hums the tune you used to hear through the cabin wall.</p><p>“Ren? It’s Mum. I’ve been sending this every night for seventeen years.”</p><p>'+['“I saw your tower change watch. Now we can call without being recorded.”','“I counted five lights across the water. There’s room for a sixth up here.”','“That blank part of your chart? I drew it that way. Follow the blue ice.”','“You found our channel. Leave the lamp off. The stars will bring you here.”'][path[49]]+'</p><p>A pencil rolls across Dad’s desk. He picks it up and circles one word on your chart.</p><strong>FROSTLINE</strong></article>'
 return '<p>Echo found a hidden call. Play the five symbols from your signal book <b>from bottom to top</b>. This optional puzzle does not change your report.</p><div class=slots>'+Array.from({length:5},(_,i)=>'<b>'+(i<taps.length?signs[taps[i]]:'·')+'</b>').join('')+'</div><div class=track>'+signs.map((v,i)=>'<button onclick="pressRune('+i+')"><b>'+v+'</b>'+legend[i]+'</button>').join('')+'</div><p role=status>'+(errorNote||'Next signal · '+relics[4-taps.length][0])+'</p>'+fragments()
}
function epilogue(s){
 let used=s.log.filter(e=>e.returned),n=used.length
 return '<section class=echoes><small>Your choices came back</small><p>'+['Nami ties a knot in your sleeve so you will remember the broken rail.','Two fishing boats salute you with one last red flare.','The little brass key from the ferry now hangs beside your compass.','A child on the radio finishes the count. Everyone made it home.'][path[0]]+'</p><p>'+['Dad finally tells you why he left.','The lost sailors have their names back.','Mira keeps the door plan so nobody can be trapped inside again.','Your sea map gives the next dive team a safe way home.'][path[25]]+'</p>'+(n?'<details><summary>Earlier choices you used again · '+n+'</summary>'+used.map(e=>'<p>'+e.returned+' → '+e.label+'</p>').join('')+'</details>':'')+'</section><button class=gold onclick="receiver()">Decode the sixth signal →</button>'
}

const saga=[null,{
 cast:['Race official','Team Ash','The ice wall','Relay steward','Valley council'],
 stages:['The qualifying climb','The timing scandal','The ice trials','The final relay','The valley hearing'],
 hints:['Watch the weights and the timing tags.','Why would a clock show a run before the start?','Can a test stamp look like a real finish?','Consider a signal that works in fog.','Both villages need seats on the lift.'],
 endings:['The shared summit','The silver badge','The next ascent','A child’s trophy'],
 finish:['Two flags fly from the first school lift. Lio joins your board as the second captain.','You spot a test stamp before the next race. This time the clock starts clean.','The valley teams design a new route. Lio is the first to sign up.','A junior relay starts on the village steps. For once the cup stays below the summit.'],
 memory:[[8,'A marshal vouches for your honesty','The rival has found his tag','Your coach backs your account','A second tag complicates your appeal'],[18,'Your aunt lends you a diagram','The judges respect your distance','A friend brings a message from your aunt','Aunt and sponsor now share the blame'],[24,'The runners approve the finish camera','The camera shows only approved runners','Your lane is absent from the broadcast','The sponsor sells the replay'],[34,'Your evidence keeps the tie official','A photo clears the protest','The neutral runner confirms both times','The protest delays the hearing'],[41,'The ticket rule is finally clear','The charter now hangs by the lift','The extension becomes an annual grace day','The next team requests the missing page']]
},{
 cast:['Stall ledger','Caravan master','The potter','Night clerk','Spring council'],
 stages:['The inherited stall','The caravan lease','Beneath the bazaar','The night market','The spring charter'],
 hints:['A chipped weight affects earlier buyers too.','Separate rights to draw water from the right to sell it.','Follow the missing water below the stalls.','Consider the customers who cannot visit by day.','Think about who can turn the water off.'],
 endings:['The public fountain','The maker’s court','The circle of owners','The family sign'],
 finish:['A child fills a cup without paying. Your stall now funds the well keeper.','Apprentices carve your first price into their new workshop.','Each household receives a voting tile. Their first decision buys shade for the queue.','Your family opens the shutters at dusk. The first customer pays with a date stone.'],
 memory:[[6,'A potter brings matching lids','Two potters arrive for work','Your sample seal softens in the heat','A loose lid rattles'],[16,'Two bearings point west','A former owner remembers a gate','A repeated interval points to noon','The legend draws a curious crowd'],[28,'The widow brings her receipts','The council records the exception','A fruit basket arrives from the widow','The widow brings a dry branch'],[34,'The public terms are on the wall','Your brother has made his first payment','The clerk signs your book','A missing deposit causes questions'],[47,'The drain feeds a row of palms','The trough attracts another caravan','A builder follows the old water line','Children cover the mud with tiles']]
},{
 cast:['Field notebook','Iri','The carver','Village choir','Research circle'],
 stages:['The impossible call','An egg in the canopy','The singing roots','A forest orchestra','The public record'],
 hints:['Keep other explanations open when a sound feels familiar.','Watch who visits the nest.','Could wood produce the sound?','Listen separately to the living calls and the echoes.','Distinguish a confirmed observation from a hope.'],
 endings:['The listening lab','The music school','The long census','The silent grove'],
 finish:['A singer hears an extra note in your first recording. A new investigation begins.','The oldest singer conducts the first class with a leaf.','A year later the sighting remains uncertain. The census has mapped eleven nesting grounds.','As you leave, the leaves sing a name you have never heard.'],
 memory:[[7,'The choir brings its own tape','The singers offer a group vote','The owners bring their first recording','You have only the lab track'],[12,'The broad map protects the fork','Visitors circle the valley','The coordinates stay restricted','Tourists gather below the nest'],[26,'The cast sits beside the microphone','The root still sings freely','The model helps a student find the pitch','The keeper marks the cut for repair'],[34,'Your separate watch catches a shadow','A specialist requests clearer evidence','The extra camera catches a wing','The two songs are tangled in the file'],[42,'The flute hangs at the gate','New signs guide visitors','The cutter opens his shed to students','An unsigned form lies on a bench']]
},{
 cast:['Carriage clock','Eda','Stationmaster','The mirror','The conductor'],
 stages:['Eight minutes','The mirror coach','The lake station','The missing bar','The first dawn'],
 hints:['Look for something that survives midnight.','Listen for a skipped note.','Can a song cross where people cannot?','Find a way to stay together across different years.','Tomorrow is finally possible.'],
 endings:['Keeper of crossings','The mirror archive','The rolling orchestra','One morning'],
 finish:['The first timetable lists years instead of hours. A traveller asks for a winter she missed.','A visitor finds her younger voice inside the glass. You draw the curtain for her.','Eda writes a ninth bar. When you play it the train passes midnight without slowing.','The tea stays warm long enough to drink. There is no second chance and no need for one.'],
 memory:[[2,'Only the ticket has a scratch','Your scarf is loose again','Snow has covered your words','Your memory comes back in pieces'],[14,'The mirror reveals no numbers','The passenger remembers breakfast','A riddle appears in the glass','A silver lottery ticket appears'],[23,'The sealed letter warms in your pocket','The envelope reads tomorrow','Eda still holds the letter','The opened page is blank'],[36,'The curtain opens on the listening seat','A companion holds the child’s hand','The stationmaster guards the recording','The goodbye echoes in every car'],[46,'Six voices join the archive','Only the timetable remains public','The corrected date is stamped in gold','A stranger buys the glass']]
}][region]
const route=land?[null,skyreach,sunvault,verdant,frostline][region].split('\n').map((row,i)=>{
 const [title,q,...opts]=row.split('|'),[pc,sc]=title
 const actions=opts.map((action,j)=>({action,pp:[4,3,2,1][j],sp:[4,2,3,1][j]}))
 const offset=(i*3+region)%4
 return {name:title.slice(3),q,pc,sc,actions:actions.slice(offset).concat(actions.slice(0,offset))}
}):[]
function trailPlaces(){return saga.stages}
function choice(p,i){return route[i].actions[p[i]].pp}
function memoryLine(i){
 if(!i||i%10)return ''
 const [k,...lines]=saga.memory[i/10-1];return lines[4-choice(path,k)]+'. '
}
function trailNode(p){
 let i=p.length,d=route[i];if(!d)return null
 let q=d.q.replace(/\[([^\]]+)\]/g,(_,x)=>x.split('/')[4-choice(p,i-1)])
 if(forks?.[i])q=forks[i][4-choice(p,i-1)];return {...d,q}
}
function trailEntry(p,j){
 const d=trailNode(p),a=d.actions[j]
 return {...a,method:a.action+'.',effect:d.q.split('?')[0]+'?',id:W[0]+'-9-'+p.length+'-'+j,pc:d.pc,sc:d.sc,pi:rubric.skills[d.pc],si:rubric.skills[d.sc]}
}
function trailArt(p){
 // Pick a different unused frame for each option, starting with the closest chapter.
 const order=[]
 for(let row=0;row<6;row++){
 if([0,1,3,5].includes(row))for(let j=0;j<4;j++)order.push(4*[0,1,3,5].indexOf(row)+j)
 for(let j=0;j<6;j++)order.push(16+row*6+j)
 }
 let chosen=order.shift()
 for(let i=0;i<p.length;i++)chosen=order.splice(p[i]%order.length,1)[0]
 return chosen
}
function trailStage(p){
 const n=trailArt(p),id=n<16?['land'+region,4,n]:['path'+region,6,n-16]
 $('scene').innerHTML='<div class="vista">'+shot(id,50,1.09)+'</div>'
}
function partName(i){return trailPlaces()[Math.min(4,Math.floor(i/10))]}
function trailRender(){
 const i=path.length,last=i?trailNode(path.slice(0,-1)).actions[path[i-1]]:null
 trailStage(playing?path:[]);window.scrollTo(0,0)
 $('foot').innerHTML='<span>'+W[0]+' · '+W[1]+'</span><a href="index.html">Choose another world</a><span>'+(saved?'Saved locally':'Session only')+'</span>'
 if(!playing){main.innerHTML=home(i).replace('Glasswake',W[0]).replace('CHAPTER I',W[1].toUpperCase()).replace('Seventeen years after your father vanished, a sinking ferry sends a distress call in his voice.',W[2]).replace('Choose both the action and how you carry it out.','Your choices shape the story.').replace('Earlier Glasswake saves continue here.','').replace('Start scored voyage','Start expedition');return}
 if(i===50){
 const finish=saga.finish
 main.innerHTML=`<div class=end><small>${W[0]} · Ending 0${5-choice(path,49)} / 04</small><h2>${endings[4-choice(path,49)]}</h2><p class=narr>${finish[4-choice(path,49)]}</p><p>${memoryLine(50)}</p>${scored?'<button class=gold onclick="panel(\'Report\')">View competency report →</button> <button class="pdfBtn" onclick="downloadVoyage(this)">Download PDF</button>':''}<button onclick="panel('Log')">Journey log</button><button onclick="panel('Restart')">Play again</button><a href="index.html">Other worlds →</a></div>`;return
 }
 let r=trailNode(path),speaker=saga.cast[Math.floor(i/10)]
 let q=r.q.replace(/^the /,'The '),turn=q.lastIndexOf('. ')+1
 const carry=memoryLine(i)
 main.innerHTML=`<div id=play><div><div class=tag>${W[0]} · ${partName(i)}</div><h2>${r.name}</h2>${last?'<div class=link>Your move · '+last.action+'</div>':''}<div class=speaker>${speaker}</div><p class=narr>${carry} ${q.slice(0,turn)}<em>${q.slice(turn)}</em></p></div><div><div class=row><small>Make your move</small><small>${i+1} / 50</small></div><div class=meter><i style="width:${2*(i+1)}%"></i></div>${ordered(i).map((j,k)=>'<button class=opt onclick="pick('+k+')"><span class=num>'+ABC[k]+'</span><span>'+r.actions[j].action+'</span></button>').join('')}</div></div>`
}
function trailPanel(type){
 const i=path.length,act=Math.min(4,Math.floor(i/10))
 let txt='',title=type
 if(type==='Report'){title='Competency report';txt=assessmentHTML()}
 if(type==='Map'){
 title=W[0]+' · Route'
 txt=trailPlaces().map((place,j)=>'<div class="journal"><small>'+(j<act||i===50?'✓ Reached':j===act?'Current stage':'Ahead')+' · '+(10*j+1)+' to '+(10*j+10)+'</small><h3>'+place+'</h3>'+saga.hints[j]+'</div>').join('')
 }
 if(type==='Log')txt=path.map((j,k)=>'<div class=journal><b>'+(k+1)+' · '+trailNode(path.slice(0,k)).name+'</b><span>'+trailNode(path.slice(0,k)).actions[j].action+'</span>'+trailNode(path.slice(0,k)).q+'</div>').reverse().join('')||'Make your first move to start a log.'
 if(type==='Echo'){title='Hint';txt='<p>'+saga.hints[act]+'</p>'}
 if(type==='Menu')txt='<p>Use A to D, keys 1 to 4 or tap a choice. This expedition saves separately.</p><button onclick="playing=false;pop.close();render()">Title screen</button> <button onclick="panel(\'Restart\')">Restart</button> <a href="index.html">Other worlds</a>'
 if(type==='Restart')txt='<p>Clear only this '+(scored?'scored':'story')+' run in '+W[0]+'?</p><button class=gold onclick="reset()">Start over</button>'
 pop.innerHTML='<div class=row><h3>'+title+'</h3><button onclick="pop.close()">Close</button></div>'+txt;if(!pop.open)pop.showModal();pop.scrollTop=0
}
// Alternate scenes keyed to the previous choice. Each keeps this stop's two observations.
const forks=[null,{
 1:['The rope team wants a pace for the next bend. Which wind reading sets it?','The shortcut divides around three flags. Which side is sheltered?','Your coach doubts the flag nearest the wall. How can you check it?','The favourites stop under a flapping banner. Is it safe to pass?'],
 10:['The marshal opens the race book for you. How can Ash have a summit time before the start?','An abandoned tag is stamped before sunrise. Could that explain the time beside Ash?','Following the bell brings you to the timer. Why does Ash already have a finish time?','The gate display lists Ash as finished before the bell. How could you tell if that entry is real?'],
 20:['Your detour ends at a narrow ice tunnel. How do the packs get through?','On foot you reach a narrow slit in the rock. How can you lighten the crossing?','A new lane opens but the judge allows only one pack at a time. How do you organise the transfer?','The lift stops at a narrow service hatch. How do you get the team’s gear through?'],
 30:['An independent judge orders a relay. Who should open it?','While you pause, Pia proposes a relay. How will you pick the first runner?','The ruling calls for a relay to settle the dispute. How do you form your team?','An appeal overturns your penalty. How do you prepare your runners for a tie-breaking relay?'],
 40:['Your written account and the photo show a tie. What should each village receive?','The unseen lane crossed at exactly the same time. How do you split the prize?','A replay proves the tie. What terms will both captains hear?','The judges interrupt your party to declare a tie. What can you offer the other village?']
},{
 1:['Your inventory turns up six baskets of soft dates. How do you protect them?','The jar display occupies your only shaded shelf. Where can you shelter the fruit?','The lender leaves you waiting in the midday sun. How can the dates stay cool?','The first customer points at melting fruit. What can shade the stall today?'],
 10:['A leasing agent offers exclusive access to the only well. What will you sign?','An old lease turns up in your account book. Whose access should it protect?','The second auction sells exclusive rights to the town well. What terms would you bid for?','The winning bidder wants to sublet the well to you alone. Who gets to draw water?'],
 20:['The gate market faces a tower. Three reflected dots hit it at noon. Where is the door?','A small cart squeezes into a courtyard of moving reflections. Which mark opens the tower?','The porters discover three sun marks on a sealed tower. How will you test the lock?','As you wait, the disc lights up three blocks in the gate tower. How do you enter?'],
 30:['Someone blames the short orders on tainted dates. What facts go on the board?','Your forecast review turns up a rumour about poisoned fruit. How do you report it?','Future buyers fear contamination from a blue pipe. What notice do they need?','Customers demand their deposits back over a poisoning rumour. What is your public response?'],
 40:['The lender leaves and a new spring starts flowing. How do you revise prices?','While you weigh the offer, a spring doubles supply. What happens to your price list?','The council brings news of a spring. What price would reflect the new supply?','Your face is on the lender’s posters when a spring opens. How will you price the extra water?']
},{
 1:['The recording contains two overlapping notes. How will the lab identify the call?','The old clips contain no match. What report goes to the listening team?','Iri draws a curled feather. How will you link the sketch to this morning’s sound?','An echo answers from the far bank. How can your team document it?'],
 10:['Your request buys a day to examine the canopy. What can the builder set up?','During the night shift you hear a sound high up. How can the builder give you a view?','The botanist spots a branch above the leaves. How do you explain what you need built?','A cutter hears the song and offers help. What viewing platform do you propose?'],
 20:['Two calls sound a minute apart along your kilometre corridor. Can one bird make both?','Your smaller survey puts a kilometre between two calls just a minute apart. Are they connected?','Your mentor hands you two records a minute and a kilometre apart. What could explain them?','The reserve committee wants a count. Do two calls a kilometre apart in one minute mean two birds?'],
 30:['The choir hears its own voice and refuses to perform for tourists. What replaces the concert?','Hearing their private song in your notes upsets the singers. How do you adapt the show?','The singers dislike your proposed imitation. How can you change the programme?','The choir objects to your claim about the grove. What event could respect their wishes?'],
 40:['Your comparison identifies a flying squirrel. How should the team revise the claim?','A side camera reveals the wings were a squirrel’s skin. What do you tell your team?','Without the green filter the animal is clearly a squirrel. Who corrects the notes?','Reporters arrive to find a squirrel. What do you say to the researchers?']
},{
 1:['After eight kilometres you hear your own voice predicting darkness. How do you warn the carriage?','The conductor denies a second station. Your voice predicts a blackout. What do you say?','Exactly eight minutes later your voice comes over the speaker. What warning do you pass on?','The rails run straight. The speaker uses your voice to predict a blackout. How do you explain it?'],
 10:['Your witnesses see your older face crying in the glass. How do you approach it?','The owner shows you a weeping version of yourself in a mirror. How do you respond?','Eda steps inside and points at your older self. How do you meet the stranger’s tears?','The lock opens onto a mirror. An older you is sobbing behind it. What do you do?'],
 20:['Three railway workers notice you observing their coach. How do you compare their accounts of the final journey?','The workers mistake your uniform for their captain’s. How do you check their conflicting stories?','Three baggage handlers disagree on the train’s destination. How do you reconstruct it?','A name fades in the diary. Three retired workers claim they knew the writer. How do you check their routes?'],
 30:['Your request opens a stop for ninety seconds. What boarding signal do you give?','A buried plate announces a ninety-second stop. How do you time boarding?','Both drivers agree to stop for ninety seconds. How will riders know when to move?','The stationmaster grants a ninety-second window. How do you cue the passengers?'],
 40:['The joined coaches see daylight. What do you say to those who fear the sun?','A light turns into the first sunrise in years. How do you ease people into morning?','The conductors ask you to introduce dawn to the night travellers. What do you tell them?','The old rhythm fails and sunlight pours through the gaps. How do you reassure the carriage?']
}][region]

const guides={
A:['The Cartographer','You compared signals to find a route.','Comparing sources helps a team spot errors before a small discrepancy becomes an expensive decision.','One reading can hide a change in timing or scale.','Record two sources and explain any mismatch in a single sentence.'],
T:['The Crew Builder','You brought the crew into the plan.','Shared roles make it easier for people to catch missed tasks and step in when someone needs help.','Even willing teammates can do the same task twice if ownership is unclear.','Ask each teammate to confirm their part before the meeting ends.'],
I:['The Pathfinder','You took responsibility for the next move.','Taking charge of the first step gives others a clear point of contact and a reason to follow up.','Waiting for someone else to take charge can leave a critical task unattended.','Finish one task by the agreed time and send an update without being prompted.'],
K:['The Investigator','You questioned the first explanation.','Looking for conflicting evidence helps a team change direction before it commits to a weak explanation.','The first plausible explanation can make later clues easy to overlook.','Document one alternative explanation and the evidence that ruled it in or out.'],
J:['The Guardian','You considered who could be affected.','A clear record of permission protects people who cannot speak for themselves when a decision is made.','Sharing more than a task requires can expose personal information.','Keep a short record of who approved the disclosure and what you removed.'],
P:['The Shipwright','You found practical ways past obstacles.','Testing a small change before committing resources makes a failed attempt easier to reverse.','A quick fix may leave the cause untouched. If it fails, the team needs a second option.','Write down what would count as success and when you would use the fallback.'],
C:['The Signal Keeper','You made the next step clear to others.','A message that names the action and checks understanding can prevent errors during a rushed handover.','A person may hear the message and still be unsure what to do first.','Compare their reply with your brief and correct one gap before work starts.'],
S:['The Compass Keeper','You recognised where your judgement needed a check.','Naming a personal limit makes it easier for colleagues to challenge an assumption without creating conflict.','A strong personal preference can narrow the options you consider.','Write down one way the feedback changed or confirmed your decision.'],
E:['The Harbour Light','You noticed how others were feeling.','Checking what support someone wants can help them raise concerns they might otherwise keep quiet.','Offering help too quickly can mean solving a different problem from the one someone is facing.','Note what help they asked for and whether they found it useful.'],
R:['The Tide Reader','You changed course when conditions shifted.','Having a trigger for changing plans helps a team adapt while keeping its original goal in sight.','Changing too late can waste resources. Changing too often can confuse the team.','Record which signal triggered the switch and what happened next.']
}
function voyageView(a){
 const ranked=[...a.ratings].sort((x,y)=>y.score-x.score||y.p-x.p),first=ranked[0],high=first.score>80
 const [name,line]=guides[first.code]
 const strengths=ranked.slice(0,3),growth=ranked.slice(-3).reverse()
 const title=high?name:'The Explorer'
 const blurb=(high?line:'Your next voyage starts with a skill to build on.')+' '+first.name+' led at '+first.score.toFixed(1)+'. '+ranked[1].name+' also stood out at '+ranked[1].score.toFixed(1)+'.'
 return {ranked,strengths,growth,title,blurb}
}
function exampleFor(r,up){
 return r.evidence.filter(d=>d.primary).sort((a,b)=>up?b.points-a.points:a.points-b.points)[0]
}
function coaching(v,up){
 return '<h3>'+(up?'Your strongest signals':'Development priorities')+'</h3><div class=coachGrid>'+(up?v.strengths:v.growth).map(r=>{
 const d=exampleFor(r,up),g=guides[r.code]
 return '<section><b>'+r.name+' · '+r.score.toFixed(1)+'</b><p>Decision '+d.step+' · '+d.scene+'<br>“'+d.method+'”</p>'+g[up?2:3]+'<p>'+(up?'Keep practising':'Next task')+' · '+practice[r.code]+'</p>'+(up?'':'<b>Check progress</b><br>'+g[4])+'</section>'
 }).join('')+'</div>'
}
const profileRule='The highest score above 80 sets your profile. Otherwise you receive The Explorer. Ties use primary points, then the original skill order. Priorities are relative to this expedition.'
function downloadVoyage(btn){
 const a=assess(path);if(!a)return
 try{const pdf=voyagePDF(a,endings[typeof saga!=="undefined"&&land?4-choice(path,49):path[49]],window.jspdf.jsPDF);pdf.save(W[0]+'_Competency_Report.pdf')}
 catch(e){console.error(e);btn.textContent='Retry PDF download';if(!pop.open)panel('Report');else printResults()}
}
function voyagePDF(a,ending,PDF){
 const doc=new PDF({unit:'pt',format:'a4',compress:true}),v=voyageView(a)
 doc.setProperties({title:W[0]+' | '+v.title,author:'The Competency Lab'})
 const navy='#09283D',ink='#112F43',grey='#456075',teal='#00796F',mint='#83ECD2',gold='#FFD495',rust='#A14321',paper='#F2F7F7',white='#FFFFFF'
 const rect=(x,y,w,h,c,r=0)=>{doc.setFillColor(c);doc.roundedRect(x,y,w,h,r,r,'F')}
 const text=(s,x,y,size=11,c=ink,b=false,w=510,align='left',font='helvetica')=>{
 doc.setFont(font,b?'bold':'normal').setFontSize(size).setTextColor(c)
 const lines=doc.splitTextToSize(String(s),w)
 doc.text(lines,x,y,{align,lineHeightFactor:1.22})
 return y+lines.length*size*1.22
 }
 const tag=(s,x,y,c=teal)=>text(s.toUpperCase(),x,y,9,c,true)
 const rule=y=>rect(40,y,515,.65,'#D3E0E3')
 const page=(n,part)=>{
 if(n>1)doc.addPage()
 rect(0,0,596,842,white)
 tag('The Competency Lab    /    '+W[0],40,34,navy)
 text(part,555,34,9,grey,true,200,'right')
 rule(48);rule(797)
 text('THE SIXTH SIGNAL    /    '+rubric.version+'     •     DEVELOPMENTAL PILOT',40,817,8,grey,true)
 text(String(n).padStart(2,'0')+'   /   13',555,817,9,navy,true,80,'right')
 }
 const title=(s,y)=>text(s,40,y,28,navy,true,515,'left','times')
 const bar=(x,y,w,h,n,c)=>{rect(x,y,w,h,'#E0EBEC',h/2);rect(x,y,w*n/100,h,c,h/2)}
 page(1,'COMPETENCY REPORT')
 rect(40,67,515,197,navy,12)
 doc.setFillColor(gold).circle(483,115,29,'F')
 doc.setFillColor(navy).circle(472,108,27,'F')
 for(let i=0;i<17;i++)doc.setFillColor(white).circle(367+(i*57)%173,80+(i*37)%82,i%3?.75:1.3,'F')
 if(land){
 doc.setFillColor('#19536A').triangle(350,217,414,134,494,217,'F')
 doc.setFillColor('#328789').triangle(398,217,488,151,549,217,'F')
 doc.setFillColor(region===2?gold:region===3?mint:white).triangle(395,159,414,134,437,158,'F')
 for(let k=0;k<4;k++)rect(357+k*12,222+6*k,186-k*22,1,'#378A90')
 }else{
 for(let i=0;i<6;i++){
 doc.setDrawColor(i%2?'#378A90':'#245C73').setLineWidth(1)
 for(let x=350;x<548;x+=2){let yy=t=>200+i*10+Math.sin(t/22+i*.6)*6;doc.line(x,yy(x),x+2,yy(x+2))}
 }
 doc.setFillColor(mint).triangle(442,160,442,204,409,204,'F')
 doc.setFillColor(white).triangle(446,150,446,204,479,204,'F')
 doc.setFillColor(gold).triangle(403,208,485,208,450,221,'F')
 }
 tag('Your signature profile',60,98,mint)
 text(v.title,60,137,28,white,true,330,'left','times')
 text(v.blurb,60,162,11,white,false,280)
 text(ending+'   /   50 decisions',60,242,10,gold,true,300)
 title('Your competency scores',308)
 text(a.average.toFixed(2),512,309,25,teal,true,110,'right')
 text('/ 100',553,309,12,grey,true,42,'right')
 tag('Ranked by score',41,337,grey)
 ;[0,50,100].forEach(n=>text(n,264+n*2.4,338,9,grey,false,35,n===0?'left':n===50?'center':'right'))
 v.ranked.forEach((r,i)=>{
 const y=365+25*i
 text(r.name,41,y,11,ink,i<3,218)
 bar(264,y-8,240,8,r.score,i<3?teal:'#50778D')
 text(r.score.toFixed(1),553,y,11,navy,true,44,'right')
 })
 rect(40,618,515,101,paper,8)
 tag('How to read this report',54,639)
 text(profileRule,54,658,10,ink,false,480)
 text('Each decision contributes to two skills. Your overall score averages all ten skills. See pages 2 and 3 for coaching and pages 4 to 13 for the choices behind each score.',54,691,10,ink,false,480)
 text('These results describe one expedition. They have no validated career benchmark or pass mark. Use them for reflection, not hiring. Scores are neither percentiles nor percentages correct.',40,749,10,grey)
 for(const up of [true,false]){
 page(up?2:3,up?'STRENGTHS':'DEVELOPMENT')
 title(up?'What worked in this expedition':'What to practise next',91)
 text(up?'These three skills ranked highest. Each example comes from a primary decision.':'These skills ranked lowest within your run. Try one exercise at a time over the next three weeks.',40,115,11,grey)
 ;(up?v.strengths:v.growth).forEach((r,i)=>{
 const y=149+i*214,d=exampleFor(r,up),g=guides[r.code],accent=up?teal:rust
 rect(40,y,515,202,up?'#EFF8F6':'#FFF5EB',10)
 tag((up?'Strength ':'Week ')+(i+1)+'   /   Decision '+d.step+'   /   '+d.scene,56,y+22,accent)
 text(r.name,56,y+48,17,navy,true,430)
 text(r.score.toFixed(1),538,y+48,16,accent,true,56,'right')
 let ty=text('“'+d.method+'”',56,y+69,11,ink,true,480)
 ty=text(g[up?2:3],56,ty+5,10.5,ink,false,480)
 ty=text((up?'Apply it at work   /   ':'Your exercise   /   ')+practice[r.code],56,ty+6,10.5,accent,true,478)
 text((up?'Look for   /   ':'Check progress   /   ')+g[4],56,ty+5,10,grey,false,478)
 })
 }
 a.ratings.forEach((r,i)=>{
 page(4+i,'EVIDENCE    /    '+String(i+1).padStart(2,'0'))
 title(r.name,87)
 text(r.score.toFixed(1),554,88,22,teal,true,70,'right')
 ;[r.p,r.s].forEach((t,k)=>{
 let x=40+k*268
 tag((k?'Secondary  /  30%':'Primary  /  70%')+'     '+t+' of 20',x,115,k?grey:teal)
 bar(x,124,245,7,t*5,k?'#50778D':teal)
 })
 text('Score = 70 × '+r.p+'/20 + 30 × '+r.s+'/20. Each rating ranges from 1 to 4. '+(land?'':'Random play averages 62.5.'),40,151,10,grey)
 r.evidence.forEach((d,j)=>{
 const y=170+j*54
 if(j%2===0)rect(40,y,515,53,paper,4)
 text(String(d.step).padStart(2,'0')+'    '+d.scene+'   /   '+d.indicator,49,y+15,10,ink,true,406)
 text((d.primary?'Primary':'Secondary')+'   '+d.points+'/4',546,y+15,9,d.primary?teal:grey,true,96,'right')
 text(land?d.action+'   /   '+d.effect:d.action+'   /   '+d.method,49,y+31,10,ink,false,496)
 })
 tag('Try this at work',40,743)
 text(practice[r.code],40,763,11,navy,false,508)
 })
 return doc
}

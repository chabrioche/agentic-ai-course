import {readFileSync,writeFileSync} from 'node:fs'
import * as K from './_kit.mjs'
const cats=process.argv[2]!=='objects', out=process.argv[3]
const SP=JSON.parse(readFileSync('design/pixel/sprites.json'))
const {box,boxes,drawing,round,city,lights,OBJECTS,COLORS,INK,WORDS}=K
const themes={
 day:{...K.DAY}, evening:{...K.EVENING}, night:{...K.NIGHT,near:'#33448a'},
 lime:{...K.DAY,wall:'#e6f5c4',shade:'#d3ec9c'}, yellow:{...K.DAY,wall:'#ffc533',shade:'#ffb41f'},
 blue:{...K.DAY,wall:'#0550ae',shade:'#0a5fc7'},
}
const fixed=(s,t)=>s.replace(/class="(\w+)"/g,(m,n)=>t[n]?`fill="${t[n]}"`:m)
const rect=(x,y,w,h,c)=>`<path fill="${c}" d="M${x} ${y}h${w}v${h}h${-w}z"/>`
const sprite=(name,x,bottom,cell,flip)=>{const s=SP[name];return `<g transform="translate(${flip?x+s.w*cell:x} ${bottom-s.h*cell}) scale(${flip?-cell:cell} ${cell})">${s.paths.map(([c,d])=>`<path fill="${c}" d="${d}"/>`).join('')}</g>`}
// things drawn on the 10 px grid of the README banner: top left at x,y, scale s
const at=(x,y,s,content)=>`<g transform="translate(${x} ${y}) scale(${s})">${content}</g>`
const icon=(name,x,bottom,cell)=>{const r=OBJECTS[name].map(l=>l.trimEnd());while(!r.at(-1))r.pop();return at(x,bottom-r.length*cell,cell/10,drawing(r,COLORS))}
const laptop=(x,b,s=1)=>at(x,b-310*s,s,box(4,0,38,27,INK)+box(5,1,36,24,'#26262b')+boxes('#fa500f',[[6,2,1,1]])+boxes('#ffc533',[[8,2,1,1]])+boxes('#78b900',[[10,2,1,1]])+
 [[8,4,1,'#ff8204'],[10,4,5,'#fff'],[16,4,3,'#fff'],[20,4,7,'#fff'],[8,8,1,'#2f81f7'],[10,8,6,'#80b8ff'],[17,8,12,'#6f7486'],[8,10,1,'#2f81f7'],[10,10,6,'#80b8ff'],[17,10,8,'#6f7486'],[8,12,1,'#ffc533'],[10,12,5,'#ffe08a'],[16,12,10,'#6f7486'],[10,14,14,'#fa500f'],[10,16,17,'#78b900'],[10,18,11,'#78b900']].map(([a,c,w,f])=>box(a,c,w,1,f)).join('')+box(0,27,46,2,'#8e9bb5')+box(17,27,12,1,'#5d6883')+box(0,29,46,2,'#3a3a4a'))
const mug=(x,b,s=1,dry)=>at(x,b-90*s,s,(dry?drawing(['ggggggggggg...','gggggggggggdd.','glggggggggg.dd','glggggggggg..d','glggggggggg..d','glggggggggg.dd','gggggggggggdd.','ggggggggggg...','.ddddddddd....'],{g:'#78b900',d:'#5e9200',l:'#a5d63f'}):K.mug(0,0)).replace(/<g class="steam"[\s\S]*?<\/g>/,m=>m.replace('class="steam"','opacity=".8"')).replace(/<g class="steam"[\s\S]*?<\/g>/,''))
const books=(x,b,s=1)=>at(x,b-100*s,s,K.books(0,0))
const lamp=(x,b,t,s=1)=>at(x,b-320*s,s,(t===themes.night?K.glow(0,0,24):'')+K.lamp(0,0,t.arm==='arm'?INK:t.arm))
const pile=(x,b)=>[['#2f81f7','#0550ae',0,340],['#78b900','#5e9200',30,290],['#3a3a4a','#151524',10,310],['#ffc533','#ff8204',40,260]].map(([c,d,dx,w],i)=>rect(x+dx,b-40*(i+1),w,40,c)+rect(x+dx,b-40*(i+1)+30,w,10,d)+rect(x+dx+20,b-40*(i+1),10,40,d)+rect(x+dx+w-20,b-40*(i+1)+10,20,20,'#fff')).join('')
const windowed=(x,y,t,w=32,h=30,s=1,id='w')=>{const q=h/30,F=(l)=>l.map(([x,y,k])=>[x,h-Math.round(y*q),k]),f=F([[0,16,6],[7,20,6],[14,14,5],[19,18,6],[26,19,7]]),n=F([[0,10,8],[8,14,7],[15,8,6],[21,12,7],[28,8,6]])
 return at(x,y,s,box(-2,-2,w+4,h+4,t.frame)+box(-3,h+2,w+6,2,t.sill)+`<clipPath id="${id}"><path d="M0 0h${w*10}v${h*10}H0z"/></clipPath><g clip-path="url(#${id})">`+box(0,0,w,h,t.sky)+(t===themes.night?boxes('#ffffff',[[3,3,1,1],[8,7,1,1],[13,2,1,1],[19,6,1,1],[29,9,1,1]])+round(25,5,3,'#fff4cf'):round(8,7,4,'#ffc533'))+city(f,h,t.far)+city(n,h,t.near,t.side)+(t!==themes.day?lights(n,h,'fill="#ffc533"').replace(/id="\w+"/g,''):'')+'</g>'+box(w/2-.5,0,1,h,t.frame)+box(0,Math.round(h*.42),w,1,t.frame))}
const bubble=(x,y,inner)=>rect(x+10,y,180,150,'#fff')+rect(x,y+10,200,130,'#fff')+rect(x+30,y+150,30,10,'#fff')+rect(x+30,y+160,20,10,'#fff')+inner
const dots=(x,y)=>rect(x+42,y+62,26,26,'#8e9bb5')+rect(x+87,y+62,26,26,'#8e9bb5')+rect(x+132,y+62,26,26,'#8e9bb5')
const ask=(x,y)=>`<path fill="#FA500F" d="M${x+80} ${y+25}h40v12h-40zM${x+68} ${y+37}h24v24h-24zM${x+108} ${y+37}h24v24h-24zM${x+96} ${y+61}h24v12h-24zM${x+90} ${y+73}h20v20h-20zM${x+90} ${y+107}h20v20h-20z"/>`
const steps=(w,t,y=0)=>`<path fill="${t.shade}" d="M${w-380} ${y}h380v110h-380zM${w-270} ${y+110}h270v110h-270zM${w-160} ${y+220}h160v110h-160z"/>`
const bits=(l)=>l.map(([x,y,f])=>rect(x,y,22,22,'#78b900')+rect(x+(f?-22:22),y+22,22,22,'#fff')).join('')
const ground=(kind,w,y,h)=>({
 blue:()=>rect(0,y,w,20,'#2f81f7')+rect(0,y+20,w,h-20,'#0550ae')+rect(0,y+20,w,10,'#043f8c'),
 orange:()=>rect(0,y,w,20,'#ff8204')+rect(0,y+20,w,h-20,'#fa500f')+rect(0,y+20,w,10,'#d63f06'),
 wood:()=>rect(0,y,w,20,'#b4531a')+rect(0,y+20,w,h-20,'#8c3212')+rect(0,y+20,w,10,'#6e260d'),
 grass:()=>rect(0,y,w,20,'#5e9200')+rect(0,y+20,w,h-20,'#78b900')+(h<60?'':Array.from({length:Math.ceil(w/140)},(_,i)=>rect(i*140+30,y+42,60,8,'#5e9200')+rect(i*140+82,y+42,8,16,'#5e9200')+rect(i*140+118,y+50,14,14,'#ffc533')).join('')),
 bench:()=>rect(0,y,w,20,'#151524')+rect(0,y+20,w,h-20,'#3a3a4a')+Array.from({length:Math.ceil(w/72)},(_,i)=>rect(i*72,y,30,10,'#8e9bb5')+rect(i*72+20,y+38,22,22,'#8e9bb5')).join('')}[kind]())
const barHead=()=>cats?sprite('head',24,46,4):`<g transform="translate(28 14) scale(.4)">${drawing(['oooooooo','okkkkkko','okgkkkko','okkwwkko','okkkkkko','oooooooo','........','wwwwwwww'],{o:'#ff8204',k:'#26262b',g:'#78b900',w:'#ffffff'})}</g>`
const noteX=1280-28-WORDS.note.width
const bar=rect(0,0,1280,60,INK)+rect(72+WORDS.name.width+24,0,1,60,'#3a3a40')+rect(noteX-28,0,1,60,'#3a3a40')+barHead()+`<path fill="#fff" transform="translate(72 38)" d="${WORDS.name.path}"/><path fill="#fff" transform="translate(${noteX} 37)" d="${WORDS.note.path}"/>`
const page=(w,h,t,content)=>fixed(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" shape-rendering="crispEdges">${rect(0,0,w,h,t.wall)}${content}</svg>\n`,t)
const {day,evening,night,lime,yellow,blue}=themes
const G=640, slide=(t,g,c,top=0)=>page(1280,720,t,steps(1280,t,top)+c+ground(g,1280,G,80))
const P={}
P.title=cats
 ?slide(day,'orange',bits([[60,470],[960,400,1]])+sprite('kitten',110,G,12)+laptop(400,G,.86)+books(815,G,.85)+sprite('helmet',1015,G,16)+bar,60)
 :slide(day,'orange',lamp(70,G,day,.8)+laptop(330,G,.86)+mug(770,G,1.1)+pile(920,G)+bar,60)
P['section-1']=cats
 ?slide(day,'blue',bits([[60,440],[930,400,1]])+sprite('kitten',110,G,12)+pile(480,G)+sprite('helmet',1000,G,17))
 :slide(day,'blue',bits([[60,440],[1180,380,1]])+icon('magnifier',130,G,15)+pile(500,G)+mug(990,G,1.4))
P['section-2']=cats
 ?slide(evening,'orange',sprite('helmet',150,G,16,true)+mug(470,G,1,1)+mug(680,G,1)+bubble(400,342,dots(400,342))+sprite('dark',880,G,16))
 :slide(evening,'orange',windowed(110,372,evening,32,21,1,'e')+lamp(560,G,evening,.8)+books(850,G,1.2)+mug(1110,G,1))
P['section-3']=cats
 ?slide(night,'wood',windowed(860,372,night,32,21,1,'n')+lamp(60,G,night,.8)+sprite('sleep',300,G,14.5)+mug(700,G,.8))
 :slide(night,'wood',lamp(60,G,night,.8)+laptop(320,G,.8)+windowed(860,372,night,32,21,1,'n')+mug(705,G,.8))
P['section-4']=cats
 ?slide(lime,'grass',bits([[560,430],[1200,380,1]])+sprite('kitten',160,G,12)+sprite('stretch',760,G,13.5))
 :slide(lime,'grass',bits([[60,430],[1200,380,1]])+icon('network',180,G+8,14)+icon('checklist',560,G+16,17)+icon('wrench',920,G+10,16))
P.statement=page(1280,720,blue,steps(1280,blue)+(cats?sprite('kitten',1010,720,13):mug(1020,720,1.6)))
P.activity=page(1280,720,yellow,steps(1280,yellow)+(cats?sprite('helmet',985,G,16):icon('wrench',960,G+10,17))+ground('bench',1280,G,80))
P.recap=slide(day,'blue',bits([[60,420],[1190,440,1]])+(cats?sprite('nap',110,G,10)+sprite('sleep',420,G,13)+at(960,G-128,.8,'').replace('</g>','')+pile(0,160)+'</g>':books(110,G)+laptop(440,G,.62)+mug(850,G)+icon('checklist',1040,G+10,11)))
const panel=(t,g,c)=>page(448,720,t,c+ground(g,448,G,80))
P.peaks=cats?panel(night,'wood',windowed(74,90,night,30,26,1,'p')+sprite('nap',140,G,11)):panel(night,'wood',windowed(74,90,night,30,26,1,'p')+mug(150,G,1.1))
P.valley=cats?panel(day,'blue',steps(448,day)+bits([[40,200]])+pile(54,G)+sprite('kitten',120,G-160,12)):panel(day,'blue',steps(448,day)+bits([[40,200]])+pile(54,G)+mug(150,G-160,1.1))
P.dunes=cats?panel(evening,'orange',steps(448,evening)+bubble(60,170,ask(60,170))+sprite('dark',90,G,18)):panel(evening,'orange',windowed(74,90,evening,30,26,1,'q')+books(110,G,1.1))
// A4 covers
const cover=(t,g,c)=>page(1280,1110,t,`<g transform="translate(0 180)">${steps(1280,t)}</g>`+c+ground(g,1280,1000,110))
P['cover-lesson']=cats?cover(day,'orange',bits([[70,640],[590,560,1]])+sprite('kitten',90,1000,17)+pile(450,1000)+sprite('helmet',880,1000,22)):cover(day,'orange',lamp(60,1000,day,1.2)+laptop(340,1000,1.15)+pile(900,1000))
P['cover-lab']=cats?cover(yellow,'bench',laptop(110,1000,1.2)+sprite('helmet',830,1000,24)):cover(yellow,'bench',laptop(110,1000,1.2)+icon('wrench',830,1010,24))
P.bar=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 60" shape-rendering="crispEdges">${bar}</svg>\n`
P.icon=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="20 8 44 44" shape-rendering="crispEdges">${barHead()}</svg>\n`
// strips that separate the sections of a lesson on GitHub
const strip=(t,g,c)=>page(1280,150,t,c+ground(g,1280,130,20).replace(/<path fill="#(0550ae|fa500f|8c3212|78b900|043f8c|d63f06|6e260d)"[^>]*>/g,''))
const o=(...l)=>l.map(([n,x,c])=>icon(n,x,130+(c||7),c||7)).join('')
P['strip-1']=cats?strip(day,'blue',bits([[60,40],[1190,30,1]])+sprite('kitten',300,130,6)+at(560,66,.4,'').replace('</g>','')+pile(0,160)+'</g>'+sprite('helmet',860,130,7)):strip(day,'blue',bits([[60,40]])+o(['magnifier',300],['network',600,6],['checklist',900]))
P['strip-2']=cats?strip(evening,'orange',sprite('helmet',330,130,7,true)+mug(560,130,.55)+mug(690,130,.55)+sprite('dark',840,130,7)):strip(evening,'orange',books(300,130,.8)+mug(620,130,.7)+books(880,130,.8))
P['strip-3']=cats?strip(night,'wood',boxes('#fff',[[10,3,1,1],[30,7,1,1],[100,4,1,1],[118,9,1,1]])+sprite('sleep',480,130,8)+sprite('nap',900,130,6)):strip(night,'wood',boxes('#fff',[[10,3,1,1],[30,7,1,1],[100,4,1,1]])+laptop(520,130,.36)+mug(760,130,.6))
P['strip-4']=cats?strip(lime,'grass',sprite('stretch',700,130,6)+sprite('kitten',400,130,6)):strip(lime,'grass',o(['wrench',400],['network',800,6]))
for(const [n,s] of Object.entries(P)) writeFileSync(`${out}/${n}.svg`,s)


const $=id=>document.getElementById(id),card=$('card'),ctx=card.getContext('2d'),dark='#233b37',paper='#fffcf2',colors=['#e85f43','#3b91bd','#f0ad26','#67a574','#876cbe','#ed879c','#0c9a94','#dc494a','#82b542','#4974ce','#ea782b','#a57159']
const paths=[
'M-36 9 Q-37 -3 -21 -14 Q-4 -31 12 -23 Q20 -19 29 -7 Q40 8 30 15 Q17 23 -19 21 Q-35 21 -36 9Z',
'M-38 -3 Q-33 -20 -17 -17 Q3 -12 23 -19 Q39 -21 37 -5 Q36 14 18 17 Q-6 23 -29 12 Q-39 8 -38 -3Z',
'M-31 15 Q-32 7 -21 -11 L-12 -22 Q-7 -30 4 -26 L30 8 Q36 20 21 22 L-20 24 Q-32 24 -31 15Z',
'M-33 15 C-42 -11 -12 -33 0 -19 C9 -9 17 -19 27 -13 C40 -5 32 14 21 19 Q8 24 -1 15 Q-7 8 -16 18 Q-28 28 -33 15Z',
'M-31 -7 C-27 -26 0 -27 16 -19 C35 -11 33 9 19 18 Q9 25 -11 23 Q-32 21 -31 -7Z',
'M0 26 C-55 -4 -26 -38 0 -16 C26 -41 55 -3 0 26Z',
'M-32 -9 L-12 -25 L21 -19 L34 3 L10 23 L-19 18 L-34 5Z',
'M-37 8 Q-39 -7 -21 -6 Q-7 -6 -4 -17 Q-2 -27 17 -21 Q35 -16 32 3 Q30 19 12 20 Q-27 23 -37 8Z',
'M-33 11 Q-34 -2 -16 -3 Q-21 -20 -5 -23 Q10 -28 13 -12 Q29 -18 34 -1 Q38 10 21 13 Q17 29 0 22 Q-5 15 -14 22 Q-27 26 -33 11Z',
'M-39 6 Q-37 -2 -18 -7 L25 -15 Q39 -16 39 -4 Q36 8 19 9 L-22 16 Q-39 16 -39 6Z',
'M-34 1 C-34 -27 -7 -21 11 -25 Q38 -25 30 -7 Q18 -4 14 9 Q11 28 -16 21 Q-33 17 -34 1Z',
'M-27 11 Q-30 -5 -15 -17 Q0 -26 13 -15 L28 1 Q34 16 15 18 L-9 21 Q-24 20 -27 11Z']
paths.push('M-34 6Q-34 -12 -8 -15Q22 -21 33 -3Q39 11 18 14L-24 15Q-33 14 -34 6Z','M-21 12Q-27 -8 -14 -18Q-1 -29 14 -15L24 9Q19 24 -3 22Z','M-38 0Q-36 -12 -17 -11L26 -13Q39 -12 36 1L31 10L-30 11Z','M-29 11Q-28 -19 3 -22Q26 -20 29 3Q27 21 6 23Q-25 26 -29 11Z')
colors.push('#a99787','#586462','#d8b36d','#897565')
function canvas(w,h){let a=document.createElement('canvas');a.width=w;a.height=h;return a}
let g=ctx
function fill(d,f,s,w=1){let p=typeof d==='string'?new Path2D(d):d;if(f){g.fillStyle=f;g.fill(p)}if(s){g.lineWidth=w;g.strokeStyle=s;g.stroke(p)}}
function dot(x,y,a,b,f){g.beginPath();g.ellipse(x,y,a,b,0,0,7);g.fillStyle=f;g.fill()}
function at(x,y,a,k,fn){g.save();g.translate(x,y);g.rotate(a);g.scale(k,k);fn();g.restore()}
function label(t,x,y,font,color=dark,w=430){g.font=font;g.fillStyle=color;g.textAlign='center';g.fillText(t,x,y,w)}
function rng(seed){return ()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)}
let sprites=new Map()
function rock(o){
let d=o.path||paths[o.i],f=o.color||colors[o.i],key=d+f;if(sprites.has(key))return sprites.get(key)
let old=g,a=canvas(400,304);g=a.getContext('2d');g.scale(4,4);g.translate(50,36);g.lineJoin='round';let p=new Path2D(d),rand=rng(d.length+f.charCodeAt(1))
g.save();g.shadowColor='#452e2280';g.shadowBlur=13;g.shadowOffsetY=16;fill(p,f);g.restore()
at(0,3,0,1,()=>{fill(p,f);fill(p,'#351a2666')})
fill(p,f);g.save();g.clip(p)
let grad=g.createLinearGradient(-8,-20,6,20);grad.addColorStop(0,'#fff7d974');grad.addColorStop(.36,'#fff4d509');grad.addColorStop(.7,'#30102413');grad.addColorStop(1,'#270e2354');fill(p,grad)
at(-3,-6,0,.96,()=>fill(p,null,'#51203136',4))
if([2,6,11].includes(o.i)){fill('M-36 16L-7 -3L-10 -31L-40 -17Z','#fff6ca55');fill('M-7 -3L34 8L7 32L-40 21Z','#46173133');fill('M-7 -3L33 8',null,'#fffce557',1)}
else if(o.i>=12){if(o.i!==15)fill("M-29 -4Q-10 -10 22 -7",null,"#24191860",3);if(o.i%2===0)for(let j=0;j<85;j++)at(rand()*29-21,rand()*5-12,rand()*.4,1,()=>fill("M0 0l4 1",null,"#fffdf549",rand()*1.4))}
else if(!o.path&&![5,9].includes(o.i)){
let lip=['M-24 1Q-2 -19 21 -8','M-30 -6 Q-7 6 29 -8','', 'M-29 6Q-18 -19 -8 -9','M-17 -6 C-16 -19 14 -18 16 -7 Q15 0 0 -1 Q-16 1 -17 -6Z','','','M-14 1Q9 5 12 -14','M-13 -5Q-6 -17 6 -9','','M-22 -5Q-12 -14 16 -15'][o.i]
g.lineCap='round';at(0,2,0,1,()=>fill(lip,null,'#fff6cd94',4));fill(lip,o.i===4?'#2b122988':null,'#36132b66',4);fill(lip,null,'#26142c44',1.6)}
for(let i=0;i<3500;i++)dot(rand()*80-40,rand()*60-30,.12+rand()*.52,.12+rand()*.38,rand()>.46?'#fffce846':'#3811232a')
for(let j=0;j<32;j++){let x=rand()*58-33,y=rand()*18-20;fill('M'+x+' '+y+'l'+(rand()*7)+' -2',null,'#fffeed58',rand()*1.2)}
let x=o.bx??(o.i===3?9:0),y=o.by??(o.i===9?1:7);dot(x,y+1,4.5,4.4,'#fffbdb94');dot(x,y,4.5,4.4,'#35182ba0');dot(x,y,3,3,'#aea699');dot(x,y-.4,2,2,'#332b32');dot(x-2,y+1,.65,.6,'white')
g.restore();g=old;if(sprites.size>80)sprites.clear();sprites.set(key,a);return a}
function place(o){if(o.tag)return at(o.x,o.y,o.r,o.k,()=>{fill('M-34 -12L34 -14L31 13L-32 11Z',o.tag==='TOP'?'#c83f2e':'#196965');label(o.tag,0,5,'bold 15px sans-serif','white',55)});let a=rock(o);at(o.x,o.y,o.r,o.k,()=>g.drawImage(a,-50,-36,100,76))}
let items,lines,selected,history=[],drawing=false,ink=dark,drag,photo=null,dx=0,dy=0
function start(){items=[[1,327,123,-.27,.76],[0,176,203,-.46,.74],[7,313,312,.21,.82],[2,173,388,-.14,.7],[8,72,154,.3,.76],[4,99,293,-.5,.9],[6,409,247,.35,.85],[5,381,383,.23,.74],[9,221,129,-.25,.54],[10,55,370,-.4,.64],[3,405,162,.52,.55],[11,254,353,-.16,.46]].map(([i,x,y,r,k])=>({i,x,y,r,k}));lines=[];selected=-1;history=[]}
start()
function climber(){
let skin='#dc875d',light='#f3ad78',hair='#302b33',pants='#2b706b',deep='#204a4a',shirt='#d94731',chalk='#f5e9ce'
fill('M239 218Q219 211 210 224L190 239L182 207L178 199Q169 195 166 199L166 204L173 204L174 214Q174 246 185 257Q199 261 232 237Z',skin)
fill('M183 214L191 242L187 247Z',light)
fill('M252 201Q264 179 282 164L307 131Q312 119 321 118L328 118L327 123L318 124L315 134L295 173L267 217Z',light)
fill('M257 207L290 169L313 131L294 173L266 221Z','#ba5e43')
fill('M313 124l6 -4m-4 7 6 -5M169 201l7 1',null,'#9a4b3b',1)
fill('M236 217L247 195L266 202L257 222Z',skin)
fill('M241 204Q231 183 248 172Q265 164 274 181L277 188L281 192L275 194L272 204Q268 208 256 202Z',light)
fill('M237 202Q218 174 244 164Q262 158 275 177Q269 182 258 180L258 191L250 190L251 203Z',hair)
dot(230,163,12,12,hair);dot(227,161,11,8,hair);dot(254,191,3,4,skin);dot(270,186,1.3,1.3,hair)
fill('M221 166Q214 154 225 152M235 175Q219 182 229 202M240 170Q249 159 268 167',null,hair,1.5)
fill('M226 173L238 163',null,'#dd543a',3)
fill('M235 206Q249 220 261 204L270 211Q260 239 250 263L245 284L200 273L219 239L218 217Z',shirt)
fill('M233 207Q248 226 262 204M220 219Q235 230 228 241',null,'#ff9458',3)
fill('M207 263Q224 264 252 239L246 252L219 270Z','#9d342f')
fill('M212 270Q232 273 244 281Q290 245 311 252Q328 259 311 301L293 299L294 273Q276 294 252 313L226 319L201 297Z',pants)
fill('M249 303Q269 294 301 266L296 294L291 281L251 317L231 310Z',deep)
fill('M204 266Q178 289 197 317L213 337L176 370L190 380Q231 362 246 338Q247 327 230 309L247 285Z',pants)
fill('M192 302Q205 320 225 330L218 341L183 373L213 336Z',deep)
fill('M197 285Q218 291 238 297M259 280Q278 262 299 259M231 338L202 363',null,'#76a08a',2)
fill('M293 294L312 298L308 309L295 307ZM178 366L193 377L187 385L171 378Z',skin)
fill('M293 301L309 304Q324 309 325 314Q321 319 291 311ZM172 372L190 381L184 389Q163 387 155 380Q155 374 172 372Z',hair)
fill('M298 304L301 310M304 305L308 311M169 375L165 381M176 378L172 384',null,'#f3c452',3)
fill('M200 269Q224 282 247 278',null,hair,5)
fill('M187 264L210 269L203 294Q190 300 181 288Z','#f1b537',hair,1.4)
fill('M186 265L211 270',null,hair,6);fill('M187 266L211 271',null,chalk,2)
fill('M179 255l-7 -7m5 13 -11 -2M291 126l-7 -7m12 3 -2 -11',null,dark,1.8)
}
const grain=canvas(1440,1800),r=rng(98);g=grain.getContext('2d');for(let i=0;i<190000;i++){g.fillStyle=i%2?'#36261613':'#fff9df40';g.fillRect(r()*1440,r()*1800,r()*4+.4,r()*1.8+.4)}

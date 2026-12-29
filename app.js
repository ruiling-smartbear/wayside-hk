const quotes=['上層第一排，給你留了位。','今晚不趕路，坐到總站。','我把海風帶上了車。','想和你在同一站下雨。','繞了半個地球，還是想見你。','下一班，去一個沒去過的地方。','那天的晚霞，坐在我們對面。','你到站時，我剛好也在。','過了海，記得回頭看。','這一程，慢一點也好。']
let current=0,customText='',suggestion='',request=0,ready=false
const source=s=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s)
const fonts=Promise.all([document.fonts.load('24px brush'),document.fonts.load('bold 32px pen')])
function message(){
 return customText||suggestion||({世界地鐵:'換過幾座城市，還是認得你的背影。',石頭:'差一點就夠到了，再陪我試一次。',巴士:quotes[0],街牌:'走到路口，想起你說過要等我。',機隊:quotes[4],街景:'把香港的一個下午寄給你。',港鐵:'車門快關了，我還在揮手。',導視:'出口那麼多，幸好找到了你。',列車:'窗外的山，一座一座往後跑。'})[collection[current][0]]
}
function scenery(){
 let rand=rng(122)
 dot(348,185,58,58,'#ee926c')
 fill('M0 210L61 181L87 188L158 153L178 159L201 149L278 208L328 195L368 207L445 163L480 175V320H0Z','#c9d4c2')
 for(let x=0;x<480;){
  let w=10+rand()*26,h=26+rand()*79
  g.fillStyle=rand()>.6?'#94b4ac':'#afc5b9';g.fillRect(x,300-h,w,h)
  for(let y=305-h;y<292;y+=7)for(let a=x+3;a<x+w-3;a+=6){g.fillStyle=rand()>.35?'#f8efd2aa':'#698f8933';g.fillRect(a,y,3,4)}
  x+=w+2
 }
 g.fillStyle='#80aea9';g.fillRect(0,299,480,52)
 for(let i=0;i<100;i++){g.fillStyle='#fffcf291';g.fillRect(rand()*480,300+rand()*49,rand()*23,1)}
 g.fillStyle='#dacbad';g.fillRect(0,350,480,38)
}
async function show(n){
 let token=++request
 current=(n+collection.length)%collection.length
 let [group,name,svg]=collection[current],num=String(current).padStart(3,'0')
 ready=false;$('notice').textContent=''
 $('info').textContent=name+'  ·  '+(current?'看簡介':'進畫室 ↗')
 let img=new Image()
 if(svg){img.src=source(svg);await img.decode()}
 await fonts
 if(token!==request)return
 g=ctx;g.setTransform(3,0,0,3,0,0);g.fillStyle=paper;g.fillRect(0,0,480,600)
 g.lineJoin=g.lineCap='round'
 at(123,66,-.055,1,()=>{label(current?'Along the way':'Hold Dear',0,0,'bold 39px pen',dark,196);fill('M-85 10Q-12 4 68 10',null,'#df8947',2.2)})
 at(403,62,.14,1,()=>{
  for(let s of [33,29]){g.beginPath();g.arc(0,0,s,0,7);g.strokeStyle='#b5513d';g.lineWidth=1.25;g.stroke()}
  label('沿途',0,-1,'21px brush','#b5513d');label('No. '+num,0,16,'bold 15px pen','#b5513d')
  for(let j=0;j<3;j++)at(-100,3+j*5,0,1,()=>fill('M0 0q12 -6 24 0t24 0t24 0',null,'#b5513dbb',1))
 })
 g.save();g.beginPath();g.rect(22,108,436,280);g.clip()
 if(!svg){
  g.translate(30,31);g.scale(.86,.86)
  for(let x=34;x<470;x+=32)for(let y=100;y<416;y+=32)dot(x,y,1.2,1.2,'#85715c55')
  items.forEach(place);climber();label('TOP',370,112,'bold 16px pen');label('START',110,401,'bold 16px pen')
 }else{
  let vb=svg.match(/viewBox=["']([^"']+)/)[1].trim().split(/[ ,]+/).map(Number),ratio=vb[2]/vb[3],w=Math.min(393,238*ratio),h=w/ratio
  let scene=['街景','巴士','港鐵'].includes(group)
  if(scene)scenery()
  let y=scene?365-h:251-h/2
  if(scene)dot(240,364,w*.48,5,'#4c433657')
  g.drawImage(img,240-w/2,y,w,h)
 }
 g.restore()
 label(name,240,420,'500 14px sans-serif','#596862',410)
 let chars=Array.from(message()),rows=Math.ceil(chars.length/16),count=Math.ceil(chars.length/rows)
 for(let i=0;i<rows;i++)label(chars.slice(i*count,(i+1)*count).join(''),240,491+(i-(rows-1)/2)*31,'26px brush,serif',dark,414)
 fill('M29 550H451',null,'#a09b8266',1)
 label('沿 途 小 館',67,577,'16px brush');label('Wayside HK',409,578,'bold 18px pen')
 g.drawImage(grain,0,0,480,600);ready=true
}
$('prev').onclick=()=>show(current-1)
$('next').onclick=()=>show(current+1)
$('home').onclick=()=>show(0)
$('write').onclick=card.onclick=()=>{$('message').value=customText;$('edit').showModal();$('message').focus()}
$('send').onsubmit=e=>{e.preventDefault();customText=$('message').value.trim();$('edit').close();show(current)}
$('shuffle').onclick=()=>{let options=quotes.filter(x=>x!==message());suggestion=options[Math.floor(Math.random()*options.length)];customText='';show(current)}
function panel(title,html){$('heading').textContent=title;$('content').innerHTML=html;$('panel').showModal()}
$('info').onclick=()=>{
 if(!current){location.href='studio.html';return}
 let [,name,,body,url]=collection[current]
 panel(name,[body].flat().map(s=>'<p>'+s+'</p>').join('')+(url?'<a target="_blank" rel="noreferrer" href="'+url+'">參考資料 ↗</a>':''))
}
$('all').onclick=()=>{
 let html='<div id="list">',last=''
 collection.forEach(([group,name,svg],i)=>{
 if(group!==last)html+='<h3>'+group+'</h3>'
 last=group
 html+='<button data-index="'+i+'">'+(svg?'<img loading="lazy" alt="" src="'+source(svg)+'">':'')+name+'</button>'
 })
 panel('館藏 · '+collection.length,html+'</div>')
 $('list').onclick=e=>{let el=e.target.closest('button');if(el){$('panel').close();show(+el.dataset.index)}}
 $('panel').scrollTop=0
}
async function output(share){
 if(!ready)return
 let file=new File([await new Promise(resolve=>card.toBlob(resolve))],'wayside-'+current+'.png',{type:'image/png'})
 if(share&&navigator.canShare?.({files:[file]}))try{await navigator.share({files:[file],title:'沿途小館'});return}catch(e){if(e.name==='AbortError')return}
 let a=document.createElement('a');a.href=URL.createObjectURL(file);a.download=file.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000)
 $('notice').textContent=share?'已下載圖片，可直接傳給朋友。':'已下載 PNG · 1440 × 1800'
}
$('save').onclick=()=>output(false)
$('share').onclick=()=>output(true)
let x0
card.ontouchstart=e=>x0=e.touches[0].clientX
card.ontouchend=e=>{let d=e.changedTouches[0].clientX-x0;if(Math.abs(d)>48)show(current-Math.sign(d))}
document.onkeydown=e=>{if(document.querySelector('dialog[open]'))return;if(e.key==='ArrowRight')show(current+1);if(e.key==='ArrowLeft')show(current-1)}
show(0)

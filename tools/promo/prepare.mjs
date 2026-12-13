import {readFileSync,writeFileSync,mkdirSync,copyFileSync} from 'node:fs'
mkdirSync('.promo',{recursive:true})
for(const f of ['favicon.svg','ogp.png'])copyFileSync('public/'+f,'.promo/'+f)
let html=readFileSync('index.html','utf8')
function swap(a,b){
 if(!html.includes(a))throw Error('撮影用の置換箇所を確認: '+a)
 html=html.replace(a,()=>b)
}
swap('function beep(freq,end,len,vol=.14){',`
let clock=0,queue=[],events=[],capture=false
function beep(...args){if(capture)queue.push({name:'beep',args})}
function renderTone(audio,name,[freq,end,len,vol=.14],t){`)
swap(',t=audio.currentTime','')
swap('o.frequency.value=freq','o.frequency.setValueAtTime(freq,t)')
swap('g.gain.value=vol','g.gain.setValueAtTime(vol,t)')
swap('o.start();o.stop(t+len)','o.start(t);o.stop(t+len)')
swap('if(window.AudioContext){audio??=new AudioContext();audio.resume()}','')
swap('next(performance.now())','next(clock)')
for(let i=0;i<2;i++)swap('let t=performance.now();tick(t)','let t=clock;tick(t)')
swap("$('#game').setPointerCapture(pointer);",'')
swap('renderer.render(scene,cam);requestAnimationFrame(frame)','renderer.render(scene,cam)')
swap('gloss(48);requestAnimationFrame(frame)',`
gloss(48)
let manual=false
window.__game={
 manual(on){manual=on},
 step(dt){
  if(!manual)return
  const before=n
  frame(clock+=dt*1000)
  if(n!==before)events.push({type:mode==='fail'?'miss':'hit'})
 },
 state:()=>({mode,n,left:(cycle.end-clock)/1000}),
 start,touchDown:()=>{$('#game').onpointerdown({pointerId:1})},
 touchUp:()=>release({pointerId:1}),
 drainEvents:()=>events.splice(0),
 audio:{capture(on){capture=on},drain:()=>queue.splice(0),render:renderTone}
}
`)
swap('</style>',`
#pop,#review,#hint,#qualityNext,header span:nth-child(3){display:none!important}
header{top:9%;width:70%;font-size:3.5cqw;grid-template-columns:1fr 1fr 1.7fr}
#qualityMeter{grid-column:1/-1;margin-top:1cqw}
</style>`)
writeFileSync('.promo/index.html',html)

export const config={
 slug:'mochitsuki',url:'https://game.chozo.net/mochitsuki/',
 orientation:'portrait',game:{width:396,height:704},serveDir:'.promo',gamePath:'/',
 music:{file:'tools/promo/bgm.wav',volume:0.09}
}
export default async function scenario(p){
 const cap=(text,dur=1.6)=>p.caption(text,{dur,y:0.71})
 const title='餅つき、\n合いの手'
 await p.seed(17)
 await p.call('start')
 await p.call('touchDown')
 await p.until(s=>s.left<.24,{record:false})
 p.zoom(1.18,.2)
 p.speed(.55)
 await p.until(s=>s.mode==='fail')
 p.shake(12);p.flash();cap('あっ、遅い！',1.2)
 p.fx('バシッ！',{x:.36,y:.36,size:70,dur:.7})
 await p.wait(1.2)
 p.zoom(1.28,.35,{x:.62,y:.3})
 await p.wait(.9)
 p.speed(1);p.zoom(1,.3)
 p.title({title,sub:'杵の合間にこねろ！',dur:3})
 await p.wait(3)
 await p.seed(22)
 await p.call('start')
 let k=0
 p.on('hit',()=>{if(p.time>6)p.fx(k++%2?'ぺったん！':'ペッタン！',{x:.5,y:.58,size:50,dur:.6,rot:k%2?6:-6})})
 for(let i=0;i<10;i++){
  await p.wait(.18)
  if(i===0)p.speed(.64)
  if(i===1)p.speed(1)
  if(i===8)cap('あと２打！',1.4)
  if(i===0)cap('長押しでこねる',1.3)
  if(i===1)cap('落ちる前に離す！',1.45)
  if(i===2)cap('もう少しだけ…',1.2)
  if(i===3)cap('今度こそ！',1.3)
  if(i===5)cap('長くこねるほど',1.3)
  if(i===6)cap('おいしくなる！',1.3)
  if(i===9){p.speed(.72);p.zoom(1.15,.35);cap('最後の一打！',1.45)}
  await p.call('touchDown')
  await p.until(s=>s.left<.19)
  if(i!==2)await p.call('touchUp')
  if(i===9)p.speed(.25)
  await p.until(s=>s.n>i)
  if(i===2){
   p.shake(9);p.flash()
   await p.until(s=>s.mode==='play')
  }
 }
 if((await p.state()).mode!=='review')throw Error('餅が完成しませんでした')
 p.off('hit')
 p.flash();p.zoom(1,.35);p.speed(.66)
 cap('ひとつ完成！',2)
 await p.wait(2.1)
 p.speed(1)
 p.endCard({title,logo:'/ogp.png',sub:'何個つくれる？',dur:3.5})
 await p.wait(3.5)
}

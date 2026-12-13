import { chromium } from 'playwright-core'
import { pathToFileURL } from 'node:url'
import { readFileSync } from 'node:fs'

const browser = await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
try {
  const page = await browser.newPage({viewport:{width:720,height:1280}})
  await page.clock.install({time:new Date('2026-01-01T00:00:00Z')})
  await page.clock.pauseAt(new Date('2026-01-01T00:00:02Z'))
  await page.addInitScript(() => {
    let seed = 7
    Math.random = () => (seed = seed * 16807 % 2147483647) / 2147483647
  })
  await page.goto(pathToFileURL('index.html').href)
  await page.addStyleTag({content:'main > :not(canvas){display:none!important}'})
  await page.clock.fastForward(900)
  const scene = await page.screenshot()
  const icon = readFileSync('public/favicon.svg','base64')
  const card = await browser.newPage({viewport:{width:1200,height:630}})
  await card.setContent(`<style>
  body{margin:0;color:#441925;font:900 32px "Hiragino Sans",sans-serif;background:#ffcf24}
  .scene{position:absolute;right:-45px;top:-325px;width:720px;filter:saturate(1.32) brightness(1.12)}
  .sun{position:absolute;inset:0;background:repeating-conic-gradient(from 4deg at 30% 50%,#ffe967 0 10deg,#ffce27 10deg 20deg);clip-path:polygon(0 0,52% 0,49% 30%,53% 27%,48% 68%,51% 66%,46% 100%,0 100%)}
  header{position:absolute;top:62px;left:46px;transform:rotate(-6deg);font-weight:800;font-size:121px;line-height:1.13;letter-spacing:0px;color:#ed3024}
  b{display:block;paint-order:stroke fill;-webkit-text-stroke:0px currentColor;filter:drop-shadow(0 8px #411626) drop-shadow(0 5px #411626)}
  b:before{content:attr(data-text);position:absolute;z-index:-1;-webkit-text-stroke:20px white}
  b+b{color:#007674}
  aside{font-weight:800;position:absolute;left:42px;top:406px;transform:rotate(-3deg);padding:10px 23px;background:#451a28;color:white;border-radius:20px;text-align:center;line-height:1.35}
  footer{position:absolute;left:72px;bottom:32px;font:900 29px Arial}
  .icon{position:absolute;width:114px;left:477px;top:54px;transform:rotate(14deg);border:7px solid white;border-radius:35px;box-shadow:0 7px #451a28}
  i{position:absolute;font-style:normal;color:white;text-shadow:0 4px #fc5631}
  </style>
  <img class="scene" src="data:image/png;base64,${scene.toString('base64')}"><div class="sun"></div>
  <header><b data-text="餅つき、">餅つき、</b><b data-text="合いの手">合いの手</b></header>
  <img class="icon" src="data:image/svg+xml;base64,${icon}">
  <aside>長押しでこねて、<br>杵が落ちる前に離そう！</aside>
  <footer>game.chozo.net/mochitsuki/</footer>
  ${[[24,40,43],[550,345,46],[366,16,30],[1120,40,56],[1100,516,66],[626,510,40]].map(([x,y,s])=>'<i style="left:'+x+'px;top:'+y+'px;font-size:'+s+'px">✦</i>').join('')}`)
  await card.screenshot({path:'public/ogp.png'})
  await card.setContent(`<body style="margin:0"><img width="16" src="data:image/svg+xml;base64,${icon}">`)
  await card.screenshot({path:'node_modules/icon-check.png',clip:{x:0,y:0,width:16,height:16}})
} finally { await browser.close() }

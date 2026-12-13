import { rmSync, mkdirSync, copyFileSync } from 'node:fs'
rmSync('dist', { recursive: true, force: true })
mkdirSync('dist/mochitsuki', {recursive: true})
for (const file of ['index.html','favicon.svg','ogp.png']) {
  copyFileSync(file === 'index.html' ? file : 'public/'+file, 'dist/mochitsuki/'+file)
}

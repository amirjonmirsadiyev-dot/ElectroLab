// Packs the offline build (dist-offline/) into ONE html file that runs with a double click,
// on any computer, with no other files: the script, fonts and icons are all inlined.
// usage: npm run build:single   ->  dist-offline/ElectroLab.html
import { readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'

const DIR = path.resolve(import.meta.dirname, '../dist-offline')
const read = (f, enc) => readFileSync(path.join(DIR, f), enc)
const dataUri = (f, type) => `data:${type};base64,${read(f).toString('base64')}`

let js = read('assets/app.js', 'utf8')
// fonts: the bundle builds their address from the script's location; use the bytes themselves
const SUFFIX = ",document.currentScript&&document.currentScript.tagName.toUpperCase()===`SCRIPT`&&document.currentScript.src||document.baseURI).href"
const fonts = new Set([...js.matchAll(/new URL\(`([^`]+\.woff2)`/g)].map((m) => m[1]))
for (const f of fonts) js = js.split('new URL(`' + f + '`' + SUFFIX).join('`' + dataUri('assets/' + f, 'font/woff2') + '`')
if (js.includes('new URL(`')) throw new Error('an asset address is left in app.js: ' + js.match(/new URL\(`[^`]+`/)[0])
// a literal </script> inside the code would end the inline script early
js = js.replace(/<\/script/gi, '<\\/script')

let html = read('index.html', 'utf8')
const logo = dataUri('logo.svg', 'image/svg+xml')
html = html
  .replace('<script defer src="./assets/app.js"></script>', '')
  .replace(/<link rel="icon" href="\.\/favicon\.ico"[^>]*>/, '')
  .replace('href="./favicon.svg"', `href="${dataUri('favicon.svg', 'image/svg+xml')}"`)
  .replace(/<link rel="apple-touch-icon"[^>]*>/, '')
  .replace('src="./logo.svg"', `src="${logo}"`)
  .replace('</body>', () => `<script>${js}</script>\n</body>`)
if (/\.\/(assets|[a-z-]+\.(svg|png|ico|jpg))/.test(html.replace(/<script>[\s\S]*<\/script>/, ''))) throw new Error('a relative file link is left in index.html')
writeFileSync(path.join(DIR, 'ElectroLab.html'), html)
console.log('ElectroLab.html', (Buffer.byteLength(html) / 1048576).toFixed(1), 'MB, fonts inlined:', fonts.size)

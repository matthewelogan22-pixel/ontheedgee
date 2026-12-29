// Copies the finished example sites (built in ontheedge-outreach/portfolio/src/motion) into public/examples,
// points the front page's links at /examples/, and makes the smaller cover pictures the homepage uses.
// Run again after an example changes: node tools/examples/import.mjs [path to the motion folder]
import { execFileSync } from 'node:child_process'
import { copyFileSync, mkdirSync, readFileSync, readdirSync, writeFileSync, existsSync } from 'node:fs'
import { join } from 'node:path'
import { addNote } from './note.mjs'

const from = join(process.argv[2] || 'C:/Users/matth/ontheedge-outreach/portfolio/src/motion', 'site')
const to = 'public/examples'
const covers = 'public/img/examples'
for (const d of [to, `${to}/webp`, `${to}/previews`, covers]) mkdirSync(d, { recursive: true })

const pages = readdirSync(from).filter((f) => f.endsWith('.html') && f !== 'index.html')
for (const f of pages) {
  writeFileSync(join(to, f), addNote(readFileSync(join(from, f), 'utf8'), { plan: 'Stand Out' }))
  if (existsSync(join(from, 'webp', f))) writeFileSync(join(to, 'webp', f), addNote(readFileSync(join(from, 'webp', f), 'utf8'), { plan: 'Stand Out' }))
}
for (const f of readdirSync(join(from, 'previews'))) {
  copyFileSync(join(from, 'previews', f), join(to, 'previews', f))
  const m = f.match(/^(\w+)-(desk|phone)\.jpg$/)
  if (m) execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', join(from, 'previews', f), '-vf', `scale=${m[2] === 'desk' ? 1100 : 560}:-2`, '-c:v', 'libwebp', '-quality', '80', join(covers, `${m[1]}-${m[2]}.webp`)])
}

// The front page is served at /examples with no slash on the end, so its links have to be full paths.
let html = readFileSync(join(from, 'index.html'), 'utf8')
const swap = (a, b) => { if (!html.includes(a)) throw new Error(`front page changed, cannot find: ${a}`); html = html.replaceAll(a, b) }
html = html.replace(/href="(\w+\.html)"/g, 'href="/examples/$1"').replace(/(["'(])previews\//g, '$1/examples/previews/')
swap('href="https://ontheedge.app/#price"', 'href="/#price"')
swap('href="https://ontheedge.app/#simple"', 'href="/#simple"')
swap('<a class="mark" href="https://ontheedge.app">', '<a class="mark" href="/">')
// Only this front page belongs in Google. The sites themselves are made-up businesses, kept out by a header in vercel.json.
swap('<meta name="robots" content="noindex">', `<link rel="canonical" href="https://ontheedge.app/examples">
<link rel="icon" type="image/svg+xml" href="/favicon.svg">
<meta property="og:type" content="website">
<meta property="og:url" content="https://ontheedge.app/examples">
<meta property="og:title" content="Eighteen trades, eighteen example websites">
<meta property="og:description" content="One website for each trade, built around the job itself. Pick yours and have a go of it.">
<meta property="og:image" content="https://ontheedge.app/examples/previews/electrician-desk.jpg">`)
writeFileSync(join(to, 'index.html'), html)
console.log(`${pages.length} example sites, ${readdirSync(covers).length} covers`)

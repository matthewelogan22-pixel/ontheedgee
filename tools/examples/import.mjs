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

// The list at /examples is a page of the site itself: src/pages/Examples.jsx.
console.log(`${pages.length} example sites, ${readdirSync(covers).length} covers`)

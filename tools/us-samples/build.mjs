// Builds the American copies of the sample sites shown on /us.
//   node tools/us-samples/build.mjs            writes public/preview/us-<trade>.html
//   node tools/us-samples/build.mjs mechanic   one sample only
// Each copy is the Australian sample plus a replacement table (tables/<trade>.mjs).
// The Australian files are only read, never written. Change a table, not a us-*.html file.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { BANNED, WORDS } from './words.mjs'
import { addNote, stripNote, BAR_ROOM } from '../examples/note.mjs'

const here = path.dirname(fileURLToPath(import.meta.url))
const preview = path.join(here, '..', '..', 'public', 'preview')
const only = process.argv[2]
const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

// A table's "from" text must be found exactly once, or the build stops: that is how we
// notice when an Australian sample has changed under a table. " … " stands for any text
// in between. A third item of 'all' allows several matches.
function swap(html, [from, to, many], file) {
  const pattern = from instanceof RegExp ? from : new RegExp(from.split(' … ').map(escape).join('[\\s\\S]*?'), 'g')
  const found = (html.match(pattern) || []).length
  if (!found || (found > 1 && !many)) throw new Error(`${file}: found ${found} times: ${from}`)
  return html.replace(pattern, typeof to === 'function' ? to : () => to)
}

let failed = false
for (const name of fs.readdirSync(path.join(here, 'tables'))) {
  const trade = name.replace('.mjs', '')
  if (only && only !== trade) continue
  const t = (await import(`./tables/${name}`)).default
  const out = `us-${trade}.html`
  let html = stripNote(fs.readFileSync(path.join(preview, t.source), 'utf8').replace(/\r\n/g, '\n'))

  // Photos are embedded in the page. Take them out while the words change.
  const photos = []
  html = html.replace(/data:image\/jpeg;base64,[A-Za-z0-9+/=]+/g, (d) => `IMG<${photos.push(d)}>`)

  // Comments in the Australian file describe the Australian business.
  html = html
    .replace(/^(<!doctype html>\n)<!--[\s\S]*?-->\n/i, '$1')
    .replace('<html', `<!-- Built by tools/us-samples from ${t.source}. Change the table there, not this file. -->\n<html`)
    .replace(/<style>[\s\S]*?<\/style>/g, (css) => css.replace(/[ \t]*\/\*[\s\S]*?\*\/\n?/g, ''))

  for (const entry of t.swaps) html = swap(html, entry, out)
  html = html
    .replaceAll(`/preview/${t.source}`, `/preview/${out}`)
    .replace(/\+61\s?491\s?570\s?156/g, '+1' + t.phone.replace(/\D/g, ''))
    .replace(/0491\s570\s156/g, t.phone)
    .replace(/0491&nbsp;570&nbsp;156/g, t.phone)
  // American spelling, everywhere except web addresses.
  html = html.split(/(https?:\/\/[^\s"'<>)]+)/).map((part, i) => {
    if (i % 2) return part
    for (const [from, to] of WORDS) part = part.replace(from, to)
    return part
  }).join('')

  for (const [pattern, why] of [...BANNED, ...(t.banned || [])]) {
    for (const hit of html.matchAll(pattern)) {
      failed = true
      const line = html.slice(0, hit.index).split('\n').length
      console.log(`${out}:${line} ${why}: ...${html.slice(Math.max(0, hit.index - 40), hit.index + 50).replace(/\s+/g, ' ')}...`)
    }
  }

  html = html.replace(/IMG<(\d+)>/g, (_, n) => {
    const file = t.photos?.[n]
    return file ? 'data:image/jpeg;base64,' + fs.readFileSync(path.join(here, 'photos', file)).toString('base64') : photos[n - 1]
  })
  html = addNote(html, { plan: 'Get Found', region: 'us', barRoom: BAR_ROOM.includes(t.source.replace('.html', '')) })
  fs.writeFileSync(path.join(preview, out), html.replace(/\n/g, '\r\n'))
  console.log(`${out} ${Math.round(html.length / 1024)} KB, ${t.swaps.length} swaps`)
}
if (failed) process.exitCode = 1

// node tools/indexnow.mjs   tells Bing and the other IndexNow search engines which pages are online. Google does not use it.
// Run it once after a deploy that adds or changes pages. It only sends addresses already in the public sitemap.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
const site = 'https://ontheedge.app'
const pub = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'public')
const key = fs.readdirSync(pub).find((f) => /^[0-9a-f]{32}\.txt$/.test(f))?.slice(0, -4)
if (!key) throw new Error('no key file in public/')
const keyLocation = `${site}/${key}.txt`
if ((await (await fetch(keyLocation)).text()).trim() !== key) throw new Error('the key file is not online yet: ' + keyLocation)
const urlList = [...(await (await fetch(site + '/sitemap.xml')).text()).matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1])
const r = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: new URL(site).host, key, keyLocation, urlList }),
})
console.log(`${urlList.length} pages sent. Answer: ${r.status} ${r.status === 200 || r.status === 202 ? '(accepted)' : await r.text()}`)

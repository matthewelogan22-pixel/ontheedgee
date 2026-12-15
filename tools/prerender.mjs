// After `vite build` and the SSR build of src/entry-server.jsx, write each React page's HTML into its
// built shell, so the text is in the page before any JavaScript runs (search engines and AI crawlers).
// The browser then hydrates the same markup (src/main.jsx).
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL, fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const ssrDir = path.join(ROOT, 'dist-ssr')
const { render, PRERENDER_ROUTES } = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href)

for (const url of PRERENDER_ROUTES) {
  const file = path.join(ROOT, 'dist', url === '/' ? 'index.html' : `${url.slice(1)}/index.html`)
  const html = fs.readFileSync(file, 'utf8')
  const empty = '<div id="root"></div>'
  if (!html.includes(empty)) throw new Error(`no empty root in ${file}`)
  const app = render(url)
  fs.writeFileSync(file, html.replace(empty, `<div id="root">${app}</div>`))
  console.log(`prerendered ${url.padEnd(14)} ${Math.round(app.length / 1024)} kB of HTML`)
}
fs.rmSync(ssrDir, { recursive: true, force: true })

import { defineConfig, transformWithEsbuild } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'node:fs'
import { resolve } from 'node:path'
import { sendToRegion, restoreReferrer } from './src/region.js'
import { PROOF_SHOT_FILES } from './src/seo-proof.js'

// Each SEO page and each React route has its own HTML file, so the raw HTML carries the right
// title, description and canonical (tools/seo-pages/build.mjs writes them and entries.json).
const entries = JSON.parse(fs.readFileSync(resolve(__dirname, 'tools/seo-pages/entries.json'), 'utf8'))
const input = { main: resolve(__dirname, 'index.html'), notfound: resolve(__dirname, '404.html') }
for (const slug of entries) input[slug.replace(/\//g, '-')] = resolve(__dirname, slug, 'index.html')

// Visitors in American time zones go from / and /free-sample to /us before anything is drawn (src/region.js).
const regionScript = {
  name: 'region-script',
  async transformIndexHtml(html, { path }) {
    const route = path.replace(/\/?(index\.html)?$/, '')
    const code = route === '' || route === '/free-sample' ? `(${sendToRegion})(true)` : route === '/us' ? `(${restoreReferrer})()` : ''
    if (!code) return html
    const { code: small } = await transformWithEsbuild(code, 'region.js', { minify: true })
    return html.replace('<meta charset="UTF-8" />', () => `<meta charset="UTF-8" />\n    <script>${small.trim()}</script>`)
  },
}

// SEO proof screenshots (src/seo-proof.js): only the files really in public/proof/ go into the pages, so a missing
// picture is never asked for. React reads the list from __PROOF_SHOTS__; the static SEO page marks each picture with
// <!--proof-shot:name-->...<!--/proof-shot--> and the whole group with <!--proof-shots-->...<!--/proof-shots-->.
function pngSize(file) {
  const b = fs.readFileSync(file)
  const png = b.length > 24 && b.readUInt32BE(0) === 0x89504e47 && b.toString('latin1', 12, 16) === 'IHDR'
  return png ? { w: b.readUInt32BE(16), h: b.readUInt32BE(20) } : {}
}
const proofShots = PROOF_SHOT_FILES
  .filter((file) => fs.existsSync(resolve(__dirname, 'public/proof', file)))
  .map((file) => ({ file, ...pngSize(resolve(__dirname, 'public/proof', file)) }))

const proofShotsHtml = {
  name: 'proof-shots',
  transformIndexHtml: {
    order: 'pre',
    handler(html) {
      if (!html.includes('<!--proof-shot')) return html
      if (!proofShots.length) return html.replace(/<!--proof-shots-->[\s\S]*?<!--\/proof-shots-->/g, '')
      return html
        .replace(/<!--proof-shot:([\w.-]+)-->([\s\S]*?)<!--\/proof-shot-->/g, (_, file, body) => {
          const shot = proofShots.find((s) => s.file === file)
          if (!shot) return ''
          return shot.w ? body.replace('<img ', `<img width="${shot.w}" height="${shot.h}" `) : body
        })
        .replace(/<!--\/?proof-shots-->/g, '')
    },
  },
}

export default defineConfig({
  plugins: [react(), regionScript, proofShotsHtml],
  define: { __PROOF_SHOTS__: JSON.stringify(proofShots) },
  server: { port: 5173, open: true },
  build: { rollupOptions: { input } },
})

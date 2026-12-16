import { defineConfig, transformWithEsbuild } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'node:fs'
import { resolve } from 'node:path'
import { sendToRegion, restoreReferrer } from './src/region.js'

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

export default defineConfig({
  plugins: [react(), regionScript],
  server: { port: 5173, open: true },
  build: { rollupOptions: { input } },
})

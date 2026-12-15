import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'node:fs'
import { resolve } from 'node:path'

// Each SEO page and each React route has its own HTML file, so the raw HTML carries the right
// title, description and canonical (tools/seo-pages/build.mjs writes them and entries.json).
const entries = JSON.parse(fs.readFileSync(resolve(__dirname, 'tools/seo-pages/entries.json'), 'utf8'))
const input = { main: resolve(__dirname, 'index.html'), notfound: resolve(__dirname, '404.html') }
for (const slug of entries) input[slug.replace(/\//g, '-')] = resolve(__dirname, slug, 'index.html')

export default defineConfig({
  plugins: [react()],
  server: { port: 5173, open: true },
  build: { rollupOptions: { input } },
})

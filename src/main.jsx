import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import AppRoutes from './routes.jsx'
import { Analytics } from '@vercel/analytics/react'
import './index.css'

const tree = (
  <StrictMode>
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
    <Analytics />
  </StrictMode>
)

// Pages are prerendered at build time (tools/prerender.mjs) so crawlers that skip JavaScript still read them.
const root = document.getElementById('root')
if (root.hasChildNodes()) hydrateRoot(root, tree)
else createRoot(root).render(tree)

import { useLayoutEffect, useRef } from 'react'
import { Routes, Route, useLocation, useNavigationType } from 'react-router-dom'
import App from './App.jsx'
import PrivacyPolicy from './pages/PrivacyPolicy.jsx'
import Terms from './pages/Terms.jsx'
import NotFound from './pages/NotFound.jsx'
import Refer from './pages/Refer.jsx'
import FreeSample from './pages/FreeSample.jsx'
import FreeAd from './pages/FreeAd.jsx'
import Receptionist from './pages/Receptionist.jsx'
import ReviewCard from './pages/ReviewCard.jsx'
import Examples from './pages/Examples.jsx'

// Shared by the browser entry (main.jsx) and the build-time prerender (entry-server.jsx).
export const PRERENDER_ROUTES = ['/', '/us', '/privacy', '/terms', '/refer', '/free-sample', '/free-ad', '/receptionist', '/review-card', '/examples']

// A link to another page opens that page at its top. Without this it kept the scroll position of the page you left.
// The back button is left to the browser, which remembers where you were.
function useTopOfPage() {
  const { pathname, hash } = useLocation()
  const how = useNavigationType()
  const last = useRef(pathname)
  useLayoutEffect(() => {
    if (last.current === pathname) return
    last.current = pathname
    if (how === 'POP') return
    const to = hash && document.getElementById(hash.slice(1))
    if (to) to.scrollIntoView({ behavior: 'instant' })
    else window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash, how])
}

export default function AppRoutes() {
  useTopOfPage()
  return (
    <Routes>
      <Route path="/" element={<App />} />
      <Route path="/us" element={<App region="us" />} />
      <Route path="/privacy" element={<PrivacyPolicy />} />
      <Route path="/terms" element={<Terms />} />
      <Route path="/refer" element={<Refer />} />
      <Route path="/free-sample" element={<FreeSample />} />
      <Route path="/free-ad" element={<FreeAd />} />
      <Route path="/receptionist" element={<Receptionist />} />
      <Route path="/review-card" element={<ReviewCard />} />
      <Route path="/examples" element={<Examples />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}

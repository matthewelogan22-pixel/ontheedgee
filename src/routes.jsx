import { Routes, Route } from 'react-router-dom'
import App from './App.jsx'
import PrivacyPolicy from './pages/PrivacyPolicy.jsx'
import Terms from './pages/Terms.jsx'
import NotFound from './pages/NotFound.jsx'
import Refer from './pages/Refer.jsx'
import FreeSample from './pages/FreeSample.jsx'
import FreeAd from './pages/FreeAd.jsx'
import ReviewCard from './pages/ReviewCard.jsx'
import Examples from './pages/Examples.jsx'

// Shared by the browser entry (main.jsx) and the build-time prerender (entry-server.jsx).
export const PRERENDER_ROUTES = ['/', '/us', '/privacy', '/terms', '/refer', '/free-sample', '/free-ad', '/review-card', '/examples']

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<App />} />
      <Route path="/us" element={<App region="us" />} />
      <Route path="/privacy" element={<PrivacyPolicy />} />
      <Route path="/terms" element={<Terms />} />
      <Route path="/refer" element={<Refer />} />
      <Route path="/free-sample" element={<FreeSample />} />
      <Route path="/free-ad" element={<FreeAd />} />
      <Route path="/review-card" element={<ReviewCard />} />
      <Route path="/examples" element={<Examples />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}

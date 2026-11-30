import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import App from './App.jsx'
import PrivacyPolicy from './pages/PrivacyPolicy.jsx'
import Terms from './pages/Terms.jsx'
import NotFound from './pages/NotFound.jsx'
import Refer from './pages/Refer.jsx'
import FreeSample from './pages/FreeSample.jsx'
import FreeAd from './pages/FreeAd.jsx'
import ReviewCard from './pages/ReviewCard.jsx'
import { Analytics } from '@vercel/analytics/react'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/privacy" element={<PrivacyPolicy />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/refer" element={<Refer />} />
        <Route path="/free-sample" element={<FreeSample />} />
        <Route path="/free-ad" element={<FreeAd />} />
        <Route path="/review-card" element={<ReviewCard />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
    <Analytics />
  </StrictMode>
)

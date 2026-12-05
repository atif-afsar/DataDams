import { useEffect } from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { AnimatePresence, MotionConfig } from 'motion/react'
import { startLenis, stopLenis, scrollToTarget } from './lib/lenis.js'
import Header from './components/Header.jsx'
import Home from './pages/Home.jsx'
import HowItWorks from './pages/HowItWorks.jsx'
import Reports from './pages/Reports.jsx'
import Platforms from './pages/Platforms.jsx'
import Industries from './pages/Industries.jsx'
import Industry from './pages/Industry.jsx'
import Services from './pages/Services.jsx'
import Service from './pages/Service.jsx'
import Faq from './pages/Faq.jsx'
import Careers from './pages/Careers.jsx'
import About from './pages/About.jsx'
import Contact from './pages/Contact.jsx'
import Legal from './pages/Legal.jsx'
import NotFound from './pages/NotFound.jsx'
import { INDUSTRIES } from './data/content.js'
import { SERVICES } from './data/company.js'

export default function App() {
  const location = useLocation()
  useEffect(() => { startLenis(); return stopLenis }, [])

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <AnimatePresence mode="wait" onExitComplete={() => scrollToTarget(0, { immediate: true, offset: 0 })}>
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/how-it-works" element={<HowItWorks />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/platforms" element={<Platforms />} />
          <Route path="/industries" element={<Industries />} />
          {INDUSTRIES.map((i) => (
            <Route key={i.slug} path={`/industries/${i.slug}`} element={<Industry slug={i.slug} />} />
          ))}
          <Route path="/saas" element={<Navigate to="/industries/saas" replace />} />
          <Route path="/it-services" element={<Navigate to="/industries/it-services" replace />} />
          {/* Old URLs from the previous site structure */}
          <Route path="/services" element={<Services />} />
          {SERVICES.map((s) => (
            <Route key={s.slug} path={`/services/${s.slug}`} element={<Service slug={s.slug} />} />
          ))}
          <Route path="/faq" element={<Faq />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/refund-policy" element={<Legal kind="refund" />} />
          <Route path="/disclaimer" element={<Legal kind="disclaimer" />} />
          <Route path="/solutions" element={<Navigate to="/reports" replace />} />
          <Route path="/product" element={<Navigate to="/platforms" replace />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy" element={<Legal kind="privacy" />} />
          <Route path="/terms" element={<Legal kind="terms" />} />
          <Route path="/cookies" element={<Legal kind="cookies" />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </AnimatePresence>
    </MotionConfig>
  )
}

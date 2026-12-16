import { lazy, Suspense, useEffect, useState } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar/Navbar.jsx'
import Footer from './components/Footer/Footer.jsx'
import Effects from './components/Effects/Effects.jsx'
import Intro from './components/common/Intro.jsx'
import Home from './pages/Home/Home.jsx'
import WhatsAppButton from './components/WhatsApp/WhatsAppButton.jsx'
import './components/WhatsApp/WhatsAppButton.css'

const Features = lazy(() => import('./pages/Features/Features.jsx'))
const HowItWorks = lazy(() => import('./pages/HowItWorks/HowItWorks.jsx'))
const Showrooms = lazy(() => import('./pages/Showrooms/Showrooms.jsx'))
const Pricing = lazy(() => import('./pages/Pricing/Pricing.jsx'))
const Contact = lazy(() => import('./pages/Contact/Contact.jsx'))
const AiDemo = lazy(() => import('./pages/AiDemo/AiDemo.jsx'))
const WelcomePopup = lazy(() => import('./components/common/WelcomePopup.jsx'))
const ChatBot = lazy(() => import('./components/ChatBot/ChatBot.jsx'))

function ScrollTop() {
  const { pathname, hash, key } = useLocation()
  useEffect(() => {
    if (!hash) { window.scrollTo(0, 0); return }
    let tries = 0
    const t = setInterval(() => {
      const el = document.getElementById(hash.slice(1))
      tries++
      if (el) { el.scrollIntoView({ behavior: 'smooth', block: 'start' }); clearInterval(t) }
      else if (tries > 20) clearInterval(t)
    }, 100)
    return () => clearInterval(t)
  }, [pathname, hash, key])
  return null
}

function introSeen() {
  try { return sessionStorage.getItem('tq-intro') === '1' } catch (e) { return true }
}

export default function App() {
  const [ready, setReady] = useState(introSeen)

  return (
    <>
      <Intro onReveal={() => setReady(true)} />
      <ScrollTop />
      <Effects />
      <Navbar />
      <Suspense fallback={<div style={{ minHeight: '100vh' }} />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/features" element={<Features />} />
          <Route path="/how-it-works" element={<HowItWorks />} />
          <Route path="/showrooms" element={<Showrooms />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/ai-demo" element={<AiDemo />} />
        </Routes>
      </Suspense>
      <Footer />
      {ready && (
        <Suspense fallback={null}>
          <WelcomePopup />
          <WhatsAppButton />
          <ChatBot />
        </Suspense>
      )}
    </>
  )
}

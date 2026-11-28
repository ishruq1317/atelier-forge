import { lazy, Suspense, useEffect } from 'react'
import { useApp } from './state'
import { initReveal } from './lib/fx'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Comparer from './components/Comparer'
import Schedule from './components/Schedule'
import BodyMap from './components/BodyMap'
import Calculator from './components/Calculator'
import Showcase from './components/Showcase'
import Stories from './components/Stories'
import Footer from './components/Footer'
import CookieBanner from './components/CookieBanner'
import QuickDock from './components/QuickDock'

// Overlays load only when first opened, keeping the initial JS small.
const BookingDrawer = lazy(() => import('./components/BookingDrawer'))
const LegalModal = lazy(() => import('./components/LegalModal'))

export default function App() {
  const { booking, legal, lang } = useApp()
  useEffect(() => { document.documentElement.lang = lang; return initReveal() }, [lang])

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-3">Skip to content</a>
      <Navbar />
      <main id="main">
        <Hero />
        <Comparer />
        <Schedule />
        <BodyMap />
        <Calculator />
        <Showcase />
        <Stories />
      </main>
      <Footer />
      <QuickDock />
      <CookieBanner />
      <Suspense fallback={null}>
        {booking && <BookingDrawer key={booking.title + booking.time} />}
        {legal && <LegalModal />}
      </Suspense>
    </>
  )
}

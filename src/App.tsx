import { lazy, Suspense, useEffect, type ReactNode } from 'react'
import { useApp } from './state'
import { initReveal } from './lib/fx'
import { ROUTES, usePath } from './router'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Footer from './components/Footer'
import CookieBanner from './components/CookieBanner'
import QuickDock from './components/QuickDock'

// Each feature page and overlay is its own chunk, so Home only ships Home.
const PAGES: Record<string, ReturnType<typeof lazy>> = {
  '/schedule': lazy(() => import('./components/Schedule')),
  '/body-map': lazy(() => import('./components/BodyMap')),
  '/membership': lazy(() => import('./components/Calculator')),
  '/coaches': lazy(() => import('./components/Showcase')),
  '/faq': lazy(() => import('./components/Faq')),
}
const BookingDrawer = lazy(() => import('./components/BookingDrawer'))
const LegalModal = lazy(() => import('./components/LegalModal'))

// Runs after the (lazy) page inside it has mounted, so its [data-reveal] nodes exist.
function Reveal({ children }: { children: ReactNode }) {
  useEffect(() => initReveal(), [])
  return children
}

export default function App() {
  const { booking, legal, lang, t } = useApp()
  const path = usePath()
  const Page = PAGES[path] ?? Home
  const navKey = ROUTES.find(([p]) => p === path)?.[1]

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = navKey ? `${t.nav[navKey]} · ATELIER FORGE Zürich` : 'ATELIER FORGE · Boutique Reformer Pilates & CrossFit · Zürich Seefeld'
  }, [lang, navKey, t])

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-3">Skip to content</a>
      <Navbar />
      <main id="main">
        <Suspense fallback={<div className="min-h-[100vh]" />}>
          <Reveal key={path}><Page /></Reveal>
        </Suspense>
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

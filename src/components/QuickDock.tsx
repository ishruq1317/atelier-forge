import { useEffect, useState } from 'react'
import { siteConfig } from '../config/siteConfig'
import { Chat, Phone, Pin } from './Icons'

const wa = `https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(`Grüezi ${siteConfig.studio.name}, I'd like to book a trial class.`)}`
const btn = 'flex h-11 w-11 items-center justify-center rounded-full text-ink transition-colors duration-300 hover:bg-warm sm:h-12 sm:w-12'

export default function QuickDock() {
  // Slides away while scrolling down so it never sits on top of buttons you are reading; returns on scroll up.
  const [scrollingDown, setScrollingDown] = useState(false)
  const [atFooter, setAtFooter] = useState(false)
  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      if (Math.abs(y - last) < 8) return
      setScrollingDown(y > last && y > 300)
      last = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    // Also step aside while the footer is visible, so footer links are never covered.
    const io = new IntersectionObserver(([e]) => setAtFooter(e.isIntersecting))
    const footer = document.querySelector('footer')
    if (footer) io.observe(footer)
    return () => { window.removeEventListener('scroll', onScroll); io.disconnect() }
  }, [])
  const hidden = scrollingDown || atFooter

  return (
    <nav aria-label="Quick actions" className={`glass fixed right-3 z-30 flex flex-col gap-0.5 rounded-full p-1 transition-transform duration-700 ease-out sm:right-4 sm:p-1.5 ${hidden ? 'translate-x-[calc(100%+24px)]' : ''}`} style={{ bottom: 'calc(16px + env(safe-area-inset-bottom))' }}>
      <a className={btn} href={siteConfig.contact.phoneHref} aria-label="Call the studio"><Phone /></a>
      <a className={btn} href={wa} target="_blank" rel="noopener" aria-label="Message us on WhatsApp"><Chat /></a>
      <a className={btn} href={siteConfig.contact.mapsUrl} target="_blank" rel="noopener" aria-label="Open the studio in Google Maps"><Pin /></a>
    </nav>
  )
}

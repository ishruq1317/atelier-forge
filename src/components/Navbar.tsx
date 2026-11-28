import { useEffect, useState } from 'react'
import { siteConfig } from '../config/siteConfig'
import { useApp } from '../state'
import { magnet } from '../lib/fx'
import { Close, Menu } from './Icons'
import { Link, ROUTES } from '../router'

export default function Navbar() {
  const { t, lang, setLang, openBooking } = useApp()
  const [menu, setMenu] = useState(false)
  const links = ROUTES.map(([to, key]) => [to, t.nav[key]] as const)

  useEffect(() => {
    if (!menu) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenu(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menu])

  const Lang = (
    <div className="seg" role="group" aria-label="Language">
      <button type="button" aria-pressed={lang === 'en'} onClick={() => setLang('en')}>EN</button>
      <button type="button" aria-pressed={lang === 'de'} onClick={() => setLang('de')}>DE</button>
    </div>
  )

  return (
    <>
    <header className="glass sticky top-0 z-30 rounded-none border-x-0 border-t-0 border-b-[rgba(21,21,19,.08)]" style={{ paddingTop: 'env(safe-area-inset-top)' }}>
      <nav aria-label="Primary" className="wrap flex items-center gap-6 py-3">
        <Link to="/" aria-label={`${siteConfig.studio.name}, home`} className="flex flex-col leading-none text-ink no-underline">
          <span className="font-display text-[20px] font-semibold tracking-[.14em] sm:text-[22px]">{siteConfig.studio.name}</span>
          <span className="mt-[5px] text-[10px] font-medium tracking-[.22em] text-ink2 uppercase">{siteConfig.studio.tagline}</span>
        </Link>
        <div className="hidden flex-1 justify-center gap-6 xl:flex">
          {links.map(([to, label]) => <Link key={to} to={to} className="border-b-2 border-transparent py-3 text-sm font-medium whitespace-nowrap text-ink no-underline transition-colors hover:text-forge aria-[current=page]:border-forge aria-[current=page]:text-forge">{label}</Link>)}
        </div>
        <div className="ml-auto flex items-center gap-3">
          <span className="hidden items-center gap-2 text-[13px] whitespace-nowrap text-ink2 lg:inline-flex xl:hidden 2xl:inline-flex">
            <span className="pulse h-2 w-2 rounded-full bg-atelier" aria-hidden="true" />
            <span className="num">{t.nav.open} {siteConfig.studio.closesAt}</span>
          </span>
          <div className="hidden sm:block">{Lang}</div>
          <button type="button" className="pill pill-forge magnetic hidden sm:inline-flex" onClick={() => openBooking()} {...magnet}>{t.nav.book}</button>
          <button type="button" className="flex h-11 w-11 items-center justify-center rounded-full border border-[rgba(21,21,19,.14)] bg-white xl:hidden" aria-label={t.nav.menu} aria-expanded={menu} aria-controls="mobile-menu" onClick={() => setMenu(true)}><Menu /></button>
        </div>
      </nav>
    </header>

      {/* Outside <header>: its backdrop-filter would otherwise become the containing block for this fixed layer */}
      <div id="mobile-menu" className={`fixed inset-0 z-40 overflow-hidden transition-[visibility] xl:hidden ${menu ? '' : 'pointer-events-none invisible delay-700'}`} aria-hidden={!menu}>
        <div className={`absolute inset-0 bg-basalt/40 transition-opacity duration-500 ${menu ? 'opacity-100' : 'opacity-0'}`} onClick={() => setMenu(false)} />
        <div role="dialog" aria-modal="true" aria-label={t.nav.menu} className={`absolute top-0 right-0 flex h-[100vh] h-[100dvh] w-[min(360px,100%)] flex-col gap-2 bg-canvas p-6 shadow-2xl transition-transform duration-700 ease-out ${menu ? 'translate-x-0' : 'translate-x-full'}`} style={{ paddingTop: 'calc(24px + env(safe-area-inset-top))' }}>
          <button type="button" className="mb-4 flex h-11 w-11 items-center justify-center self-end rounded-full border border-[rgba(21,21,19,.14)] bg-white" aria-label={t.nav.close} onClick={() => setMenu(false)} tabIndex={menu ? 0 : -1}><Close /></button>
          {[['/', t.nav.home] as const, ...links].map(([to, label]) => <Link key={to} to={to} tabIndex={menu ? 0 : -1} onClick={() => setMenu(false)} className="border-b border-[rgba(21,21,19,.1)] py-4 font-display text-2xl text-ink no-underline aria-[current=page]:text-forge">{label}</Link>)}
          <div className="mt-6">{Lang}</div>
          <button type="button" tabIndex={menu ? 0 : -1} className="pill pill-forge mt-4" onClick={() => { setMenu(false); openBooking() }}>{t.nav.book}</button>
        </div>
      </div>
    </>
  )
}

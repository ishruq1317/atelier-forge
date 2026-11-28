import { siteConfig } from '../config/siteConfig'
import { useApp, type LegalKey } from '../state'

export default function Footer() {
  const { t, setLegal, setCookieSettings } = useApp()
  const f = t.footer, s = siteConfig.studio, c = siteConfig.contact
  const legal: [LegalKey, string][] = [['imp', f.imp], ['priv', f.priv], ['agb', f.agb]]
  const btn = 'min-h-9 text-left text-xs text-mist underline decoration-mist/30 underline-offset-4 hover:text-white sm:min-h-11 sm:text-[13px]'
  return (
    <footer className="bg-basalt text-mist" style={{ paddingBottom: 'calc(14px + env(safe-area-inset-bottom))' }}>
      <div className="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-1 pt-5 text-xs sm:text-[13px]">
        <p className="m-0 leading-relaxed">
          <span className="font-display text-base tracking-[.14em] text-canvas">{s.name}</span>
          <span className="mx-2 text-white/25">|</span>
          <a className="text-mist" href={c.mapsUrl} target="_blank" rel="noopener">{s.street}, {s.zip} {s.city}</a>
          <span className="mx-2 text-white/25">|</span>
          <a className="num text-mist" href={c.phoneHref}>{c.phoneDisplay}</a>
          <span className="mx-2 text-white/25">|</span>
          <span className="num">{f.wk} {s.hours.weekdays} · {f.we} {s.hours.weekends}</span>
        </p>
        <nav aria-label="Legal" className="flex flex-wrap gap-x-4 sm:gap-x-5">
          {legal.map(([k, l]) => <button key={k} type="button" className={btn} onClick={() => setLegal(k)}>{l}</button>)}
          <button type="button" className={btn} onClick={() => setCookieSettings(true)}>{f.cookies}</button>
        </nav>
      </div>
      <div className="wrap mt-2 flex flex-wrap justify-between gap-x-6 gap-y-1 border-t border-white/10 pt-3 text-[11px] sm:text-xs text-[#A8A296]">
        <span>© {new Date().getFullYear()} {s.legalName} · {f.demo}</span>
        {siteConfig.showCredit && <a className="text-[#A8A296] hover:text-white" href={siteConfig.creditUrl} target="_blank" rel="noopener">{siteConfig.creditText}</a>}
      </div>
    </footer>
  )
}

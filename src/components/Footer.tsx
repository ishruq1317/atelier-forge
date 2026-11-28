import { siteConfig } from '../config/siteConfig'
import { useApp, type LegalKey } from '../state'

export default function Footer() {
  const { t, setLegal, setCookieSettings } = useApp()
  const f = t.footer, s = siteConfig.studio
  const legal: [LegalKey, string][] = [['imp', f.imp], ['priv', f.priv], ['agb', f.agb]]
  const link = 'min-h-11 py-2.5 text-left text-sm font-medium text-warm underline decoration-warm/35 underline-offset-4 hover:text-white'
  return (
    <footer className="bg-basalt text-warm" style={{ paddingBottom: 'calc(96px + env(safe-area-inset-bottom))' }}>
      <div className="wrap pt-[clamp(56px,6vw,88px)]">
        <div className="flex flex-wrap justify-between gap-x-16 gap-y-10">
          <div className="flex-[1_1_320px]">
            <p className="m-0 font-display text-[28px] font-semibold tracking-[.14em] text-canvas">{s.name}</p>
            <address className="m-0 mt-3.5 text-sm leading-[1.7] text-mist not-italic">{s.street}<br />{s.zip} {s.city}, {s.country}</address>
            <p className="m-0 mt-3.5 text-sm"><a className="text-warm" href={siteConfig.contact.phoneHref}>{siteConfig.contact.phoneDisplay}</a> · <a className="text-warm" href={siteConfig.contact.mapsUrl} target="_blank" rel="noopener">{f.maps}</a></p>
          </div>
          <div className="flex-[0_1_280px]">
            <p className="eyebrow m-0 mb-3" style={{ color: '#B0976D' }}>{f.hours}</p>
            <p className="num m-0 text-sm leading-[1.9] text-mist">{f.wk} {s.hours.weekdays}<br />{f.we} {s.hours.weekends}</p>
          </div>
          <nav aria-label="Legal" className="flex flex-[0_1_280px] flex-col items-start">
            {legal.map(([k, l]) => <button key={k} type="button" className={link} onClick={() => setLegal(k)}>{l}</button>)}
            <button type="button" className={link} onClick={() => setCookieSettings(true)}>{f.cookies}</button>
          </nav>
        </div>
        <div className="mt-14 flex flex-wrap justify-between gap-3 border-t border-white/10 pt-6 text-xs text-[#A8A296]">
          <span>© {new Date().getFullYear()} {s.legalName} · {f.demo}</span>
          {siteConfig.showCredit && <span>{siteConfig.creditText}</span>}
        </div>
      </div>
    </footer>
  )
}

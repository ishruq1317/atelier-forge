import { money, siteConfig } from '../config/siteConfig'
import { useApp } from '../state'
import { magnet } from '../lib/fx'
import { Link } from '../router'
import Picture from './Picture'

export default function Hero() {
  const { t, openBooking } = useApp()
  const h = t.hero
  return (
    <section id="top" className="wrap flex flex-wrap items-center gap-[clamp(32px,5vw,72px)] pt-[clamp(40px,6vw,88px)] pb-[clamp(72px,8vw,120px)]">
      <div className="min-w-0 flex-[1_1_440px]">
        <p className="eyebrow rise m-0 mb-[22px]">{h.eyebrow}</p>
        <h1 className="rise m-0 font-display text-[clamp(44px,6.4vw,92px)] leading-[1.02] font-normal tracking-[-.02em]" style={{ animationDelay: '.12s' }}>
          {h.a} <em className="text-atelier">Atelier.</em><br />{h.b} <em className="text-forge">Forge.</em>
        </h1>
        <p className="rise mt-7 mb-0 max-w-[520px] text-lg leading-relaxed text-ink2" style={{ animationDelay: '.24s' }}>{h.lede}</p>
        <div className="rise mt-9 flex flex-wrap gap-3.5" style={{ animationDelay: '.36s' }}>
          <Link to="/schedule" className="pill pill-ghost magnetic" {...magnet}>{h.cta1}</Link>
          <button type="button" className="pill pill-forge magnetic" onClick={() => openBooking()} {...magnet}>{h.cta2} <span className="num">{money(siteConfig.trialPrice)}</span> {h.trial}</button>
        </div>
        <dl className="rise mt-12 flex flex-wrap gap-7 border-t border-[rgba(21,21,19,.12)] pt-7" style={{ animationDelay: '.42s' }}>
          {[['10', h.s1], ['14', h.s2], [siteConfig.studio.hours.weekdays, h.s3]].map(([n, l]) => (
            <div key={l}><dt className="num text-[26px]">{n}</dt><dd className="m-0 mt-1 text-[13px] text-ink2">{l}</dd></div>
          ))}
        </dl>
      </div>

      {/* square box: photos are sized in % of its width, so their height always fits inside */}
      <div className="relative mx-auto aspect-square w-full max-w-[620px] min-w-0 flex-[1_1_520px]">
        <figure className="absolute top-0 left-0 m-0 w-[64%] overflow-hidden rounded">
          <Picture name="atelier-hero" widths={[480, 800, 1100]} sizes="(max-width: 900px) 64vw, 420px" alt="Reformer and mat Pilates class in a sunlit loft" ratio="4 / 5" priority />
          <figcaption className="absolute bottom-3.5 left-4 rounded-full bg-white/85 px-3 py-1.5 text-[11px] font-semibold tracking-[.2em] text-atelier">THE ATELIER</figcaption>
        </figure>
        <figure className="absolute right-0 bottom-0 m-0 w-[54%] overflow-hidden rounded shadow-[0_30px_60px_-30px_rgba(21,21,19,.6)]">
          <Picture name="forge-hero" widths={[480, 800, 1100]} sizes="(max-width: 900px) 54vw, 360px" alt="Athlete holding a loaded barbell on the Forge floor" ratio="4 / 5" dark />
          <figcaption className="absolute bottom-3.5 left-4 rounded-full bg-basalt/80 px-3 py-1.5 text-[11px] font-semibold tracking-[.2em] text-[#D9C7A6]">THE FORGE</figcaption>
        </figure>
        <div className="glass absolute top-8 right-[3%] flex items-center gap-2.5 rounded-full px-4 py-3 text-[13px] font-semibold">
          <span className="pulse h-2 w-2 rounded-full bg-forge" aria-hidden="true" /><span className="num">07:30</span> {h.badge}
        </div>
        <div className="glass absolute bottom-9 left-[5%] max-w-[300px] rounded-2xl px-5 py-[18px]">
          <div className="flex items-baseline gap-2"><span className="num text-[28px]">4.9</span><span className="tracking-[2px] text-brass" aria-label="5 out of 5 stars">★★★★★</span></div>
          <p className="m-0 mt-1 text-[13px] leading-normal text-ink2">{h.proof}</p>
        </div>
      </div>
    </section>
  )
}

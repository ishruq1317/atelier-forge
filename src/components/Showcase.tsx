import { siteConfig } from '../config/siteConfig'
import { useApp } from '../state'
import { tilt } from '../lib/fx'
import Picture from './Picture'

const OFFSET = [0, 64, 24]

export default function Showcase() {
  const { t } = useApp()
  const c = t.coaches
  return (
    <section id="coaches" aria-labelledby="coaches-h">
      <div className="bg-basalt text-canvas">
        <div className="wrap flex flex-wrap items-start gap-[clamp(32px,5vw,80px)] py-[clamp(56px,7vw,112px)]">
          <header className="min-w-0 flex-[1_1_300px] lg:sticky lg:top-28" data-reveal>
            <p className="eyebrow m-0 mb-4" style={{ color: '#B0976D' }}>{c.eyebrow}</p>
            <h2 id="coaches-h" className="h2">{c.a} <em className="text-[#D9C7A6]">{c.b}</em></h2>
            <p className="m-0 mt-6 max-w-[380px] leading-[1.65] text-mist">{c.lede}</p>
            <p className="num m-0 mt-8 text-[13px] text-brass">{c.stat}</p>
          </header>
          <div className="grid min-w-0 flex-[2_1_560px] grid-cols-[repeat(auto-fit,minmax(240px,1fr))] items-start gap-5">
            {siteConfig.coaches.map((co, i) => {
              const k = c.list[co.id as keyof typeof c.list]
              return (
                <article key={co.id} data-reveal style={{ ['--d' as string]: `${i * 120}ms`, ['--o' as string]: `${OFFSET[i]}px` }} className="sm:mt-[var(--o)]">
                  <div className="tilt relative overflow-hidden rounded-[10px] border border-white/10 bg-[#1E1D1A]" {...tilt}>
                    <Picture name={co.img} widths={[400, 700]} sizes="(max-width: 640px) 92vw, 300px" alt={`${co.name}, ${k.role.toLowerCase()}`} ratio={co.ratio} dark />
                    <div className="p-[22px]">
                      <p className="m-0 text-[11px] font-bold tracking-[.16em] text-[#D9C7A6]">{k.role}</p>
                      <h3 className="m-0 mt-2 font-display text-[26px] font-normal">{co.name}</h3>
                      <p className="m-0 mt-2.5 text-sm leading-relaxed text-mist">{k.bio}</p>
                      <p className="num m-0 mt-3.5 text-xs text-brass">{k.creds}</p>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </div>

      <div className="wrap flex flex-wrap gap-[clamp(32px,5vw,80px)] py-[clamp(56px,7vw,112px)]">
        <h2 className="m-0 min-w-0 flex-[1_1_300px] font-display text-[clamp(32px,3.8vw,52px)] leading-[1.08] font-normal" data-reveal>{c.ra} <em className="text-atelier">{c.rb}</em></h2>
        <ol className="m-0 min-w-0 flex-[2_1_560px] list-none p-0">
          {c.rituals.map((r, i) => (
            <li key={r.title} data-reveal style={{ ['--d' as string]: `${i * 80}ms` }} className="flex flex-wrap items-baseline gap-x-8 gap-y-3 border-t border-[rgba(21,21,19,.14)] py-7">
              <span className="num flex-[0_0_48px] text-sm text-brass-ink">0{i + 1}</span>
              <span className="flex-[1_1_220px] font-display text-2xl">{r.title}</span>
              <span className="flex-[2_1_280px] text-[15px] leading-relaxed text-ink2">{r.body}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

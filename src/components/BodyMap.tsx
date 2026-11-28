import { useState } from 'react'
import { siteConfig } from '../config/siteConfig'
import { useApp } from '../state'
import { minutes } from '../lib/fx'
import Seg from './Seg'

type ZoneId = 'core' | 'glutes' | 'shoulders' | 'knees' | 'back' | 'wrists'
type View = 'front' | 'back'
type Mode = 'target' | 'safe'
// id, view, hotspot x/y (%), booked class [target, safe], tip coach [target, safe]
const ZONES: [ZoneId, View | 'both', number, number, [string, string], [string, string]][] = [
  ['core', 'front', 50, 40, ['Reformer Foundations', 'Reformer Foundations'], ['Elena Vogt', 'Elena Vogt']],
  ['glutes', 'back', 50, 50, ['Olympic Lifting Lab', 'Reformer Sculpt'], ['Julian Keller', 'Sofia Moretti']],
  ['shoulders', 'both', 68, 21, ['Reformer Burn', 'Mobility Flow & Breath'], ['Julian Keller', 'Sofia Moretti']],
  ['knees', 'front', 42, 74, ['Forge WOD', 'Recovery Reformer'], ['Elena Vogt', 'Sofia Moretti']],
  ['back', 'back', 50, 40, ['Strength & Mobility', 'Mobility Flow & Breath'], ['Sofia Moretti', 'Sofia Moretti']],
  ['wrists', 'front', 81, 52, ['Hybrid Forge Conditioning', 'Reformer Sculpt'], ['Julian Keller', 'Elena Vogt']],
]

function nextSlot(title: string) {
  const c = siteConfig.classes.find((k) => k.title === title)!
  const now = new Date()
  for (let i = 0; i < 8; i++) {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i)
    const weekend = d.getDay() === 0 || d.getDay() === 6
    if (c.weekdaysOnly && weekend) continue
    if (i === 0 && minutes(c.time) <= now.getHours() * 60 + now.getMinutes()) continue
    return { c, d, i }
  }
  return { c, d: now, i: 0 }
}

export default function BodyMap() {
  const { t, openBooking } = useApp()
  const b = t.bodymap
  const [view, setView] = useState<View>('front')
  const [mode, setMode] = useState<Mode>('target')
  const [zone, setZone] = useState<ZoneId>('core')

  const z = ZONES.find((x) => x[0] === zone)!
  const copy = b.z[zone]
  const p = copy[mode]
  const mi = mode === 'target' ? 0 : 1
  const slot = nextSlot(z[4][mi])
  const dayWord = slot.i === 0 ? b.today : slot.i === 1 ? b.tomorrow : slot.d.toLocaleDateString(t.locale, { weekday: 'long' })
  const pick = (x: (typeof ZONES)[number]) => { setZone(x[0]); if (x[1] !== 'both') setView(x[1]) }
  const changeView = (v: View) => {
    setView(v)
    const cur = ZONES.find((x) => x[0] === zone)!
    if (cur[1] !== 'both' && cur[1] !== v) setZone(v === 'front' ? 'core' : 'glutes')
  }
  const reserve = () => openBooking({ ...slot.c, date: slot.d, note: copy.name + (mode === 'safe' ? ` · ${b.safe}` : '') })

  return (
    <section id="bodymap" className="bg-warm" aria-labelledby="bodymap-h">
      <div className="wrap py-[clamp(56px,7vw,104px)]">
        <div data-reveal>
          <p className="eyebrow m-0 mb-4" style={{ color: '#6F5D40' }}>{b.eyebrow}</p>
          <h1 id="bodymap-h" className="h2 max-w-[760px]">{b.a} <em>{b.b}</em></h1>
        </div>

        <div className="mt-12 flex flex-wrap gap-[clamp(32px,5vw,72px)]">
          <div className="flex min-w-0 flex-[1_1_380px] flex-col items-center gap-5">
            <div className="flex flex-wrap justify-center gap-3">
              <Seg label="Body view" value={view} set={changeView} opts={[['front', b.front], ['back', b.back]]} />
              <Seg label="Training mode" value={mode} set={setMode} opts={[['target', b.target], ['safe', b.safe]]} />
            </div>
            <div className="relative aspect-[1/2] w-[min(300px,72vw)]">
              <svg viewBox="0 0 200 400" className="h-full w-full" aria-hidden="true">
                <g fill="#F4F1EA" stroke="#545049" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round">
                  <circle cx="100" cy="38" r="22" /><path d="M90 60 h20 v12 h-20 z" />
                  <path d="M62 78 Q100 66 138 78 L146 120 L134 196 Q100 208 66 196 L54 120 Z" />
                  <path d="M62 80 L44 140 L36 206 L46 208 L58 146 L70 104" /><path d="M138 80 L156 140 L164 206 L154 208 L142 146 L130 104" />
                  <path d="M68 198 L74 290 L72 384 L92 384 L96 290 L100 210 L104 290 L108 384 L128 384 L126 290 L132 198" />
                </g>
                <g fill="none" stroke="#B0976D" strokeWidth="1.4" strokeLinecap="round" className="transition-opacity duration-500">
                  {view === 'front'
                    ? <path d="M74 100 Q100 112 126 100 M88 128 V176 M112 128 V176 M88 150 H112 M78 300 Q84 306 90 300 M110 300 Q116 306 122 300" />
                    : <path d="M100 76 V196 M76 98 Q88 112 96 100 M124 98 Q112 112 104 100 M74 190 Q100 214 126 190" />}
                </g>
              </svg>
              {ZONES.filter((x) => x[1] === 'both' || x[1] === view).map((x) => {
                const both = x[1] === 'both' && view === 'back'
                const on = x[0] === zone
                return (
                  <button key={x[0]} type="button" aria-pressed={on} aria-label={b.z[x[0]].name} onClick={() => pick(x)}
                    className="absolute -mt-[22px] -ml-[22px] flex h-11 w-11 items-center justify-center rounded-full"
                    style={{ left: `${both ? 50 : x[2]}%`, top: `${both ? 25 : x[3]}%` }}>
                    <span className={`block rounded-full transition-all duration-500 ease-out ${on ? 'h-[22px] w-[22px] bg-forge shadow-[0_0_0_6px_rgba(140,35,50,.18),0_0_0_2px_#fff]' : 'h-[18px] w-[18px] bg-white shadow-[0_0_0_2px_#3E5245]'}`} />
                  </button>
                )
              })}
            </div>
            <div role="group" aria-label={b.zones} className="flex max-w-[460px] flex-wrap justify-center gap-2">
              {ZONES.map((x) => (
                <button key={x[0]} type="button" aria-pressed={x[0] === zone} onClick={() => pick(x)}
                  className={`min-h-11 rounded-full border px-3.5 text-[13px] font-medium transition-colors duration-500 ${x[0] === zone ? 'border-ink bg-ink text-canvas' : 'border-[rgba(21,21,19,.14)] bg-white text-ink'}`}>{b.z[x[0]].short}</button>
              ))}
            </div>
          </div>

          <article aria-live="polite" className="flex min-h-[560px] min-w-0 flex-[1.3_1_480px] flex-col rounded-2xl border border-[rgba(21,21,19,.08)] bg-white p-[clamp(24px,3.5vw,48px)]">
            <div key={zone + mode} className="rise flex flex-1 flex-col gap-6">
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <h3 className="m-0 font-display text-[clamp(28px,3vw,40px)] leading-tight font-normal">{copy.name}</h3>
                <span className={`rounded-full px-3 py-1.5 text-[11px] font-bold tracking-[.12em] text-white ${mode === 'target' ? 'bg-forge' : 'bg-atelier'}`}>{mode === 'target' ? b.targetTag : b.safeTag}</span>
              </div>
              <p className="m-0 text-[15px] leading-relaxed text-ink2">{copy.focus}</p>
              <div className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-3">
                <div className="rounded-xl bg-atelier-soft p-5"><p className="m-0 text-[11px] font-bold tracking-[.14em] text-atelier">{b.refMatch}</p><p className="m-0 mt-2 font-display text-xl">{p.ref}</p><p className="m-0 mt-1.5 text-[13px] leading-normal text-ink2">{p.refWhy}</p></div>
                <div className="rounded-xl bg-basalt p-5 text-canvas"><p className="m-0 text-[11px] font-bold tracking-[.14em] text-[#D9C7A6]">{mode === 'target' ? b.cfMatch : b.cfMod}</p><p className="m-0 mt-2 font-display text-xl">{p.cf}</p><p className="m-0 mt-1.5 text-[13px] leading-normal text-mist">{p.cfWhy}</p></div>
              </div>
              <blockquote className="m-0 border-l-2 border-brass pl-5 font-display text-lg leading-normal italic">“{p.tip}”<span className="mt-1.5 block font-sans text-[13px] font-medium text-ink2 not-italic">— {z[5][mi]}</span></blockquote>
              <div className="mt-auto flex flex-wrap items-center gap-7 border-t border-[rgba(21,21,19,.1)] pt-5">
                <div><p className="m-0 text-xs text-ink2">{b.ratio}</p><p className="m-0 mt-1 font-semibold">{p.ratio}</p></div>
                <div><p className="m-0 text-xs text-ink2">{b.next}</p><p className="num m-0 mt-1 font-semibold">{dayWord} {slot.c.time} · {slot.c.title}</p></div>
                <button type="button" className="pill pill-forge sm:ml-auto" onClick={reserve}>{b.cta}</button>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}

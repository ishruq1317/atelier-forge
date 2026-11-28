import { useEffect, useMemo, useState } from 'react'
import { siteConfig, type Discipline, type Intensity } from '../config/siteConfig'
import { useApp } from '../state'
import { minutes, pad } from '../lib/fx'
import Seg from './Seg'

type F<T> = T | 'all'
const BADGE: Record<Discipline, string> = { ref: 'bg-atelier-soft text-atelier', cf: 'bg-forge text-white', mob: 'bg-warm text-ink' }
const LABEL: Record<Discipline, string> = { ref: 'REFORMER', cf: 'CROSSFIT', mob: 'MOBILITY' }

export default function Schedule() {
  const { t, openBooking } = useApp()
  const s = t.schedule
  const [day, setDay] = useState(0)
  const [disc, setDisc] = useState<F<Discipline>>('all')
  const [int, setInt] = useState<F<Intensity>>('all')
  const [coach, setCoach] = useState('all')
  const [taken, setTaken] = useState<Record<string, number>>({})
  const [now, setNow] = useState(() => new Date())

  // Simulated live bookings: a random class loses a spot every few seconds.
  useEffect(() => {
    const id = setInterval(() => {
      const k = `${Math.floor(Math.random() * 7)}-${Math.floor(Math.random() * siteConfig.classes.length)}`
      setTaken((p) => ({ ...p, [k]: (p[k] ?? 0) + 1 }))
      setNow(new Date())
    }, 6000)
    return () => clearInterval(id)
  }, [])

  const days = useMemo(() => Array.from({ length: 7 }, (_, i) => {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i)
    return { d, wd: i === 0 ? s.today : d.toLocaleDateString(t.locale, { weekday: 'short' }).replace('.', ''), num: pad(d.getDate()) }
  }), [now, s.today, t.locale])

  const sel = days[day].d
  const weekend = sel.getDay() === 0 || sel.getDay() === 6
  const nowMin = now.getHours() * 60 + now.getMinutes()
  const rows = siteConfig.classes.map((c, i) => ({ c, i })).filter(({ c }) =>
    !(weekend && c.weekdaysOnly) && !(day === 0 && minutes(c.time) <= nowMin) &&
    (disc === 'all' || c.disc === disc) && (int === 'all' || c.intensity === int) && (coach === 'all' || c.coach === coach))

  return (
    <section id="schedule" className="wrap py-[clamp(56px,7vw,104px)]" aria-labelledby="schedule-h">
      <div className="flex flex-wrap items-end justify-between gap-6" data-reveal>
        <div><p className="eyebrow m-0 mb-4">{s.eyebrow}</p><h2 id="schedule-h" className="h2">{s.a} <em>{s.b}</em></h2></div>
        <p className="m-0 inline-flex items-center gap-2 text-[13px] text-ink2"><span className="pulse h-2 w-2 rounded-full bg-atelier" aria-hidden="true" />{s.live} <span className="num">{pad(now.getHours())}:{pad(now.getMinutes())}</span></p>
      </div>

      <div role="group" aria-label="Day" className="mt-10 flex gap-2.5 overflow-x-auto px-0.5 pt-1 pb-2">
        {days.map((d, i) => (
          <button key={i} type="button" aria-pressed={day === i} onClick={() => setDay(i)}
            className={`flex min-h-[68px] min-w-16 flex-col items-center justify-center gap-1 rounded-2xl border-0 transition-all duration-500 ease-out ${day === i ? 'bg-ink text-canvas shadow-[0_10px_20px_-10px_rgba(21,21,19,.6)]' : 'bg-warm text-ink2 shadow-[inset_2px_2px_5px_rgba(21,21,19,.1),inset_-2px_-2px_5px_rgba(255,255,255,.8)]'}`}>
            <span className="text-xs font-semibold tracking-[.08em] uppercase">{d.wd}</span><span className="num text-xl">{d.num}</span>
          </button>
        ))}
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3.5">
        <Seg label="Discipline" value={disc} set={setDisc} opts={[['all', s.all], ['ref', s.ref], ['cf', s.cf], ['mob', s.mob]]} />
        <Seg label="Intensity" value={int} set={setInt} opts={[['all', s.allLevels], ['low', s.low], ['high', s.high]]} />
        <Seg label="Coach" value={coach} set={setCoach} opts={[['all', s.allCoaches], ...siteConfig.coaches.map((c) => [c.name, c.name] as [string, string])]} />
      </div>

      <div className="mt-7 flex min-h-[560px] flex-col gap-2.5">
        {rows.map(({ c, i }, n) => {
          const seed = (sel.getDate() * 31 + i * 17 + sel.getMonth() * 7) % 97
          const left = Math.max(0, (seed % (c.cap + 3)) - 2 - (taken[`${day}-${i}`] ?? 0))
          const full = left === 0
          const lvl = c.intensity === 'high' ? 3 : c.disc === 'mob' ? 1 : 2
          const reserve = () => openBooking({ title: c.title, disc: c.disc, date: sel, time: c.time, dur: c.dur, coach: c.coach, room: c.room, cap: c.cap, waitlist: full })
          return (
            <article key={`${day}-${i}`} className="rise flex flex-wrap items-center gap-x-7 gap-y-4 rounded-xl border border-[rgba(21,21,19,.08)] bg-white px-6 py-5 transition-[transform,box-shadow] duration-500 ease-out hover:-translate-y-0.5 hover:shadow-[0_16px_30px_-22px_rgba(21,21,19,.4)]" style={{ animationDelay: `${n * 50}ms` }}>
              <div className="flex-[0_0_110px]"><div className="num text-2xl">{c.time}</div><div className="num mt-1 text-xs text-ink2">{c.dur} {s.min}</div></div>
              <div className="min-w-0 flex-[1_1_240px]">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className={`rounded-full px-2.5 py-1 text-[11px] font-bold tracking-[.1em] ${BADGE[c.disc]}`}>{LABEL[c.disc]}</span>
                  <span className="inline-flex gap-1" role="img" aria-label={`${s.intensity} ${lvl}/3`}>
                    {[1, 2, 3].map((k) => <span key={k} className={`h-[7px] w-[7px] rounded-full ${k <= lvl ? (c.disc === 'cf' ? 'bg-forge' : 'bg-atelier') : 'bg-[#D8D1C1]'}`} />)}
                  </span>
                </div>
                <h3 className="m-0 mt-2.5 font-display text-[22px] font-normal">{c.title}</h3>
                <p className="m-0 mt-1.5 text-[13px] text-ink2">{c.coach} · {c.room}</p>
              </div>
              <div className="min-w-[180px] flex-[0_1_240px]">
                <div className="h-1.5 overflow-hidden rounded-full bg-warm"><div className={`h-full transition-[width] duration-700 ease-out ${full ? 'bg-forge' : c.disc === 'cf' ? 'bg-ink' : 'bg-atelier'}`} style={{ width: `${Math.round(((c.cap - left) / c.cap) * 100)}%` }} /></div>
                <p className={`num m-0 mt-2 text-[13px] ${full || left <= 2 ? 'text-forge' : 'text-ink2'}`}>{full ? s.waitOnly : `${left} / ${c.cap} ${s.units[c.disc]}`}</p>
              </div>
              <button type="button" onClick={reserve} className={`pill ${full ? 'pill-ghost' : 'pill-forge'} min-h-11 px-5 text-sm`}>{full ? s.waitlist : s.reserve}</button>
            </article>
          )
        })}
        {rows.length === 0 && <p className="m-0 rounded-xl bg-white px-6 py-10 text-center text-ink2">{s.empty}</p>}
      </div>
    </section>
  )
}

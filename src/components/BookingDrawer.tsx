import { useState, type FormEvent } from 'react'
import { siteConfig } from '../config/siteConfig'
import { useApp } from '../state'
import { useDialog } from '../lib/useDialog'
import { pad } from '../lib/fx'
import { Close } from './Icons'
import Seg from './Seg'

const TAKEN = { ref: [2, 3, 7, 9], cf: [1, 4, 5, 9, 12], mob: [3, 8] }
const BADGE = { ref: 'bg-atelier-soft text-atelier', cf: 'bg-forge text-white', mob: 'bg-warm text-ink' }
const LABEL = { ref: 'REFORMER', cf: 'CROSSFIT', mob: 'MOBILITY' }

export default function BookingDrawer() {
  const { booking, closeBooking, t } = useApp()
  const b = booking!
  const k = t.booking
  const ref = useDialog<HTMLElement>(closeBooking)
  const [step, setStep] = useState(1)
  const [station, setStation] = useState<number | null>(null)
  const [f, setF] = useState({ name: '', email: '', phone: '', level: 0, note: b.note ?? '', consent: false })
  const [err, setErr] = useState<Partial<Record<'name' | 'email' | 'phone' | 'consent', string>>>({})
  const [bookingRef, setBookingRef] = useState('')

  const half = Math.ceil(b.cap / 2)
  const zone = (n: number) => k.zones[b.disc][n <= half ? 0 : 1]
  const dateLabel = b.date.toLocaleDateString(t.locale, { weekday: 'long', day: 'numeric', month: 'long' })
  const stationText = b.waitlist ? k.waitPos : `${k.unitCap[b.disc]} #${pad(station ?? 0)} · ${zone(station ?? 1)}`
  const set = (key: keyof typeof f) => (e: { target: { value: string } }) => setF({ ...f, [key]: e.target.value })

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const v: typeof err = {}
    if (f.name.trim().length < 2) v.name = k.errName
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) v.email = k.errEmail
    if (!/^\+41\s?\d{2}\s?\d{3}\s?\d{2}\s?\d{2}$/.test(f.phone.trim())) v.phone = k.errPhone
    if (!f.consent) v.consent = k.errConsent
    setErr(v)
    if (Object.keys(v).length) return
    setBookingRef(`AF-${new Date().getFullYear()}-${1000 + Math.floor(Math.random() * 9000)}`)
    setStep(3)
  }

  // Calendar file + WhatsApp text for step 3
  const [hh, mm] = b.time.split(':').map(Number)
  const start = new Date(b.date.getFullYear(), b.date.getMonth(), b.date.getDate(), hh, mm)
  const end = new Date(start.getTime() + b.dur * 60000)
  const stamp = (d: Date) => `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}T${pad(d.getHours())}${pad(d.getMinutes())}00`
  const s = siteConfig.studio
  const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Atelier Forge//Booking//EN', 'BEGIN:VEVENT', `UID:${bookingRef}@atelierforge.ch`, `DTSTAMP:${stamp(new Date())}`,
    `DTSTART;TZID=Europe/Zurich:${stamp(start)}`, `DTEND;TZID=Europe/Zurich:${stamp(end)}`, `SUMMARY:${b.title} · ${s.name}`,
    `LOCATION:${s.street}\\, ${s.zip} ${s.city}`, `DESCRIPTION:${bookingRef} · ${b.coach} · ${stationText}`, 'END:VEVENT', 'END:VCALENDAR'].join('\r\n')
  const icsHref = `data:text/calendar;charset=utf-8,${encodeURIComponent(ics)}`
  const waHref = `https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(`Grüezi ${s.name}, please confirm ${bookingRef}: ${b.title}, ${dateLabel} ${b.time}, ${stationText}. ${f.name}`)}`

  const input = 'min-h-12 w-full rounded-[10px] border border-[rgba(21,21,19,.2)] bg-white px-3.5 text-[15px] text-ink focus:outline-2 focus:outline-atelier'
  const cantNext = !b.waitlist && station === null

  return (
    <>
      <div className="fixed inset-0 z-40 bg-basalt/40 backdrop-blur-[6px]" style={{ animation: 'fade .5s var(--ease) both' }} onClick={closeBooking} />
      <aside ref={ref} role="dialog" aria-modal="true" aria-labelledby="bk-h" className="drawer fixed z-50 flex flex-col bg-canvas shadow-[-30px_0_60px_-30px_rgba(21,21,19,.5)]">
        <header className="glass rounded-none border-x-0 border-t-0 px-[clamp(20px,4vw,32px)] pb-[18px]" style={{ paddingTop: 'calc(16px + env(safe-area-inset-top))' }}>
          <div className="flex items-center justify-between gap-3">
            <h2 id="bk-h" className="m-0 font-display text-2xl font-normal">{step === 3 ? k.done : b.waitlist ? k.waitlist : k.reserve}</h2>
            <button type="button" aria-label={k.close} onClick={closeBooking} className="flex h-11 w-11 items-center justify-center rounded-full border border-[rgba(21,21,19,.14)] bg-white"><Close /></button>
          </div>
          <ol aria-label="Steps" className="m-0 mt-3.5 flex list-none gap-2 p-0">
            {k.steps.map((l, i) => (
              <li key={l} aria-current={step === i + 1 ? 'step' : undefined} className={`flex flex-1 flex-col gap-1.5 text-xs ${step === i + 1 ? 'text-ink' : 'text-ink2'}`}>
                <span className={`h-[3px] rounded-full transition-colors duration-500 ${step > i ? 'bg-atelier' : 'bg-[#D8D1C1]'}`} />
                <span><span className="num text-brass-ink">0{i + 1}</span> {l}</span>
              </li>
            ))}
          </ol>
        </header>

        {step === 1 && (<>
          <div key="s1" className="rise flex-1 overflow-auto px-[clamp(20px,4vw,32px)] py-6">
            <div className="rounded-[14px] border border-[rgba(21,21,19,.08)] bg-white p-5">
              <span className={`rounded-full px-2.5 py-1 text-[11px] font-bold tracking-[.1em] ${BADGE[b.disc]}`}>{LABEL[b.disc]}</span>
              <p className="m-0 mt-3 font-display text-[26px]">{b.title}</p>
              <p className="num m-0 mt-2 text-sm">{dateLabel} · {b.time} · {b.dur} min</p>
              <p className="m-0 mt-1.5 text-sm text-ink2">{b.coach} · {b.room}</p>
              {b.plan && <p className="m-0 mt-3 border-t border-[rgba(21,21,19,.1)] pt-3 text-[13px]"><strong>{k.planLocked}:</strong> {b.plan} · <span className="num">{b.planPrice}</span></p>}
              {b.note && <p className="m-0 mt-3 text-[13px] text-atelier"><strong>{k.focus}:</strong> {b.note}</p>}
            </div>
            {b.waitlist ? <p className="m-0 mt-5 rounded-xl bg-warm p-4 text-sm leading-relaxed">{k.full}</p> : (<>
              <p className="m-0 mt-6 mb-1 font-semibold">{k.choose} {k.unit[b.disc]}</p>
              <p className="m-0 mb-3.5 text-[13px] text-ink2">{k.hint[b.disc]}</p>
              <div role="group" aria-label={k.choose} className="grid gap-2" style={{ gridTemplateColumns: `repeat(${b.disc === 'cf' ? 7 : 5}, minmax(0, 1fr))` }}>
                {Array.from({ length: b.cap }, (_, i) => i + 1).map((n) => {
                  const taken = TAKEN[b.disc].includes(n), on = station === n
                  return (
                    <button key={n} type="button" disabled={taken} aria-pressed={on} aria-label={`${k.unitCap[b.disc]} ${pad(n)}, ${zone(n)}${taken ? `, ${k.taken}` : ''}`} onClick={() => setStation(n)}
                      className={`num flex min-h-12 flex-col items-center justify-center gap-0.5 rounded-[10px] border px-1 py-1.5 text-[13px] font-semibold transition-colors duration-300 disabled:cursor-not-allowed ${on ? 'border-atelier bg-atelier text-white' : taken ? 'border-transparent bg-[repeating-linear-gradient(45deg,#E9E4D8_0_6px,#E2DCCD_6px_12px)] text-[#77726A]' : 'border-[rgba(21,21,19,.14)] bg-white text-ink'}`}>
                      #{pad(n)}<small className={`font-sans text-[10px] font-medium ${on ? 'text-atelier-soft' : 'text-ink2'}`}>{zone(n)}</small>
                    </button>
                  )
                })}
              </div>
            </>)}
          </div>
          <footer className="flex items-center justify-between gap-3 border-t border-[rgba(21,21,19,.08)] px-[clamp(20px,4vw,32px)] pt-4" style={{ paddingBottom: 'calc(16px + env(safe-area-inset-bottom))' }}>
            <span className="num text-[13px] text-ink2">{b.waitlist ? k.waitPos : station ? stationText : k.none}</span>
            <button type="button" className="pill pill-forge" disabled={cantNext} onClick={() => setStep(2)}>{k.cont}</button>
          </footer>
        </>)}

        {step === 2 && (
          <form key="s2" noValidate onSubmit={submit} className="rise flex flex-1 flex-col gap-3.5 overflow-auto px-[clamp(20px,4vw,32px)] py-6" style={{ paddingBottom: 'calc(24px + env(safe-area-inset-bottom))' }}>
            {([['name', 'text', 'name', k.name], ['email', 'email', 'email', k.email], ['phone', 'tel', 'tel', k.phone]] as const).map(([key, type, ac, label]) => (
              <div key={key}>
                <label htmlFor={`bk-${key}`} className="mb-1.5 block text-[13px] font-semibold">{label}</label>
                <input id={`bk-${key}`} className={`${input} ${key === 'phone' ? 'num' : ''}`} type={type} autoComplete={ac} value={f[key]} onChange={set(key)} placeholder={key === 'phone' ? '+41 79 123 45 67' : undefined} aria-invalid={!!err[key]} aria-describedby={`bk-${key}-e`} />
                <p id={`bk-${key}-e`} className="m-0 mt-1.5 min-h-4 text-xs text-forge">{err[key]}</p>
              </div>
            ))}
            <div><p className="m-0 mb-1.5 text-[13px] font-semibold">{k.level}</p><Seg className="flex w-full" label={k.level} value={String(f.level)} set={(v) => setF({ ...f, level: Number(v) })} opts={k.levels.map((l, i) => [String(i), l] as [string, string])} /></div>
            <div><label htmlFor="bk-note" className="mb-1.5 block text-[13px] font-semibold">{k.note}</label><textarea id="bk-note" className={`${input} min-h-[84px] resize-y py-3`} value={f.note} onChange={set('note')} /></div>
            <div className="flex items-start gap-3">
              <input id="bk-ok" type="checkbox" checked={f.consent} onChange={(e) => setF({ ...f, consent: e.target.checked })} className="mt-0.5 h-[22px] w-[22px] flex-none accent-atelier" aria-describedby="bk-ok-e" />
              <label htmlFor="bk-ok" className="text-[13px] leading-relaxed text-ink2">{k.consent}</label>
            </div>
            <p id="bk-ok-e" className="m-0 -mt-1.5 min-h-4 text-xs text-forge">{err.consent}</p>
            <div className="mt-auto flex justify-between gap-3">
              <button type="button" className="pill pill-ghost" onClick={() => setStep(1)}>{k.back}</button>
              <button type="submit" className="pill pill-forge">{b.waitlist ? k.confirmWait : k.confirm}</button>
            </div>
          </form>
        )}

        {step === 3 && (
          <div key="s3" className="rise flex-1 overflow-auto px-[clamp(20px,4vw,32px)] py-6" aria-live="polite">
            <div className="rounded-2xl bg-basalt p-6 text-canvas">
              <p className="m-0 text-xs tracking-[.2em] text-brass">{b.waitlist ? k.confirmedWait : k.confirmed}</p>
              <p className="num m-0 mt-2.5 text-[30px]">{bookingRef}</p>
              <p className="m-0 mt-4 font-display text-[22px]">{b.title}</p>
              <p className="num m-0 mt-1.5 text-sm text-mist">{dateLabel} · {b.time} · {b.room}</p>
              <p className="m-0 mt-1.5 text-sm text-mist">{b.coach} · {stationText}</p>
            </div>
            <h3 className="m-0 mt-6 mb-2 text-[15px]">{k.arrival}</h3>
            <p className="m-0 text-sm leading-[1.7] text-ink2">{s.street}, {s.zip} {s.city}. {k.arrivalText.replace('{w}', b.disc === 'cf' ? '6 h' : '12 h')}</p>
            <div className="mt-6 flex flex-wrap gap-2.5">
              <a className="pill pill-ghost" href={icsHref} download={`${bookingRef}.ics`}>{k.ics}</a>
              <a className="pill pill-forge" href={waHref} target="_blank" rel="noopener">{k.wa}</a>
            </div>
          </div>
        )}
      </aside>
    </>
  )
}

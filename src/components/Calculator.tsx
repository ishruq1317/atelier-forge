import { useState } from 'react'
import { money, siteConfig, type Mix, type Tier } from '../config/siteConfig'
import { useApp } from '../state'
import { magnet } from '../lib/fx'
import Seg from './Seg'
import { Check } from './Icons'

const TIERS: Tier[] = ['drop', 'pack', 'mon', 'ann']

// Pure pricing maths, exported for the self-check below.
export function quote(freq: number, mix: Mix, tier: Tier, ins: boolean, corp: boolean) {
  const pr = siteConfig.pricing[mix], bn = siteConfig.benefits
  const sessions = (freq * 52) / 12
  const cost: Record<Tier, number> = { drop: sessions * pr.drop, pack: sessions * pr.pack, mon: pr.mon, ann: pr.ann }
  const member = tier === 'mon' || tier === 'ann'
  const rebateYear = member ? (ins ? Math.min(bn.insuranceMaxYear, cost[tier] * 12 * bn.insuranceShare) : 0) + (corp ? bn.corporateYear : 0) : 0
  const monthly = Math.max(0, cost[tier] - rebateYear / 12)
  const best = TIERS.reduce((a, b) => (cost[b] < cost[a] ? b : a))
  return { sessions, monthly, perClass: monthly / sessions, savingYear: Math.max(0, (cost.drop - monthly) * 12), rebateYear, best, member }
}

if (import.meta.env.DEV) {
  const q = quote(1, 'ref', 'drop', true, true)
  console.assert(q.best === 'drop' && q.rebateYear === 0, 'one class a week: drop-in is cheapest, no rebate on drop-ins')
  console.assert(quote(5, 'hybrid', 'ann', false, false).best === 'ann', 'five a week: annual wins')
  console.assert(quote(3, 'ref', 'mon', true, false).rebateYear === 400, 'insurance rebate caps at CHF 400')
}

function Opt({ on, set, title, sub }: { on: boolean; set: () => void; title: string; sub: string }) {
  return (
    <button type="button" aria-pressed={on} onClick={set} className={`flex min-h-11 w-full items-start gap-3 rounded-xl border px-4 py-3.5 text-left transition-colors duration-300 ${on ? 'border-atelier bg-atelier-soft shadow-[inset_0_0_0_1px_#3E5245]' : 'border-[rgba(21,21,19,.12)] bg-white'}`}>
      <span className={`mt-px flex h-5 w-5 flex-none items-center justify-center rounded-md border-[1.5px] ${on ? 'border-atelier bg-atelier text-white' : 'border-ink2 text-transparent'}`}><Check width={12} height={12} /></span>
      <span><span className="block text-sm font-semibold">{title}</span><span className="mt-0.5 block text-[13px] text-ink2">{sub}</span></span>
    </button>
  )
}

export default function Calculator() {
  const { t, openBooking } = useApp()
  const c = t.calc
  const [freq, setFreq] = useState(3)
  const [mix, setMix] = useState<Mix>('hybrid')
  const [tier, setTier] = useState<Tier>('mon')
  const [ins, setIns] = useState(true)
  const [corp, setCorp] = useState(false)
  const q = quote(freq, mix, tier, ins, corp)
  const freqLabel = freq === 6 ? '6+' : String(freq)

  const claim = () => {
    const cf = mix === 'cf'
    const d = new Date(); d.setDate(d.getDate() + 1)
    openBooking({
      title: cf ? 'Forge WOD' : 'Reformer Foundations', disc: cf ? 'cf' : 'ref', date: d, time: cf ? '06:30' : '07:00', dur: cf ? 60 : 50,
      coach: cf ? 'Julian Keller' : 'Elena Vogt', room: cf ? 'Forge Floor' : 'Atelier Loft', cap: cf ? 14 : 10,
      plan: `${c.tiers[tier]} · ${c.mixes[mix]}`, planPrice: `${money(q.monthly)}/mo`,
    })
  }

  return (
    <section id="membership" className="wrap py-[clamp(56px,7vw,104px)]" aria-labelledby="calc-h">
      <div data-reveal><p className="eyebrow m-0 mb-4">{c.eyebrow}</p><h1 id="calc-h" className="h2 max-w-[760px]">{c.a} <em>{c.b}</em></h1></div>

      <div className="mt-12 flex flex-wrap items-stretch gap-6">
        <div className="flex min-w-0 flex-[1.2_1_460px] flex-col gap-8 rounded-2xl border border-[rgba(21,21,19,.08)] bg-white p-[clamp(24px,3vw,40px)]">
          <div>
            <div className="flex items-baseline justify-between"><label htmlFor="freq" className="font-semibold">{c.freq}</label><span className="num text-[28px]">{freqLabel}</span></div>
            <input id="freq" type="range" min={1} max={6} step={1} value={freq} onChange={(e) => setFreq(Number(e.target.value))} aria-valuetext={`${freqLabel} ${c.perWeek}`} className="mt-2 h-11 w-full cursor-pointer accent-forge" style={{ touchAction: 'pan-y' }} />
            <div className="num flex justify-between text-xs text-ink2" aria-hidden="true">{['1', '2', '3', '4', '5', '6+'].map((n) => <span key={n}>{n}</span>)}</div>
          </div>
          <div><p className="m-0 mb-3 font-semibold">{c.mix}</p><Seg className="flex" label={c.mix} value={mix} set={setMix} opts={[['ref', c.mixes.ref], ['cf', c.mixes.cf], ['hybrid', c.mixes.hybrid]]} /></div>
          <div><p className="m-0 mb-3 font-semibold">{c.tier}</p><Seg className="flex" label={c.tier} value={tier} set={setTier} opts={TIERS.map((k) => [k, c.tiers[k]] as [Tier, string])} /></div>
          <div>
            <p className="m-0 mb-3 font-semibold">{c.benefits}</p>
            <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-2.5">
              <Opt on={ins} set={() => setIns(!ins)} title={c.ins} sub={c.insSub} />
              <Opt on={corp} set={() => setCorp(!corp)} title={c.corp} sub={c.corpSub} />
            </div>
          </div>
        </div>

        <div aria-live="polite" className="flex min-w-0 flex-[1_1_400px] flex-col gap-7 rounded-2xl bg-basalt p-[clamp(24px,3vw,40px)] text-canvas">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-full bg-brass px-3 py-1.5 text-[11px] font-bold tracking-[.12em] text-basalt">{c.best} · {c.tiers[q.best]}</span>
            {q.best !== tier && <button type="button" onClick={() => setTier(q.best)} className="min-h-11 rounded-full border border-[rgba(244,241,234,.3)] px-3.5 text-[13px] font-semibold text-canvas">{c.switchBest}</button>}
          </div>
          <div>
            <p className="m-0 text-[13px] text-mist">{c.monthly} · {c.tiers[tier]}</p>
            <p className="num m-0 mt-1.5 text-[clamp(44px,5vw,64px)] leading-none">{money(q.monthly)}</p>
            <p className="m-0 mt-2 min-h-5 text-[13px] text-mist">{q.rebateYear > 0 ? `${c.rebate} ${money(q.rebateYear)}${c.perYear}` : (ins || corp) && !q.member ? c.memOnly : ''}</p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-white/10 bg-[#22211E] p-[18px]"><p className="m-0 text-xs text-mist">{c.perClass}</p><p className="num m-0 mt-1.5 text-2xl">{siteConfig.currency.symbol} {q.perClass.toFixed(2)}</p></div>
            <div className="rounded-xl border border-white/10 bg-[#22211E] p-[18px]"><p className="m-0 text-xs text-mist">{c.save}</p><p className="num m-0 mt-1.5 text-2xl text-[#D9C7A6]">{money(q.savingYear)}</p></div>
          </div>
          <p className="num m-0 text-xs text-mist">≈ {q.sessions.toFixed(1)} {c.perMonth}</p>
          <button type="button" className="pill pill-forge magnetic mt-auto self-start" onClick={claim} {...magnet}>{c.cta}</button>
        </div>
      </div>
    </section>
  )
}

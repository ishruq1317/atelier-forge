import { useState } from 'react'
import { useApp } from '../state'
import Picture from './Picture'
import { Arrows } from './Icons'

export default function Comparer() {
  const { t } = useApp()
  const s = t.spaces
  const [pos, setPos] = useState(50)
  return (
    <section className="wrap py-[clamp(56px,7vw,104px)]" aria-labelledby="spaces-h">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-6" data-reveal>
        <div className="max-w-[640px]">
          <p className="eyebrow m-0 mb-4">{s.eyebrow}</p>
          <h2 id="spaces-h" className="h2">{s.a} <em>{s.b}</em></h2>
        </div>
        <p className="m-0 max-w-[400px] leading-relaxed text-ink2">{s.lede}</p>
      </div>

      <div className="group relative overflow-hidden rounded-md bg-basalt select-none" style={{ height: 'clamp(360px, 46.7vw, 620px)' }} data-reveal>
        <Picture name="forge-space" widths={[800, 1400]} sizes="(max-width: 1440px) 100vw, 1328px" alt="The Forge: barbell work on a dark rubber floor" ratio="15 / 7" dark fill className="absolute inset-0" />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          <Picture name="atelier-space" widths={[800, 1400]} sizes="(max-width: 1440px) 100vw, 1328px" alt="The Atelier: bright studio with calm mat and reformer work" ratio="15 / 7" fill className="absolute inset-0" />
        </div>

        <span className="glass absolute top-4 left-4 rounded-full px-4 py-2.5 text-[11px] font-semibold tracking-[.16em] text-atelier transition-opacity duration-300 sm:text-xs" style={{ opacity: pos < 22 ? 0 : 1 }}>{s.left}</span>
        <span className="glass-dark absolute right-4 bottom-4 rounded-full md:top-4 md:bottom-auto px-4 py-2.5 text-[11px] font-semibold tracking-[.16em] text-[#D9C7A6] transition-opacity duration-300 sm:text-xs" style={{ opacity: pos > 78 ? 0 : 1 }}>{s.right}</span>
        <p className="glass absolute bottom-4 left-4 m-0 hidden max-w-[280px] rounded-xl px-4 py-3.5 text-[13px] leading-normal transition-opacity duration-300 md:block" style={{ opacity: pos < 30 ? 0 : 1 }}>{s.leftSpec}</p>
        <p className="glass-dark absolute right-4 bottom-4 m-0 hidden max-w-[280px] rounded-xl px-4 py-3.5 text-[13px] leading-normal text-canvas transition-opacity duration-300 md:block" style={{ opacity: pos > 70 ? 0 : 1 }}>{s.rightSpec}</p>

        <input
          type="range" min={0} max={100} step={1} value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          aria-label={s.aria} aria-valuetext={`${pos}% Atelier, ${100 - pos}% Forge`}
          className="cmp-range absolute inset-0 z-10 m-0 h-full w-full cursor-ew-resize opacity-0"
          style={{ touchAction: 'pan-y' }}
        />
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 z-[5] w-0" style={{ left: `${pos}%` }}>
          <div className="absolute inset-y-0 -left-px w-0.5 bg-canvas shadow-[0_0_0_1px_rgba(21,21,19,.2)]" />
          <div className="absolute top-1/2 -left-7 -mt-7 flex h-14 w-14 items-center justify-center rounded-full bg-canvas text-ink shadow-[0_10px_24px_-8px_rgba(0,0,0,.45),inset_0_1px_0_#fff] cmp-knob transition-transform duration-500 ease-out group-hover:scale-110">
            <Arrows width={24} height={24} />
          </div>
        </div>
      </div>
      <p className="mt-4 mb-0 text-[13px] text-ink2">{s.hint}</p>
    </section>
  )
}

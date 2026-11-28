import { useState } from 'react'
import { useApp } from '../state'
import { Plus } from './Icons'

export default function Stories() {
  const { t } = useApp()
  const s = t.stories
  const [open, setOpen] = useState(0)
  return (
    <>
      <section className="wrap py-[clamp(56px,7vw,112px)]" aria-label={s.eyebrow}>
        <p className="eyebrow m-0 mb-6" data-reveal>{s.eyebrow}</p>
        <div className="flex flex-wrap gap-5">
          <figure className="m-0 flex min-w-0 flex-[1.4_1_480px] flex-col justify-between gap-10 rounded-2xl border border-[rgba(21,21,19,.08)] bg-white p-[clamp(28px,4vw,56px)]" data-reveal>
            <blockquote className="m-0 font-display text-[clamp(24px,2.8vw,38px)] leading-[1.3]">“{s.main.pre} <em className="text-atelier">{s.main.em}</em>”</blockquote>
            <figcaption className="flex flex-wrap justify-between gap-3 text-sm text-ink2"><span><strong className="text-ink">{s.main.who}</strong> · {s.main.where}</span><span className="num">{s.main.mix}</span></figcaption>
          </figure>
          <div className="flex min-w-0 flex-[1_1_360px] flex-col gap-5">
            <figure className="m-0 rounded-2xl bg-basalt p-7 text-canvas" data-reveal style={{ ['--d' as string]: '120ms' }}>
              <blockquote className="m-0 font-display text-[21px] leading-[1.45]">“{s.two.quote}”</blockquote>
              <figcaption className="mt-5 text-[13px] text-mist"><strong className="text-canvas">{s.two.who}</strong> · {s.two.where}</figcaption>
            </figure>
            <figure className="m-0 rounded-2xl bg-atelier-soft p-7" data-reveal style={{ ['--d' as string]: '240ms' }}>
              <blockquote className="m-0 font-display text-[21px] leading-[1.45]">“{s.three.quote}”</blockquote>
              <figcaption className="mt-5 text-[13px] text-atelier"><strong className="text-ink">{s.three.who}</strong> · {s.three.where}</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section id="faq" className="wrap flex flex-wrap gap-[clamp(32px,5vw,80px)] pb-[clamp(56px,7vw,112px)]" aria-labelledby="faq-h">
        <h2 id="faq-h" className="m-0 min-w-0 flex-[1_1_300px] font-display text-[clamp(32px,3.8vw,52px)] leading-[1.08] font-normal" data-reveal>{s.faqA} <em>{s.faqB}</em></h2>
        <div className="min-w-0 flex-[2_1_560px]">
          {s.faq.map((f, i) => (
            <div key={i} className="border-t border-[rgba(21,21,19,.14)]">
              <h3 className="m-0">
                <button type="button" aria-expanded={open === i} aria-controls={`faq-${i}`} onClick={() => setOpen(open === i ? -1 : i)}
                  className="flex min-h-16 w-full items-center justify-between gap-4 py-5 text-left text-lg font-medium text-ink">
                  {f.q}<Plus className={`flex-none transition-transform duration-500 ease-out ${open === i ? 'rotate-45' : ''}`} />
                </button>
              </h3>
              <div id={`faq-${i}`} role="region" className="ans" data-open={open === i}>
                <div><p className="m-0 mb-6 max-w-[640px] text-[15px] leading-[1.7] text-ink2">{f.a}</p></div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}

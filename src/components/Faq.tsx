import { useState } from 'react'
import { useApp } from '../state'
import { Plus } from './Icons'

export default function Faq() {
  const { t } = useApp()
  const s = t.stories
  const [open, setOpen] = useState(0)
  return (
    <section id="faq" className="wrap flex flex-wrap gap-[clamp(32px,5vw,80px)] py-[clamp(56px,7vw,112px)]" aria-labelledby="faq-h">
      <div className="min-w-0 flex-[1_1_300px]" data-reveal>
        <p className="eyebrow m-0 mb-4">{t.nav.faq}</p>
        <h1 id="faq-h" className="m-0 font-display text-[clamp(36px,4.6vw,64px)] leading-[1.05] font-normal">{s.faqA} <em>{s.faqB}</em></h1>
      </div>
      <div className="min-w-0 flex-[2_1_560px]">
        {s.faq.map((f, i) => (
          <div key={i} className="border-t border-[rgba(21,21,19,.14)]">
            <h2 className="m-0">
              <button type="button" aria-expanded={open === i} aria-controls={`faq-${i}`} onClick={() => setOpen(open === i ? -1 : i)}
                className="flex min-h-16 w-full items-center justify-between gap-4 py-5 text-left text-lg font-medium text-ink">
                {f.q}<Plus className={`flex-none transition-transform duration-500 ease-out ${open === i ? 'rotate-45' : ''}`} />
              </button>
            </h2>
            <div id={`faq-${i}`} role="region" className="ans" data-open={open === i}>
              <div><p className="m-0 mb-6 max-w-[640px] text-[15px] leading-[1.7] text-ink2">{f.a}</p></div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

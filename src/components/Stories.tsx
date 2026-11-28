import { useApp } from '../state'

export default function Stories() {
  const { t } = useApp()
  const s = t.stories
  return (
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
  )
}

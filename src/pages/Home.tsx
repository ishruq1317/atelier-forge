import { useApp } from '../state'
import { Link, ROUTES } from '../router'
import Hero from '../components/Hero'
import Comparer from '../components/Comparer'
import Stories from '../components/Stories'

export default function Home() {
  const { t } = useApp()
  const h = t.home
  return (
    <>
      <Hero />
      <Comparer />
      <section className="bg-warm" aria-labelledby="explore-h">
        <div className="wrap flex flex-wrap gap-[clamp(32px,5vw,80px)] py-[clamp(56px,7vw,104px)]">
          <div className="min-w-0 flex-[1_1_300px]" data-reveal>
            <p className="eyebrow m-0 mb-4" style={{ color: '#6F5D40' }}>{h.eyebrow}</p>
            <h2 id="explore-h" className="h2">{h.a} <em>{h.b}</em></h2>
          </div>
          <ol className="m-0 min-w-0 flex-[2_1_560px] list-none p-0">
            {ROUTES.map(([to, key], i) => (
              <li key={to} data-reveal style={{ ['--d' as string]: `${i * 70}ms` }} className="border-t border-[rgba(21,21,19,.14)] last:border-b">
                <Link to={to} className="group flex flex-wrap items-baseline gap-x-8 gap-y-2 py-6 text-ink no-underline">
                  <span className="num flex-[0_0_40px] text-sm text-brass-ink">0{i + 1}</span>
                  <span className="flex-[1_1_200px] font-display text-[clamp(24px,2.4vw,32px)] transition-colors duration-300 group-hover:text-forge">{t.nav[key]}</span>
                  <span className="flex-[2_1_260px] text-[15px] leading-relaxed text-ink2">{h.items[key]}</span>
                  <span aria-hidden="true" className="text-xl transition-transform duration-500 ease-out group-hover:translate-x-1.5">→</span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <Stories />
    </>
  )
}

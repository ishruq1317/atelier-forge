import { useState } from 'react'
import { store, useApp } from '../state'

interface Consent { necessary: true; analytics: boolean; prefs: boolean; at: string }
const read = (): Consent | null => { try { return JSON.parse(store.get('af-consent') ?? 'null') } catch { return null } }

export default function CookieBanner() {
  const { t, cookieSettings, setCookieSettings } = useApp()
  const c = t.cookie
  const [saved, setSaved] = useState(read)
  const [analytics, setAnalytics] = useState(saved?.analytics ?? false)
  const [prefs, setPrefs] = useState(saved?.prefs ?? false)
  if (saved && !cookieSettings) return null

  const save = (a: boolean, p: boolean) => {
    const v: Consent = { necessary: true, analytics: a, prefs: p, at: new Date().toISOString() }
    store.set('af-consent', JSON.stringify(v))
    setSaved(v); setAnalytics(a); setPrefs(p); setCookieSettings(false)
  }
  const Row = ({ label, on, set, locked }: { label: string; on: boolean; set?: () => void; locked?: boolean }) => (
    <div className="flex items-center justify-between gap-3 text-sm">
      <span>{label}{locked && <span className="text-ink2"> · {c.alwaysOn}</span>}</span>
      <button type="button" role="switch" aria-checked={on} aria-label={label} className="tog" disabled={locked} onClick={set}><span /></button>
    </div>
  )

  return (
    <aside role="dialog" aria-label={c.title} className="glass rise fixed right-3 left-3 z-40 rounded-[18px] p-[18px] sm:right-auto sm:left-4 sm:w-[min(560px,calc(100%-96px))] sm:p-[22px]" style={{ bottom: 'calc(12px + env(safe-area-inset-bottom))' }}>
      <p className="m-0 font-display text-lg font-semibold">{c.title}</p>
      <p className="m-0 mt-2 text-[13px] leading-relaxed text-ink2 sm:text-sm">{c.body}</p>
      {cookieSettings && (
        <div className="mt-4 flex flex-col gap-3">
          {Row({ label: c.necessary, on: true, locked: true })}
          {Row({ label: c.analytics, on: analytics, set: () => setAnalytics(!analytics) })}
          {Row({ label: c.prefs, on: prefs, set: () => setPrefs(!prefs) })}
        </div>
      )}
      <div className="mt-4 flex flex-wrap gap-2">
        <button type="button" className="pill pill-ghost min-h-11 flex-auto px-4 text-sm" onClick={() => save(false, false)}>{c.acceptNec}</button>
        <button type="button" className="pill pill-ghost min-h-11 flex-auto px-4 text-sm" onClick={() => (cookieSettings ? save(analytics, prefs) : setCookieSettings(true))}>{cookieSettings ? c.save : c.settings}</button>
        <button type="button" className="pill pill-forge min-h-11 flex-auto px-4 text-sm" onClick={() => save(true, true)}>{c.acceptAll}</button>
      </div>
    </aside>
  )
}

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'
import type { Discipline } from './config/siteConfig'
import { en, type Dict } from './i18n/en'
import { de } from './i18n/de'

export type Lang = 'en' | 'de'
export type LegalKey = 'imp' | 'priv' | 'agb'

export interface BookingInfo {
  title: string
  disc: Discipline
  date: Date
  time: string
  dur: number
  coach: string
  room: string
  cap: number
  waitlist?: boolean
  plan?: string
  planPrice?: string
  note?: string
}

interface AppState {
  lang: Lang
  t: Dict
  setLang: (l: Lang) => void
  booking: BookingInfo | null
  openBooking: (b?: BookingInfo) => void
  closeBooking: () => void
  legal: LegalKey | null
  setLegal: (k: LegalKey | null) => void
  cookieSettings: boolean
  setCookieSettings: (v: boolean) => void
}

const Ctx = createContext<AppState | null>(null)

const store = {
  get: (k: string) => { try { return localStorage.getItem(k) } catch { return null } },
  set: (k: string, v: string) => { try { localStorage.setItem(k, v) } catch { /* private mode */ } },
}
export { store }

export function trialBooking(t: Dict): BookingInfo {
  const d = new Date()
  d.setDate(d.getDate() + 1)
  return { title: t.booking.trialTitle, disc: 'ref', date: d, time: '07:30', dur: 50, coach: 'Elena Vogt', room: 'Atelier Loft', cap: 10 }
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => (store.get('af-lang') === 'de' ? 'de' : 'en'))
  const [booking, setBooking] = useState<BookingInfo | null>(null)
  const [legal, setLegal] = useState<LegalKey | null>(null)
  const [cookieSettings, setCookieSettings] = useState(false)
  const t = lang === 'de' ? de : en

  const setLang = useCallback((l: Lang) => {
    store.set('af-lang', l)
    document.documentElement.lang = l
    setLangState(l)
  }, [])
  const openBooking = useCallback((b?: BookingInfo) => setBooking(b ?? trialBooking(t)), [t])
  const closeBooking = useCallback(() => setBooking(null), [])

  const value = useMemo(
    () => ({ lang, t, setLang, booking, openBooking, closeBooking, legal, setLegal, cookieSettings, setCookieSettings }),
    [lang, t, setLang, booking, openBooking, closeBooking, legal, cookieSettings],
  )
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useApp() {
  const v = useContext(Ctx)
  if (!v) throw new Error('useApp must be used inside AppProvider')
  return v
}

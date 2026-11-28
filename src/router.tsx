import { useEffect, useState, type AnchorHTMLAttributes, type MouseEvent } from 'react'

// Page paths, in nav order; each maps to its label key in t.nav.
export const ROUTES = [
  ['/schedule', 'schedule'],
  ['/body-map', 'bodymap'],
  ['/membership', 'membership'],
  ['/coaches', 'coaches'],
  ['/faq', 'faq'],
] as const
export type NavKey = (typeof ROUTES)[number][1]

// shortcut: tiny History-API router (5 static pages, no params); switch to react-router if routes need params or nesting.
export function navigate(to: string) {
  if (to === location.pathname) return window.scrollTo({ top: 0 })
  history.pushState(null, '', to)
  window.dispatchEvent(new PopStateEvent('popstate'))
  window.scrollTo({ top: 0, behavior: 'instant' })
}

export function usePath() {
  const [path, setPath] = useState(() => location.pathname)
  useEffect(() => {
    const on = () => setPath(location.pathname)
    window.addEventListener('popstate', on)
    return () => window.removeEventListener('popstate', on)
  }, [])
  return path
}

type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & { to: string }

// Real <a href> (works without JS, middle-click, open-in-new-tab); plain left clicks stay in the SPA.
export function Link({ to, onClick, ...rest }: LinkProps) {
  const path = usePath()
  const go = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e)
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    e.preventDefault()
    navigate(to)
  }
  return <a href={to} aria-current={path === to ? 'page' : undefined} onClick={go} {...rest} />
}

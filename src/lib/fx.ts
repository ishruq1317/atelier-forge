import type { PointerEvent } from 'react'

const canHover = () => typeof matchMedia !== 'undefined' && matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches

// Magnetic CTA: nudges the button toward the cursor. Writes transform directly so no React re-render runs per frame.
export const magnet = {
  onPointerMove(e: PointerEvent<HTMLElement>) {
    if (!canHover()) return
    const el = e.currentTarget, b = el.getBoundingClientRect()
    const x = (e.clientX - b.left - b.width / 2) * 0.18, y = (e.clientY - b.top - b.height / 2) * 0.3
    el.style.transform = `translate(${x}px, ${y}px)`
  },
  onPointerLeave(e: PointerEvent<HTMLElement>) {
    e.currentTarget.style.transform = ''
  },
}

// 3D tilt + specular light for cards.
export const tilt = {
  onPointerMove(e: PointerEvent<HTMLElement>) {
    if (!canHover()) return
    const el = e.currentTarget, b = el.getBoundingClientRect()
    const x = (e.clientX - b.left) / b.width, y = (e.clientY - b.top) / b.height
    el.style.transform = `perspective(900px) rotateX(${(0.5 - y) * 8}deg) rotateY(${(x - 0.5) * 10}deg)`
    el.style.setProperty('--gx', `${x * 100}%`)
    el.style.setProperty('--gy', `${y * 100}%`)
    el.dataset.lit = '1'
  },
  onPointerLeave(e: PointerEvent<HTMLElement>) {
    e.currentTarget.style.transform = ''
    delete e.currentTarget.dataset.lit
  },
}

// Scroll reveal: adds .in to every [data-reveal] once it enters the viewport.
export function initReveal() {
  const els = document.querySelectorAll<HTMLElement>('[data-reveal]:not(.in)')
  if (!('IntersectionObserver' in window)) { els.forEach((el) => el.classList.add('in')); return () => {} }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target) } })
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 })
  els.forEach((el) => io.observe(el))
  return () => io.disconnect()
}

export const pad = (n: number) => String(n).padStart(2, '0')
export const minutes = (hhmm: string) => parseInt(hhmm.slice(0, 2)) * 60 + parseInt(hhmm.slice(3))

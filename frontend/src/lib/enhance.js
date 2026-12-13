import { useEffect, useRef, useState } from 'react'

const canMotion = () =>
  typeof window !== 'undefined' &&
  !window.matchMedia('(prefers-reduced-motion: reduce)').matches

/* Reveal a block the first time it scrolls into view.
   Fully progressive: hidden state lives in CSS behind `.js`, and this hook
   always ends up adding `is-in` (immediately if reduced motion, if already on
   screen, if IntersectionObserver is missing, or via a short failsafe timer). */
export function useReveal() {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const show = () => el.classList.add('is-in')

    if (!canMotion() || !('IntersectionObserver' in window)) return show()
    if (el.getBoundingClientRect().top < window.innerHeight * 0.95) return show()

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            show()
            io.disconnect()
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
    )
    io.observe(el)
    const failsafe = setTimeout(show, 1600)

    return () => {
      io.disconnect()
      clearTimeout(failsafe)
    }
  }, [])

  return ref
}

/* Which section id is currently in the reading zone, for nav highlighting. */
export function useActiveSection(ids) {
  const [active, setActive] = useState(null)

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean)
    if (!els.length) return

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [ids])

  return active
}

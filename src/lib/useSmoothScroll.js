import { useEffect } from 'react'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Lightly smoothed page scrolling that stays tight to the wheel/trackpad,
// with in-page anchor links gliding to their target
export function useSmoothScroll() {
  useEffect(() => {
    if (reducedMotion()) return

    const lenis = new Lenis({
      lerp: 0.2,
      anchors: { duration: 0.9, easing: t => 1 - Math.pow(1 - t, 3) },
    })

    let frame = requestAnimationFrame(function raf(time) {
      lenis.raf(time)
      frame = requestAnimationFrame(raf)
    })

    return () => {
      cancelAnimationFrame(frame)
      lenis.destroy()
    }
  }, [])
}

// Content in the page body fades and rises into place as it scrolls into view
export function useReveal(selector) {
  useEffect(() => {
    if (reducedMotion()) return

    const els = document.querySelectorAll(selector)
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in')
            observer.unobserve(entry.target)
          }
        })
      },
      { rootMargin: '0px 0px -8% 0px' }
    )
    els.forEach(el => {
      el.classList.add('reveal')
      observer.observe(el)
    })
    return () => observer.disconnect()
  }, [selector])
}

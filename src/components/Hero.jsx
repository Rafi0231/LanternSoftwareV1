import { useEffect, useRef } from 'react'
import './Hero.css'

const links = [
  { label: 'Catalog',   href: '#catalog' },
  { label: 'Manifesto', href: '#manifesto' },
  { label: 'Contact',   href: '#contact', large: true },
]

export default function Hero() {
  const heroRef = useRef(null)

  // Drive the scroll fade: --hero-progress goes 0 → 1 as the hero scrolls out
  useEffect(() => {
    const hero = heroRef.current
    let frame = 0
    const update = () => {
      frame = 0
      const progress = Math.min(Math.max(window.scrollY / hero.offsetHeight, 0), 1)
      hero.style.setProperty('--hero-progress', progress.toFixed(3))
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <div className="hero" ref={heroRef}>
      <div className="hero__bg" />

      <a className="hero__logo" href="#hero" aria-label="Lantern Software home">
        <img src="/lantern-logo.png" alt="Lantern Software" width="223" height="103" />
      </a>

      <h1 className="hero__title">Your North Star</h1>
      <p className="hero__subtitle">Software built for Muslims</p>

      <nav className="hero__nav" aria-label="Primary">
        {links.map(({ label, href, large }) => (
          <a
            key={href}
            href={href}
            className={`hero__link ${large ? 'hero__link--large' : ''}`}
          >
            {label}
          </a>
        ))}
      </nav>
    </div>
  )
}

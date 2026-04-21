import { useState, useEffect } from 'react'
import ShinyText from './ShinyText'
import GlareHover from './GlareHover'
import './Navbar.css'

const links = [
  { label: 'Mission',  href: '#mission'  },
  { label: 'Services', href: '#services' },
  { label: 'Contact',  href: '#contact'  },
]

function NavLink({ label, href, active, onClick }) {
  return (
    <li>
      <GlareHover
        width="auto"
        height="auto"
        background="transparent"
        borderRadius="4px"
        borderColor="transparent"
        glareColor="#c4a8f0"
        glareOpacity={0.18}
        glareAngle={-45}
        glareSize={200}
        transitionDuration={600}
        style={{ padding: '8px 14px' }}
      >
        <span
          className={`navbar__link ${active ? 'navbar__link--active' : ''}`}
          onClick={onClick}
        >
          {label}
        </span>
      </GlareHover>
    </li>
  )
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = links.map(l => document.querySelector(l.href))
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) setActive('#' + entry.target.id)
        })
      },
      { threshold: 0.4 }
    )
    sections.forEach(s => s && observer.observe(s))
    return () => observer.disconnect()
  }, [])

  const handleClick = (href) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <GlareHover
        width="auto"
        height="auto"
        background="transparent"
        borderRadius="6px"
        borderColor="transparent"
        glareColor="#f5f0e8"
        glareOpacity={0.12}
        glareAngle={-40}
        glareSize={220}
        transitionDuration={700}
        style={{ padding: '6px 10px' }}
      >
        <span className="navbar__logo" onClick={() => handleClick('#hero')}>
          <ShinyText
            text="LANTERN"
            speed={4}
            color="#ede8f7"
            shineColor="#faf8ff"
            spread={90}
            className="logo-lantern"
          />
          <span className="logo-software">Software</span>
        </span>
      </GlareHover>
      <ul className="navbar__links">
        {links.map(({ label, href }) => (
          <NavLink
            key={href}
            label={label}
            href={href}
            active={active === href}
            onClick={() => handleClick(href)}
          />
        ))}
      </ul>
    </nav>
  )
}
import { useEffect, useRef } from 'react'
import { at, atRight } from '../lib/at'
import { external } from '../lib/links'

// A video that only downloads and plays while it's on screen
export function MediaVideo({ x, y, w, h, src, poster, label, className = '' }) {
  const ref = useRef(null)

  useEffect(() => {
    const video = ref.current
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {})
        } else {
          video.pause()
        }
      },
      { threshold: 0.25 }
    )
    observer.observe(video)
    return () => observer.disconnect()
  }, [])

  return (
    <div className={`at media ${className}`} style={{ ...at(x, y, w), '--mw': w, '--mh': h }}>
      <video
        ref={ref}
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        preload="none"
        aria-label={label}
      />
    </div>
  )
}

export function MediaImage({ x, y, w, h, src, alt, className = '' }) {
  return (
    <div className={`at media ${className}`} style={{ ...at(x, y, w), '--mw': w, '--mh': h }}>
      <img src={src} alt={alt} loading="lazy" />
    </div>
  )
}

// Tag, name, description and call-to-action under each product's media
// The CTA's right end sits on the right margin, mirroring the left edge
export function ProductInfo({ x, y, nameGap, tag, name, desc, cta, href }) {
  const nameY = y + nameGap
  return (
    <>
      <p className="at t-tag product__tag" style={at(x, y)}>{tag}</p>
      <h3 className="at t-name product__name" style={at(x, nameY)}>{name}</h3>
      <p className="at t-body product__desc" style={at(x, nameY + 96, 845)}>{desc}</p>
      <a className="at at-r t-cta product__cta" style={atRight(48, nameY + 100)} href={href} {...external(href)}>
        {cta}
      </a>
    </>
  )
}

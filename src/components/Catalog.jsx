import { at, atRight } from '../lib/at'
import { links } from '../lib/links'
import { MediaImage, MediaVideo, ProductInfo } from './Product'
import './Catalog.css'

export default function Catalog() {
  return (
    <div className="frame catalog" style={{ '--h': 2934 }}>
      <img
        className="at catalog__logo"
        style={at(48, 36, 264)}
        src="/images/lantern-logo-dark.png"
        alt="Lantern Software"
        width="264"
        height="122"
      />
      <h2 className="at at-r t-title catalog__title" style={atRight(48, 21)}>Catalog</h2>

      <p className="at catalog__intro" style={at(48, 336, 587)}>
        Our tools are built around you and your needs, along with a team of scholars
        to verify information before it’s presented to you.
      </p>

      {/* Clarity */}
      <p className="at t-eyebrow catalog__eyebrow" style={at(48, 786)}>Live Software</p>
      <MediaVideo
        x={48} y={852} w={1075} h={628}
        src="/videos/clarity-walkthrough.mp4"
        poster="/images/clarity-poster.jpg"
        label="Clarity walkthrough"
        className="media--warm media--trim-bottom"
      />
      <ProductInfo
        x={48} y={1505} nameGap={43}
        tag="Zakat"
        name="Clarity"
        desc="Lantern’s zakat calculator, you can either answer a structured set of questions, or talk to Clarity’s AI and explain your situation."
        cta="Visit"
        href={links.clarity}
      />

      {/* Scholar Lectures */}
      <p className="at t-eyebrow catalog__eyebrow" style={at(48, 1930)}>Live Software</p>
      <div className="catalog__gallery">
        <MediaImage
          x={48} y={1990} w={955} h={499}
          src="/images/lectures-main.jpg"
          alt="Scholar Lectures home page listing scholars"
        />
        <MediaImage
          x={1015} y={1990} w={449} h={238}
          src="/images/lectures-side-1.jpg"
          alt="Scholar Lectures recent posts grid"
        />
        <MediaImage
          x={1015} y={2251} w={449} h={238}
          src="/images/lectures-side-2.jpg"
          alt="Scholar Lectures video player"
        />
      </div>
      <ProductInfo
        x={48} y={2522} nameGap={43}
        tag="Media"
        name="Scholar Lectures"
        desc="Lantern’s media site to avoid social media, allowing you to follow your favorite scholars and watch their most recent posts."
        cta="Visit"
        href={links.scholarLectures}
      />
    </div>
  )
}

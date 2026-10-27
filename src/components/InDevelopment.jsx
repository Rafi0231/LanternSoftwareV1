import { at } from '../lib/at'
import { links } from '../lib/links'
import { MediaVideo, ProductInfo } from './Product'

// Frame starts at Figma y 3998, directly under the Manifesto
export default function InDevelopment() {
  return (
    <div className="frame in-development" style={{ '--h': 1222 }}>
      <p className="at t-eyebrow" style={at(48, 155)}>In Development</p>
      <MediaVideo
        x={48} y={213} w={1090} h={613}
        src="/videos/islamicly-walkthrough.mp4"
        poster="/images/islamicly-poster.jpg"
        label="Islamicly walkthrough"
      />
      <ProductInfo
        x={48} y={858} nameGap={36}
        tag="Islamic Education"
        name="Islamicly"
        desc="Our Islamic education software that is built around three main units, and uses a layer of AI to tailor the material to each student."
        cta="Preview"
        href={links.islamicly}
      />
    </div>
  )
}

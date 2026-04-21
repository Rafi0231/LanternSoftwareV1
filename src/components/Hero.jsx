import ShinyText from './ShinyText'
import Grainient from './Grainient'
import './Hero.css'

export default function Hero() {
  return (
    <div className="hero">
      <Grainient
        color1="#867628"
        color2="#450878"
        color3="#0c0c0e"
        timeSpeed={0.25}
        colorBalance={0}
        warpStrength={1}
        warpFrequency={5}
        warpSpeed={2}
        warpAmplitude={50}
        blendAngle={0}
        blendSoftness={0.05}
        rotationAmount={500}
        noiseScale={2}
        grainAmount={0.1}
        grainScale={2}
        grainAnimated={false}
        contrast={1.5}
        gamma={1}
        saturation={1}
        centerX={0}
        centerY={0}
        zoom={0.9}
      />
      <div className="hero__overlay" />
      <div className="hero__content">
        <div className="hero__ornament">
          <span className="hero__ornament-line" />
          <span className="hero__ornament-symbol">❖ ✦ ❖</span>
          <span className="hero__ornament-line" />
        </div>
        <ShinyText
          text="لَا تَحْزَنْ إِنَّ ٱللَّهَ مَعَنَا"
          speed={6}
          color="#ede8f7"
          shineColor="#f5f0e8"
          spread={80}
          className="hero__arabic"
        />
        <ShinyText
          text='"Do not worry; Allah is certainly with us."'
          speed={8}
          color="#c4a8f0"
          shineColor="#ede8f7"
          spread={90}
          className="hero__translation"
        />
        <div className="hero__ornament">
          <span className="hero__ornament-line" />
          <span className="hero__ornament-symbol">❖ ✦ ❖</span>
          <span className="hero__ornament-line" />
        </div>
        <p className="hero__surah">Surah At-Tawbah · 9:40</p>
      </div>
      <div className="hero__scroll">
        <span />
      </div>
    </div>
  )
}
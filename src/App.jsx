import Hero from './components/Hero'
import Catalog from './components/Catalog'
import Manifesto from './components/Manifesto'
import Giving from './components/Giving'
import InDevelopment from './components/InDevelopment'
import FounderLetter from './components/FounderLetter'
import Contact from './components/Contact'
import { useReveal, useSmoothScroll } from './lib/useSmoothScroll'

export default function App() {
  useSmoothScroll()
  useReveal('.frame > .at, .catalog__gallery > .at, .giving > *')

  return (
    <div className="app">
      <main>
        <section id="hero">
          <Hero />
        </section>
        <div className="page">
          <section id="catalog">
            <Catalog />
          </section>
          <section id="manifesto">
            <Manifesto />
          </section>
          <section id="giving">
            <Giving />
          </section>
          <section id="in-development">
            <InDevelopment />
          </section>
          <section id="founder" className="tone-dark">
            <FounderLetter />
          </section>
          <section id="contact">
            <Contact />
          </section>
        </div>
      </main>
    </div>
  )
}

import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Mission from './components/Mission'
import Services from './components/Services'
import Contact from './components/Contact'

export default function App() {
  return (
    <div className="app">
      <div className="bg-fixed" />
      <Navbar />
      <main>
        <section id="hero">
          <Hero />
        </section>
        <section id="mission">
          <Mission />
        </section>
        <section id="services">
          <Services />
        </section>
        <section id="contact">
          <Contact />
        </section>
      </main>
    </div>
  )
}
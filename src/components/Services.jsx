import FadeContent from './FadeContent'
import Stack from './Stack'
import './Services.css'

export default function Services() {
  const cards = [
    <img key="1" src="/islamicly-lectures.png" alt="Course Lectures" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'left center', pointerEvents: 'none', userSelect: 'none' }} />,
    <img key="2" src="/islamicly-quran.png"    alt="Qur'an Studies"  style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'left center', pointerEvents: 'none', userSelect: 'none' }} />,
    <img key="3" src="/islamicly-sahaba.png"   alt="Sahaba Studies"  style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'left center', pointerEvents: 'none', userSelect: 'none' }} />,
    <img key="4" src="/islamicly-splash.png"   alt="Islamicly"       style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center',      pointerEvents: 'none', userSelect: 'none' }} />,
  ]

  return (
    <div className="services">
      <div className="services__bg" />
      <div className="services__inner">
        <div className="services__split">

          {/* LEFT — all text content */}
          <div className="services__left">
            <FadeContent duration={800} threshold={0.2}>
              <span className="services__eyebrow">Our First Product</span>
              <h2 className="services__name">Islamicly</h2>
            </FadeContent>

            <FadeContent duration={1000} delay={200} threshold={0.2}>
              <p className="services__feeling">
                A place for your dīn that <em>doesn't rush you.</em><br />
                Open when you're ready. Still there when you come back.
              </p>
            </FadeContent>

            <FadeContent duration={1000} delay={300} threshold={0.2} blur>
              <blockquote className="services__moment">
                A complete learning path, built around three main units,
                with integrated AI to help you along the way.
                Islamicly is designed for everyone. From someone just starting to learn,
                to students of knowledge who want to go deeper.{' '}
                <em>Islamicly is built for you.</em>{' '}
                Not for streaks or notifications. Just for you, when you're ready.
              </blockquote>
            </FadeContent>

            <FadeContent duration={1000} delay={400} threshold={0.2}>
              <div className="services__door">
                <h3 className="services__door-heading">
                  The door is <em>open.</em>
                </h3>
                <p className="services__door-sub">
                  Leave your email and we'll let you know when it's ready.
                </p>
                <div className="services__email-row">
                  <input
                    className="services__email-input"
                    type="email"
                    placeholder="your@email.com"
                    id="waitlist-email"
                  />
                  <button
                    className="services__notify-btn"
                    onClick={() => {
                      const input = document.getElementById('waitlist-email')
                      const btn = document.querySelector('.services__notify-btn')
                      const fine = document.querySelector('.services__fine')
                      if (input.value && input.value.includes('@')) {
                        btn.textContent = 'Noted ✦'
                        btn.style.background = 'rgba(200,169,110,0.15)'
                        btn.style.color = '#c8a96e'
                        btn.style.border = '1px solid rgba(200,169,110,0.25)'
                        input.disabled = true
                        btn.disabled = true
                        fine.textContent = "JazakAllah khair. We'll reach out when the time is right."
                        fine.style.color = 'rgba(200,169,110,0.60)'
                      }
                    }}
                  >
                    I'm interested
                  </button>
                </div>
                <p className="services__fine">
                  Just one message when the door opens (no, we won't spam you).
                </p>
              </div>
            </FadeContent>
          </div>

          {/* RIGHT — card stack */}
          <div className="services__right">
            <FadeContent duration={1000} delay={250} threshold={0.2}>
              <div className="services__stack-wrap">
                <div className="services__stack-frame">
                  <Stack
                    cards={cards}
                    autoplay={true}
                    autoplayDelay={3500}
                    sendToBackOnClick={true}
                    pauseOnHover={true}
                    randomRotation={false}
                    sensitivity={150}
                    animationConfig={{ stiffness: 180, damping: 22 }}
                  />
                </div>
                <p className="services__stack-hint">drag or click to explore</p>
              </div>
            </FadeContent>
          </div>

        </div>
      </div>
    </div>
  )
}
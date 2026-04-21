import BlurText from './BlurText'
import FadeContent from './FadeContent'
import './Mission.css'

export default function Mission() {
  return (
    <div className="mission">
      <div className="mission__bg" />
      <div className="mission__inner">
        <FadeContent duration={800} threshold={0.2} slideFrom="right">
          <span className="mission__label">Lantern Software</span>
        </FadeContent>
        <FadeContent duration={1000} delay={200} threshold={0.2} slideFrom="right">
          <div className="mission__statement">
            Software intricately built for <em> you. </em>
          </div>
        </FadeContent>
        <FadeContent duration={1000} delay={400} threshold={0.2} blur slideFrom="right">
          <div className="mission__body">
            <p>
              All software are built with an intention. Our intention is to help
              you to the fullest extent we can.
            </p>
            <p>
              We create tools to support different parts of your life:
              some are designed for seeking knowledge, others for managing your finances
              in a way that aligns with your values. For every dollar Lantern earns,
              30 cents is set aside for projects in Muslim communities, building food hubs,
              water stations, and free education in places where these basic blessings are often missing.
            </p>
            <p>
              You are welcome here. Let us serve you, and through you, serve those who have nothing.
            </p>
            <span className="mission__sig">— Lantern Software</span>
          </div>
        </FadeContent>
      </div>
    </div>
  )
}
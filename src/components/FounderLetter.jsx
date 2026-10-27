import { at, atRight } from '../lib/at'
import Mark from './Mark'
import './FounderLetter.css'

// Frame starts at Figma y 5220
export default function FounderLetter() {
  return (
    <div className="frame founder" style={{ '--h': 1065 }}>
      <Mark x={48} y={29} light />
      <h2 className="at at-r t-title founder__title" style={atRight(48, 0)}>Founder’s Letter</h2>

      <div className="at founder__letter" style={at(48, 266, 743)}>
        <p className="founder__salaam">Assalāmu ʿAlaikum,</p>
        <p className="gap">
          My name is Rafi Ali, and I'm a senior at the University of Illinois Chicago.
          I started Lantern Software to help as many Muslims as possible. Lantern is meant
          to support a Muslim's daily life through software and, Insha'Allah, to send help
          beyond the screen as well: funding food hubs, water stations, and free education
          in Muslim communities that lack the basic ni'am many of us take for granted.
        </p>
        <p className="gap">
          Islamicly grew out of a simple need: to make Islamic studies accessible to every
          Muslim. We focus on topics like Ṣaḥābah Studies, Qur'an vocabulary, and Course
          Lectures. The platform is also powered by AI, so no two students have the exact
          same path; their learning is tailored to them based on how they interact with
          earlier lessons.
        </p>
        <p className="gap">
          This is still early and I'm still learning. But Insha'Allah, with your du'as and
          feedback, this tool will help as many people as possible.
        </p>
      </div>

      <div className="at at-r founder__portrait" style={atRight(48, 381, 427)}>
        <div className="founder__photo">
          <img src="/images/founder.jpg" alt="Rafi Ali, founder of Lantern Software" loading="lazy" />
        </div>
      </div>

      {/* Magazine-style side column under the portrait */}
      <div className="at at-r founder__aside" style={atRight(48, 874, 427)}>
        <p className="t-tag">Who I am</p>
        <p className="founder__aside-text">
          Senior, University of Illinois Chicago<br />
          Founder, Lantern Software
        </p>
      </div>

      <p className="at founder__sig" style={at(48, 977)}>Rafi Ali</p>
      <p className="at founder__role" style={at(48, 1029)}>Founder, Lantern Software</p>
    </div>
  )
}

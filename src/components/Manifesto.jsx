import { at } from '../lib/at'
import Mark from './Mark'
import './Manifesto.css'

export default function Manifesto() {
  return (
    <div className="frame manifesto" style={{ '--h': 1064 }}>
      <div className="manifesto__bg" aria-hidden="true">
        <img src="/images/manifesto-arch.jpg" alt="" loading="lazy" />
      </div>
      {/* Vertical frosted column, top to bottom of the photo (Figma x 48, 860 wide), holding title and text */}
      <div className="at manifesto__glass" style={at(48, 0, 860)}>
        <Mark x={24} y={37} />
        <h2 className="t-title manifesto__title">Manifesto</h2>
        <div className="manifesto__text">
          <p>We build for the Muslim who wants to understand.</p>
          <p className="gap">
            Every lesson passes through scholars before it reaches you.<br />
            Never is a ruling left to a machine.
          </p>
          <p className="gap">
            We build slowly, and we build to last.<br />
            No investors to answer to, and no exit to chase.
          </p>
          <p>
            An institution in the tradition of the waqf,<br />
            meant to outlive the hands that started it.
          </p>
          <p className="gap light">
            What you give does not stop with us.<br />
            Thirty percent of every dollar becomes water, food, and schools<br />
            for brothers and sisters too often left behind.
          </p>
          <p className="gap light">
            Tools for the believer.<br />
            Provision for the forgotten.<br />
            <em>Your North Star.</em>
          </p>
        </div>
      </div>
    </div>
  )
}

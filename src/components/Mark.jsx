import { at } from '../lib/at'
import './Mark.css'

// The logo's crescent on its own, used as a small seal in the corner of sections
export default function Mark({ x, y, light = false }) {
  return (
    <span className={`at mark ${light ? 'mark--light' : ''}`} style={at(x, y)} aria-hidden="true">
      <img src={light ? '/lantern-logo.png' : '/images/lantern-logo-dark.png'} alt="" />
    </span>
  )
}

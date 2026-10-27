import './Giving.css'

const pillars = [
  { label: 'Water',   line: 'Wells and water stations' },
  { label: 'Food',    line: 'Community food hubs' },
  { label: 'Schools', line: 'Free education' },
]

// Where the thirty percent goes: label + italic pairs, set like an editorial index
export default function Giving() {
  return (
    <div className="frame giving">
      <p className="t-eyebrow giving__eyebrow">Where thirty percent goes</p>
      <h2 className="giving__statement">Every dollar reaches beyond the screen.</h2>
      <ul className="giving__pillars">
        {pillars.map(({ label, line }) => (
          <li key={label}>
            <span className="t-tag">{label}</span>
            <em>{line}</em>
          </li>
        ))}
      </ul>
    </div>
  )
}

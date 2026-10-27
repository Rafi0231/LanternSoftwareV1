import { useState } from 'react'
import { at, atRight } from '../lib/at'
import { external, links } from '../lib/links'
import Mark from './Mark'
import './Contact.css'

const kinds = ['Personal', 'Institution']

// Frame starts at Figma y 6285 and runs to the bottom of the page
export default function Contact() {
  const [form, setForm]     = useState({ kind: '', name: '', email: '', message: '' })
  const [status, setStatus] = useState('idle')

  const handleChange = e => {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }))
    // Typing a new message clears the last confirmation and re-enables Send
    if (status === 'sent') setStatus('idle')
  }

  const handleSubmit = async e => {
    e.preventDefault()
    if (!form.email || !form.message) return
    setStatus('sending')
    try {
      const res = await fetch('https://formspree.io/f/mzdjkkeq', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(form)
      })
      if (res.ok) {
        // Clear the fields once the message is through; keep Personal/Institution as chosen
        setForm(f => ({ ...f, name: '', email: '', message: '' }))
        setStatus('sent')
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <div className="frame contact" style={{ '--h': 1340 }}>
      <Mark x={48} y={29} />
      <h2 className="at at-r t-title contact__title" style={atRight(48, 0)}>Contact</h2>

      <p className="at contact__wordmark" style={at(38, 800)} aria-hidden="true">Lantern</p>

      <form className="at contact__panel" style={at(326, 300, 860)} onSubmit={handleSubmit} noValidate>
        <h3 className="at contact__heading" style={at(318, 6)}>Say Salam</h3>

        <div className="contact__kinds" role="radiogroup" aria-label="Who is reaching out">
          {kinds.map((kind, i) => (
            <button
              key={kind}
              type="button"
              role="radio"
              aria-checked={form.kind === kind}
              className={`at contact__btn contact__kind ${form.kind === kind ? 'is-active' : ''}`}
              style={at(263 + i * 180, 89, 152)}
              onClick={() => setForm(f => ({ ...f, kind }))}
            >
              {kind}
            </button>
          ))}
        </div>

        <input
          className="at contact__field" style={at(42, 177, 748)}
          name="name" type="text" placeholder="Name" aria-label="Name"
          autoComplete="name" value={form.name} onChange={handleChange}
        />
        <input
          className="at contact__field" style={at(42, 243, 748)}
          name="email" type="email" placeholder="Email" aria-label="Email"
          autoComplete="email" required value={form.email} onChange={handleChange}
        />
        <textarea
          className="at contact__field contact__message" style={at(41, 310, 748)}
          name="message" placeholder="Message" aria-label="Message"
          required rows={1} value={form.message} onChange={handleChange}
        />

        <p className="at contact__status" style={at(42, 401, 600)} role="status">
          {status === 'sent' && 'Message received. JazakAllah khair, we’ll be in touch.'}
          {status === 'error' && 'Something went wrong. Please try again.'}
        </p>

        <button
          type="submit"
          className="at contact__btn contact__send"
          style={at(687, 395, 103)}
          disabled={status === 'sending' || status === 'sent'}
        >
          {status === 'sending' ? 'Sending' : status === 'sent' ? 'Sent' : 'Send'}
        </button>
      </form>

      <footer className="contact__footer">
        <p className="at contact__copy" style={at(48, 1240)}>
          <img src="/images/copyright.png" alt="©" width="31" height="31" />
          2026 Lantern Software
        </p>
        <a className="at contact__link" style={at(592, 1240)} href={links.email}>Email</a>
        <a className="at contact__link" style={at(821, 1240)} href={links.linkedin} {...external(links.linkedin)}>LinkedIn</a>
        <p className="at at-r contact__credit" style={atRight(48, 1240)}>
          Designed by <a href={links.designer} {...external(links.designer)}>Rafi Ali</a>
        </p>
      </footer>
    </div>
  )
}

import { useState } from 'react'
import FadeContent from './FadeContent'
import './Contact.css'

export default function Contact() {
  const [form, setForm]     = useState({ email: '', message: '' })
  const [status, setStatus] = useState('idle')

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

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
        body: JSON.stringify({
          email: form.email,
          message: form.message
        })
      })
      if (res.ok) setStatus('sent')
      else setStatus('error')
    } catch {
      setStatus('error')
    }
  }

  return (
    <>
      {/* FOUNDER LETTER */}
      <div className="founder">
        <div className="founder__inner">
          <FadeContent duration={800} threshold={0.2}>
            <span className="founder__eyebrow">A note from the founder</span>
          </FadeContent>
          <FadeContent duration={1000} delay={200} threshold={0.2} blur>
            <div className="founder__letter">
              <p className="founder__salaam">Assalāmu ʿAlaikum,</p>
              <p>
                My name is Rafi Ali, and I'm a junior at the University of Illinois in Chicago.
                I started Lantern Software to help as many Muslims as possible.
                Lantern is meant to support a Muslim's daily life through software and,
                in shā' Allāh, to send help beyond the screen as well: funding food hubs,
                water stations, and free education in Muslim communities that lack the basic
                ni'am many of us take for granted.
              </p>
              <p>
                Islamicly grew out of a simple need:
                to make Islamic studies accessible to every Muslim.
                We focus on topics like Ṣaḥābah Studies, Qur'an vocabulary,
                and Lectures. The platform is also powered by AI, so no two students
                have the exact same path; their learning is tailored to them based on how they
                interact with earlier lessons.
              </p>
              <p>
                This is still early and I'm still learning. But Insha'Allah, with your du'as and feedback,
                <em> this tool will help as many people as possible.</em>
              </p>
              <span className="founder__sig">Rafi Ali</span>
              <span className="founder__title">Founder, Lantern Software</span>
            </div>
          </FadeContent>
        </div>
      </div>

      {/* CONTACT */}
      <div className="contact">
        <div className="contact__bg" />
        <div className="contact__inner">
          <FadeContent duration={800} threshold={0.2}>
            <div className="contact__header">
              <span className="contact__label">Get in Touch</span>
              <h2 className="contact__heading">Say <em>Salam.</em></h2>
              <p className="contact__sub">
                For questions, partnerships, or just to share something. We read everything.
              </p>
            </div>
          </FadeContent>
          <FadeContent duration={1000} delay={300} threshold={0.2} blur>
            {status === 'sent' ? (
              <div className="contact__thanks">
                <p>Message received — thank you.</p>
                <p>We'll be in touch.</p>
              </div>
            ) : (
              <form className="contact__form" onSubmit={handleSubmit} noValidate>
                <div className="contact__field">
                  <label htmlFor="email" className="contact__field-label">Your email</label>
                  <input
                    id="email" name="email" type="email" required
                    placeholder="you@example.com"
                    className="contact__input"
                    value={form.email} onChange={handleChange}
                  />
                </div>
                <div className="contact__field">
                  <label htmlFor="message" className="contact__field-label">Message</label>
                  <textarea
                    id="message" name="message" required rows={5}
                    placeholder="What's on your mind?"
                    className="contact__input contact__textarea"
                    value={form.message} onChange={handleChange}
                  />
                </div>
                {status === 'error' && (
                  <p className="contact__error">Something went wrong. Please try again.</p>
                )}
                <button
                  type="submit"
                  className={`contact__submit ${status === 'sending' ? 'contact__submit--sending' : ''}`}
                  disabled={status === 'sending'}
                >
                  {status === 'sending' ? 'Sending…' : 'Send message'}
                </button>
              </form>
            )}
          </FadeContent>
          <FadeContent duration={800} delay={500} threshold={0.2}>
            <footer className="contact__footer">
              <p>© {new Date().getFullYear()} Lantern Software. All rights reserved.</p>
              <span className="contact__footer-verse"> </span>
            </footer>
          </FadeContent>
        </div>
      </div>
    </>
  )
}
import React, { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './Contact.css'

gsap.registerPlugin(ScrollTrigger)

export default function Contact() {
  const ref = useRef(null)
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.contact__left > *', {
        y: 50, opacity: 0, stagger: 0.1, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: ref.current, start: 'top 78%', once: true },
      })
      gsap.from('.contact__form', {
        y: 50, opacity: 0, duration: 1, ease: 'power3.out', delay: 0.15,
        scrollTrigger: { trigger: ref.current, start: 'top 78%', once: true },
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  const handleSubmit = e => {
    e.preventDefault()
    const subject = encodeURIComponent(`Portfolio contact from ${form.name}`)
    const body    = encodeURIComponent(`${form.message}\n\nFrom: ${form.name}\nReply to: ${form.email}`)
    window.location.href = `mailto:gosavionkar52@gmail.com?subject=${subject}&body=${body}`
    setSent(true)
  }

  return (
    <section id="contact" ref={ref} className="section contact">
      <div className="container">
        <div className="contact__inner">

          {/* Left */}
          <div className="contact__left">
            <p className="label">Get In Touch</p>
            <h2 className="heading contact__heading">
              Let's Build Something <em>Amazing</em> Together.
            </h2>
            <p className="contact__sub">
              Have an interesting project, development opportunity, or
              collaboration in mind? I'd love to connect and build something
              meaningful.
            </p>

            <div className="contact__links">
              <a href="mailto:gosavionkar52@gmail.com" className="contact__link">
                <span className="contact__link-label">Email</span>
                <span className="contact__link-value">gosavionkar52@gmail.com ↗</span>
              </a>
              <a href="tel:+917796525302" className="contact__link">
                <span className="contact__link-label">Phone</span>
                <span className="contact__link-value">+91 77965 25302</span>
              </a>
              <a href="https://linkedin.com/in/onkar-gosavii" target="_blank" rel="noopener noreferrer" className="contact__link">
                <span className="contact__link-label">LinkedIn</span>
                <span className="contact__link-value">linkedin.com/in/onkar-gosavii ↗</span>
              </a>
              <a href="https://github.com/Onkargosavi" target="_blank" rel="noopener noreferrer" className="contact__link">
                <span className="contact__link-label">GitHub</span>
                <span className="contact__link-value">github.com/Onkargosavi ↗</span>
              </a>
            </div>
          </div>

          {/* Right — Form */}
          <form className="contact__form" onSubmit={handleSubmit}>
            <div className="contact__field">
              <label className="contact__label" htmlFor="cf-name">Your Name</label>
              <input
                id="cf-name" type="text" required
                placeholder="Onkar Gosavi"
                className="contact__input"
                value={form.name}
                onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
              />
            </div>
            <div className="contact__field">
              <label className="contact__label" htmlFor="cf-email">Your Email</label>
              <input
                id="cf-email" type="email" required
                placeholder="you@example.com"
                className="contact__input"
                value={form.email}
                onChange={e => setForm(p => ({ ...p, email: e.target.value }))}
              />
            </div>
            <div className="contact__field">
              <label className="contact__label" htmlFor="cf-msg">Message</label>
              <textarea
                id="cf-msg" required rows={6}
                placeholder="Tell me about your project..."
                className="contact__input contact__textarea"
                value={form.message}
                onChange={e => setForm(p => ({ ...p, message: e.target.value }))}
              />
            </div>
            <button type="submit" className="btn btn-dark contact__submit">
              {sent ? 'Opening mail client…' : 'Send Message'}
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M1 7h12M7 1l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </form>

        </div>
      </div>
    </section>
  )
}

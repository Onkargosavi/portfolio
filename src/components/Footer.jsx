import React, { useState } from 'react'
import { ArrowUpRight, Send, CheckCircle2, FileText } from 'lucide-react'
import { navLinks, siteConfig } from '../data/index.js'
import './Footer.css'

export default function Footer() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
    setTimeout(() => {
      setSent(false)
      setForm({ name: '', email: '', message: '' })
    }, 3500)
  }

  return (
    <div id="contact" className="cn-footer-wrap">
      {/* Inverted Organic Notch Transition (#fcfaf8 -> #1c1916) */}
      <div className="section-transition cn-footer__transition" aria-hidden="true">
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none">
          <g transform="translate(1440 0) scale(-1 1)">
            <path
              d="M 0 0 H 57.6 C 97.6 0, 94 0, 144 0 C 199 0, 190.4 120, 230.4 120 H 1440 V 120 H 0 Z"
              fill="#1c1916"
            />
          </g>
        </svg>
      </div>

      <footer className="cn-footer">
        <div className="container">
          {/* CTA / Contact Grid */}
          <div className="cn-footer__cta-grid">
            <div>
              <div className="eyebrow-row">
                <span className="eyebrow cn-footer__eyebrow">AVAILABLE FOR PROJECT</span>
                <span className="eyebrow-line cn-footer__eyebrow-line" />
              </div>

              <h2 className="serif-heading cn-footer__title">
                Let’s build something<br />
                <em>remarkable</em> together.
              </h2>

              <p className="cn-footer__desc">
                Have a project or role in mind? Share a few details and I’ll respond within 24 hours.
              </p>

              <div className="cn-footer__actions">
                <a href={`mailto:${siteConfig.email}`} className="cn-footer__mail-pill">
                  <span>{siteConfig.email}</span>
                  <ArrowUpRight size={15} />
                </a>
                <a
                  href="/Onkar_Gosavi_Resume.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="cn-footer__mail-pill cn-footer__resume-pill"
                >
                  <FileText size={15} />
                  <span>Resume (PDF)</span>
                  <ArrowUpRight size={15} />
                </a>
              </div>
            </div>

            <form className="cn-footer__form" onSubmit={handleSubmit}>
              <div className="cn-footer__field">
                <label htmlFor="cn-name">Name</label>
                <input
                  id="cn-name"
                  type="text"
                  placeholder="Your name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                />
              </div>

              <div className="cn-footer__field">
                <label htmlFor="cn-email">Email</label>
                <input
                  id="cn-email"
                  type="email"
                  placeholder="you@company.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  required
                />
              </div>

              <div className="cn-footer__field">
                <label htmlFor="cn-msg">Inquiry</label>
                <textarea
                  id="cn-msg"
                  rows={3}
                  placeholder="Write your inquiry or message..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  required
                />
              </div>

              <button type="submit" className="btn-inverse cn-footer__submit">
                {sent ? (
                  <>
                    <CheckCircle2 size={15} />
                    <span>Message received</span>
                  </>
                ) : (
                  <>
                    <span>Send inquiry</span>
                    <Send size={14} />
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Bottom Bar */}
          <div className="cn-footer__bottom">
            <div className="cn-footer__brand">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="cn-footer__logo" aria-hidden="true">
                <path d="M12 2L13.8 8.2L19.1 4.9L15.8 10.2L22 12L15.8 13.8L19.1 19.1L13.8 15.8L12 22L10.2 15.8L4.9 19.1L8.2 13.8L2 12L8.2 10.2L4.9 4.9L10.2 8.2L12 2Z" />
              </svg>
              <span>{siteConfig.brand}</span>
            </div>

            <nav className="cn-footer__nav" aria-label="Footer">
              {navLinks.map((item) => (
                <a key={item.href} href={item.href}>
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="cn-footer__socials">
              <a href={siteConfig.github} target="_blank" rel="noreferrer">GitHub</a>
              <a href={siteConfig.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
              <a href="tel:+917796525302">+91 7796525302</a>
            </div>
          </div>

          <div className="cn-footer__copy">
            <span>© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</span>
            <span>Built with Node.js &amp; React</span>
          </div>
        </div>
      </footer>
    </div>
  )
}

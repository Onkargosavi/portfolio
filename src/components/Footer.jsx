import React from 'react'
import { ArrowUpRight, FileText, MapPin, Phone } from 'lucide-react'
import { navLinks, siteConfig } from '../data/index.js'
import './Footer.css'

export default function Footer() {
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
                <span className="cn-footer__mail-pill cn-footer__location-pill">
                  <MapPin size={15} />
                  <span>Pandharpur, Maharashtra</span>
                </span>
              </div>
            </div>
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
              <a href={siteConfig.github} target="_blank" rel="noreferrer">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5c.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34c-.46-1.16-1.11-1.47-1.11-1.47c-.91-.62.07-.6.07-.6c1 .07 1.53 1.03 1.53 1.03c.87 1.52 2.34 1.07 2.91.83c.09-.65.35-1.09.63-1.34c-2.22-.25-4.55-1.11-4.55-4.92c0-1.11.38-2 1.03-2.71c-.1-.25-.45-1.29.1-2.64c0 0 .84-.27 2.75 1.02c.79-.22 1.65-.33 2.5-.33c.85 0 1.71.11 2.5.33c1.91-1.29 2.75-1.02 2.75-1.02c.55 1.35.2 2.39.1 2.64c.65.71 1.03 1.6 1.03 2.71c0 3.82-2.34 4.66-4.57 4.91c.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
                </svg>
                <span>GitHub</span>
              </a>
              <a href={siteConfig.linkedin} target="_blank" rel="noreferrer">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
                <span>LinkedIn</span>
              </a>
              <a href="tel:+917796525302">
                <Phone size={14} />
                <span>+91 7796525302</span>
              </a>
            </div>
          </div>

          <div className="cn-footer__copy">
            <span>© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</span>
          </div>
        </div>
      </footer>
    </div>
  )
}

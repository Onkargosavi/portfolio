import React, { useState, useEffect } from 'react'
import { navLinks, siteConfig } from '../data/index.js'
import './Navbar.css'

export default function Navbar({ loaded }) {
  const [scrolled, setScrolled] = useState(false)
  const [activeHref, setActiveHref] = useState('#hero')
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24)
      const offsets = navLinks.map((item) => {
        const el = document.querySelector(item.href)
        if (!el) return { href: item.href, top: Infinity }
        return { href: item.href, top: Math.abs(el.getBoundingClientRect().top - 120) }
      })
      offsets.sort((a, b) => a.top - b.top)
      if (offsets[0]) setActiveHref(offsets[0].href)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (e, href) => {
    e.preventDefault()
    setMenuOpen(false)
    setActiveHref(href)
    const target = document.querySelector(href)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <header className={`cn-nav ${scrolled ? 'cn-nav--scrolled' : ''} ${loaded ? 'cn-nav--loaded' : ''}`}>
      <div className="container cn-nav__inner">
        <a href="#hero" className="cn-nav__brand" onClick={(e) => scrollTo(e, '#hero')}>
          {siteConfig.logoSvg ? (
            <img
              src={siteConfig.logoSvg}
              alt={siteConfig.brand}
              width="22"
              height="22"
              className="cn-nav__logo"
            />
          ) : (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" className="cn-nav__logo" aria-hidden="true">
              <path d="M12 2L13.8 8.2L19.1 4.9L15.8 10.2L22 12L15.8 13.8L19.1 19.1L13.8 15.8L12 22L10.2 15.8L4.9 19.1L8.2 13.8L2 12L8.2 10.2L4.9 4.9L10.2 8.2L12 2Z" />
            </svg>
          )}
          <span className="cn-nav__brand-name">{siteConfig.brand}</span>
        </a>

        <nav className="cn-nav__links" aria-label="Primary">
          {navLinks.map((item) => {
            const isActive = activeHref === item.href
            return (
              <a
                key={item.href}
                href={item.href}
                className={`cn-nav__link ${isActive ? 'is-active' : ''}`}
                onClick={(e) => scrollTo(e, item.href)}
              >
                <span>{item.label}</span>
                {isActive && <span className="cn-nav__dot" aria-hidden="true" />}
              </a>
            )
          })}
        </nav>

        <div className="cn-nav__actions">
          <a href="#contact" className="cn-nav__cta" onClick={(e) => scrollTo(e, '#contact')}>
            Lets talk
          </a>
          <button
            type="button"
            className={`cn-nav__burger ${menuOpen ? 'is-open' : ''}`}
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            <span />
            <span />
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="cn-nav__mobile">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="cn-nav__mobile-link"
              onClick={(e) => scrollTo(e, item.href)}
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            className="btn-primary cn-nav__mobile-cta"
            onClick={(e) => scrollTo(e, '#contact')}
          >
            Lets talk
          </a>
        </div>
      )}
    </header>
  )
}

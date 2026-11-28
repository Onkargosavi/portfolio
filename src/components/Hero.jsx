import React, { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ArrowUpRight, Globe, Clock, Mail } from 'lucide-react'
import { siteConfig, trustedLogos } from '../data/index.js'
import './Hero.css'

function BrandIcon({ type }) {
  switch (type) {
    case 'codify':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2L3 7v10l9 5 9-5V7l-9-5zm0 2.3L18.6 8 12 11.7 5.4 8 12 4.3zM5 9.8l6 3.3v6.6l-6-3.3V9.8zm8 9.9v-6.6l6-3.3v6.6l-6 3.3z" />
        </svg>
      )
    case 'flowboard':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
          <rect x="3" y="4" width="8" height="7" rx="1.5" />
          <rect x="13" y="4" width="8" height="4" rx="1.5" />
          <rect x="3" y="13" width="8" height="7" rx="1.5" />
          <rect x="13" y="10" width="8" height="10" rx="1.5" />
        </svg>
      )
    case 'agentify':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
          <path d="M4 17l7-11h3L7 17H4zm6 0l7-11h3l-7 11h-3z" />
        </svg>
      )
    case 'todofusion':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
          <path d="M5 5h14v14h-3.5V10.5L7.5 18.5 5 16l8-8H5V5z" />
        </svg>
      )
    case 'identify':
    default:
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
          <path d="M11 2h2v7.2l5.1-5.1 1.4 1.4L14.4 11H22v2h-7.6l5.1 5.1-1.4 1.4L13 14.4V22h-2v-7.6l-5.1 5.1-1.4-1.4L9.6 13H2v-2h7.6L4.5 5.9l1.4-1.4L11 9.6V2z" />
        </svg>
      )
  }
}

export default function Hero({ loaded }) {
  const heroRef = useRef(null)

  useEffect(() => {
    if (!loaded || !heroRef.current) return
    const ctx = gsap.context(() => {
      gsap.from('.hero-anim', {
        y: 28,
        opacity: 0,
        duration: 0.85,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform',
      })

      gsap.from('.hero-photo-wrap', {
        scale: 0.96,
        opacity: 0,
        duration: 1.0,
        ease: 'power3.out',
        delay: 0.15,
        clearProps: 'transform',
      })

      gsap.from('.hero-avail-card', {
        y: 24,
        opacity: 0,
        duration: 0.85,
        ease: 'power3.out',
        delay: 0.35,
        clearProps: 'transform',
      })
    }, heroRef)

    return () => ctx.revert()
  }, [loaded])

  const scrollTo = (e, id) => {
    e.preventDefault()
    const el = document.querySelector(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="hero" className="cn-hero" ref={heroRef}>
      <div className="container">
        <div className="cn-hero__grid">
          {/* Left Column */}
          <div className="cn-hero__left">
            <div className="cn-hero__eyebrow hero-anim">
              <span className="cn-hero__dot" />
              <span>AVAILABLE FOR PROJECT</span>
            </div>

            <h1 className="cn-hero__title serif-heading hero-anim">
              Hi, I’m <em>{siteConfig.name}</em> —<br />
              I create brands<br />
              and websites<br />
              with <em>clarity.</em>
            </h1>

            <p className="cn-hero__desc hero-anim">
              I design refined brands, websites, and interfaces for ambitious founders and creative teams.
            </p>

            <div className="cn-hero__ctas hero-anim">
              <a href="#works" className="btn-primary" onClick={(e) => scrollTo(e, '#works')}>
                <span>View my work</span>
                <ArrowUpRight size={15} />
              </a>
              <a href="#about" className="btn-secondary" onClick={(e) => scrollTo(e, '#about')}>
                About me
              </a>
            </div>
          </div>

          {/* Right Column */}
          <div className="cn-hero__right">
            <div className="cn-hero__photo hero-photo-wrap">
              <img src={siteConfig.heroImage} alt={siteConfig.name} />
            </div>

            <div className="cn-hero__card hero-avail-card">
              <div className="cn-hero__card-head">
                <div className="cn-hero__card-status">
                  <span className="cn-hero__green-dot" />
                  <span>AVAILABLE</span>
                </div>
                <p className="cn-hero__card-title">Open for new projects</p>
              </div>

              <div className="cn-hero__card-divider" />

              <ul className="cn-hero__card-list">
                <li>
                  <Globe size={14} />
                  <span>Working worldwide</span>
                </li>
                <li>
                  <Clock size={14} />
                  <span>Response within 24h</span>
                </li>
                <li>
                  <Mail size={14} />
                  <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
                </li>
              </ul>

              <div className="cn-hero__signature">
                <img src={siteConfig.signatureSvg} alt="Calenne signature" />
              </div>
            </div>
          </div>
        </div>

        {/* Logo Cloud */}
        <div className="cn-hero__logos hero-anim">
          <div className="cn-hero__logos-label">TRUSTED BY CREATIVE TEAMS</div>
          <div className="cn-hero__logos-divider" />
          <div className="cn-hero__logos-row">
            {trustedLogos.map((logo) => (
              <div key={logo.name} className="cn-hero__logo-item">
                <BrandIcon type={logo.icon} />
                <span>{logo.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

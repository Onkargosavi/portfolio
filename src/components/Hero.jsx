import React, { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ArrowUpRight, Globe, Clock, Mail } from 'lucide-react'
import { siteConfig, trustedLogos } from '../data/index.js'
import './Hero.css'

function BrandIcon({ type }) {
  switch (type) {
    case 'nodejs':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 1.85L3 6.57v10.86l9 4.72 9-4.72V6.57L12 1.85zm0 2.3L18.6 7.5 12 11.15 5.4 7.5 12 4.15zM5 9.4l6 3.15v6.3L5 15.7V9.4zm8 9.45v-6.3l6-3.15v6.3l-6 3.15z"/>
        </svg>
      )
    case 'react':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
          <circle cx="12" cy="12" r="2.5"/>
          <ellipse cx="12" cy="12" rx="10" ry="4" fill="none" stroke="currentColor" strokeWidth="1.5"/>
          <ellipse cx="12" cy="12" rx="10" ry="4" fill="none" stroke="currentColor" strokeWidth="1.5" transform="rotate(60 12 12)"/>
          <ellipse cx="12" cy="12" rx="10" ry="4" fill="none" stroke="currentColor" strokeWidth="1.5" transform="rotate(120 12 12)"/>
        </svg>
      )
    case 'mongodb':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2C9 2 7 6 7 10c0 2.5 1 4.5 2.5 5.8L12 22l2.5-6.2C16 14.5 17 12.5 17 10c0-4-2-8-5-8z"/>
        </svg>
      )
    case 'express':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
          <path d="M3 8h18v2H3zm0 6h12v2H3z"/>
        </svg>
      )
    case 'docker':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
          <path d="M13 5h2v2h-2zm-3 0h2v2h-2zm-3 0h2v2H7zm3 3h2v2h-2zm-3 0h2v2H7zm-3 0h2v2H4zm3 3h2v2H7zm-3 0h2v2H4zm6 0h2v2h-2zm7-2c-.3-2-2-3.5-4-3.5-.6 0-1.2.1-1.7.4C10.8 4.3 9.5 3 8 3c-2.2 0-4 1.8-4 4H3c-1.1 0-2 .9-2 2v2c0 1.1.9 2 2 2h18l-1-5z"/>
        </svg>
      )
    case 'aws':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
          <path d="M6.8 11.6L5 16h2l.4-1.2h1.8L9.6 16h2L9.8 11.6H6.8zm.9 2l.6-1.8.6 1.8H7.7zm4.5-2l1.5 2.9 1.5-2.9h1.8L14.5 16h-1.8l-2.5-4.4h2zM18.5 15c-.6.7-1.5 1.1-2.5 1.1-2 0-3.5-1.5-3.5-3.5S14 9.1 16 9.1c1 0 1.9.4 2.5 1.1l-1 1c-.4-.4-.9-.6-1.5-.6-1.1 0-2 .9-2 2s.9 2 2 2c.6 0 1.1-.2 1.5-.6l1 1z"/>
        </svg>
      )
    case 'javascript':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
          <rect x="3" y="3" width="18" height="18" rx="2" fill="none" stroke="currentColor" strokeWidth="1.5"/>
          <path d="M8 17c.3.8 1 1.2 1.9 1.2 1 0 1.6-.5 1.6-1.4V12H9.3v4.7c0 .4-.2.6-.5.6-.3 0-.5-.2-.6-.5L8 17zm5.4-.2c.4.9 1.2 1.4 2.3 1.4 1.2 0 2-.6 2-1.6 0-.9-.5-1.3-1.5-1.7l-.5-.2c-.5-.2-.7-.3-.7-.6 0-.3.2-.4.5-.4.3 0 .5.1.7.4l1-.6c-.4-.7-1-.9-1.7-.9-1.1 0-1.8.6-1.8 1.5 0 .9.5 1.3 1.4 1.7l.5.2c.5.2.8.4.8.7 0 .3-.3.5-.7.5-.5 0-.8-.2-1-.7l-1 .3z"/>
        </svg>
      )
    case 'redis':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
          <ellipse cx="12" cy="6" rx="9" ry="3"/>
          <path d="M3 6v4c0 1.66 4.03 3 9 3s9-1.34 9-3V6" fill="none" stroke="currentColor" strokeWidth="1.5"/>
          <path d="M3 10v4c0 1.66 4.03 3 9 3s9-1.34 9-3v-4" fill="none" stroke="currentColor" strokeWidth="1.5"/>
          <path d="M3 14v4c0 1.66 4.03 3 9 3s9-1.34 9-3v-4" fill="none" stroke="currentColor" strokeWidth="1.5"/>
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
              I build scalable<br />
              full-stack apps<br />
              with <em>clarity.</em>
            </h1>

            <p className="cn-hero__desc hero-anim">
              B.Tech Computer Science Engineering student at SVERI’s College of Engineering, Pandharpur (GPA 9.2). Full-Stack Developer specialising in Node.js, React, MongoDB, Redis, and cloud deployments.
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
              </div>

              <div className="cn-hero__card-divider" />

              <ul className="cn-hero__card-list">
                <li>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                  </svg>
                  <a href={siteConfig.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
                </li>
                <li>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5c.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34c-.46-1.16-1.11-1.47-1.11-1.47c-.91-.62.07-.6.07-.6c1 .07 1.53 1.03 1.53 1.03c.87 1.52 2.34 1.07 2.91.83c.09-.65.35-1.09.63-1.34c-2.22-.25-4.55-1.11-4.55-4.92c0-1.11.38-2 1.03-2.71c-.1-.25-.45-1.29.1-2.64c0 0 .84-.27 2.75 1.02c.79-.22 1.65-.33 2.5-.33c.85 0 1.71.11 2.5.33c1.91-1.29 2.75-1.02 2.75-1.02c.55 1.35.2 2.39.1 2.64c.65.71 1.03 1.6 1.03 2.71c0 3.82-2.34 4.66-4.57 4.91c.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
                  </svg>
                  <a href={siteConfig.github} target="_blank" rel="noreferrer">GitHub</a>
                </li>
                <li>
                  <Mail size={14} />
                  <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
                </li>
              </ul>

              <div className="cn-hero__signature">
                <span style={{fontFamily:"Georgia,serif",fontSize:"1.6rem",fontStyle:"italic",letterSpacing:"-0.03em",color:"var(--text)"}}>Onkar Gosavi</span>
              </div>
            </div>
          </div>
        </div>

        {/* Logo Cloud */}
        <div className="cn-hero__logos hero-anim">
          <div className="cn-hero__logos-label">MY TECH STACK</div>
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

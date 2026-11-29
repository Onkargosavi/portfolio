import React, { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { showcaseCards } from '../data/index.js'
import './VisualStories.css'

gsap.registerPlugin(ScrollTrigger)

// Exact 6 cards used in the 3D orbital Showcase
const CARDS = showcaseCards.slice(0, 6)

export default function VisualStories() {
  const wrapRef = useRef(null)
  const cardRefs = useRef([])
  const leftTextRef = useRef(null)
  const rightTextRef = useRef(null)

  useEffect(() => {
    const wrap = wrapRef.current
    if (!wrap) return

    const state = { progress: 0 }

    const updatePositions = () => {
      const n = CARDS.length
      // Rotate ~220deg across the sticky scroll range
      const baseAngle = state.progress * Math.PI * 1.25
      const isMobile = window.innerWidth < 768
      const rx = isMobile ? 220 : 540
      const ry = isMobile ? 95 : 190
      const rz = isMobile ? 260 : 520

      CARDS.forEach((_, i) => {
        const el = cardRefs.current[i]
        if (!el) return

        const theta = baseAngle + (i / n) * Math.PI * 2 - 0.2
        const sinT = Math.sin(theta)
        const cosT = Math.cos(theta)

        const x = -403.2 + sinT * rx
        const y = -303.15 + Math.cos(theta + 0.65) * ry
        const z = cosT * rz
        const rotY = -sinT * 59
        const rotZ = -sinT * 7.6
        const scale = (isMobile ? 0.28 : 0.435) + (isMobile ? 0.045 : 0.065) * cosT
        const opacity = 0.9 + 0.1 * cosT
        const zIndex = Math.round(500 + 400 * cosT)

        el.style.opacity = opacity.toFixed(3)
        el.style.zIndex = String(zIndex)
        el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, ${z.toFixed(2)}px) rotateY(${rotY.toFixed(2)}deg) rotateZ(${rotZ.toFixed(2)}deg) scale(${scale.toFixed(4)})`
      })

      // Subtle parallax split on VISUAL / STORIES text
      if (leftTextRef.current) {
        const shift = state.progress * 60
        leftTextRef.current.style.transform = `translate3d(calc(-100% - ${173.5 + shift}px), -50%, 0)`
      }
      if (rightTextRef.current) {
        const shift = state.progress * 60
        rightTextRef.current.style.transform = `translate3d(${173.5 + shift}px, -50%, 0)`
      }
    }

    updatePositions()

    const ctx = gsap.context(() => {
      gsap.to(state, {
        progress: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: wrap,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.6,
          onUpdate: updatePositions,
        },
      })
    }, wrapRef)

    window.addEventListener('resize', updatePositions)
    return () => {
      window.removeEventListener('resize', updatePositions)
      ctx.revert()
    }
  }, [])

  return (
    <section ref={wrapRef} className="cn-stories-wrap">
      <div className="cn-stories-sticky">
        <div ref={leftTextRef} className="cn-stories__word cn-stories__word--left">
          VERIFIED
        </div>

        <div ref={rightTextRef} className="cn-stories__word cn-stories__word--right">
          CERTS
        </div>

        <p className="cn-stories__sub">
          Verified certifications, hackathons, and technical credentials earned across cloud, AI, and full-stack engineering.
        </p>

        <div className="cn-stories__orbit">
          {CARDS.map((card, i) => (
            <div
              key={card.image}
              ref={(el) => { cardRefs.current[i] = el }}
              className="cn-stories__card"
            >
              <div
                className="cn-stories__card-inner"
                style={card.bg ? { background: card.bg } : undefined}
              >
                {card.link ? (
                  <a
                    href={card.link}
                    target="_blank"
                    rel="noreferrer"
                    title={`${card.alt} (Open PDF)`}
                    className="cn-stories__card-link"
                  >
                    <img src={card.image} alt={card.alt} loading="lazy" />
                  </a>
                ) : (
                  <img src={card.image} alt={card.alt} loading="lazy" />
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

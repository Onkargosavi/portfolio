import React, { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import './Marquee.css'

const ITEMS = [
  'Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'React.js',
  'JWT Auth', 'Docker', 'MySQL', 'PostgreSQL', 'TypeScript',
  'GitHub Actions', 'Razorpay API', 'Vercel', 'Full-Stack Dev',
]

export default function Marquee() {
  const ref = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const inner1 = ref.current?.querySelector('.marquee__inner--1')
      const inner2 = ref.current?.querySelector('.marquee__inner--2')
      if (!inner1 || !inner2) return
      const w = inner1.scrollWidth / 2
      gsap.set(inner1, { x: 0 })
      gsap.set(inner2, { x: 0 })
      gsap.to(inner1, { x: -w, duration: 24, ease: 'none', repeat: -1, modifiers: { x: v => `${parseFloat(v) % w}px` } })
      gsap.to(inner2, { x: w, duration: 28, ease: 'none', repeat: -1, modifiers: { x: v => `${parseFloat(v) % w}px` } })
    }, ref)
    return () => ctx.revert()
  }, [])

  const doubled = [...ITEMS, ...ITEMS]

  return (
    <div ref={ref} className="marquee">
      {/* Row 1 — left */}
      <div className="marquee__track">
        <div className="marquee__inner marquee__inner--1">
          {doubled.map((item, i) => (
            <span key={i} className="marquee__item">
              {item} <span className="marquee__dot">◆</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

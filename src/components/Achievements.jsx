import React, { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { achievements } from '../data/index.js'
import './Achievements.css'

gsap.registerPlugin(ScrollTrigger)

export default function Achievements() {
  const ref = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.ach__header > *', {
        y: 40, opacity: 0, stagger: 0.1, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: ref.current, start: 'top 82%', once: true },
      })
      gsap.from('.ach-row', {
        y: 36, opacity: 0, stagger: 0.1, duration: 0.9, ease: 'power3.out',
        scrollTrigger: { trigger: '.ach__list', start: 'top 82%', once: true },
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section id="achievements" ref={ref} className="section achievements">
      <div className="container">
        <div className="ach__header">
          <p className="label">Achievements & Certifications</p>
          <h2 className="heading">What I've <em>earned</em></h2>
        </div>

        <div className="divider ach__divider" />

        <div className="ach__list">
          {achievements.map((a, i) => (
            <div key={i} className="ach-row">
              <span className="ach-row__icon">{a.icon}</span>
              <div className="ach-row__body">
                <h3 className="ach-row__title">{a.title}</h3>
                <p className="ach-row__sub">{a.subtitle}</p>
              </div>
              {a.link && (
                <a href={a.link} target="_blank" rel="noopener noreferrer" className="ach-row__view btn btn-ghost">
                  View ↗
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

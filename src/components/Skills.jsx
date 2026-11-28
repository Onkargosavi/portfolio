import React, { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { skills } from '../data/index.js'
import './Skills.css'

gsap.registerPlugin(ScrollTrigger)

export default function Skills() {
  const ref = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.skills__header > *', {
        y: 40, opacity: 0, stagger: 0.1, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: ref.current, start: 'top 82%', once: true },
      })
      gsap.from('.skill-col', {
        y: 50, opacity: 0, stagger: 0.1, duration: 0.9, ease: 'power3.out',
        scrollTrigger: { trigger: '.skills__grid', start: 'top 82%', once: true },
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section id="skills" ref={ref} className="section section--light skills">
      <div className="container">
        <div className="skills__header">
          <p className="label">Technical Skills</p>
          <h2 className="heading">Technologies I <em>master</em></h2>
        </div>

        <div className="divider skills__divider" />

        <div className="skills__grid">
          {Object.entries(skills).map(([cat, items]) => (
            <div key={cat} className="skill-col">
              <h3 className="skill-col__title">{cat}</h3>
              <ul className="skill-col__list">
                {items.map(s => (
                  <li key={s} className="skill-col__item">
                    <span className="skill-col__bullet">◆</span>
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

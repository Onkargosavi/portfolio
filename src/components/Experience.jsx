import React, { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { experience } from '../data/index.js'
import './Experience.css'

gsap.registerPlugin(ScrollTrigger)

export default function Experience() {
  const ref = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.experience__header > *', {
        y: 40, opacity: 0, stagger: 0.1, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: ref.current, start: 'top 82%', once: true },
      })
      gsap.from('.exp-row', {
        y: 50, opacity: 0, stagger: 0.15, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: '.experience__list', start: 'top 82%', once: true },
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section id="experience" ref={ref} className="section section--alt experience">
      <div className="container">
        <div className="experience__header">
          <p className="label">Experience</p>
          <h2 className="heading">Where I've <em>worked</em></h2>
        </div>

        <div className="divider exp__divider" />

        <div className="experience__list">
          {experience.map(e => (
            <div key={e.id} className="exp-row">
              <div className="exp-row__left">
                <span className="exp-row__id">{e.id}</span>
                <div>
                  <span className="exp-row__period">{e.period}</span>
                  <span className="exp-row__type">{e.type}</span>
                </div>
              </div>
              <div className="exp-row__right">
                <h3 className="exp-row__role">{e.role}</h3>
                {e.companyUrl ? (
                  <a href={e.companyUrl} target="_blank" rel="noopener noreferrer" className="exp-row__company exp-row__company--link">
                    {e.company} ↗
                  </a>
                ) : (
                  <p className="exp-row__company">{e.company}</p>
                )}
                <ul className="exp-row__bullets">
                  {e.description.split('. ').filter(Boolean).map((line, i) => (
                    <li key={i}>{line.trim().replace(/\.$/, '')}</li>
                  ))}
                </ul>
                <div className="exp-row__tags">
                  {e.tags.map(t => <span key={t} className="exp-row__tag">{t}</span>)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

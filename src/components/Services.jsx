import React, { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { services } from '../data/index.js'
import './Services.css'

gsap.registerPlugin(ScrollTrigger)

export default function Services() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.cn-service-item', {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.cn-services__list',
          start: 'top 82%',
          once: true,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section id="services" className="cn-services" ref={sectionRef}>
      <div className="container">
        <div className="cn-services__grid">
          {/* Sticky Left Column */}
          <div className="cn-services__left">
            <div className="eyebrow-row">
              <span className="eyebrow">SERVICES</span>
              <span className="eyebrow-line" />
            </div>
            <h2 className="serif-heading cn-services__title">
              <span className="cn-services__title-muted">What I do</span>
              <br />
              Services shaped around your stack
            </h2>
            <p className="cn-services__desc">
              From backend APIs to full-stack deployments — every service delivered with clean code, solid architecture, and production-grade reliability.
            </p>
          </div>

          {/* Right List */}
          <div className="cn-services__list">
            {services.map((s) => (
              <article key={s.number} className="cn-service-item">
                <span className="cn-service-item__num">{s.number}</span>
                <div className="cn-service-item__body">
                  <h3 className="cn-service-item__title">{s.title}</h3>
                  <p className="cn-service-item__desc">{s.desc}</p>
                  <div className="cn-service-item__tags">
                    {s.tags.map((tag, idx) => (
                      <React.Fragment key={tag}>
                        <span>{tag}</span>
                        {idx < s.tags.length - 1 && <span className="cn-service-item__dot">â€¢</span>}
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

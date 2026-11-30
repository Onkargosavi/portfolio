import React, { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { approachSteps } from '../data/index.js'
import './Process.css'

gsap.registerPlugin(ScrollTrigger)

export default function Process() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.cn-step-card', {
        y: 36,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.cn-process__grid',
          start: 'top 80%',
          once: true,
        },
      })

      gsap.from('.cn-tool-pill', {
        scale: 0.86,
        y: 12,
        opacity: 0,
        duration: 0.45,
        stagger: { amount: 0.7, from: 'start' },
        ease: 'back.out(1.4)',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '.cn-process__grid',
          start: 'top 76%',
          once: true,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section id="approach" className="cn-process" ref={sectionRef}>
      <div className="container">
        <div className="cn-process__header">
          <div>
            <div className="eyebrow-row">
              <span className="eyebrow">TOOLS &amp; STACK</span>
              <span className="eyebrow-line" />
            </div>
            <h2 className="serif-heading cn-process__title">
              Tools I use across<br />every layer.
            </h2>
          </div>

          <p className="cn-process__subtitle">
            From core languages and databases to event-driven messaging, testing, and cloud deployments — my production toolkit.
          </p>
        </div>

        <div className="cn-process__timeline-wrap">
          <div className="cn-process__line" aria-hidden="true" />
          <div className="cn-process__grid">
            {approachSteps.map((step, i) => (
              <article
                key={step.number}
                className="cn-step-card"
                style={{ '--step-offset': `${i * 22}px` }}
              >
                <span className="cn-step-card__num">{step.number}</span>
                <h3 className="cn-step-card__title">{step.title}</h3>
                <p className="cn-step-card__desc">{step.desc}</p>
                <div className="cn-step-card__dot" aria-hidden="true" />
                <div className={`cn-tool-box cn-tool-box--${step.tone || 'light'}`}>
                  <div className="cn-tool-box__glow" aria-hidden="true" />
                  <div className="cn-tool-box__pills">
                    {(step.tools || []).map((tool, idx) => (
                      <span
                        key={tool}
                        className="cn-tool-pill"
                        style={{ '--pill-delay': `${idx * 0.08}s` }}
                      >
                        {tool}
                      </span>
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

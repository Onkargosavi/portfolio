import React, { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { aboutStats, siteConfig } from '../data/index.js'
import './About.css'

gsap.registerPlugin(ScrollTrigger)

export default function About() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.cn-about__reveal', {
        y: 30,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.cn-about__grid',
          start: 'top 80%',
          once: true,
        },
      })

      // Animated counters
      const nums = gsap.utils.toArray('.cn-about__stat-num')
      nums.forEach((el) => {
        const target = Number(el.dataset.target || 0)
        const obj = { val: 0 }
        gsap.to(obj, {
          val: target,
          duration: 1.4,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.cn-about__stats',
            start: 'top 88%',
            once: true,
          },
          onUpdate: () => {
            el.textContent = Math.round(obj.val)
          },
        })
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section id="about" className="cn-about" ref={sectionRef}>
      <div className="container">
        <div className="cn-about__top">
          <span className="cn-about__top-label">About me</span>
          <div className="cn-about__top-line" />
        </div>

        <div className="cn-about__grid">
          <div className="cn-about__photo cn-about__reveal">
            <img src={siteConfig.aboutImage} alt={`About ${siteConfig.name}`} loading="lazy" />
          </div>

          <div className="cn-about__content">
            <p className="cn-about__eyebrow cn-about__reveal">About {siteConfig.name}</p>
            <h2 className="serif-heading cn-about__title cn-about__reveal">
              A thoughtful approach<br />to every detail.
            </h2>

            <div className="cn-about__rule cn-about__reveal" />

            <p className="cn-about__bio cn-about__reveal">
              I'm an independent designer focused on building clear, refined brands and digital experiences. My approach combines thoughtful strategy, strong visual direction, and careful attention to detail.
            </p>

            <div className="cn-about__stats cn-about__reveal">
              {aboutStats.map((stat) => (
                <div key={stat.label} className="cn-about__stat">
                  <div className="cn-about__stat-value">
                    <span className="cn-about__stat-num" data-target={stat.value}>0</span>
                    <span>{stat.suffix}</span>
                  </div>
                  <p className="cn-about__stat-label">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

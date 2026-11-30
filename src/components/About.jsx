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

      // Animated stat cards + step-by-step count-up (1 -> target) when clearly in view
      gsap.from('.cn-about__stat', {
        y: 24,
        scale: 0.92,
        opacity: 0,
        duration: 0.65,
        stagger: 0.12,
        ease: 'back.out(1.6)',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '.cn-about__stats',
          start: 'top 82%',
          once: true,
        },
      })
    }, sectionRef)

    const statsEl = sectionRef.current?.querySelector('.cn-about__stats')
    let observer
    const tweens = []

    if (statsEl) {
      observer = new IntersectionObserver(
        (entries) => {
          if (!entries[0]?.isIntersecting) return
          observer.disconnect()

          const nums = statsEl.querySelectorAll('.cn-about__stat-num')
          nums.forEach((el, idx) => {
            const target = Number(el.dataset.target || 0)
            const obj = { val: 1 }
            el.textContent = '1'
            const tw = gsap.to(obj, {
              val: target,
              duration: 1.8,
              delay: idx * 0.18,
              ease: 'power1.out',
              onUpdate: () => {
                el.textContent = String(Math.round(obj.val))
              },
              onComplete: () => {
                el.textContent = String(target)
                gsap.fromTo(
                  el.parentElement,
                  { scale: 1 },
                  { scale: 1.1, duration: 0.2, yoyo: true, repeat: 1, ease: 'power1.inOut' }
                )
              },
            })
            tweens.push(tw)
          })
        },
        { threshold: 0.35 }
      )
      observer.observe(statsEl)
    }

    return () => {
      observer?.disconnect()
      tweens.forEach((t) => t.kill())
      ctx.revert()
    }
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
              Engineering that scales,<br />code that lasts.
            </h2>

            <div className="cn-about__rule cn-about__reveal" />

            <p className="cn-about__bio cn-about__reveal">
              I'm a Full-Stack Developer from Pune, India, passionate about building robust, scalable server-side systems. I specialise in Node.js, Express.js, MongoDB, and cloud deployments. I love turning complex problems into clean, efficient solutions — whether it's designing RESTful APIs, optimising database queries, or deploying containerised services on AWS.
            </p>

            <div className="cn-about__details cn-about__reveal">
              <div className="cn-about__edu">
                <span className="cn-about__detail-label">EDUCATION · ’23 — ’27</span>
                <p className="cn-about__edu-degree">
                  B.Tech in Computer Science Engineering (GPA: 9.2)
                </p>
                <p className="cn-about__edu-school">
                  SVERI’s College of Engineering, Pandharpur, Maharashtra
                </p>
              </div>

              <div className="cn-about__langs">
                <span className="cn-about__detail-label">LANGUAGES</span>
                <div className="cn-about__lang-pills">
                  {['English', 'Hindi', 'Marathi'].map((lang) => (
                    <span key={lang} className="cn-about__lang-pill">
                      {lang}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="cn-about__stats cn-about__reveal">
              {aboutStats.map((stat) => (
                <div key={stat.label} className="cn-about__stat">
                  <div className="cn-about__stat-value">
                    <span className="cn-about__stat-num" data-target={stat.value}>1</span>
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

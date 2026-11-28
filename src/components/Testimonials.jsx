import React, { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight } from 'lucide-react'
import { testimonials, siteConfig } from '../data/index.js'
import './Testimonials.css'

gsap.registerPlugin(ScrollTrigger)

export default function Testimonials() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.cn-testi-card', {
        y: 30,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.cn-testi__grid',
          start: 'top 82%',
          once: true,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section id="testimonials" className="cn-testi" ref={sectionRef}>
      <div className="container">
        <div className="cn-testi__header">
          <div>
            <div className="eyebrow-row">
              <span className="eyebrow">KIND WORDS</span>
              <span className="eyebrow-line" />
            </div>
            <h2 className="serif-heading cn-testi__title">
              Trusted by<br /><em>thoughtful clients.</em>
            </h2>
          </div>

          <p className="cn-testi__subtitle">
            Long-term relationships built on trust, clear communication, and work that speaks for itself.
          </p>
        </div>

        <div className="cn-testi__grid">
          {testimonials.map((item) => (
            <article key={item.name} className="cn-testi-card">
              <div>
                <div className="cn-testi-card__stars" aria-label="5 out of 5 stars">
                  {[0, 1, 2, 3, 4].map((star) => (
                    <img key={star} src={siteConfig.starSvg} alt="" width="14" height="14" />
                  ))}
                </div>

                <p className="cn-testi-card__quote">“{item.quote}”</p>
              </div>

              <div className="cn-testi-card__footer">
                <div className="cn-testi-card__author">
                  <img src={item.avatar} alt={item.name} className="cn-testi-card__avatar" loading="lazy" />
                  <div>
                    <p className="cn-testi-card__name">{item.name}</p>
                    <p className="cn-testi-card__role">{item.role}</p>
                  </div>
                </div>

                <a
                  href={item.link}
                  target="_blank"
                  rel="noreferrer"
                  className="cn-testi-card__x"
                >
                  <span>See on X</span>
                  <ArrowRight size={13} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

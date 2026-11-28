import React, { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowUpRight } from 'lucide-react'
import { works } from '../data/index.js'
import './Projects.css'

gsap.registerPlugin(ScrollTrigger)

export default function Projects() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.works-header-anim', {
        y: 30,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.cn-works__header',
          start: 'top 84%',
          once: true,
        },
      })

      const cards = gsap.utils.toArray('.cn-work-card')
      cards.forEach((card, i) => {
        if (i < cards.length - 1) {
          gsap.to(card, {
            scale: 0.96,
            ease: 'none',
            scrollTrigger: {
              trigger: cards[i + 1],
              start: 'top 80%',
              end: 'top 20%',
              scrub: true,
            },
          })
        }
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <div id="works" ref={sectionRef} className="cn-works-wrap">
      {/* Organic Notch Transition (#fcfaf8 -> #bbad9e) */}
      <div className="section-transition cn-works__transition" aria-hidden="true">
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none">
          <path
            d="M 0 0 H 57.6 C 97.6 0, 94 0, 144 0 C 199 0, 190.4 120, 230.4 120 H 1440 V 120 H 0 Z"
            fill="#bbad9e"
          />
        </svg>
      </div>

      <section className="cn-works">
        <div className="container">
          <div className="cn-works__header">
            <div className="cn-works__header-left works-header-anim">
              <div className="eyebrow-row">
                <span className="eyebrow cn-works__eyebrow">WORKS</span>
                <span className="eyebrow-line cn-works__eyebrow-line" />
              </div>
              <h2 className="serif-heading cn-works__title">
                Design built around<br />lasting clarity
              </h2>
            </div>

            <p className="cn-works__subtitle works-header-anim">
              I bring strategy, visual direction, and refined execution together to create meaningful digital experiences with lasting impact.
            </p>
          </div>

          <div className="cn-works__stack">
            {works.map((work, i) => (
              <article
                key={work.id}
                className={`cn-work-card cn-work-card--${work.theme}`}
                style={{ '--stack-index': i }}
              >
                <div className="cn-work-card__info">
                  <div>
                    <h3 className="cn-work-card__title">{work.title}</h3>
                    <p className="cn-work-card__category">{work.category}</p>
                    <p className="cn-work-card__desc">{work.description}</p>
                  </div>

                  <a
                    href={work.link}
                    className="cn-work-card__link"
                    target={work.link.startsWith('http') ? '_blank' : undefined}
                    rel={work.link.startsWith('http') ? 'noreferrer' : undefined}
                  >
                    <span>View project</span>
                    <ArrowUpRight size={15} />
                  </a>
                </div>

                <div
                  className="cn-work-card__media"
                  style={work.image && work.image.endsWith('.svg') ? {
                    backgroundImage: `url(${work.image})`,
                    backgroundSize: 'contain',
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: 'center',
                  } : {}}
                >
                  {!(work.image && work.image.endsWith('.svg')) && (
                    <img
                      src={work.image}
                      alt={work.title}
                      loading="lazy"
                      data-fit={work.image && (work.image.endsWith('.jpg') || work.image.endsWith('.png')) ? 'screenshot' : 'cover'}
                    />
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

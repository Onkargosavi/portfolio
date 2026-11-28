import React, { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Check, ArrowUpRight } from 'lucide-react'
import { pricingTiers } from '../data/index.js'
import './Pricing.css'

gsap.registerPlugin(ScrollTrigger)

export default function Pricing() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.cn-price-anim', {
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section id="pricing" className="cn-pricing" ref={sectionRef}>
      <div className="container">
        <div className="cn-pricing__grid">
          {/* Left Column */}
          <div className="cn-pricing__left cn-price-anim">
            <div className="eyebrow-row">
              <span className="eyebrow">PRICING</span>
              <span className="eyebrow-line" />
            </div>

            <h2 className="serif-heading cn-pricing__title">
              Choose the scope<br />that fits your project.
            </h2>

            <p className="cn-pricing__subtitle">
              Clear packages designed for focused projects and complete brand experiences.
            </p>

            <div className="cn-pricing__custom">
              <h3 className="cn-pricing__custom-title">Custom projects</h3>
              <p className="cn-pricing__custom-desc">
                Need a different scope? A tailored proposal can be created for your project.
              </p>
              <a href="#contact" className="btn-secondary">
                <span>Request a quote</span>
                <ArrowUpRight size={15} />
              </a>
            </div>
          </div>

          {/* Right Tier Cards */}
          <div className="cn-pricing__tiers">
            {pricingTiers.map((tier) => (
              <article key={tier.number} className="cn-tier-card cn-price-anim">
                <div className="cn-tier-card__top">
                  <span className="cn-tier-card__num">{tier.number}</span>
                  <h3 className="cn-tier-card__name">{tier.name}</h3>
                  <p className="cn-tier-card__desc">{tier.desc}</p>
                </div>

                <div className="cn-tier-card__price-row">
                  <span className="cn-tier-card__price">{tier.price}</span>
                  <span className="cn-tier-card__currency">{tier.currency}</span>
                </div>

                <ul className="cn-tier-card__list">
                  {tier.features.map((feat) => (
                    <li key={feat}>
                      <Check size={15} />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <a href="#contact" className="btn-inverse cn-tier-card__btn">
                  <span>Start a project</span>
                  <ArrowUpRight size={15} />
                </a>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

import React, { useState } from 'react'
import { Plus } from 'lucide-react'
import { faqItems } from '../data/index.js'
import './FAQ.css'

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState(0)

  return (
    <section id="faq" className="cn-faq">
      <div className="container">
        <div className="cn-faq__grid">
          <div className="cn-faq__left">
            <h2 className="serif-heading cn-faq__title">Explore our FAQs</h2>
            <p className="cn-faq__subtitle">
              Answers to questions about process, pricing, timelines, and project details
            </p>
          </div>

          <div className="cn-faq__list">
            {faqItems.map((item, i) => {
              const isOpen = openIdx === i
              return (
                <div
                  key={item.q}
                  className={`cn-faq-item ${isOpen ? 'is-open' : ''}`}
                >
                  <button
                    type="button"
                    className="cn-faq-item__trigger"
                    onClick={() => setOpenIdx(isOpen ? -1 : i)}
                    aria-expanded={isOpen}
                  >
                    <span>{item.q}</span>
                    <span className="cn-faq-item__icon">
                      <Plus size={18} />
                    </span>
                  </button>

                  <div className="cn-faq-item__panel">
                    <div className="cn-faq-item__answer">{item.a}</div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

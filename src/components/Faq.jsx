import { useState } from 'react'
import './Faq.css'
import { faqData } from '../data/faqData.js'

export default function Faq() {
  const [open, setOpen] = useState(0)

  const toggle = (i) => setOpen((cur) => (cur === i ? -1 : i))

  return (
    <section id="faq" className="faq section-pad">
      <div className="container faq__inner">
        <div className="faq__head reveal">
          <span className="eyebrow">FAQ</span>
          <h2 className="section-title">Questions, answered</h2>
          <p className="section-subtitle" style={{ margin: '14px 0 0' }}>
            Everything you need to know about referrals, mentorship and how ReferBridge keeps things trustworthy.
          </p>
        </div>

        <div className="faq__list reveal">
          {faqData.map((item, i) => {
            const isOpen = open === i
            return (
              <div key={i} className={`faq__item ${isOpen ? 'faq__item--open' : ''}`}>
                <button
                  className="faq__q"
                  onClick={() => toggle(i)}
                  aria-expanded={isOpen}
                >
                  <span>{item.question}</span>
                  <span className="faq__icon" aria-hidden="true">+</span>
                </button>
                <div className="faq__a" style={{ maxHeight: isOpen ? '260px' : '0' }}>
                  <p>{item.answer}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

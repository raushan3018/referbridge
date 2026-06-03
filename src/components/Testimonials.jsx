import { useState } from 'react'
import './Testimonials.css'
import { testimonials } from '../data/testimonials.js'

export default function Testimonials() {
  const [active, setActive] = useState(0)
  const t = testimonials[active]

  const go = (dir) => {
    setActive((i) => (i + dir + testimonials.length) % testimonials.length)
  }

  return (
    <section id="stories" className="tst section-pad">
      <div className="container">
        <div className="text-center reveal">
          <span className="eyebrow">Success stories</span>
          <h2 className="section-title">Real people, real offers</h2>
        </div>

        <div className="tst__stage reveal">
          <button className="tst__arrow" onClick={() => go(-1)} aria-label="Previous">‹</button>

          <figure className="tst__card">
            <blockquote>"{t.quote}"</blockquote>
            <figcaption>
              <span className="tst__avatar">{t.initials}</span>
              <span>
                <strong>{t.name}</strong>
                <em>{t.role}</em>
              </span>
            </figcaption>
          </figure>

          <button className="tst__arrow" onClick={() => go(1)} aria-label="Next">›</button>
        </div>

        <div className="tst__dots">
          {testimonials.map((_, i) => (
            <button
              key={i}
              className={`tst__dot ${i === active ? 'tst__dot--active' : ''}`}
              onClick={() => setActive(i)}
              aria-label={`Go to story ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

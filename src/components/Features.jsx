import './Features.css'
import { features } from '../data/features.js'

export default function Features() {
  return (
    <section id="features" className="features section-pad">
      <div className="container">
        <div className="text-center reveal">
          <span className="eyebrow">Why ReferBridge</span>
          <h2 className="section-title">More than a job board</h2>
          <p className="section-subtitle">
            We pair trusted referrals with real mentorship — so you don't just get in the door, you walk through it ready.
          </p>
        </div>

        <div className="features__grid">
          {features.map((f, i) => (
            <article key={f.title} className="features__card reveal" style={{ transitionDelay: `${(i % 3) * 0.08}s` }}>
              <div className="features__icon">{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

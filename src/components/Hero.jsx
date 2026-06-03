import './Hero.css'

const stats = [
  { value: '10,000+', label: 'Referrals made' },
  { value: '500+', label: 'Companies' },
  { value: '1,200+', label: 'Mentors' },
]

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero__bg" aria-hidden="true" />
      <div className="container hero__inner">
        <div className="hero__copy">
          <span className="eyebrow">Referrals + Mentorship</span>
          <h1 className="hero__title">
            Get referred. <br />Get hired. <span className="gradient-text">Get mentored.</span>
          </h1>
          <p className="hero__text">
            ReferBridge connects you with verified employees who can refer you — and
            mentors who help you get ready. Stop applying into the void and reach real
            people inside the companies you want.
          </p>
          <div className="hero__cta">
            <a href="#contact" className="btn btn-primary">Find a Referral</a>
            <a href="#contact" className="btn btn-ghost">Become a Referrer</a>
          </div>
          <ul className="hero__stats">
            {stats.map((s) => (
              <li key={s.label}>
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="hero__visual reveal">
          <div className="hero__card hero__card--main">
            <div className="hero__avatar">AS</div>
            <div>
              <p className="hero__card-name">Aarav got referred 🎉</p>
              <p className="hero__card-role">Frontend Developer · Razorpay</p>
            </div>
            <span className="hero__badge">Verified</span>
          </div>
          <div className="hero__card hero__card--float1">
            <span>🎓</span>
            <div>
              <p className="hero__card-name">Mentor session</p>
              <p className="hero__card-role">Mock interview booked</p>
            </div>
          </div>
          <div className="hero__card hero__card--float2">
            <span>⚡</span>
            <div>
              <p className="hero__card-name">3-day response</p>
              <p className="hero__card-role">vs weeks of silence</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

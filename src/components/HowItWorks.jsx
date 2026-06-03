import './HowItWorks.css'

const steps = [
  {
    num: '01',
    icon: '👤',
    title: 'Create your profile',
    text: 'Add your skills, experience and the roles you want. It takes two minutes and stays private.',
  },
  {
    num: '02',
    icon: '🤝',
    title: 'Connect & request',
    text: 'Find verified referrers at your target companies, or book a mentor to get interview-ready.',
  },
  {
    num: '03',
    icon: '🚀',
    title: 'Get referred & hired',
    text: 'Your referral reaches a real person inside the team — and you track every step to the offer.',
  },
]

export default function HowItWorks() {
  return (
    <section id="how" className="how section-pad">
      <div className="container">
        <div className="text-center reveal">
          <span className="eyebrow">How it works</span>
          <h2 className="section-title">Three steps to your next role</h2>
          <p className="section-subtitle">
            No more applying into a black hole. ReferBridge gets you in front of people who can actually help.
          </p>
        </div>

        <div className="how__grid">
          {steps.map((s, i) => (
            <article key={s.num} className="how__card reveal" style={{ transitionDelay: `${i * 0.1}s` }}>
              <span className="how__num">{s.num}</span>
              <div className="how__icon">{s.icon}</div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

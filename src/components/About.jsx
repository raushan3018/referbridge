import { useEffect, useRef, useState } from 'react'
import './About.css'

const stats = [
  { target: 10000, suffix: '+', label: 'Referrals made' },
  { target: 92, suffix: '%', label: 'Reach a real recruiter' },
  { target: 1200, suffix: '+', label: 'Active mentors' },
  { target: 4.8, suffix: '/5', label: 'Average rating', decimals: 1 },
]

function useCountUp(target, decimals = 0, run) {
  const [value, setValue] = useState(0)
  useEffect(() => {
    if (!run) return
    let raf
    const duration = 1500
    let start = null
    const step = (ts) => {
      if (start === null) start = ts
      const p = Math.min((ts - start) / duration, 1)
      const eased = 1 - Math.pow(1 - p, 3)
      setValue(target * eased)
      if (p < 1) raf = requestAnimationFrame(step)
      else setValue(target)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [run, target])
  return decimals ? value.toFixed(decimals) : Math.round(value).toLocaleString()
}

function StatItem({ stat, run }) {
  const display = useCountUp(stat.target, stat.decimals || 0, run)
  return (
    <div className="about__stat">
      <strong>{display}{stat.suffix}</strong>
      <span>{stat.label}</span>
    </div>
  )
}

export default function About() {
  const [run, setRun] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setRun(true); obs.disconnect() } },
      { threshold: 0.3 }
    )
    obs.observe(node)
    return () => obs.disconnect()
  }, [])

  return (
    <section id="about" className="about section-pad">
      <div className="container about__inner">
        <div className="about__copy reveal">
          <span className="eyebrow">About us</span>
          <h2 className="section-title">We believe a referral should come with a hand to hold</h2>
          <p>
            ReferBridge started with a simple frustration: talented people were being
            filtered out before a human ever saw their resume. Referrals fixed the
            "getting noticed" problem — but freshers and career-switchers still walked
            in unprepared.
          </p>
          <p>
            So we built something different. ReferBridge pairs <strong>verified referrals</strong> with
            <strong> real mentorship</strong>, giving early-career professionals both the introduction
            and the guidance to actually land the role. No gatekeeping, no noise — just
            trusted people helping each other move forward.
          </p>
          <ul className="about__values">
            <li>✅ Trust first — every referrer is verified</li>
            <li>✅ Guidance, not just gateways</li>
            <li>✅ Privacy and transparency by default</li>
          </ul>
          <a href="#contact" className="btn btn-primary">Join the community</a>
        </div>

        <div className="about__stats" ref={ref}>
          {stats.map((s) => (
            <StatItem key={s.label} stat={s} run={run} />
          ))}
        </div>
      </div>
    </section>
  )
}

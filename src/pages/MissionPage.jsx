import { useScrollReveal } from '../hooks/useScrollReveal.js'
import styles from './MissionPage.module.css'

const values = [
  {
    icon: '🛡️',
    title: 'Trust first',
    text: 'Every referrer is verified against their company, so each introduction is genuine.',
  },
  {
    icon: '🎓',
    title: 'Guidance, not gateways',
    text: 'We pair referrals with real mentorship so people walk in prepared, not just noticed.',
  },
  {
    icon: '🔒',
    title: 'Privacy & transparency',
    text: 'Your profile stays private and is only shared when you choose to request a referral.',
  },
]

export default function MissionPage() {
  useScrollReveal(['mission'])

  return (
    <article>
      {/* Page header */}
      <header className={styles.hero}>
        <div className="container">
          <span className="eyebrow">Our Mission</span>
          <h1 className={styles.title}>
            A referral should come with <span className="gradient-text">a hand to hold</span>
          </h1>
          <p className={styles.lead}>
            ReferUp exists to make sure talented people are never filtered out before a
            human ever sees them — and that they walk into the room ready to succeed.
          </p>
        </div>
      </header>

      {/* Mission story */}
      <section className={`container ${styles.story} reveal`}>
        <div className={styles.storyBlock}>
          <h2>Why we started</h2>
          <p>
            We kept seeing the same story: capable freshers and career-switchers sending
            out dozens of applications into a void, never hearing back. Referrals fixed
            the "getting noticed" problem — but many people still walked into interviews
            unprepared and on their own.
          </p>
        </div>
        <div className={styles.storyBlock}>
          <h2>What we believe</h2>
          <p>
            Opportunity should not depend on who you happen to know. ReferUp combines
            <strong> verified referrals</strong> with <strong>real mentorship</strong>, giving
            early-career professionals both the introduction and the guidance they need to
            actually land the role — no gatekeeping, no noise.
          </p>
        </div>
      </section>

      {/* Core values */}
      <section className={`container ${styles.values} reveal`}>
        <h2 className={styles.valuesHeading}>What drives us</h2>
        <div className={styles.valuesGrid}>
          {values.map((v) => (
            <div key={v.title} className={styles.valueCard}>
              <div className={styles.valueIcon}>{v.icon}</div>
              <h3>{v.title}</h3>
              <p>{v.text}</p>
            </div>
          ))}
        </div>
      </section>
    </article>
  )
}

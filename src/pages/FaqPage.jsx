import Accordion from '../components/ui/Accordion.jsx'
import { faqData } from '../data/faqData.js'
import { useScrollReveal } from '../hooks/useScrollReveal.js'
import styles from './FaqPage.module.css'

export default function FaqPage() {
  useScrollReveal(['faq'])

  return (
    <article>
      <header className={styles.hero}>
        <div className="container">
          <span className="eyebrow">FAQ</span>
          <h1 className={styles.title}>
            Frequently asked <span className="gradient-text">questions</span>
          </h1>
          <p className={styles.lead}>
            Everything you need to know about referrals, mentorship and how ReferUp keeps
            things trustworthy.
          </p>
        </div>
      </header>

      <section className={`container ${styles.body} reveal`}>
        <Accordion items={faqData} />
      </section>
    </article>
  )
}

import { useState } from 'react'
import styles from './Accordion.module.css'

// Reusable accordion. `items` = [{ question, answer }]. One panel open at a time.
export default function Accordion({ items }) {
  const [openIndex, setOpenIndex] = useState(0)

  const toggle = (i) => setOpenIndex((current) => (current === i ? -1 : i))

  return (
    <div className={styles.list}>
      {items.map((item, i) => {
        const isOpen = openIndex === i
        return (
          <div
            key={item.question}
            className={`${styles.item} ${isOpen ? styles.open : ''}`}
          >
            <button
              className={styles.question}
              onClick={() => toggle(i)}
              aria-expanded={isOpen}
            >
              <span>{item.question}</span>
              <span className={styles.icon} aria-hidden="true">+</span>
            </button>
            <div
              className={styles.answer}
              style={{ maxHeight: isOpen ? '260px' : '0' }}
            >
              <p>{item.answer}</p>
            </div>
          </div>
        )
      })}
    </div>
  )
}

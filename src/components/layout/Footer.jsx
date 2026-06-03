import { Link } from 'react-router-dom'
import styles from './Footer.module.css'

// Minimal footer (no CTA buttons) — brand + page links only.
export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <Link to="/" className={styles.logo}>
          <span className={styles.mark}>R</span>
          Refer<span className="gradient-text">Up</span>
        </Link>
        <nav className={styles.links}>
          <Link to="/mission">Mission</Link>
          <Link to="/faq">FAQ</Link>
        </nav>
        <span className={styles.copy}>© 2026 ReferUp. All rights reserved.</span>
      </div>
    </footer>
  )
}

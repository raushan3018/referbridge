import './Footer.css'

const columns = [
  { title: 'Platform', links: ['How it works', 'Find a referral', 'Become a referrer', 'Mentorship'] },
  { title: 'Company', links: ['About', 'Careers', 'Blog', 'Contact'] },
  { title: 'Resources', links: ['FAQ', 'Help center', 'Privacy policy', 'Terms'] },
]

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <a href="#home" className="footer__logo">
            <span className="footer__mark">R</span>Refer<span className="gradient-text">Bridge</span>
          </a>
          <p>Get referred. Get hired. Get mentored. A verified referral &amp; mentorship marketplace for early-career talent.</p>
          <div className="footer__social">
            <a href="#contact" aria-label="Twitter">𝕏</a>
            <a href="#contact" aria-label="LinkedIn">in</a>
            <a href="#contact" aria-label="Instagram">◎</a>
          </div>
        </div>

        <div className="footer__cols">
          {columns.map((col) => (
            <div key={col.title} className="footer__col">
              <h4>{col.title}</h4>
              <ul>
                {col.links.map((l) => (
                  <li key={l}><a href="#">{l}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="container footer__bottom">
        <span>© {2026} ReferBridge. All rights reserved.</span>
        <span>Made with care for job seekers everywhere.</span>
      </div>
    </footer>
  )
}

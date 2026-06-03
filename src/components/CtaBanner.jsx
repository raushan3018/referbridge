import './CtaBanner.css'

export default function CtaBanner() {
  return (
    <section id="contact" className="cta">
      <div className="container">
        <div className="cta__box reveal">
          <h2>Ready to get referred?</h2>
          <p>Join ReferBridge today — find a verified referral, book a mentor, and reach the people who can actually say yes.</p>
          <form className="cta__form" onSubmit={(e) => e.preventDefault()}>
            <input type="email" placeholder="Enter your email" aria-label="Email address" required />
            <button type="submit" className="btn btn-light">Get Started Free</button>
          </form>
          <span className="cta__note">No credit card required · Free for job seekers</span>
        </div>
      </div>
    </section>
  )
}

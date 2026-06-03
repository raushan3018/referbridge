import './Companies.css'

const companies = ['Razorpay', 'Swiggy', 'Zeta', 'CRED', 'Postman', 'Meesho', 'Groww', 'Zomato']

export default function Companies() {
  return (
    <section className="companies">
      <div className="container">
        <p className="companies__label">Referrals into teams at</p>
        <div className="companies__row">
          {companies.map((c) => (
            <span key={c} className="companies__item">{c}</span>
          ))}
        </div>
      </div>
    </section>
  )
}

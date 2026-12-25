export function PricingCard({ plan, onBookClick }) {
  return (
    <div className={`pricing-card ${plan.featured ? "featured" : ""}`}>
      {plan.ribbon && <span className="ribbon">{plan.ribbon}</span>}
      <div>
        {plan.badge && <span className="free-badge">{plan.badge}</span>}
        <h3>{plan.title}</h3>
        <div className="price-row">
          <span className="price-amount">{plan.price}</span>
          <span className="price-duration">/ {plan.duration}</span>
        </div>
        <p>{plan.description}</p>
      </div>
      <button
        className={`btn ${plan.featured ? "btn-primary" : "btn-outline-sky"}`}
        onClick={() => onBookClick(plan.id)}
      >
        {plan.cta}
      </button>
    </div>
  );
}

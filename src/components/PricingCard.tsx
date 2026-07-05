interface PricingCardProps {
  tier: string;
  price: string;
  period?: string;
  description: string;
  features: string[];
  action?: { text: string; href: string };
  featured?: boolean;
}

export default function PricingCard({
  tier,
  price,
  period,
  description,
  features,
  action,
  featured,
}: PricingCardProps) {
  return (
    <div className={`card pricing-card ${featured ? 'card-featured' : ''}`}>
      <div className="pricing-tier">{tier}</div>
      <div className="pricing-price">{price}</div>
      {period && <div className="pricing-period">{period}</div>}
      <p className="pricing-description">{description}</p>
      <ul className="pricing-features">
        {features.map((feature) => (
          <li key={feature}>{feature}</li>
        ))}
      </ul>
      {action && (
        <a
          href={action.href}
          className={`btn ${featured ? 'btn-primary' : 'btn-secondary'} w-full`}
          download={action.href.startsWith('http') ? undefined : true}
          target={action.href.startsWith('http') ? '_blank' : undefined}
          rel={action.href.startsWith('http') ? 'noopener noreferrer' : undefined}
        >
          {action.text}
        </a>
      )}
    </div>
  );
}

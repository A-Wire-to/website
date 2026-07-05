import { Link } from 'react-router-dom';

const BASE = (process.env.BASE_PATH || '').replace(/\/$/, '');

interface HeroProps {
  title: string;
  subtitle?: string;
  badge?: string;
  primaryButton?: { text: string; to: string };
  secondaryButton?: { text: string; to: string };
}

export default function Hero({
  title,
  subtitle,
  badge,
  primaryButton,
  secondaryButton,
}: HeroProps) {
  return (
    <section className="hero">
      <div className="hero-glow" />
      <div className="container">
        {badge && <div className="hero-badge">{badge}</div>}
        <h1>{title}</h1>
        {subtitle && <p className="hero-subtitle">{subtitle}</p>}
        {(primaryButton || secondaryButton) && (
          <div className="hero-actions">
            {primaryButton && (
              <Link to={`${BASE}${primaryButton.to}`} className="btn btn-primary btn-lg">
                {primaryButton.text} →
              </Link>
            )}
            {secondaryButton && (
              <Link to={`${BASE}${secondaryButton.to}`} className="btn btn-secondary btn-lg">
                {secondaryButton.text}
              </Link>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

import { Link } from 'react-router-dom';

const BASE = (process.env.BASE_PATH || '').replace(/\/$/, '');

interface FeatureCardProps {
  icon: string;
  title: string;
  description: string;
  to: string;
}

export default function FeatureCard({ icon, title, description, to }: FeatureCardProps) {
  return (
    <Link to={`${BASE}${to}`} className="card feature-card">
      <div className="feature-icon">{icon}</div>
      <h3>{title}</h3>
      <p>{description}</p>
    </Link>
  );
}

import Hero from '../components/Hero';
import PricingCard from '../components/PricingCard';
import releases from '../data/releases.json';

const BASE = (process.env.BASE_PATH || '').replace(/\/$/, '');

const individualFeatures = [
  'AI Tutor — unlimited conversations',
  'AI Messenger — chat with AI characters',
  'Song Translation — translate any lyrics',
  'Smart Flashcards — save and review vocabulary',
  'All future features — free, forever',
  'No usage limits or artificial restrictions',
  'No account required — Single User Mode',
];

const organisationFeatures = [
  'Everything in Individual, plus:',
  'Multi-user support',
  'Organisation-wide licensing',
  'Priority support',
  'Custom AI provider configuration',
  'Contact for volume pricing',
];

export default function Pricing() {
  const latest = releases.versions[releases.latest as keyof typeof releases.versions];
  const primaryAsset = latest.assets['windows' as keyof typeof latest.assets];

  return (
    <>
      <Hero
        title="Pricing"
        subtitle="LLE is free for individual use. Organisations require a license."
      />

      <section className="section pricing-section">
        <div className="container">
          <div className="grid grid-2" style={{ maxWidth: 800, margin: '0 auto' }}>
            <PricingCard
              tier="Individual"
              price="$0"
              period="Free forever"
              description="Everything included. No credit card. No account required."
              features={individualFeatures}
              action={{
                text: 'Download Free',
                href: primaryAsset.url,
              }}
              featured
            />

            <PricingCard
              tier="Organisation"
              price="License"
              period="Contact for pricing"
              description="For teams, schools, and organisations that need multi-user support."
              features={organisationFeatures}
              action={{
                text: 'Contact Us',
                href: 'mailto:jhudson98new@gmail.com',
              }}
            />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container text-center">
          <div className="section-header">
            <h2>Free. Open Source. Forever.</h2>
            <p>
              LLE will always be free to use. There are no subscriptions, premium tiers, locked
              features, or artificial usage limits. The project is developed in the open so anyone
              can inspect the code, contribute improvements, or adapt it to their own needs.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

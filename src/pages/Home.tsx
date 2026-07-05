import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import FeatureCard from '../components/FeatureCard';
import releases from '../data/releases.json';

const BASE = (process.env.BASE_PATH || '').replace(/\/$/, '');

const features = [
  {
    icon: '🤖',
    title: 'AI Tutor',
    description:
      'Your personal AI tutor is always available to answer questions, explain grammar, translate phrases, and help you understand why native speakers say things the way they do.',
    to: '/features#ai-tutor',
  },
  {
    icon: '💬',
    title: 'AI Messenger',
    description:
      'Practice with a collection of AI characters, each with their own personality and way of speaking. Chat casually, ask for recommendations, or simply make conversation.',
    to: '/features#ai-messenger',
  },
  {
    icon: '🎵',
    title: 'Song Translation',
    description:
      'Paste in your favourite lyrics and LLE will translate each line, generate pronunciation, and explain idioms, slang, and cultural references.',
    to: '/features#song-translation',
  },
  {
    icon: '🧠',
    title: 'Smart Flashcards',
    description:
      'Save useful words and phrases with a single click. Reviews focus on the words you struggle with most, helping you learn efficiently.',
    to: '/features#smart-flashcards',
  },
];

export default function Home() {
  const latest = releases.versions[releases.latest as keyof typeof releases.versions];
  const primaryAsset = latest.assets['windows' as keyof typeof latest.assets];

  return (
    <>
      <Hero
        title={<>Learn a Language by <span className="text-gradient">Living It</span></>}
        subtitle="Talk. Translate. Roleplay. Review. Learn naturally with a free, open-source platform that brings everything together in one place."
        badge="✨ Free & Open Source"
        primaryButton={{ text: 'Download for Free', to: '/download' }}
        secondaryButton={{ text: 'Explore Features', to: '/features' }}
      />

      <section className="section features-section">
        <div className="container">
          <div className="section-header">
            <h2>Everything you need to learn</h2>
            <p>
              Instead of switching between translators, dictionaries, AI chatbots, and flashcard
              apps, LLE brings everything together in one place.
            </p>
          </div>

          <div className="grid grid-4">
            {features.map((f) => (
              <FeatureCard key={f.title} {...f} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2>Why LLE?</h2>
            <p>
              Most language learning tools focus on isolated exercises. LLE focuses on using the
              language first.
            </p>
          </div>

          <div className="grid grid-3">
            <div className="card">
              <h3>Learn Naturally</h3>
              <p className="mt-8">
                Instead of memorizing vocabulary lists, encounter words naturally through
                conversations, roleplay, music, and exploration.
              </p>
            </div>
            <div className="card">
              <h3>All In One Place</h3>
              <p className="mt-8">
                No more switching between translators, dictionaries, AI chatbots, pronunciation
                tools, and flashcard apps.
              </p>
            </div>
            <div className="card">
              <h3>Free Forever</h3>
              <p className="mt-8">
                No subscriptions, premium tiers, locked features, or artificial usage limits.
                Free. Open source. Forever.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container text-center">
          <h2 className="mb-16">Ready to start learning?</h2>
          <p className="mb-32" style={{ maxWidth: 500, margin: '0 auto 32px' }}>
            Download LLE for free and start learning naturally. Available for Windows and Linux.
          </p>
          <Link to={`${BASE}/download`} className="btn btn-primary btn-lg">
            Download Latest Release →
          </Link>
        </div>
      </section>
    </>
  );
}
